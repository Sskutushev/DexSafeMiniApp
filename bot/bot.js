
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const { Telegraf, Markup } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);

const WEB_APP_URL = 'https://sskutushev.github.io/DexSafeMiniApp/';

bot.start((ctx) => {
  ctx.reply(
    'Добро пожаловать! Нажмите кнопку ниже, чтобы открыть кошелек DexSafe.',
    Markup.inlineKeyboard([
      Markup.button.webApp('Открыть кошелек', WEB_APP_URL),
    ])
  );
});

bot.launch();

console.log('Бот запущен...');
