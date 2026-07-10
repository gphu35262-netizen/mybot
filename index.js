const TelegramBot = require('node-telegram-bot-api');

const bot = new TelegramBot(process.env.BOT_TOKEN, {
  polling: true
});

// Balance រក្សាទុកក្នុង RAM
const balances = {};

function getBalance(id) {
  if (!balances[id]) balances[id] = 1000;
  return balances[id];
}

bot.onText(/\/start/, (msg) => {
  const id = msg.chat.id;

  if (!balances[id]) balances[id] = 1000;

  bot.sendMessage(
    id,
    `🎮 សូមស្វាគមន៍!

💰 Balance: ${balances[id]} Coins

ជ្រើសរើស Menu ខាងក្រោម`,
    {
      reply_markup: {
        keyboard: [
          ["🎰 Slot"],
          ["🎲 Dice"],
          ["💰 Balance"]
        ],
        resize_keyboard: true
      }
    }
  );
});

bot.on("message", (msg) => {
  const id = msg.chat.id;
  const text = msg.text;

  if (!balances[id]) balances[id] = 1000;

  // Balance
  if (text === "💰 Balance") {
    bot.sendMessage(id, `💰 Balance របស់អ្នក = ${balances[id]} Coins`);
  }

  // Dice
  if (text === "🎲 Dice") {
    bot.sendDice(id).then((result) => {
      const value = result.dice.value;

      if (value >= 4) {
        balances[id] += 100;
        bot.sendMessage(id, `🎉 អ្នកឈ្នះ +100 Coins\n💰 Balance: ${balances[id]}`);
      } else {
        balances[id] -= 50;
        bot.sendMessage(id, `😢 អ្នកចាញ់ -50 Coins\n💰 Balance: ${balances[id]}`);
      }
    });
  }

  // Slot
  if (text === "🎰 Slot") {
    bot.sendDice(id, {
      emoji: "🎰"
    }).then((result) => {
      const value = result.dice.value;

      if (value === 64) {
        balances[id] += 500;
        bot.sendMessage(id, `🏆 JACKPOT!\n+500 Coins\n💰 Balance: ${balances[id]}`);
      } else {
        balances[id] -= 100;
        bot.sendMessage(id, `😅 មិនឈ្នះទេ\n-100 Coins\n💰 Balance: ${balances[id]}`);
      }
    });
  }
});

console.log("Bot is running...");

