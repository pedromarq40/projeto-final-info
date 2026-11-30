import BaseModel from './baseModel.js'
import bcrypt from 'bcrypt'

class AlunoModel extends BaseModel {
    constructor() {
        super('aluno', [
            'CPF',
            'altura',
            'peso',
            'problemas_saude',
            'email',
            'nome_completo',
            'telefone',
            'data_criacao',
            'senha'
        ])
        
    }

    async login(email, senha) {
        try {
            const [aluno] = await this.db.execute(
                "SELECT * FROM aluno WHERE email = ?", [email]
            )
            if (aluno.length === 0) {
                return null
            }

            const senhaValida = await bcrypt.compare(senha, aluno[0].senha)
            if (senhaValida) {
                return aluno[0]
            } else {
                return null
            }
        }catch(err) {
            throw new Error(`Erro ao realizar login: ${err.message}, ERRO NO ALUNOMODEL`)
        }
    }

    async hashPassword(senha){
        const senhaHash = await bcrypt.hash(senha, 10);
        return senhaHash
    }

    async deletarComDependencias(CPF) {

        try {
        
            const [alunos] = await this.db.execute(
                'SELECT CPF FROM aluno WHERE CPF = ?',
                [CPF]
            )
            if (alunos.length === 0) {
                await this.db.rollback()
                return { affectedRows: 0 }
            }

            const [fichas] = await this.db.execute(
                'SELECT id_ficha FROM FichaDeTreino WHERE CPF = ?',
                [CPF]
            )
            const idsFichas = fichas.map(({ id_ficha }) => id_ficha)

            if (idsFichas.length > 0) {
                const placeholders = idsFichas.map(() => '?').join(', ')
                await this.db.execute(
                    `DELETE FROM ExercicioFicha WHERE id_ficha IN (${placeholders})`,
                    idsFichas
                )
                await this.db.execute(
                    `DELETE FROM RegistroDeTreino WHERE id_ficha IN (${placeholders})`,
                    idsFichas
                )
                await this.db.execute(
                    `DELETE FROM FichaDeTreino WHERE id_ficha IN (${placeholders})`,
                    idsFichas
                )
            }

            await this.db.execute(
                'DELETE FROM assinatura WHERE CPF = ?',
                [CPF]
            )
            const [resultado] = await this.db.execute(
                'DELETE FROM aluno WHERE CPF = ?',
                [CPF]
            )

            await this.db.commit()
            return resultado
        } catch (err) {
            await this.db.rollback()
            throw new Error(`Erro ao excluir aluno: ${err.message}`)
        } finally {
            this.db.release()
        }
    }

    async atualizarDados(CPF, dados) {
    const camposPermitidos = [
        'nome_completo',
        'email',
        'telefone',
        'altura',
        'peso',
        'problemas_saude'
    ]

    const dadosFiltrados = {}

    for (const campo of camposPermitidos) {
        if (dados[campo] !== undefined) {
            dadosFiltrados[campo] = dados[campo]
        }
    }

    if (Object.keys(dadosFiltrados).length === 0) {
        throw new Error('Nenhum dado válido foi enviado')
    }

    return await this.atualizar(dadosFiltrados, { CPF })
}
async alterarSenha(CPF, senhaAtual, novaSenha) {
    const [alunos] = await this.db.execute(
        'SELECT senha FROM aluno WHERE CPF = ?',
        [CPF]
    )

    if (alunos.length === 0) {
        throw new Error('Aluno não encontrado')
    }

    const senhaValida = await bcrypt.compare(senhaAtual, alunos[0].senha)

    if (!senhaValida) {
        throw new Error('Senha atual incorreta')
    }

    const senhaHash = await this.hashPassword(novaSenha)

    return await this.db.execute(
        'UPDATE aluno SET senha = ? WHERE CPF = ?',
        [senhaHash, CPF]
    )
}
}

export default AlunoModel
