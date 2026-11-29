import BaseModel from './baseModel.js'

class PlanoModel extends BaseModel {
    constructor() {
        super('plano', [
            'id_plano',
            'valor_mensal',
            'nome',
            'efetivo'
        ])
    }

    async listarPaginado(pagina, limite) {
        const [totalResultado] = await this.db.execute(
            'SELECT COUNT(*) AS total FROM plano WHERE efetivo = 1'
        )

        const total = totalResultado[0].total
        const totalPaginas = Math.ceil(total / limite)
        const paginaAtual = totalPaginas === 0
            ? 1
            : Math.min(pagina, totalPaginas)
        const offset = (paginaAtual - 1) * limite

        const [planos] = await this.db.execute(
            `SELECT id_plano, valor_mensal, nome, efetivo
            FROM plano
            WHERE efetivo = 1
            ORDER BY id_plano ASC
            LIMIT ${limite} OFFSET ${offset}`
        )

        return {
            dados: planos,
            pagina: paginaAtual,
            limite,
            total,
            totalPaginas
        }
    }
}

export default PlanoModel
