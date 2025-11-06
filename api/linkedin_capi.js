export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const data = req.body || {};

    const access_token = "AQX9crNHL1kwnm4qJ6yJDm-5pxbjZtP0N-3-vR5K9h-hOK9Y75wDBCbw47kSkWzFiS1_TDS9FyRezez6A6tC_t_D0P1cPDMkfJV_s6RWvqC76I7ralL2U9e9ccohhpvMq6Yr1J6Pye3TVHX8l2XLnC5b6L57BCxlgBVYIFlpSQD3QN85IFAofmGYo2VRK85wxcEEu-cfU1LYk9AVHMttJd8i8tbeWOMVCXZvJUVYo9O_5HNj46CO03FKvYN7UQ0tVBizxq1wQNdnb5EV5wp0zcdUB9eStEj0aLiAvySFUa3yXqxZf1QArptydAJKRFWOLQJtRWkLAy_XwzorE7Mc9wI9Yl5ZzA";
    const partner_id = "8168468"; // Twój LinkedIn Insight Tag ID

    const payload = {
      conversion: {
        conversionAction: "PURCHASE",
        conversionValue: {
          amount: parseFloat(data.value),
          currencyCode: data.currency,
        },
        externalId: data.transaction_id,
        timestamp: new Date().toISOString(),
      },
      user: {
        email: data.email || null,
        ipAddress: req.headers["x-forwarded-for"] || req.socket.remoteAddress,
        userAgent: req.headers["user-agent"],
      },
      insightTagIds: [partner_id],
    };

    const response = await fetch("https://api.linkedin.com/rest/conversionEvents", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${access_token}`,
        "Content-Type": "application/json",
        "LinkedIn-Version": "202402",
      },
      body: JSON.stringify(payload),
    });

    const text = await response.text();
    return res.status(response.status).send(text);
  } catch (err) {
    console.error("LinkedIn API error:", err);
    res.status(500).json({ error: err.message });
  }
}
