import BaseController from './baseController.js'
import PlanoModel from '../models/planoModel.js'

class PlanoController extends BaseController {
    static {
        this.definirModel(new PlanoModel())
    }

    static async listar(req, res) {
        const paginaInformada = req.query.pagina !== undefined
        const limiteInformado = req.query.limite !== undefined

        if (!paginaInformada && !limiteInformado) {
            return BaseController.listarTodos.call(this, req, res)
        }

        let pagina = Number.parseInt(req.query.pagina, 10)
        if (Number.isNaN(pagina) || pagina < 1) pagina = 1

        let limite = Number.parseInt(req.query.limite, 10)
        if (Number.isNaN(limite) || limite < 1) limite = 10
        else if (limite > 100) limite = 100

        try {
            const resultado = await this.model.listarPaginado(pagina, limite)
            res.json(resultado)
        } catch (err) {
            res.status(500).json({ error: err.message })
        }
    }

    static async atualizar(req, res) {
        try {
            const resultado = await this.model.atualizar(
                req.body,
                { id_plano: req.params.id }
            )

            res.json({
                message: 'Registro atualizado com sucesso',
                linhasAlteradas: resultado.affectedRows
            })

        } catch (err) {
            res.status(500).json({ error: err.message })
        }

    }

    static async deletar(req, res) {
        try {
            const resultado = await this.model.atualizar(
                { efetivo: false },
                { id_plano: parseInt(req.params.id) }
            )

            res.json({
                message: 'Plano desativado com sucesso',
                linhasAlteradas: resultado.affectedRows
            })

        } catch (err) {
            res.status(500).json({ error: err.message })
        }
    }
}

export default PlanoController
