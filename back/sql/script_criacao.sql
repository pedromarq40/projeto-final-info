/* create database if not exists pulsofit;

 use pulsofit; */
CREATE TABLE IF NOT EXISTS professor(
    CPF VARCHAR(11) PRIMARY KEY,
    email VARCHAR(35) NOT NULL UNIQUE,
    nome_completo VARCHAR(40) NOT NULL,
    telefone VARCHAR(11) NOT NULL,
    data_criacao DATE NOT NULL DEFAULT (NOW()),
    senha VARCHAR(255) NOT NULL,
    especializacao VARCHAR(20) NOT NULL
);
CREATE TABLE IF NOT EXISTS aluno(
    CPF VARCHAR(11) PRIMARY KEY,
    altura DECIMAL(5, 2) NOT NULL CHECK (altura > 0),
    peso DECIMAL(5, 2) NOT NULL CHECK (peso > 0),
    problemas_saude VARCHAR(50),
    email VARCHAR(35) NOT NULL UNIQUE,
    nome_completo VARCHAR(40) NOT NULL,
    telefone VARCHAR(11) NOT NULL,
    data_criacao DATE NOT NULL DEFAULT (NOW()),
    senha VARCHAR(255) NOT NULL
);
CREATE TABLE IF NOT EXISTS admin(
    CPF VARCHAR(11) PRIMARY KEY,
    nome_completo VARCHAR(40) NOT NULL,
    email VARCHAR(35) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL
);
CREATE TABLE IF NOT EXISTS exercicio(
    id_exercicio INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(50) NOT NULL,
    video VARCHAR(260)
);
CREATE TABLE IF NOT EXISTS FichaDeTreino(
    id_ficha INT PRIMARY KEY,
    CPF VARCHAR(11) NOT NULL,
    letra CHAR(1) NOT NULL,
    foco VARCHAR(15) NOT NULL,
    tipo VARCHAR(15) NOT NULL,
    validade DATE NOT NULL,
    INDEX idx_ficha_cpf (CPF),
    CONSTRAINT fk_ficha_aluno_nova FOREIGN KEY (CPF) REFERENCES aluno(CPF) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS RegistroDeTreino(
    id_registro INT PRIMARY KEY AUTO_INCREMENT,
    data_registro DATETIME NOT NULL,
    id_ficha INT NOT NULL,
    duracao TIME NOT NULL,
    UNIQUE (data_registro, id_ficha),
    FOREIGN KEY (id_ficha) REFERENCES FichaDeTreino(id_ficha)
);
CREATE TABLE IF NOT EXISTS ExercicioFicha(
    id_exercicio INT NOT NULL,
    id_ficha INT NOT NULL,
    carga DECIMAL(6, 2) NOT NULL CHECK (carga >= 0),
    series INT NOT NULL CHECK(series >= 0),
    repeticoes INT NOT NULL CHECK(repeticoes >= 0),
    ordem INT NOT NULL CHECK(ordem > 0),
    PRIMARY KEY(id_exercicio, id_ficha),
    UNIQUE(id_ficha, ordem),
    FOREIGN KEY (id_exercicio) REFERENCES exercicio(id_exercicio),
    FOREIGN KEY (id_ficha) REFERENCES FichaDeTreino(id_ficha)
);
CREATE TABLE IF NOT EXISTS ExercicioRealizado(
    id_registro INT NOT NULL,
    id_exercicio INT NOT NULL,
    carga_realizada DECIMAL(6, 2) NOT NULL CHECK (carga_realizada >= 0),
    series_realizadas INT NOT NULL CHECK (series_realizadas > 0),
    repeticoes_realizadas INT NOT NULL CHECK (repeticoes_realizadas > 0),
    concluido BOOLEAN NOT NULL DEFAULT FALSE,
    PRIMARY KEY(id_registro, id_exercicio),
    FOREIGN KEY (id_registro) REFERENCES RegistroDeTreino(id_registro) ON DELETE CASCADE,
    FOREIGN KEY (id_exercicio) REFERENCES exercicio(id_exercicio)
);
CREATE TABLE IF NOT EXISTS plano(
    id_plano INT PRIMARY KEY AUTO_INCREMENT,
    valor_mensal DECIMAL(10, 2) NOT NULL CHECK (valor_mensal >= 0),
    nome VARCHAR(15) NOT NULL,
    efetivo BOOLEAN NOT NULL DEFAULT TRUE
);
CREATE TABLE IF NOT EXISTS mensalidade(
    data_geracao DATETIME(6) NOT NULL,
    CPF VARCHAR(11) NOT NULL,
    id_plano INT NOT NULL,
    valor DECIMAL(10, 2) NOT NULL CHECK (valor >= 0),
    vencimento DATE NOT NULL,
    data_pagamento DATE,
    status ENUM('pendente', 'paga', 'cancelada') DEFAULT 'pendente',
    PRIMARY KEY (data_geracao, CPF, id_plano),
    INDEX idx_mensalidade_aluno (CPF, data_geracao, id_plano),
    FOREIGN KEY (CPF) REFERENCES aluno(CPF) ON DELETE CASCADE,
    FOREIGN KEY (id_plano) REFERENCES plano(id_plano)
);
CREATE TABLE IF NOT EXISTS configuracao(
    id TINYINT PRIMARY KEY,
    dias_atraso_bloqueio INT NOT NULL DEFAULT 0 CHECK (dias_atraso_bloqueio >= 0),
    CHECK (id = 1)
);
CREATE TABLE IF NOT EXISTS assinatura(
    id_assinatura INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    id_plano INT NOT NULL,
    CPF VARCHAR(11) NOT NULL UNIQUE,
    data_assinatura DATE NOT NULL,
    data_vencimento DATE NOT NULL,
    status ENUM('ativa', 'cancelada') NOT NULL DEFAULT 'ativa',
    FOREIGN KEY (id_plano) REFERENCES plano(id_plano),
    FOREIGN KEY (CPF) REFERENCES aluno(CPF)
);
