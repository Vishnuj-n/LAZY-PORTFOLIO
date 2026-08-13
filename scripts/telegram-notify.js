import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * Send a notification message to Telegram via Telegram Bot API.
 */
export async function sendTelegramMessage({
  message,
  token = process.env.TELEGRAM_BOT_TOKEN,
  chatId = process.env.TELEGRAM_CHAT_ID,
  parseMode = 'HTML',
  fetchImpl = fetch,
} = {}) {
  if (!token) {
    throw new Error('TELEGRAM_BOT_TOKEN is missing');
  }
  if (!chatId) {
    throw new Error('TELEGRAM_CHAT_ID is missing');
  }
  if (!message) {
    throw new Error('Message content is empty');
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const response = await fetchImpl(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      parse_mode: parseMode,
      disable_web_page_preview: true,
    }),
  });

  const data = await response.json();
  if (!response.ok || !data.ok) {
    throw new Error(`Telegram API Error: ${data.description || response.statusText}`);
  }

  return data;
}

export async function main() {
  const args = process.argv.slice(2);
  let message = '';
  let status = 'info';

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--message' && args[i + 1]) {
      message = args[i + 1];
      i++;
    } else if (args[i] === '--status' && args[i + 1]) {
      status = args[i + 1];
      i++;
    }
  }

  if (!message) {
    console.error('Usage: node scripts/telegram-notify.js --message "Your message" [--status success|failure|info]');
    process.exitCode = 1;
    return;
  }

  const prefix = status === 'success' ? '✅ ' : status === 'failure' ? '❌ ' : 'ℹ️ ';
  const fullMessage = `${prefix}${message}`;

  try {
    await sendTelegramMessage({ message: fullMessage });
    console.log('Telegram notification sent successfully.');
  } catch (err) {
    console.error(`Failed to send Telegram notification: ${err.message}`);
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await main();
}
