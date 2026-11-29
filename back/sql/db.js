import 'dotenv/config'
import mysql from 'mysql2/promise'
import { readFile } from 'node:fs/promises'

const HOST = process.env.DB_HOST
const USER = process.env.DB_USER
const PASSWORD = process.env.DB_PASSWORD
const DATABASE = process.env.DB_NAME

const db = mysql.createPool({
    host: HOST,
    user: USER,
    password: PASSWORD,
    database: DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    multipleStatements: true 
})

const [tabelas] = await db.query(`
    SELECT COUNT(*) AS total
    FROM information_schema.tables
    WHERE table_schema = DATABASE()
    AND LOWER(table_name) IN (
        'admin', 'aluno', 'professor', 'plano',
        'exercicio', 'fichadetreino', 'registrodetreino',
        'exercicioficha', 'exerciciorealizado',
        'mensalidade', 'assinatura'
    )
`)

const primeiraInstalacao = Number(tabelas[0].total) === 0

const query = await readFile('sql/script_criacao.sql', 'utf-8')
await db.query(query)

if (primeiraInstalacao) {
    const povoamento = await readFile('sql/script_povoamento.sql', 'utf-8')
    await db.query(povoamento)
}

export default db