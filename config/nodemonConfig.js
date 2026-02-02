import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user:'raviroa25@gmail.com',
    pass: 'jgdq rzpu yows ptnk',
  },
});

export default transporter;