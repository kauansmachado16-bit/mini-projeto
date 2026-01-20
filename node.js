const express = require('express');
const nodemailer = require('nodemailer');
const app = express();
app.use(express.json());

app.post('/send', async (req,res)=>{
  const {nome,email,mensagem} = req.body;
  let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: 'SEU_EMAIL@gmail.com', pass: 'SUA_SENHA' }
  });
  await transporter.sendMail({
    from: email,
    to: 'SEU_EMAIL@gmail.com',
    subject: `Mensagem de ${nome}`,
    text: mensagem
  });
  res.send({ok:true});
});

app.listen(3000);