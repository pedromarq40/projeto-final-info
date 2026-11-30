import { possuiMensalidadeVencidaAcimaDaTolerancia } from '../services/regraRegistroTreino.js'

export async function mensalidadeEmDia(req, res, next) {
    if (req.user?.role !== 'aluno') {
        return next()
    }

    try {
        const possuiAtrasoBloqueante =
            await possuiMensalidadeVencidaAcimaDaTolerancia(req.user.id)

        if (possuiAtrasoBloqueante) {
            return res.status(403).json({
                error: 'Você possui mensalidade vencida além do prazo permitido. Regularize seu pagamento para registrar treinos.'
            })
        }

        return next()
    } catch (err) {
        return res.status(500).json({ error: err.message })
    }
}
