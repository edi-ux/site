const express = require("express");
const cors = require("cors");

const {
    Client,
    GatewayIntentBits,
    EmbedBuilder
} = require("discord.js");

require("dotenv").config();


const app = express();


// =========================================
// EXPRESS
// =========================================

app.use(cors());

app.use(express.json());

app.use(express.static(__dirname));


// =========================================
// DISCORD BOT
// =========================================

const client = new Client({

    intents: [
        GatewayIntentBits.Guilds
    ]

});


// Canalul în care se trimit logurile
const LOG_CHANNEL_ID =
    "1538067745797574737";


// =========================================
// BOT READY
// =========================================

client.once("clientReady", () => {

    console.log(
        `Bot conectat ca ${client.user.tag}`
    );

});


// =========================================
// CONFIRMARE ÎNTÂLNIRE
// =========================================

app.post(
    "/api/confirm-meeting",
    async (req, res) => {

        try {

            const {
                activity,
                date,
                time
            } = req.body;


            // Verificăm datele

            if (
                !activity ||
                !date ||
                !time
            ) {

                return res.status(400).json({

                    success: false,

                    error:
                        "Lipsesc datele întâlnirii."

                });

            }


            // Căutăm canalul Discord

            const channel =
                await client.channels.fetch(
                    LOG_CHANNEL_ID
                );


            if (!channel) {

                throw new Error(
                    "Canalul Discord nu a fost găsit."
                );

            }


            // =========================================
            // EMBED DISCORD
            // =========================================

            const embed =
                new EmbedBuilder()

                    .setTitle(
                        "💕 Întâlnire confirmată"
                    )

                    .setDescription(
                        "A fost confirmată o nouă întâlnire de pe site."
                    )

                    .addFields(

                        {
                            name: "🎀 Ce facem?",
                            value: activity,
                            inline: false
                        },

                        {
                            name: "📅 Data",
                            value: date,
                            inline: true
                        },

                        {
                            name: "🕐 Ora",
                            value: time,
                            inline: true
                        }

                    )

                    .setTimestamp()

                    .setFooter({
                        text: "Date site"
                    });


            // Trimitem mesajul

            await channel.send({

                embeds: [
                    embed
                ]

            });


            console.log(
                `Întâlnire nouă: ${activity} | ${date} | ${time}`
            );


            // Răspundem site-ului

            res.json({

                success: true

            });


        } catch (error) {

            console.error(
                "Eroare la trimiterea logului:",
                error
            );


            res.status(500).json({

                success: false,

                error:
                    "Nu s-a putut trimite logul pe Discord."

            });

        }

    }
);


// =========================================
// SERVER
// =========================================

const PORT = 3000;


app.listen(
    PORT,
    () => {

        console.log(
            `Server pornit pe http://localhost:${PORT}`
        );

    }
);


// =========================================
// LOGIN BOT
// =========================================

client.login(
    process.env.DISCORD_TOKEN
);