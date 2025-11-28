const express = require("express");
const router = express.Router();
const inscricaoController = require("../controllers/inscricao.controllers");

router.get("/inscricoes", inscricaoController.listarInscricoes);
router.post("/inscricao", inscricaoController.cadastrarInscricao);
router.put("/inscricao/:id", inscricaoController.alterarInscricao);
router.delete("/inscricao/:id", inscricaoController.excluirInscricao);
router.get("/inscricoes-categoria", inscricaoController.listarInscricoesPorCategoria);

module.exports = router;