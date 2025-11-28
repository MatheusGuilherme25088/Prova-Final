const db = require("../data/connection");

const listarOficinas = async (req, res) => {
  try {
    const [oficinas] = await db.query("SELECT * FROM Oficina;");
    res.json(oficinas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const cadastrarOficina = async (req, res) => {
  const { nome, categoria, vagas } = req.body;
  try {
    if (!nome || !categoria || vagas < 1) {
      return res.status(400).json({ error: "Nome, categoria e vagas mínima de 1 são obrigatórios!" });
    }

    const [result] = await db.query(
      "INSERT INTO Oficina (nome, categoria, vagas) VALUES (?, ?, ?)",
      [nome, categoria, vagas]
    );

    const oficina = {
      id: result.insertId,
      nome,
      categoria,
      vagas
    };

    res.status(201).json(oficina);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const alterarOficina = async (req, res) => {
  const { id } = req.params;
  const { nome, categoria, vagas } = req.body;

  try {
    const [result] = await db.query(
      "UPDATE Oficina SET nome = ?, categoria = ?, vagas = ? WHERE id = ?",
      [nome, categoria, vagas, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Oficina não encontrada!" });
    }

    res.status(200).json({ id, nome, categoria, vagas });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const excluirOficina = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query("DELETE FROM Oficina WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Oficina não encontrada!" });
    }
    res.status(200).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const listarInscricoesPorOficina = async (req, res) => {
  try {
    const [resultado] = await db.query(`
      SELECT
        Oficina.id,
        Oficina.nome,
        Oficina.categoria,
        Oficina.vagas,
        COUNT(Inscricao.id) as total_inscricoes
      FROM Oficina
      LEFT JOIN Inscricao ON Oficina.id = Inscricao.id_oficina
      GROUP BY Oficina.id, Oficina.nome, Oficina.categoria, Oficina.vagas;
    `);
    res.json(resultado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  listarOficinas,
  cadastrarOficina,
  alterarOficina,
  excluirOficina,
  listarInscricoesPorOficina
};