import BaseModel from './baseModel.js'

const colunasConfiguracao = {
    diasAtrasoBloqueio: 'dias_atraso_bloqueio'
}

class ConfiguracaoModel extends BaseModel {
    constructor() {
        super('configuracao', ['id', 'dias_atraso_bloqueio'])
    }

    async obterConfiguracoes() {
        const [resultado] = await this.db.execute(
            'SELECT dias_atraso_bloqueio FROM configuracao WHERE id = 1'
        )

        if (resultado.length === 0) {
            throw new Error('Configuração de atraso não encontrada')
        }

        return {
            diasAtrasoBloqueio: resultado[0].dias_atraso_bloqueio
        }
    }

    async atualizarConfiguracoes(configuracoes) {
        const entradas = Object.entries(configuracoes)
        if (entradas.length === 0) {
            throw new Error('Informe ao menos uma configuração')
        }

        const atualizacoes = entradas.map(([chave, valor]) => {
            if (!Object.hasOwn(colunasConfiguracao, chave)) {
                throw new Error(`Configuração desconhecida: ${chave}`)
            }
            const coluna = colunasConfiguracao[chave]
            return { coluna, valor }
        })

        const campos = atualizacoes
            .map(({ coluna }) => `${coluna} = ?`)
            .join(', ')
        const valores = atualizacoes.map(({ valor }) => valor)

        await this.db.execute(
            `UPDATE configuracao SET ${campos} WHERE id = 1`,
            valores
        )
    }
}

export default ConfiguracaoModel
