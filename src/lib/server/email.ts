import nodemailer from "nodemailer";
import { verificationEmailTemplate } from "./emailTemplate";

const transporter = nodemailer.createTransport({
    service: "gmail",
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: process.env.NODEMAILER_USER,
        pass: process.env.NODEMAILER_PASS,
    },
});

export async function sendEmail(to: string, code: string) {
    const mailOptions = {
        from: process.env.NODEMAILER_USER,
        to,
        subject: "코인탐정 인증 코드",
        text: `인증 코드: ${code}`,
        html: verificationEmailTemplate(code),
    };

    return transporter.sendMail(mailOptions);
}
