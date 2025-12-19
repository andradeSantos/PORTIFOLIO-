const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;
const EMAIL_USER = 'botmail@nexuzz.com.br';
const EMAIL_PASS = 'Nexuzbot#7';
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Servidor rodando!');
});
app.post('/send-email', async (req, res) => {
  const { to, subject, text } = req.body;

  try {


    const transporter = nodemailer.createTransport({
      host:'smtp.titan.email',
      port: 587,
      service: 'Email',
      secure: false,
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Formulário da Plataforma" <${EMAIL_USER}>`,
      to,
      subject,
      text,
    });

    res.status(200).json({ message: 'E-mail enviado com sucesso!' });
  } catch (error) {
    console.error('Erro ao enviar e-mail:', error);
    res.status(500).json({ message: 'Erro ao enviar e-mail.', error });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});