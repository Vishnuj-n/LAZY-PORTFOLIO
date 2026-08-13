# Telegram Bot for GitHub Actions

Simple, basic integration for controlling GitHub Actions and receiving notifications via Telegram.

---

## 1. Quick Setup (3 Steps)

### Step 1: Create a Telegram Bot
1. Open Telegram and search for `@BotFather`.
2. Send `/newbot` and follow the instructions to choose a name and username for your bot.
3. Save the **HTTP API Token** provided by `@BotFather` as `TELEGRAM_BOT_TOKEN`.

### Step 2: Get your Telegram Chat ID
1. Search for `@userinfobot` on Telegram.
2. Send `/start`.
3. Copy your numeric **Id** (e.g. `123456789`) and save it as `TELEGRAM_CHAT_ID`.

### Step 3: Add Credentials
Add the tokens to your local `.env` file or GitHub Repository Secrets:

```bash
TELEGRAM_BOT_TOKEN=123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ
TELEGRAM_CHAT_ID=123456789
GITHUB_PAT=your_github_personal_access_token
```

In GitHub Repository Settings -> Secrets and variables -> Actions:
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

---

## 2. Running the Telegram Bot

To start the bot on your local machine or server:

```bash
npm run bot
```

The bot will start long-polling for updates and listen for commands from your authorized Telegram chat.

---

## 3. Bot Commands

| Command | Description |
|---|---|
| `/sync` | Triggers the `Weekly Portfolio Sync` GitHub Actions workflow |
| `/deploy` | Triggers Vercel production deployment hook |
| `/status` | Checks recent GitHub Actions workflow run statuses |
| `/help` | Shows help menu and available commands |

---

## 4. Sending Manual Notifications

You can send notifications directly from any CLI or GitHub Action workflow step:

```bash
node scripts/telegram-notify.js --message "Deployment succeeded!" --status success
```
