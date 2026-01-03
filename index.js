require("dotenv").config({ path: "./.env" });

const TelegramBot = require("node-telegram-bot-api");

// Create bot using polling
const bot = new TelegramBot(process.env.TELEGRAM_TOKEN, {
  polling: true,
});

// Log when file runs
console.log("🤖 Grimaldo bot is running");

// /start command
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    `👋 Welcome! I am Grimaldo.

Commands:
/start – Welcome message
`
  );
});

// Log all messages (debug)
bot.on("message", (msg) => {
  console.log("📩 Message received:", msg.text);
});
