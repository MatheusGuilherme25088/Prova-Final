const express = require("express");
const router = express.Router();
const oficinaController = require("../controllers/oficina.controllers");

router.get("/oficinas", oficinaController.listarOficinas);
router.post("/oficina", oficinaController.cadastrarOficina);
router.delete("/oficina/:id", oficinaController.excluirOficina);
router.put("/oficina/:id", oficinaController.alterarOficina);
router.get("/inscricoes-oficina", oficinaController.listarInscricoesPorOficina);
router.get("/vagas-disponiveis", oficinaController.listarVagasDisponiveis);

module.exports = router;