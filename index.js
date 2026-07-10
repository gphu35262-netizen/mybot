const TelegramBot = require('node-telegram-bot-api').default;

const token = '8403495722:AAFy-UUd1CkcrU1RwyokfZjRALBK-b4rvI0';

const bot = new TelegramBot(token, {
  polling: true
});

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, 'សួស្តី! Bot ដំណើរការហើយ 🎉');
});
