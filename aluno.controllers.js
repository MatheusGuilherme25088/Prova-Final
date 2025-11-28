const db = require("../data/connection");

const listarAlunos = async (req, res) => {
  try {
    const [alunos] = await db.query("SELECT * FROM Aluno;");
    res.json(alunos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const cadastrarAluno = async (req, res) => {
  const { nome, turma } = req.body;
  try {
    if (!nome || !turma) {
      return res.status(400).json({ error: "Todos os campos são obrigatórios!" });
    }

    const [result] = await db.query(
      "INSERT INTO Aluno (nome, turma) VALUES (?, ?)",
      [nome, turma]
    );

    const aluno = {
      id: result.insertId,
      nome,
      turma
    };

    res.status(201).json(aluno);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const alterarAluno = async (req, res) => {
  const { id } = req.params;
  const { nome, turma } = req.body;

  try {
    const [result] = await db.query(
      "UPDATE Aluno SET nome = ?, turma = ? WHERE id = ?",
      [nome, turma, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Aluno não encontrado!" });
    }

    res.status(200).json({ id, nome, turma });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const excluirAluno = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query("DELETE FROM Aluno WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Aluno não encontrado!" });
    }
    res.status(200).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const listarParticipacoesPorAluno = async (req, res) => {
  try {
    const [resultado] = await db.query(`
      SELECT 
        Aluno.id,
        Aluno.nome,
        Aluno.turma,
        COUNT(Inscricao.id) as total_participacoes
      FROM Aluno
      LEFT JOIN Inscricao ON Aluno.id = Inscricao.id_aluno
      GROUP BY Aluno.id, Aluno.nome, Aluno.turma;
    `);
    res.json(resultado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  listarAlunos,
  cadastrarAluno,
  alterarAluno,
  excluirAluno,
  listarParticipacoesPorAluno
};