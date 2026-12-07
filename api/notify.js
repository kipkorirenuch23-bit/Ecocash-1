module.exports = async (req, res) => {
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            error: "Method not allowed"
        });
    }

    try {
        const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
        const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

        if (!BOT_TOKEN || !CHAT_ID) {
            return res.status(500).json({
                success: false,
                error: "Telegram configuration missing"
            });
        }

        const { event } = req.body || {};

        const allowedEvents = [
            "registration_started",
            "registration_completed",
            "support_requested"
        ];

        if (!allowedEvents.includes(event)) {
            return res.status(400).json({
                success: false,
                error: "Invalid notification event"
            });
        }

        const messages = {
            registration_started: "A SmartCash registration was started.",
            registration_completed: "A SmartCash registration was completed.",
            support_requested: "A SmartCash support request was submitted."
        };

        const telegramResponse = await fetch(
            `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    chat_id: CHAT_ID,
                    text: "🔔 SMARTCASH NOTIFICATION\n\n" +
                          messages[event]
                })
            }
        );

        const result = await telegramResponse.json();

        if (!telegramResponse.ok || !result.ok) {
            return res.status(502).json({
                success: false,
                error: "Telegram notification failed"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Notification sent"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            error: "Internal server error"
        });
    }
};
