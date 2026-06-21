// Confirmation email via Resend. No-ops gracefully if RESEND_API_KEY is unset,
// so signups never fail just because email isn't configured.
export async function sendConfirmation(to: string, name: string): Promise<{ sent: boolean }> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { sent: false };
  const from = process.env.RESEND_FROM || "Momentum <onboarding@resend.dev>";
  const first = name.split(" ")[0] || "there";

  const html = `
  <div style="background:#08090a;padding:32px;font-family:Helvetica,Arial,sans-serif">
    <div style="max-width:520px;margin:0 auto;background:#111315;border:1px solid #23262a;border-radius:18px;padding:28px">
      <div style="font-weight:900;font-size:22px;letter-spacing:-0.02em;color:#f5f6f4">MO<span style="color:#c6f833">/</span>MENTUM</div>
      <h1 style="color:#f5f6f4;font-size:22px;margin:18px 0 10px">You're on the beta list, ${first} 🎉</h1>
      <p style="color:#b9bcb6;font-size:15px;line-height:1.6;margin:0">
        Thank you for joining the Momentum beta waitlist. You'll be among the first users to experience Momentum
        and help shape the future of productivity.
      </p>
      <p style="color:#9a9ca0;font-size:13px;margin-top:20px">We'll email you the moment your access is ready.</p>
    </div>
  </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ from, to, subject: "Welcome to Momentum Beta", html }),
    });
    return { sent: res.ok };
  } catch {
    return { sent: false };
  }
}
