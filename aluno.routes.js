const express = require("express");
const router = express.Router();
const alunoController = require("../controllers/aluno.controllers");

router.get("/alunos", alunoController.listarAlunos);
router.post("/aluno", alunoController.cadastrarAluno);
router.put("/aluno/:id", alunoController.alterarAluno);
router.delete("/aluno/:id", alunoController.excluirAluno);
router.get("/participacoes", alunoController.listarParticipacoesPorAluno);

module.exports = router;