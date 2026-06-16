

const path = require('path');

function enviaMensaje(mensaje) {
  const { Telegraf } = require('telegraf');
  require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

  const chatToken = process.env.BOT_TOKEN;
  const chatId = process.env.CHATID;

  if (!chatToken) {
    throw new Error('BOT_TOKEN is not defined. Check src/.env');
  }

  const app = new Telegraf(chatToken);

  return app.telegram.sendMessage(chatId, mensaje);
}

// enviaMensaje("Pruebas de cambio de servidor desde nueva app.");

module.exports.enviaMensaje = enviaMensaje;