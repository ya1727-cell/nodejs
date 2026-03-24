import nodemailer from "nodemailer";
import { template } from "./emailTemplate.js";
import jwt from "jsonwebtoken"
export default  async function sendEmail(email) {
const transporter = nodemailer.createTransport({
  service: "gmail",
  secure: false,
  auth: {
    user: "benisuefitp@gmail.com",
    pass: "fbfp tari evvd odog",
  },
});

let emailToken = jwt.sign(email, "myEmail")
  const info = await transporter.sendMail({
    from: '"Hello and welcome"',
    to: email,
    subject: "Hello and welcome",
    text: "Welcome to our application! We're glad to have you on board.", 
    html: template(emailToken), 
  });

  console.log("Message sent:", info.messageId);
}