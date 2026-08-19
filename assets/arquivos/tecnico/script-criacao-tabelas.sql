-- Exemplo de script de criacao de tabelas para o sistema de biblioteca.
-- Arquivo de exemplo - substitua pelo script real do seu projeto.

CREATE TABLE livro (
    id INTEGER PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    autor VARCHAR(120) NOT NULL,
    ano_publicacao INTEGER
);

CREATE TABLE aluno (
    id INTEGER PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    turma VARCHAR(10) NOT NULL
);

CREATE TABLE emprestimo (
    id INTEGER PRIMARY KEY,
    livro_id INTEGER REFERENCES livro(id),
    aluno_id INTEGER REFERENCES aluno(id),
    data_emprestimo DATE NOT NULL,
    data_devolucao DATE
);