export default async function handler(req, res) {
  // tylko POST ma być akceptowany
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const data = req.body || {};

    const access_token = "AQX9crNHL1kwnm4q6yJDm-5pxbjZtP8N-3-vRSK9h-hOKY75w0BCbw47kSkHzFi5l_TDSRyReze6AGtc_t_D0P1cP0WkFV_s6Rw4yC7617rall2U9e9ccohhpwHq6YrJd9Pye3rYHX81zXLnC5b6L578CkLg8VV1F1p5QD3N85lFAofmYo2VRk85kwcEEu-cFUL1LYK9aVHttJd818t8bebMOWCXzVJUVYo9D_5HNj46CO83";
    const partner_id = "8168468"; // Twój LinkedIn Insight Tag ID

    const payload = {
      conversion: {
        conversionAction: "PURCHASE",
        conversionValue: {
          amount: parseFloat(data.value) || 0,
          currencyCode: data.currency || "PLN"
        },
        externalId: data.transaction_id || "test-tx",
        timestamp: new Date().toISOString()
      },
      user: {
        email: data.email || null,
        ipAddress: req.headers["x-forwarded-for"] || req.socket.remoteAddress,
        userAgent: req.headers["user-agent"]
      },
      insightTagIds: [partner_id]
    };

    const response = await fetch("https://api.linkedin.com/rest/conversionEvents", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${access_token}`,
        "Content-Type": "application/json",
        "LinkedIn-Version": "202505"
      },
      body: JSON.stringify(payload)
    });

    const text = await response.text();
    res.status(response.status).send(text);

  } catch (error) {
    console.error("Error in LinkedIn CAPI:", error);
    res.status(500).json({ error: error.message });
  }
}
