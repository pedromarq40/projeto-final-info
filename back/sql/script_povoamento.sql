/* INSERTS */
INSERT IGNORE INTO configuracao (id, dias_atraso_bloqueio)
VALUES (1, 0);
INSERT IGNORE INTO admin
VALUES (
        '00000000000',
        'João Fonseca',
        'admin@gmail.com',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG'
    );
INSERT IGNORE INTO professor (
        CPF,
        email,
        nome_completo,
        telefone,
        data_criacao,
        senha,
        especializacao
    )
VALUES (
        '18922826827',
        'marcos@gmail.com',
        'Marcos Oliveira',
        '82987641392',
        '2026-03-10',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG',
        'Musculacao'
    ),
    (
        '83568803518',
        'fernanda@gmail.com',
        'Fernanda Lima',
        '82991280547',
        '2026-03-12',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG',
        'Pilates'
    ),
    (
        '97362046340',
        'roberto@gmail.com',
        'Roberto Costa',
        '82984523916',
        '2026-03-15',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG',
        'Musculacao'
    ),
    (
        '66951360413',
        'juliana@gmail.com',
        'Juliana Alves',
        '82993361704',
        '2026-03-18',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG',
        'Ginastica'
    ),
    (
        '03903794686',
        'pedro@gmail.com',
        'Pedro Martins',
        '82988752063',
        '2026-03-20',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG',
        'Musculacao'
    ),
    (
        '44327115231',
        'camila@gmail.com',
        'Camila Souza',
        '82992047615',
        '2026-03-22',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG',
        'Pilates'
    ),
    (
        '18097300400',
        'andre@gmail.com',
        'Andre Ribeiro',
        '82985416297',
        '2026-03-25',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG',
        'Musculacao'
    ),
    (
        '12978444754',
        'patricia@gmail.com',
        'Patricia Gomes',
        '82997603158',
        '2026-03-28',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG',
        'Ginastica'
    ),
    (
        '58264193720',
        'lucas@gmail.com',
        'Lucas Ferreira',
        '82976381542',
        '2026-03-30',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG',
        'Musculacao'
    ),
    (
        '74192563810',
        'mariana@gmail.com',
        'Mariana Santos',
        '82968129453',
        '2026-04-02',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG',
        'Pilates'
    );
INSERT IGNORE INTO aluno (
        CPF,
        altura,
        peso,
        problemas_saude,
        email,
        nome_completo,
        telefone,
        data_criacao,
        senha
    )
VALUES (
        '42436989532',
        1.72,
        78,
        'Nenhum',
        'bruno@gmail.com',
        'Bruno Ferreira',
        '82986521347',
        '2026-04-01',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG'
    ),
    (
        '24004054419',
        1.65,
        62,
        'Nenhum',
        'carolina@gmail.com',
        'Carolina Mendes',
        '82993471852',
        '2026-04-02',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG'
    ),
    (
        '16097074603',
        1.80,
        85,
        'Nenhum',
        'lucas@gmail.com',
        'Lucas Pereira',
        '82987652941',
        '2026-04-03',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG'
    ),
    (
        '67746172555',
        1.69,
        70,
        'Asma',
        'amanda@gmail.com',
        'Amanda Rodrigues',
        '82994516382',
        '2026-04-04',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG'
    ),
    (
        '97171022102',
        1.76,
        82,
        'Nenhum',
        'gabriel@gmail.com',
        'Gabriel Almeida',
        '82981269435',
        '2026-04-05',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG'
    ),
    (
        '63061524908',
        1.60,
        58,
        'Nenhum',
        'leticia@gmail.com',
        'Leticia Carvalho',
        '82998732146',
        '2026-04-06',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG'
    ),
    (
        '20573419094',
        1.83,
        90,
        'Nenhum',
        'rafael@gmail.com',
        'Rafael Nunes',
        '82982374519',
        '2026-04-07',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG'
    ),
    (
        '53884085662',
        1.67,
        66,
        'Nenhum',
        'isabela@gmail.com',
        'Isabela Moraes',
        '82995621873',
        '2026-04-08',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG'
    ),
    (
        '81529643710',
        1.75,
        74,
        'Nenhum',
        'thiago@gmail.com',
        'Thiago Ribeiro',
        '82974163825',
        '2026-04-09',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG'
    ),
    (
        '39275816420',
        1.68,
        63,
        'Nenhum',
        'beatriz@gmail.com',
        'Beatriz Santos',
        '82985392741',
        '2026-04-10',
        '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG'
    );
UPDATE admin
SET senha = '$2b$10$ZRknfTE0Qahv2kT0YOYaVeR38QqXojx2XulLe3SAIxJYzzaeONABG'
WHERE email = 'admin@gmail.com';
INSERT INTO exercicio (nome, video)
SELECT 'Supino reto',
    'https://youtu.be/fG_03xSzT2s?si=TrAU4IGX_Nonouii'
WHERE NOT EXISTS (
        SELECT 1
        FROM exercicio
        WHERE nome = 'Supino reto'
    )
UNION ALL
SELECT 'Agachamento livre',
    'https://youtube.com/shorts/JWFljl14kSc?si=g8X_HvuZcONSD2OV'
WHERE NOT EXISTS (
        SELECT 1
        FROM exercicio
        WHERE nome = 'Agachamento livre'
    )
UNION ALL
SELECT 'Rosca direta',
    'https://youtube.com/shorts/Yp-SuCCqui8?si=2IQELO8U0n6f0w_7'
WHERE NOT EXISTS (
        SELECT 1
        FROM exercicio
        WHERE nome = 'Rosca direta'
    )
UNION ALL
SELECT 'Remada baixa',
    'https://www.youtube.com/shorts/zw0lUIPCq-U?feature=share'
WHERE NOT EXISTS (
        SELECT 1
        FROM exercicio
        WHERE nome = 'Remada baixa'
    )
UNION ALL
SELECT 'Puxada frontal',
    'https://www.youtube.com/shorts/_2MfZAj98tk?feature=share'
WHERE NOT EXISTS (
        SELECT 1
        FROM exercicio
        WHERE nome = 'Puxada frontal'
    )
UNION ALL
SELECT 'Leg press',
    'https://www.youtube.com/shorts/NY5fw4Zaofg?feature=share'
WHERE NOT EXISTS (
        SELECT 1
        FROM exercicio
        WHERE nome = 'Leg press'
    )
UNION ALL
SELECT 'Cadeira extensora',
    'https://www.youtube.com/shorts/PzIfB9MiiX8?feature=share'
WHERE NOT EXISTS (
        SELECT 1
        FROM exercicio
        WHERE nome = 'Cadeira extensora'
    )
UNION ALL
SELECT 'Mesa flexora',
    'https://www.youtube.com/shorts/IXg1PQ_5gmw?feature=share'
WHERE NOT EXISTS (
        SELECT 1
        FROM exercicio
        WHERE nome = 'Mesa flexora'
    )
UNION ALL
SELECT 'Desenvolvimento com halteres',
    'https://www.youtube.com/shorts/5I7ogOjvdnc?feature=share'
WHERE NOT EXISTS (
        SELECT 1
        FROM exercicio
        WHERE nome = 'Desenvolvimento com halteres'
    )
UNION ALL
SELECT 'Elevacao lateral',
    'https://www.youtube.com/shorts/ot9nwSC1JnA?feature=share'
WHERE NOT EXISTS (
        SELECT 1
        FROM exercicio
        WHERE nome = 'Elevacao lateral'
    );
INSERT INTO plano (valor_mensal, nome, efetivo)
SELECT 89.90,
    'Gold',
    TRUE
WHERE NOT EXISTS (
        SELECT 1
        FROM plano
        WHERE nome = 'Gold'
    )
UNION ALL
SELECT 129.90,
    'Pro',
    TRUE
WHERE NOT EXISTS (
        SELECT 1
        FROM plano
        WHERE nome = 'Pro'
    )
UNION ALL
SELECT 149.90,
    'Black',
    TRUE
WHERE NOT EXISTS (
        SELECT 1
        FROM plano
        WHERE nome = 'Black'
    );
INSERT IGNORE INTO FichaDeTreino (id_ficha, CPF, letra, foco, tipo, validade)
VALUES (
        1,
        '42436989532',
        'A',
        'Hipertrofia',
        'Superior',
        '2027-01-01'
    ),
    (
        2,
        '24004054419',
        'A',
        'Resistencia',
        'Inferior',
        '2027-01-01'
    ),
    (
        3,
        '16097074603',
        'A',
        'Hipertrofia',
        'Superior',
        '2027-01-05'
    ),
    (
        4,
        '67746172555',
        'A',
        'Condicionamento',
        'Inferior',
        '2027-01-05'
    ),
    (
        5,
        '97171022102',
        'A',
        'Hipertrofia',
        'Superior',
        '2027-01-10'
    ),
    (
        6,
        '63061524908',
        'A',
        'Resistencia',
        'Inferior',
        '2027-01-10'
    ),
    (
        7,
        '20573419094',
        'A',
        'Hipertrofia',
        'Superior',
        '2027-01-15'
    ),
    (
        8,
        '53884085662',
        'A',
        'Condicionamento',
        'Inferior',
        '2027-01-15'
    ),
    (
        9,
        '81529643710',
        'A',
        'Hipertrofia',
        'Superior',
        '2027-01-20'
    ),
    (
        10,
        '39275816420',
        'A',
        'Resistencia',
        'Inferior',
        '2027-01-20'
    );
INSERT IGNORE INTO ExercicioFicha (
        id_exercicio,
        id_ficha,
        carga,
        series,
        repeticoes,
        ordem
    )
VALUES (1, 1, 25, 3, 12, 1),
    (4, 1, 30, 3, 12, 2),
    (5, 1, 25, 3, 12, 3),
    (9, 1, 10, 3, 12, 4),
    (2, 2, 30, 3, 12, 1),
    (6, 2, 80, 4, 10, 2),
    (7, 2, 35, 3, 15, 3),
    (8, 2, 15, 3, 10, 4),
    (3, 3, 15, 3, 12, 1),
    (1, 3, 25, 3, 12, 2),
    (4, 3, 30, 3, 12, 3),
    (9, 3, 10, 3, 12, 4),
    (6, 4, 80, 4, 10, 1),
    (2, 4, 30, 3, 12, 2),
    (7, 4, 35, 3, 15, 3),
    (8, 4, 15, 3, 10, 4),
    (4, 5, 30, 3, 12, 1),
    (1, 5, 25, 3, 12, 2),
    (5, 5, 25, 3, 12, 3),
    (3, 5, 15, 3, 12, 4),
    (7, 6, 35, 3, 15, 1),
    (2, 6, 30, 3, 12, 2),
    (6, 6, 80, 4, 10, 3),
    (8, 6, 15, 3, 10, 4),
    (9, 7, 10, 3, 12, 1),
    (1, 7, 25, 3, 12, 2),
    (4, 7, 30, 3, 12, 3),
    (10, 7, 10, 3, 12, 4),
    (8, 8, 15, 3, 10, 1),
    (2, 8, 30, 3, 12, 2),
    (6, 8, 80, 4, 10, 3),
    (7, 8, 35, 3, 15, 4),
    (10, 9, 10, 3, 12, 1),
    (1, 9, 25, 3, 12, 2),
    (5, 9, 25, 3, 12, 3),
    (3, 9, 15, 3, 12, 4),
    (2, 10, 35, 4, 10, 1),
    (6, 10, 80, 4, 10, 2),
    (7, 10, 35, 3, 15, 3),
    (8, 10, 15, 3, 10, 4);
INSERT IGNORE INTO RegistroDeTreino (data_registro, id_ficha, duracao)
VALUES ('2026-04-10 08:00:00', 1, '01:05:00'),
    ('2026-04-11 09:15:00', 2, '00:55:00'),
    ('2026-04-12 07:30:00', 3, '01:10:00'),
    ('2026-04-13 10:00:00', 4, '00:50:00'),
    ('2026-04-14 08:30:00', 5, '01:15:00'),
    ('2026-04-15 09:00:00', 6, '00:45:00'),
    ('2026-04-16 07:45:00', 7, '01:00:00'),
    ('2026-04-17 10:30:00', 8, '00:55:00'),
    ('2026-04-18 08:15:00', 9, '01:20:00'),
    ('2026-04-19 09:30:00', 10, '01:05:00'),
    ('2026-04-17 08:05:00', 1, '01:02:00'),
    ('2026-04-24 08:10:00', 1, '01:04:00'),
    ('2026-05-01 08:00:00', 1, '01:06:00'),
    ('2026-05-08 08:15:00', 1, '01:03:00'),
    ('2026-05-15 08:05:00', 1, '01:08:00'),
    ('2026-05-22 08:20:00', 1, '01:07:00'),
    ('2026-05-29 08:00:00', 1, '01:10:00'),
    ('2026-06-05 08:10:00', 1, '01:09:00'),
    ('2026-06-12 08:05:00', 1, '01:12:00'),
    ('2026-06-19 08:15:00', 1, '01:11:00');
DROP TEMPORARY TABLE IF EXISTS povoamento_exercicios;
CREATE TEMPORARY TABLE povoamento_exercicios (
    numero_treino INT,
    numero_exercicio INT,
    carga DECIMAL(6, 2),
    series INT,
    repeticoes INT,
    concluido BOOLEAN
);
INSERT INTO povoamento_exercicios (
        numero_treino,
        numero_exercicio,
        carga,
        series,
        repeticoes,
        concluido
    )
VALUES (1, 1, 25, 3, 12, TRUE),
    (1, 4, 30, 3, 12, TRUE),
    (1, 5, 25, 3, 12, TRUE),
    (1, 9, 10, 3, 12, TRUE),
    (2, 2, 30, 3, 12, TRUE),
    (2, 6, 80, 4, 10, TRUE),
    (2, 7, 35, 3, 15, TRUE),
    (2, 8, 15, 3, 10, TRUE),
    (3, 3, 15, 3, 12, TRUE),
    (3, 1, 25, 3, 12, TRUE),
    (3, 4, 30, 3, 12, TRUE),
    (3, 9, 10, 3, 12, TRUE),
    (4, 6, 80, 4, 10, TRUE),
    (4, 2, 30, 3, 12, TRUE),
    (4, 7, 35, 3, 15, TRUE),
    (4, 8, 15, 3, 10, TRUE),
    (5, 4, 30, 3, 12, TRUE),
    (5, 1, 25, 3, 12, TRUE),
    (5, 5, 25, 3, 12, TRUE),
    (5, 3, 15, 3, 12, TRUE),
    (6, 7, 35, 3, 15, TRUE),
    (6, 2, 30, 3, 12, TRUE),
    (6, 6, 80, 4, 10, TRUE),
    (6, 8, 15, 3, 10, TRUE),
    (7, 9, 10, 3, 12, TRUE),
    (7, 1, 25, 3, 12, TRUE),
    (7, 4, 30, 3, 12, TRUE),
    (7, 10, 10, 3, 12, TRUE),
    (8, 8, 15, 3, 10, TRUE),
    (8, 2, 30, 3, 12, TRUE),
    (8, 6, 80, 4, 10, TRUE),
    (8, 7, 35, 3, 15, TRUE),
    (9, 10, 10, 3, 12, TRUE),
    (9, 1, 25, 3, 12, TRUE),
    (9, 5, 25, 3, 12, TRUE),
    (9, 3, 15, 3, 12, TRUE),
    (10, 2, 35, 4, 10, TRUE),
    (10, 6, 80, 4, 10, TRUE),
    (10, 7, 35, 3, 15, TRUE),
    (10, 8, 15, 3, 10, TRUE),
    (11, 1, 26, 3, 12, TRUE),
    (11, 4, 31, 3, 12, TRUE),
    (11, 5, 25, 3, 12, TRUE),
    (11, 9, 10, 3, 12, TRUE),
    (12, 1, 27, 3, 12, TRUE),
    (12, 4, 32, 3, 12, TRUE),
    (12, 5, 25, 3, 12, TRUE),
    (12, 9, 10, 3, 12, TRUE),
    (13, 1, 28, 3, 12, TRUE),
    (13, 4, 32, 3, 12, TRUE),
    (13, 5, 26, 3, 12, TRUE),
    (13, 9, 10, 3, 12, TRUE),
    (14, 1, 28, 3, 12, TRUE),
    (14, 4, 34, 3, 12, TRUE),
    (14, 5, 26, 3, 12, TRUE),
    (14, 9, 12, 3, 12, TRUE),
    (15, 1, 30, 3, 12, TRUE),
    (15, 4, 35, 3, 12, TRUE),
    (15, 5, 27, 3, 12, TRUE),
    (15, 9, 12, 3, 12, TRUE),
    (16, 1, 31, 3, 12, TRUE),
    (16, 4, 36, 3, 12, TRUE),
    (16, 5, 27, 3, 12, TRUE),
    (16, 9, 12, 3, 12, TRUE),
    (17, 1, 32, 3, 12, TRUE),
    (17, 4, 37, 3, 12, TRUE),
    (17, 5, 28, 3, 12, TRUE),
    (17, 9, 14, 3, 12, TRUE),
    (18, 1, 33, 3, 12, TRUE),
    (18, 4, 38, 3, 12, TRUE),
    (18, 5, 28, 3, 12, TRUE),
    (18, 9, 14, 3, 12, TRUE),
    (19, 1, 35, 3, 12, TRUE),
    (19, 4, 40, 3, 12, TRUE),
    (19, 5, 30, 3, 12, TRUE),
    (19, 9, 15, 3, 12, TRUE),
    (20, 1, 36, 3, 12, TRUE),
    (20, 4, 41, 3, 12, TRUE),
    (20, 5, 30, 3, 12, TRUE),
    (20, 9, 16, 3, 12, TRUE);
INSERT IGNORE INTO ExercicioRealizado (
        id_registro,
        id_exercicio,
        carga_realizada,
        series_realizadas,
        repeticoes_realizadas,
        concluido
    )
SELECT r.id_registro,
    e.id_exercicio,
    p.carga,
    p.series,
    p.repeticoes,
    p.concluido
FROM povoamento_exercicios p
    JOIN (
        SELECT 1 AS numero,
            '2026-04-10 08:00:00' AS data_registro,
            1 AS id_ficha
        UNION ALL
        SELECT 2,
            '2026-04-11 09:15:00',
            2
        UNION ALL
        SELECT 3,
            '2026-04-12 07:30:00',
            3
        UNION ALL
        SELECT 4,
            '2026-04-13 10:00:00',
            4
        UNION ALL
        SELECT 5,
            '2026-04-14 08:30:00',
            5
        UNION ALL
        SELECT 6,
            '2026-04-15 09:00:00',
            6
        UNION ALL
        SELECT 7,
            '2026-04-16 07:45:00',
            7
        UNION ALL
        SELECT 8,
            '2026-04-17 10:30:00',
            8
        UNION ALL
        SELECT 9,
            '2026-04-18 08:15:00',
            9
        UNION ALL
        SELECT 10,
            '2026-04-19 09:30:00',
            10
        UNION ALL
        SELECT 11,
            '2026-04-17 08:05:00',
            1
        UNION ALL
        SELECT 12,
            '2026-04-24 08:10:00',
            1
        UNION ALL
        SELECT 13,
            '2026-05-01 08:00:00',
            1
        UNION ALL
        SELECT 14,
            '2026-05-08 08:15:00',
            1
        UNION ALL
        SELECT 15,
            '2026-05-15 08:05:00',
            1
        UNION ALL
        SELECT 16,
            '2026-05-22 08:20:00',
            1
        UNION ALL
        SELECT 17,
            '2026-05-29 08:00:00',
            1
        UNION ALL
        SELECT 18,
            '2026-06-05 08:10:00',
            1
        UNION ALL
        SELECT 19,
            '2026-06-12 08:05:00',
            1
        UNION ALL
        SELECT 20,
            '2026-06-19 08:15:00',
            1
    ) t ON t.numero = p.numero_treino
    JOIN RegistroDeTreino r ON r.data_registro = t.data_registro
    AND r.id_ficha = t.id_ficha
    JOIN ExercicioFicha ef ON ef.id_ficha = r.id_ficha
    JOIN exercicio e ON e.id_exercicio = ef.id_exercicio
WHERE e.nome = CASE
        p.numero_exercicio
        WHEN 1 THEN 'Supino reto'
        WHEN 2 THEN 'Agachamento livre'
        WHEN 3 THEN 'Rosca direta'
        WHEN 4 THEN 'Remada baixa'
        WHEN 5 THEN 'Puxada frontal'
        WHEN 6 THEN 'Leg press'
        WHEN 7 THEN 'Cadeira extensora'
        WHEN 8 THEN 'Mesa flexora'
        WHEN 9 THEN 'Desenvolvimento com halteres'
        WHEN 10 THEN 'Elevacao lateral'
    END
    OR (
        p.numero_exercicio = 9
        AND e.nome = 'Desenvolvimento'
    );
DROP TEMPORARY TABLE povoamento_exercicios;
INSERT IGNORE INTO assinatura (id_plano, CPF, data_assinatura, data_vencimento)
SELECT planos.id_plano,
    sementes.CPF,
    DATE_SUB(CURDATE(), INTERVAL 1 MONTH),
    DATE_ADD(
        DATE_SUB(CURDATE(), INTERVAL 1 MONTH),
        INTERVAL sementes.duracao_meses MONTH
    )
FROM (
        SELECT 'Gold' AS plano,
            '42436989532' AS CPF,
            1 AS duracao_meses
        UNION ALL
        SELECT 'Pro',
            '24004054419',
            3
        UNION ALL
        SELECT 'Gold',
            '16097074603',
            1
        UNION ALL
        SELECT 'Pro',
            '67746172555',
            3
        UNION ALL
        SELECT 'Gold',
            '97171022102',
            1
        UNION ALL
        SELECT 'Pro',
            '63061524908',
            3
        UNION ALL
        SELECT 'Gold',
            '20573419094',
            1
        UNION ALL
        SELECT 'Pro',
            '53884085662',
            3
        UNION ALL
        SELECT 'Gold',
            '81529643710',
            1
        UNION ALL
        SELECT 'Pro',
            '39275816420',
            3
    ) AS sementes
    JOIN (
        SELECT nome,
            MIN(id_plano) AS id_plano
        FROM plano
        WHERE efetivo = TRUE
        GROUP BY nome
    ) AS planos ON planos.nome = sementes.plano;
INSERT IGNORE INTO mensalidade (
        data_geracao,
        CPF,
        id_plano,
        valor,
        vencimento,
        data_pagamento,
        status
    )
SELECT DATE_ADD(a.data_assinatura, INTERVAL parcelas.mes MONTH),
    a.CPF,
    a.id_plano,
    p.valor_mensal,
    DATE_ADD(
        DATE_ADD(a.data_assinatura, INTERVAL parcelas.mes MONTH),
        INTERVAL 9 DAY
    ),
    CASE
        WHEN a.CPF IN (
            '16097074603',
            '97171022102',
            '53884085662',
            '81529643710'
        )
        AND parcelas.mes = 0 THEN DATE_ADD(
            DATE_ADD(a.data_assinatura, INTERVAL parcelas.mes MONTH),
            INTERVAL 11 DAY
        )
        ELSE NULL
    END,
    CASE
        WHEN a.CPF IN (
            '16097074603',
            '97171022102',
            '53884085662',
            '81529643710'
        )
        AND parcelas.mes = 0 THEN 'paga'
        ELSE 'pendente'
    END
FROM assinatura a
    JOIN plano p ON p.id_plano = a.id_plano
    JOIN (
        SELECT 0 AS mes
        UNION ALL
        SELECT 1
        UNION ALL
        SELECT 2
        UNION ALL
        SELECT 3
        UNION ALL
        SELECT 4
        UNION ALL
        SELECT 5
        UNION ALL
        SELECT 6
        UNION ALL
        SELECT 7
        UNION ALL
        SELECT 8
        UNION ALL
        SELECT 9
        UNION ALL
        SELECT 10
        UNION ALL
        SELECT 11
    ) AS parcelas ON parcelas.mes < TIMESTAMPDIFF(MONTH, a.data_assinatura, a.data_vencimento)
WHERE a.CPF IN (
        '42436989532',
        '24004054419',
        '16097074603',
        '67746172555',
        '97171022102',
        '63061524908',
        '20573419094',
        '53884085662',
        '81529643710',
        '39275816420'
    );