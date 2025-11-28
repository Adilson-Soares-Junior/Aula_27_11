const express = require("express");
const router = express.Router();
const { livroController } = require("../controllers/livroController");

router.get("/livros", livroController.listarLivros);

router.post("/livros", livroController.criarLivro); 

router.put("/livros/:idLivro", livroController.atualizarLivro); 

module.exports = { livroRoutes: router };