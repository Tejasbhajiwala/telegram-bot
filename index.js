const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const token = process.env.BOT_TOKEN;

app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});

app.post("/", async (req, res) => {
  try {

    console.log("Update received");

    const message = req.body.message;

    if (message && !message.from.is_bot) {

      const chatId = message.chat.id;
      const text = message.text || "";

      await axios.post(
        `https://api.telegram.org/bot${token}/sendMessage`,
        {
          chat_id: chatId,
          text: `Reply: ${text}`
        }
      );
    }

    res.status(200).send("OK");

  } catch (err) {
    console.error("Error:", err.message);
    res.status(200).send("OK");
  }
});

app.get("/", (req, res) => {
  res.send("Bot is running 🚀");
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});

