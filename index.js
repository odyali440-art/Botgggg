const bedrock = require("bedrock-protocol");

function startBot() {
  const bot = bedrock.createClient({
    host: "MSuperCraft.aternos.me",
    port: 31849,
    username: "Bot"
  });

  bot.on("join", () => {
    console.log("Bot Joined!");
  });

  bot.on("disconnect", () => {
    console.log("Disconnected... Reconnecting");
    setTimeout(startBot, 5000);
  });

  bot.on("error", console.log);
}

startBot();