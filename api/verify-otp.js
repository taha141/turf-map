const otpStore = global.otpStore || (global.otpStore = {});

export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { email, otp } = req.body;

  const record = otpStore[email];

  if (!record) {
    return res.json({ success: false, message: "OTP expired" });
  }

  if (Date.now() > record.expiresAt) {
    delete otpStore[email];
    return res.json({ success: false, message: "OTP expired" });
  }

  if (String(record.otp) === String(otp)) {
    delete otpStore[email];
    return res.json({ success: true, message: "Login success" });
  }

  return res.json({ success: false, message: "Invalid OTP" });
}