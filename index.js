const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle
} = require('discord.js');

const express = require('express');
const app = express();

// 🌐 Keep-alive server (useful for some hosts)
app.get('/', (req, res) => {
  res.send('Bot is running!');
});
app.listen(3000, () => {
  console.log('Web server started');
});

// 🤖 Discord Client
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

// 💬 Command handler
client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content === '!download') {

    const embed = new EmbedBuilder()
      .setTitle('Garena Free Fire')
      .setDescription('**Free Fire v7a XAPK – Best For All Panels**')
      .addFields(
        { name: '✅ Features', value: 'No Blacklist\nNo Crash\nNo Freeze' },
        { name: 'ℹ Information', value: '348 MB\nARM v7a Split Config' }
      )
      .setColor(0xff0000)
      .setFooter({ text: 'Developed By Garena Free Fire' });

    const button = new ButtonBuilder()
      .setLabel('⬇ Download Now')
      .setStyle(ButtonStyle.Link)
      .setURL('https://YOUR_DOWNLOAD_LINK_HERE'); // 🔗 change this

    const row = new ActionRowBuilder().addComponents(button);

    await message.channel.send({
      embeds: [embed],
      components: [row]
    });
  }
});

// 🔐 Login (TOKEN env variable)
client.login(process.env.TOKEN);
