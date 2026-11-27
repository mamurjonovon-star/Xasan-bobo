// Vercel serverless funksiya: buyurtmani Telegram botga yuboradi.
// BOT_TOKEN va CHAT_ID Vercel'da Environment Variables sifatida qo'yiladi.

function esc(text) {
    return String(text ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

module.exports = async function handler(req, res) {

    if (req.method !== "POST") {
        return res.status(405).json({ ok: false, error: "Method not allowed" });
    }

    const { BOT_TOKEN, CHAT_ID } = process.env;

    if (!BOT_TOKEN || !CHAT_ID) {
        return res.status(500).json({ ok: false, error: "Server sozlanmagan" });
    }

    const { name, phone, type, address, comment, items, total } = req.body || {};

    if (!name || !phone || !Array.isArray(items) || items.length === 0 || items.length > 60) {
        return res.status(400).json({ ok: false, error: "Ma'lumot to'liq emas" });
    }

    const lines = items.map((item, i) => {
        return `${i + 1}. ${esc(item.nomi)} × ${Number(item.soni) || 1}`;
    });

    const text =
        `🔥 <b>Yangi buyurtma!</b>\n\n` +
        `👤 <b>Ism:</b> ${esc(name).slice(0, 100)}\n` +
        `📞 <b>Telefon:</b> ${esc(phone).slice(0, 30)}\n` +
        `🚚 <b>Turi:</b> ${type === "pickup" ? "Olib ketadi" : "Yetkazib berish"}\n` +
        (type !== "pickup" ? `📍 <b>Manzil:</b> ${esc(address).slice(0, 200)}\n` : "") +
        `\n🍽 <b>Taomlar:</b>\n${lines.join("\n")}\n\n` +
        `💰 <b>Jami:</b> ${esc(total)}\n` +
        (comment ? `\n💬 <b>Izoh:</b> ${esc(comment).slice(0, 300)}` : "");

    try {

        const tg = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text,
                parse_mode: "HTML"
            })
        });

        if (!tg.ok) {
            return res.status(502).json({ ok: false, error: "Telegram xatosi" });
        }

        return res.status(200).json({ ok: true });

    } catch (err) {
        return res.status(500).json({ ok: false, error: "Server xatosi" });
    }
}
