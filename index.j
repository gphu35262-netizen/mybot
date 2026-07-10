const TelegramBot = require('node-telegram-bot-api');

const token = 8403495722:AAGIR7QLvbhSDusN1knYNtyfvUUzmRZOrrk

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, 'សួស្តី! Bot ដំណើរការហើយ 🎉');
});node index.js
