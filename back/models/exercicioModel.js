import BaseModel from './baseModel.js'

class ExercicioModel extends BaseModel {
    constructor() {
        super('exercicio', [
            'id_exercicio',
            'nome',
            'video'
        ])
    }

    async listarPaginado(pagina, limite, nome) {
        let filtroNome = ''
        let parametrosCount = []
        let parametrosConsulta = []

        if (nome) {
            filtroNome = ' WHERE nome LIKE ?'
            parametrosCount = [`%${nome}%`]
            parametrosConsulta = [`%${nome}%`]
        } else {
            filtroNome = ''
            parametrosCount = []
            parametrosConsulta = []
        }

        const [totalResultado] = await this.db.execute(
            `SELECT COUNT(*) AS total FROM exercicio${filtroNome}`,
            parametrosCount
        )

        const total = totalResultado[0].total
        const totalPaginas = Math.ceil(total / limite)
        const paginaAtual = totalPaginas === 0
            ? 1
            : Math.min(pagina, totalPaginas)
        const offset = (paginaAtual - 1) * limite

        const [exercicios] = await this.db.execute(
            `SELECT id_exercicio, nome, video
            FROM exercicio${filtroNome}
            ORDER BY id_exercicio ASC
            LIMIT ${limite} OFFSET ${offset}`,
            parametrosConsulta
        )

        return {
            dados: exercicios,
            pagina: paginaAtual,
            limite,
            total,
            totalPaginas
            }
        }


}

export default ExercicioModel
