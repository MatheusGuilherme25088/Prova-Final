CREATE DATABASE IF NOT EXISTS oficina;
USE oficina;

CREATE TABLE IF NOT EXISTS Aluno (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    turma VARCHAR(20) NOT NULL
);

INSERT INTO Aluno (nome, turma) VALUES
('Maria Oliveira', '7A'),
('João Silva', '8B'),
('Ana Santos', '9A'),
('Pedro Carvalho', '6C');

CREATE TABLE IF NOT EXISTS Oficina (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50),
    vagas INT NOT NULL
);

INSERT INTO Oficina (nome, categoria, vagas) VALUES
('Teatro', 'Artes', 20),
('Robótica', 'Tecnologia', 15),
('Música', 'Artes', 25),
('Xadrez', 'Estratégia', 30),
('Dança', 'Artes', 18),
('Artes Visuais', 'Artes', 22);

CREATE TABLE IF NOT EXISTS Inscricao (
    id INT PRIMARY KEY AUTO_INCREMENT,
    data_inscricao DATE NOT NULL,
    id_aluno INT NOT NULL,
    id_oficina INT NOT NULL,
    FOREIGN KEY (id_aluno) REFERENCES Aluno(id),
    FOREIGN KEY (id_oficina) REFERENCES Oficina(id)
);