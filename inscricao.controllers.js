const db = require("../data/connection");

const listarInscricoes = async (req, res) => {
  try {
    const [inscricoes] = await db.query(`
      SELECT 
        Inscricao.id,
        Inscricao.data_inscricao,
        Aluno.nome as aluno_nome,
        Aluno.turma,
        Oficina.nome as oficina_nome
      FROM Inscricao
      JOIN Aluno ON Inscricao.id_aluno = Aluno.id
      JOIN Oficina ON Inscricao.id_oficina = Oficina.id;
    `);
    res.json(inscricoes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const cadastrarInscricao = async (req, res) => {
  const { id_aluno, id_oficina, data_inscricao } = req.body;
  try {
    if (!id_aluno || !id_oficina || !data_inscricao) {
      return res.status(400).json({ error: "Todos os campos são obrigatórios!" });
    }

    const [result] = await db.query(
      "INSERT INTO Inscricao (id_aluno, id_oficina, data_inscricao) VALUES (?, ?, ?)",
      [id_aluno, id_oficina, data_inscricao]
    );

    const inscricao = {
      id: result.insertId,
      id_aluno,
      id_oficina,
      data_inscricao
    };

    res.status(201).json(inscricao);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const alterarInscricao = async (req, res) => {
  const { id } = req.params;
  const { id_aluno, id_oficina, data_inscricao } = req.body;

  try {
    if (!id_aluno || !id_oficina || !data_inscricao) {
      return res.status(400).json({ error: "Todos os campos são obrigatórios!" });
    }

    const [result] = await db.query(
      `UPDATE Inscricao
       SET id_aluno = ?, id_oficina = ?, data_inscricao = ?
       WHERE id = ?`,
      [id_aluno, id_oficina, data_inscricao, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Inscrição não encontrada!" });
    }

    res.status(200).json({
      id,
      id_aluno,
      id_oficina,
      data_inscricao
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const excluirInscricao = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query("DELETE FROM Inscricao WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Inscrição não encontrada!" });
    }
    res.status(200).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const listarInscricoesPorCategoria = async (req, res) => {
  try {
    const [resultado] = await db.query(`
      SELECT 
        Oficina.categoria,
        COUNT(Inscricao.id) as total_inscricoes
      FROM Oficina
      LEFT JOIN Inscricao ON Oficina.id = Inscricao.id_oficina
      GROUP BY Oficina.categoria;
    `);
    res.json(resultado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  listarInscricoes,
  cadastrarInscricao,
  alterarInscricao,
  excluirInscricao,
  listarInscricoesPorCategoria
};