import jwt from 'jsonwebtoken'
import { randomBytes } from 'node:crypto'
import bcrypt from 'bcrypt'
import db from '../sql/db.js'
import { enviarSenhaTemporaria } from '../services/emailService.js'

const JWT_SECRET = process.env.JWT
const COOKIE_NAME = process.env.COOKIE

const TABELAS_USUARIOS = ['aluno', 'professor', 'admin']
const RESPOSTA_GENERICA = {
    message: 'Se o e-mail estiver cadastrado, você receberá uma senha temporária.'
}

export default async function forgotPassword(req, res) {
    const email = typeof req.body?.email === 'string'
        ? req.body.email.trim().toLowerCase()
        : ''

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'Informe um e-mail válido.' })
    }

    let connection
    let transacaoIniciada = false

    try {
        connection = await db.getConnection()
        await connection.beginTransaction()
        transacaoIniciada = true

        const usuarios = []
        for (const tabela of TABELAS_USUARIOS) {
            const [linhas] = await connection.execute(
                `SELECT CPF FROM ${tabela} WHERE email = ? FOR UPDATE`,
                [email]
            )
            usuarios.push(...linhas.map(({ CPF }) => ({ tabela, CPF })))
        }

        if (usuarios.length === 0) {
            await connection.rollback()
            transacaoIniciada = false
            return res.json(RESPOSTA_GENERICA)
        }

        const senhaTemporaria = randomBytes(18).toString('base64url')
        const senhaHash = await bcrypt.hash(senhaTemporaria, 10)

        for (const usuario of usuarios) {
            await connection.execute(
                `UPDATE ${usuario.tabela} SET senha = ? WHERE CPF = ?`,
                [senhaHash, usuario.CPF]
            )
        }

        try {
            await enviarSenhaTemporaria(email, senhaTemporaria)
        } catch (error) {
            await connection.rollback()
            transacaoIniciada = false
            console.error('Falha ao enviar e-mail de redefinição de senha:', error)
            return res.json(RESPOSTA_GENERICA)
        }

        await connection.commit()
        transacaoIniciada = false
        return res.json(RESPOSTA_GENERICA)
    } catch (error) {
        if (transacaoIniciada) {
            await connection.rollback()
        }
        console.error('Falha ao redefinir senha:', error)
        return res.status(500).json({
            error: 'Não foi possível processar a solicitação. Tente novamente.'
        })
    } finally {
        connection?.release()
    }
}

function getUserFromCookie(req) {
  const token = req.cookies && req.cookies[COOKIE_NAME]
  if (!token) return null

  try {
    return jwt.verify(token, JWT_SECRET)
  } catch (err) {
    return null
  }
}

export function auth(req, res, next) {
  const user = getUserFromCookie(req)

  if (!user) {
    return res.status(401).json({ message: "Não autenticado." })
  }

  req.user = user
  next()
}

export function adminAuth(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({
      message: 'Acesso permitido somente para administradores.'
    })
  }

  next()
}

export function inverseAuth(req, res, next) {
  const user = getUserFromCookie(req)

  if (user) {
    return res.status(403).json({ message: "Você já está autenticado." })
  }

  next()
}
