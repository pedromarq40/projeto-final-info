import BaseModel from './baseModel.js'

class ExercicioRealizadoModel extends BaseModel {
    constructor() {
        super('ExercicioRealizado', [
            'id_registro',
            'id_exercicio',
            'carga',
            'series',
            'repeticoes',
            'concluido'
        ])
    }
}

export default ExercicioRealizadoModel