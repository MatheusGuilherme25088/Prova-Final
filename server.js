const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();
app.use(express.json());
app.use(cors());

const connection = mysql.createPool({
  host: "localhost",
  user: "root",        
  password: "",      
  database: "oficina",  
});

app.get("/", (req, res) => {
  res.json({
    sistema: "4) Sistema de Controle de Oficinas Extracurriculares",
    descricao: "A escola oferece diversas oficinas extracurriculares, como Teatro, Robótica, Música, Xadrez, Dança e Artes. Os alunos podem se inscrever nessas oficinas para participar das atividades no contraturno escolar.",
    problema: "Atualmente, as inscrições são controladas manualmente em listas de papel, o que gera problemas como perda de inscritos, erros de digitação e dificuldade para gerar relatórios.",
    solucao: {
      objetivo: "Sistema simples que permite:",
      funcionalidades: [
        "Registrar os alunos da escola",
        "Cadastrar as oficinas oferecidas", 
        "Registrar as inscrições dos alunos nas oficinas"
      ]
    },
    beneficio: "Esse sistema ajudará a coordenação a controlar melhor a participação dos alunos e organizar o ano letivo.",
    status: "API funcionando perfeitamente na porta 3000"
  });
});

app.get("/alunos", async (req, res) => {
  try {
    const [alunos] = await connection.query("SELECT * FROM Aluno");
    res.json(alunos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/aluno", async (req, res) => {
  const { nome, turma } = req.body;
  try {
    if (!nome || !turma) return res.status(400).json({ error: "Nome e turma são obrigatórios!" });
    const [result] = await connection.query("INSERT INTO Aluno (nome, turma) VALUES (?, ?)", [nome, turma]);
    res.status(201).json({ id: result.insertId, nome, turma, message: "Aluno cadastrado!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/oficinas", async (req, res) => {
  try {
    const [oficinas] = await connection.query("SELECT * FROM Oficina");
    res.json(oficinas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/oficina", async (req, res) => {
  const { nome, categoria, vagas } = req.body;
  try {
    if (!nome || !categoria || vagas < 1) return res.status(400).json({ error: "Nome, categoria e vagas mínima de 1 são obrigatórios!" });
    const [result] = await connection.query("INSERT INTO Oficina (nome, categoria, vagas) VALUES (?, ?, ?)", [nome, categoria, vagas]);
    res.status(201).json({ id: result.insertId, nome, categoria, vagas, message: "Oficina cadastrada!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/inscricoes", async (req, res) => {
  try {
    const [inscricoes] = await connection.query(`
      SELECT i.id, i.data_inscricao, a.nome as aluno_nome, a.turma, o.nome as oficina_nome
      FROM Inscricao i
      JOIN Aluno a ON i.id_aluno = a.id
      JOIN Oficina o ON i.id_oficina = o.id
    `);
    res.json(inscricoes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/inscricao", async (req, res) => {
  const { id_aluno, id_oficina, data_inscricao } = req.body;
  try {
    if (!id_aluno || !id_oficina || !data_inscricao) return res.status(400).json({ error: "Todos os campos são obrigatórios!" });
    const [result] = await connection.query("INSERT INTO Inscricao (id_aluno, id_oficina, data_inscricao) VALUES (?, ?, ?)", [id_aluno, id_oficina, data_inscricao]);
    res.status(201).json({ id: result.insertId, id_aluno, id_oficina, data_inscricao, message: "Inscrição realizada!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3002, () => {
  console.log("================================================");
  console.log("Servidor rodando na porta 3000");
  console.log(" SISTEMA DE CONTROLE DE OFICINAS EXTRACURRICULARES");
  console.log("Acesse: http://localhost:3000");
  console.log("================================================");
});