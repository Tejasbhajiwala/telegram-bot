const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const token = process.env.BOT_TOKEN;
const TELEGRAM_API = `https://api.telegram.org/bot${token}`;

app.post("/", async (req, res) => {
  try {
    const message = req.body.message;

    if (message && !message.from.is_bot) {
      const chatId = message.chat.id;
      const text = message.text || "";

      await axios.post(`${TELEGRAM_API}/sendMessage`, {
        chat_id: chatId,
        text: `Reply: ${text}`
      });
    }

    res.sendStatus(200);
  } catch (err) {
    res.sendStatus(200);
  }
});

app.get("/", (req, res) => {
  res.send("Bot is running 🚀");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT);
