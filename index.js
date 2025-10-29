const { config } = require("dotenv");
const { Telegraf } = require("telegraf")
const { join } = require("path");
const fs = require("fs");

config({ quiet: true });

const bot = new Telegraf(process.env.TELEGRAM_SECRET_KEY);

function loadFileText() {
    let filepath = join(__dirname, "reminders.txt");
    let content = fs.readFileSync(filepath, "utf-8");
    return content;
}

function loadReminders() {
    let content = loadFileText();
    return content.split('\n');
}

bot.hears("id", (ctx) => ctx.reply(ctx.from.id));

bot.command("reminders", async (ctx) => {
    let reminders = loadReminders()
    for (let reminder of reminders) {
        await ctx.reply(reminder, {reply_markup: {
            inline_keyboard: [
                [
                    {
                        text: "Done",
                        callback_data: "do_do_do"
                    },
                    {
                        text: "Remove",
                        callback_data: "do_do_do"
                    }
                ]
            ]
        }});
    }
})

bot.launch();
