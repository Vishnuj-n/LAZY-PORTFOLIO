import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

async function checkPat() {
  let pat = process.env.GITHUB_PAT;
  let source = 'process.env';

  if (!pat) {
    try {
      const dotenvContent = await readFile(resolve('.env'), 'utf8');
      const match = dotenvContent.match(/^\s*GITHUB_PAT\s*=\s*(.+)$/m);
      if (match) {
        pat = match[1].trim().replace(/^['"]|['"]$/g, '');
        source = '.env file';
      }
    } catch (err) {
      console.log('Could not read .env file:', err.message);
    }
  }

  if (!pat) {
    console.error('❌ Error: GITHUB_PAT was not found in process.env or .env file.');
    return;
  }

  console.log(`Found GITHUB_PAT from ${source} (starts with: ${pat.substring(0, 8)}...)`);
  console.log('Sending request to GitHub API (https://api.github.com/user)...');

  try {
    const response = await fetch('https://api.github.com/user', {
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${pat}`,
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'zero-maintenance-portfolio-diagnostic',
      },
    });

    const rateLimitLimit = response.headers.get('x-ratelimit-limit');
    const rateLimitRemaining = response.headers.get('x-ratelimit-remaining');
    const rateLimitReset = response.headers.get('x-ratelimit-reset');
    const oauthScopes = response.headers.get('x-oauth-scopes');

    if (response.ok) {
      const user = await response.json();
      console.log('\n✅ GitHub PAT is VALID!');
      console.log(`- Authenticated as: ${user.login} (${user.name || 'No Name'})`);
      console.log(`- GitHub User ID: ${user.id}`);
      console.log(`- Token Scopes: ${oauthScopes || 'none (fine-grained PAT or default read-only)'}`);
      console.log(`- API Rate Limit: ${rateLimitRemaining} / ${rateLimitLimit} remaining`);
      if (rateLimitReset) {
        const resetTime = new Date(Number(rateLimitReset) * 1000).toLocaleString();
        console.log(`- Rate Limit Resets at: ${resetTime}`);
      }
    } else {
      console.error(`\n❌ GitHub PAT is INVALID (Status ${response.status} ${response.statusText})`);
      try {
        const errorBody = await response.json();
        console.error(`- Message: ${errorBody.message}`);
        if (errorBody.documentation_url) {
          console.error(`- Documentation: ${errorBody.documentation_url}`);
        }
      } catch {
        console.error('- Could not parse error response body.');
      }
    }
  } catch (err) {
    console.error('❌ Network request failed:', err.message);
  }
}

checkPat();
