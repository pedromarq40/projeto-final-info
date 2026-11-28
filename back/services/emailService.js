import nodemailer from 'nodemailer'

const port = Number(process.env.SMTP_PORT || 587)
const remetente = process.env.SMTP_FROM || process.env.SMTP_USER

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: process.env.SMTP_USER && process.env.SMTP_PASSWORD
        ? {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD
        }
        : undefined,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000
})

export async function enviarSenhaTemporaria(email, senha) {
    if (!process.env.SMTP_HOST || !remetente) {
        throw new Error('Configuração SMTP ausente.')
    }

    await transporter.sendMail({
        from: remetente,
        to: email,
        subject: 'Redefinição de senha - PULSOFIT',
        text: `Sua senha foi redefinida. Use esta senha temporária para acessar sua conta: ${senha}\n\nAltere-a após entrar na sua conta.`
    })
}
