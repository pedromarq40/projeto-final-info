import ConfiguracaoModel from '../models/configuracaoModel.js'
import MensalidadeModel from '../models/mensalidadeModel.js'

const configuracaoModel = new ConfiguracaoModel()
const mensalidadeModel = new MensalidadeModel()

export async function possuiMensalidadeVencidaAcimaDaTolerancia(CPF) {
    const configuracoes = await configuracaoModel.obterConfiguracoes()

    return mensalidadeModel.possuiMensalidadeVencidaAcimaDe(
        CPF,
        configuracoes.diasAtrasoBloqueio
    )
}
