// api/send-order-email.js
// Vercel Serverless Function — place this file at /api/send-order-email.js in your project root

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { form, cart, orderNumber, discount, total, promo } = req.body;

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL;

  if (!RESEND_API_KEY || !NOTIFICATION_EMAIL) {
    return res.status(500).json({ error: "Missing environment variables" });
  }

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  const itemsHtml = cart.map(item => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #E5E0D5;font-family:Inter,sans-serif;font-size:14px;color:#1A1A1A">
        ${item.title}
      </td>
      <td style="padding:10px 0;border-bottom:1px solid #E5E0D5;text-align:center;font-family:Inter,sans-serif;font-size:14px;color:#6B6B6B">
        x${item.quantity}
      </td>
      <td style="padding:10px 0;border-bottom:1px solid #E5E0D5;text-align:right;font-family:Inter,sans-serif;font-size:14px;color:#8C7356;font-weight:600">
        $${(item.price * item.quantity).toFixed(2)}
      </td>
    </tr>
  `).join("");

  const orderHtml = (forCustomer) => `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
    <body style="margin:0;padding:0;background:#F9F7F2;font-family:Inter,sans-serif">
      <div style="max-width:580px;margin:0 auto;padding:32px 16px">

        <!-- Header -->
        <div style="text-align:center;padding:28px 0 20px;border-bottom:1px solid #E5E0D5">
          <h1 style="font-family:Georgia,serif;font-size:26px;font-weight:400;color:#1A1A1A;margin:0 0 4px">
            Toras Reb Kalman
          </h1>
          <p style="font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#8C7356;margin:0">
            Stories Told By Reb Kalman Krohn
          </p>
        </div>

        <!-- Body -->
        <div style="background:#fff;border-radius:12px;padding:28px;margin:24px 0;border:1px solid #E5E0D5">
          ${forCustomer ? `
            <h2 style="font-family:Georgia,serif;font-size:22px;font-weight:400;color:#1A1A1A;margin:0 0 6px">
              Your Order is Confirmed! ✓
            </h2>
            <p style="font-size:14px;color:#6B6B6B;margin:0 0 20px;line-height:1.6">
              Thank you, ${form.firstName}! We've received your order and will ship it within 1–2 business days.
            </p>
          ` : `
            <h2 style="font-family:Georgia,serif;font-size:22px;font-weight:400;color:#1A1A1A;margin:0 0 6px">
              New Order Received
            </h2>
            <p style="font-size:14px;color:#6B6B6B;margin:0 0 20px">
              Order <strong>${orderNumber}</strong> has been placed.
            </p>
          `}

          <!-- Order number -->
          <div style="background:#F9F7F2;border-radius:8px;padding:12px 16px;margin-bottom:20px;display:inline-block">
            <span style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#9B9B9B">Order Number</span>
            <p style="font-family:Georgia,serif;font-size:20px;color:#8C7356;margin:2px 0 0;font-weight:500">${orderNumber}</p>
          </div>

          <!-- Items -->
          <table style="width:100%;border-collapse:collapse;margin-bottom:16px">
            <thead>
              <tr>
                <th style="text-align:left;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#9B9B9B;padding-bottom:8px;border-bottom:2px solid #E5E0D5">Item</th>
                <th style="text-align:center;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#9B9B9B;padding-bottom:8px;border-bottom:2px solid #E5E0D5">Qty</th>
                <th style="text-align:right;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#9B9B9B;padding-bottom:8px;border-bottom:2px solid #E5E0D5">Price</th>
              </tr>
            </thead>
            <tbody>${itemsHtml}</tbody>
          </table>

          <!-- Totals -->
          <div style="text-align:right;padding-top:8px">
            <p style="font-size:13px;color:#6B6B6B;margin:4px 0">Subtotal: $${subtotal.toFixed(2)}</p>
            ${discount > 0 ? `<p style="font-size:13px;color:#8C7356;margin:4px 0">Discount${promo ? ` (${promo})` : ""}: −$${discount.toFixed(2)}</p>` : ""}
            <p style="font-family:Georgia,serif;font-size:20px;color:#1A1A1A;margin:8px 0 0;font-weight:500">
              Total: $${total.toFixed(2)}
            </p>
          </div>
        </div>

        <!-- Ship To -->
        <div style="background:#fff;border-radius:12px;padding:24px 28px;margin-bottom:24px;border:1px solid #E5E0D5">
          <h3 style="font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#9B9B9B;margin:0 0 12px">
            ${forCustomer ? "Shipping To" : "Ship To"}
          </h3>
          <p style="font-size:14px;color:#1A1A1A;margin:0 0 4px;font-weight:500">${form.firstName} ${form.lastName}</p>
          <p style="font-size:14px;color:#6B6B6B;margin:0 0 2px">${form.address}</p>
          <p style="font-size:14px;color:#6B6B6B;margin:0 0 2px">${form.city}, ${form.state} ${form.zip}</p>
          ${form.phone ? `<p style="font-size:14px;color:#6B6B6B;margin:6px 0 0">📞 ${form.phone}</p>` : ""}
          ${!forCustomer && form.email ? `<p style="font-size:14px;color:#6B6B6B;margin:2px 0 0">✉️ ${form.email}</p>` : ""}
        </div>

        <!-- Footer -->
        <div style="text-align:center;padding-top:8px">
          <p style="font-size:12px;color:#9B9B9B;margin:0">
            ${forCustomer
              ? "Questions? Reply to this email and we'll be happy to help."
              : "This is an automated order notification from your store."}
          </p>
          <p style="font-size:11px;color:#C5BDB0;margin:8px 0 0">Toras Reb Kalman · Stories Told By Reb Kalman Krohn</p>
        </div>

      </div>
    </body>
    </html>
  `;

  const sendEmail = async (to, subject, html) => {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Toras Reb Kalman <onboarding@resend.dev>",
        to: [to],
        subject,
        html,
      }),
    });
    return response.ok;
  };

  try {
    // Always notify the store owner
    await sendEmail(
      NOTIFICATION_EMAIL,
      `New Order ${orderNumber} — $${total.toFixed(2)}`,
      orderHtml(false)
    );

    // Send confirmation to customer only if they provided an email
    if (form.email && form.email.trim()) {
      await sendEmail(
        form.email.trim(),
        `Your Order Confirmation — ${orderNumber}`,
        orderHtml(true)
      );
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Email error:", err);
    return res.status(500).json({ error: "Failed to send email" });
  }
}
