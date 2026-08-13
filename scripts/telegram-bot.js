import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const DEFAULT_REPO = 'vishnuj-n/LAZY-PORTFOLIO';

/**
 * Parses and handles an incoming Telegram command text.
 */
export async function handleTelegramCommand(text, chatId, {
  token = process.env.TELEGRAM_BOT_TOKEN,
  allowedChatId = process.env.TELEGRAM_CHAT_ID,
  allowedChatIds = process.env.TELEGRAM_ALLOWED_CHAT_IDS,
  githubToken = process.env.GITHUB_PAT || process.env.GITHUB_TOKEN,
  repo = process.env.GITHUB_REPOSITORY || DEFAULT_REPO,
  deployHookUrl = process.env.VERCEL_DEPLOY_HOOK_URL,
  fetchImpl = fetch,
} = {}) {
  // Security authorization check
  const allowedSet = new Set();
  if (allowedChatId) allowedSet.add(String(allowedChatId).trim());
  if (allowedChatIds) {
    allowedChatIds.split(',').forEach((id) => allowedSet.add(id.trim()));
  }

  if (allowedSet.size > 0 && !allowedSet.has(String(chatId))) {
    return {
      text: '⚠️ <b>Unauthorized:</b> Your Telegram Chat ID is not allowed to execute bot commands.',
      status: 'unauthorized',
    };
  }

  const trimmedText = (text || '').trim();
  const parts = trimmedText.split(/\s+/);
  const command = parts[0].toLowerCase();
  const argsText = trimmedText.slice(parts[0].length).trim();

  switch (command) {
    case '/start':
    case '/help': {
      return {
        text: `🤖 <b>Portfolio GitHub Actions Bot</b>\n\n` +
          `Available Commands:\n` +
          `• <b>/intake &lt;details or repo URL&gt;</b> — Submit intake update (triggers issue-intake.yml)\n` +
          `• <b>/sync</b> — Trigger Weekly Portfolio Sync workflow\n` +
          `• <b>/status</b> — Check status of recent GitHub Action runs\n` +
          `• <b>/deploy</b> — Trigger Vercel production build\n` +
          `• <b>/help</b> — Show this help menu`,
        status: 'ok',
      };
    }

    case '/intake':
    case '/add': {
      if (!argsText) {
        return {
          text: '⚠️ <b>Usage:</b> <code>/intake &lt;project URL or credential details&gt;</code>\nExample: <code>/intake https://github.com/vishnuj-n/my-repo</code>',
          status: 'error',
        };
      }
      if (!githubToken) {
        return {
          text: '❌ <b>Failed:</b> GITHUB_PAT token is required to create GitHub issues.',
          status: 'error',
        };
      }

      try {
        const url = `https://api.github.com/repos/${repo}/issues`;
        const res = await fetchImpl(url, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${githubToken}`,
            Accept: 'application/vnd.github+json',
            'Content-Type': 'application/json',
            'User-Agent': 'Telegram-Portfolio-Bot',
          },
          body: JSON.stringify({
            title: `Intake: Telegram submission by authorized user`,
            body: argsText,
            labels: ['intake:automated'],
          }),
        });

        if (!res.ok) {
          const errText = await res.text();
          return {
            text: `❌ <b>Failed to create issue for intake:</b> HTTP ${res.status}\n<code>${errText}</code>`,
            status: 'error',
          };
        }

        const issue = await res.json();
        return {
          text: `🚀 <b>Submitted Intake Issue #${issue.number}!</b>\n\n` +
            `Issue URL: <a href="${issue.html_url}">#${issue.number}</a>\n` +
            `Workflow <code>issue-intake.yml</code> is now processing your request.`,
          status: 'ok',
        };
      } catch (err) {
        return { text: `❌ <b>Error:</b> ${err.message}`, status: 'error' };
      }
    }

    case '/sync': {
      if (!githubToken) {
        return {
          text: '❌ <b>Failed:</b> GITHUB_PAT token is not configured on the bot server.',
          status: 'error',
        };
      }
      try {
        const url = `https://api.github.com/repos/${repo}/actions/workflows/portfolio-sync.yml/dispatches`;
        const res = await fetchImpl(url, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${githubToken}`,
            Accept: 'application/vnd.github+json',
            'User-Agent': 'Telegram-Portfolio-Bot',
          },
          body: JSON.stringify({ ref: 'main' }),
        });

        if (!res.ok) {
          const errText = await res.text();
          return {
            text: `❌ <b>Failed to trigger sync:</b> ${res.status} ${res.statusText}\n<code>${errText}</code>`,
            status: 'error',
          };
        }

        return {
          text: `🚀 <b>Triggered Portfolio Sync workflow!</b>\nRepository: <code>${repo}</code>`,
          status: 'ok',
        };
      } catch (err) {
        return { text: `❌ <b>Error:</b> ${err.message}`, status: 'error' };
      }
    }

    case '/deploy': {
      if (!deployHookUrl) {
        return {
          text: '❌ <b>Failed:</b> VERCEL_DEPLOY_HOOK_URL is not configured.',
          status: 'error',
        };
      }
      try {
        const res = await fetchImpl(deployHookUrl, { method: 'POST' });
        if (!res.ok) {
          return {
            text: `❌ <b>Deployment hook failed:</b> HTTP ${res.status}`,
            status: 'error',
          };
        }
        return {
          text: '🚀 <b>Triggered Vercel production deployment!</b>',
          status: 'ok',
        };
      } catch (err) {
        return { text: `❌ <b>Error:</b> ${err.message}`, status: 'error' };
      }
    }

    case '/status': {
      try {
        const headers = { 'User-Agent': 'Telegram-Portfolio-Bot' };
        if (githubToken) {
          headers.Authorization = `Bearer ${githubToken}`;
        }
        const url = `https://api.github.com/repos/${repo}/actions/runs?per_page=5`;
        const res = await fetchImpl(url, { headers });

        if (!res.ok) {
          return {
            text: `⚠️ <b>Unable to fetch GitHub Action status:</b> HTTP ${res.status}`,
            status: 'error',
          };
        }

        const data = await res.json();
        const runs = data.workflow_runs || [];

        if (runs.length === 0) {
          return { text: 'ℹ️ No workflow runs found for this repository.', status: 'ok' };
        }

        const statusLines = runs.map((run) => {
          const icon = run.status === 'completed'
            ? (run.conclusion === 'success' ? '✅' : '❌')
            : '⏳';
          const name = run.name;
          const statusText = run.status === 'completed' ? run.conclusion : run.status;
          return `${icon} <b>${name}</b>: ${statusText} (<a href="${run.html_url}">Run #${run.run_number}</a>)`;
        });

        return {
          text: `📊 <b>Latest GitHub Actions Runs (${repo}):</b>\n\n${statusLines.join('\n')}`,
          status: 'ok',
        };
      } catch (err) {
        return { text: `❌ <b>Error fetching status:</b> ${err.message}`, status: 'error' };
      }
    }

    default: {
      return {
        text: `❓ Unknown command <code>${command}</code>. Type /help for available commands.`,
        status: 'unknown',
      };
    }
  }
}

/**
 * Polls Telegram API for updates and responds to incoming user commands.
 */
export async function startPolling({
  token = process.env.TELEGRAM_BOT_TOKEN,
  fetchImpl = fetch,
  logger = console,
  intervalMs = 3000,
  singleRun = false,
} = {}) {
  if (!token) {
    throw new Error('TELEGRAM_BOT_TOKEN is required to start polling.');
  }

  logger.log('🤖 Telegram GitHub Actions Bot starting long-polling mode...');
  let offset = 0;

  do {
    try {
      const url = `https://api.telegram.org/bot${token}/getUpdates?offset=${offset}&timeout=10`;
      const res = await fetchImpl(url);
      if (!res.ok) {
        logger.error(`Failed to get Telegram updates: ${res.statusText}`);
        if (singleRun) break;
        await new Promise((r) => setTimeout(r, intervalMs));
        continue;
      }

      const data = await res.json();
      if (!data.ok || !Array.isArray(data.result)) {
        if (singleRun) break;
        await new Promise((r) => setTimeout(r, intervalMs));
        continue;
      }

      for (const update of data.result) {
        offset = update.update_id + 1;
        const msg = update.message;
        if (!msg || !msg.text) continue;

        const chatId = msg.chat.id;
        const response = await handleTelegramCommand(msg.text, chatId, { token, fetchImpl });

        // Reply to chat
        await fetchImpl(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: response.text,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
          }),
        });
      }
    } catch (err) {
      logger.error('Polling loop error:', err.message);
    }

    if (!singleRun) {
      await new Promise((r) => setTimeout(r, intervalMs));
    }
  } while (!singleRun);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    await startPolling();
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}
