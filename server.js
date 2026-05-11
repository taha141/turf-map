require("dotenv").config();

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const otpStore = {};

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// if (!req.body || !req.body.email) {
//   return res.status(400).json({
//     success: false,
//     message: "Email missing",
//   });
// }

app.post("/send-otp", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email missing",
      });
    }

    const otp = Math.floor(
      100000 + Math.random() * 900000
    );

    otpStore[email] = {
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000,
    };

    await transporter.sendMail({
      from: `"Turf Map" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Turf Map Login Code",

      html: `
      <div style="font-family: Arial, sans-serif; background:#0b0b0b; padding:30px; border-radius:14px; color:#fff; max-width:500px;      margin:auto;">

        <h2 style="color:#00ff99; text-align:center;">
          Turf Map Verification
        </h2>

        <p style="text-align:center; color:#aaa; font-size:14px;">
         Use this OTP to continue login
        </p>

        <div style="
          margin:25px auto;
          font-size:34px;
          letter-spacing:10px;
          font-weight:900;
          color:#00ff99;
          background:#1a1a1a;
          padding:18px;
          text-align:center;
          border-radius:12px;
          width:fit-content;
        ">
          ${otp}
        </div>

        <p style="text-align:center; color:#777; font-size:13px;">
          This OTP is valid for <b>5 minutes</b>
        </p>

        <hr style="border:0; border-top:1px solid #222; margin:20px 0;" />

        <p style="text-align:center; font-size:12px; color:#555;">
          If you didn’t request this, ignore this email.
        </p>

      </div>
      `,
    });

    res.json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to send OTP",
    });
  }
});

app.post("/verify-otp", (req, res) => {
  try {
    console.log("VERIFY HIT:", req.body);

    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.json({
        success: false,
        message: "Missing data",
      });
    }

    const record = otpStore[email];

    if (!record) {
      return res.json({
        success: false,
        message: "OTP not found or expired",
      });
    }

    if (Date.now() > record.expiresAt) {
      delete otpStore[email];

      return res.json({
        success: false,
        message: "OTP expired",
      });
    }

    if (String(record.otp) === String(otp)) {
      delete otpStore[email];

      return res.json({
        success: true,
        message: "Login success",
      });
    }

    return res.json({
      success: false,
      message: "Invalid OTP",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server crashed",
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});