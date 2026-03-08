const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport(
    {
        secure: true,
        host: 'smtp.gmail.com',
        port: 465,
        auth: {
            user: 'dakshkothari77@gmail.com',
            pass: 'havd hpyv vnbc vgdr'
        }
    }
)
function sendMail(to, subject, text) {
    transporter.sendMail({
        to:to,
        subject:subject,
        html:text
    })
    console.log('Email sent successfully');
}

sendMail('rajkothari4u@gmail.com', 'Test mail from daksh.com', 'hello rajesh kumar, <div style="color:blue;font-size:20px;">This is a test email from daksh.com')
sendMail('dakshkothari77@gmail.com', 'Test mail from daksh.com', 'hello rajesh kumar, <div style="color:blue;font-size:20px;">This is a test email from daksh.com')