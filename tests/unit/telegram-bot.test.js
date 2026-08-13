import { describe, it, expect } from 'vitest';
import { sendTelegramMessage } from '../../scripts/telegram-notify.js';
import { handleTelegramCommand } from '../../scripts/telegram-bot.js';

describe('Telegram Bot & Notification Suite', () => {
  it('sendTelegramMessage validates required parameters', async () => {
    await expect(sendTelegramMessage({ token: '', chatId: '123', message: 'test' }))
      .rejects.toThrow('TELEGRAM_BOT_TOKEN is missing');

    await expect(sendTelegramMessage({ token: 'abc', chatId: '', message: 'test' }))
      .rejects.toThrow('TELEGRAM_CHAT_ID is missing');

    await expect(sendTelegramMessage({ token: 'abc', chatId: '123', message: '' }))
      .rejects.toThrow('Message content is empty');
  });

  it('sendTelegramMessage sends request with correct parameters', async () => {
    let requestedUrl = '';
    let requestedBody = null;

    const mockFetch = async (url, options) => {
      requestedUrl = url;
      requestedBody = JSON.parse(options.body);
      return {
        ok: true,
        json: async () => ({ ok: true, result: { message_id: 1 } }),
      };
    };

    const res = await sendTelegramMessage({
      token: 'TOKEN123',
      chatId: 'CHAT456',
      message: 'Hello World',
      fetchImpl: mockFetch,
    });

    expect(requestedUrl).toBe('https://api.telegram.org/botTOKEN123/sendMessage');
    expect(requestedBody.chat_id).toBe('CHAT456');
    expect(requestedBody.text).toBe('Hello World');
    expect(res.ok).toBe(true);
  });

  it('handleTelegramCommand enforces security authorization', async () => {
    const res = await handleTelegramCommand('/help', '999999', {
      allowedChatId: '123456',
    });

    expect(res.status).toBe('unauthorized');
    expect(res.text).toContain('Unauthorized');
  });

  it('handleTelegramCommand handles /help and /start', async () => {
    const res = await handleTelegramCommand('/help', '123456', {
      allowedChatId: '123456',
    });

    expect(res.status).toBe('ok');
    expect(res.text).toContain('Portfolio GitHub Actions Bot');
    expect(res.text).toContain('/intake');
    expect(res.text).toContain('/sync');
  });

  it('handleTelegramCommand creates GitHub issue on /intake', async () => {
    let issuePayload = null;
    const mockFetch = async (url, options) => {
      if (options.method === 'POST') {
        issuePayload = JSON.parse(options.body);
        return {
          ok: true,
          json: async () => ({ number: 42, html_url: 'https://github.com/vishnuj-n/repo/issues/42' }),
        };
      }
      return { ok: false };
    };

    const res = await handleTelegramCommand('/intake https://github.com/vishnuj-n/my-project', '123456', {
      allowedChatId: '123456',
      githubToken: 'ghp_mocktoken',
      repo: 'vishnuj-n/test-repo',
      fetchImpl: mockFetch,
    });

    expect(res.status).toBe('ok');
    expect(res.text).toContain('Submitted Intake Issue #42');
    expect(issuePayload.title).toContain('Intake: Telegram submission');
    expect(issuePayload.body).toBe('https://github.com/vishnuj-n/my-project');
    expect(issuePayload.labels).toContain('intake:automated');
  });

  it('handleTelegramCommand triggers /sync workflow dispatch', async () => {
    let dispatchUrl = '';
    const mockFetch = async (url) => {
      dispatchUrl = url;
      return { ok: true };
    };

    const res = await handleTelegramCommand('/sync', '123456', {
      allowedChatId: '123456',
      githubToken: 'ghp_mocktoken',
      repo: 'vishnuj-n/test-repo',
      fetchImpl: mockFetch,
    });

    expect(res.status).toBe('ok');
    expect(res.text).toContain('Triggered Portfolio Sync workflow');
    expect(dispatchUrl).toContain('repos/vishnuj-n/test-repo/actions/workflows/portfolio-sync.yml/dispatches');
  });

  it('handleTelegramCommand fetches latest workflow runs on /status', async () => {
    const mockFetch = async () => {
      return {
        ok: true,
        json: async () => ({
          workflow_runs: [
            {
              name: 'Portfolio Issue Intake Automation',
              status: 'completed',
              conclusion: 'success',
              run_number: 10,
              html_url: 'https://github.com/vishnuj-n/repo/actions/runs/100',
            },
          ],
        }),
      };
    };

    const res = await handleTelegramCommand('/status', '123456', {
      allowedChatId: '123456',
      fetchImpl: mockFetch,
    });

    expect(res.status).toBe('ok');
    expect(res.text).toContain('Portfolio Issue Intake Automation');
    expect(res.text).toContain('success');
  });
});
