const sql = require('mssql'); 
const { getConnection } = require('../database/connection'); 


const { livroModel } = require("../models/livroModel");
const clienteModel = require("../models/clienteModel");



const livroController = {
    

    listarLivros: async (req, res) => {
        try {
            const { idLivro } = req.query;

            if (idLivro) {
                if (idLivro.length != 36) {
                    return res.status(400).json({ erro: "ID do livro inválido!" }); // Mensagem de erro
                }

                const livro = await livroModel.buscarUm(idLivro);

                return res.status(200).json(livro);
            }

            const livros = await livroModel.buscarTodos();

            res.status(200).json(livros);

        } catch (error) {
            console.error('Erro ao listar livros', error); // Mensagem de erro
            res.status(500).json({ erro: 'Erro ao buscar livros.' });
        }
    },

    // Método para criar um novo livro
    criarLivro: async (req, res) => {
        try {
            // Novas prioridades do livro
            const { anoPublicacao, anoAutor, quantidadeExemplares } = req.body; 

            // Validação das novas propriedades
            if (anoPublicacao == undefined || isNaN(anoPublicacao) || anoAutor == undefined || isNaN(anoAutor) || quantidadeExemplares == undefined || isNaN(quantidadeExemplares)) {
                return res.status(400).json({ erro: "Campos obrigatórios (AnoPublicacao, AnoAutor, QuantidadeExemplares) não preenchidos ou inválidos." });
            }

            // Chamada para o Model
            await livroModel.inserirLivro(anoPublicacao, anoAutor, quantidadeExemplares);

            res.status(201).json({ message: "Livro cadastrado com sucesso" });

        } catch (error) {
            console.error('Erro ao cadastrar livro', error); // Mensagem de erro
            res.status(500).json({ erro: 'Erro ao cadastrar livro.' });
        }
    },

    
    // Método para atualizar um livro
    atualizarLivro: async (req, res) => {
        
        try {
            const { idLivro } = req.params;
            
            // Novas propriedades do livro
            const { anoPublicacao, anoAutor, quantidadeExemplares } = req.body;

            //  Validação básica das novas propriedades
            if (anoPublicacao === undefined || anoAutor === undefined || quantidadeExemplares === undefined) {
                return res.status(400).json({ erro: "Todos os campos de Livro (AnoPublicacao, AnoAutor, QuantidadeExemplares) são obrigatórios para atualização." });
            }

            const pool = await getConnection();

            // Query SQL atualizada para a tabela 'Livros' e novas colunas
            const querySql = `
                UPDATE Livros
                SET AnoPublicacao = @anoPublicacao, 
                    AnoAutor = @anoAutor,
                    QuantidadeExemplares = @quantidadeExemplares
                WHERE idLivro = @idLivro
                `;

            await pool.request()

                // Input atualizado para 'idLivro'
                .input("idLivro", sql.UniqueIdentifier, idLivro)

                // Tipos SQL atualizados para números (SMALLINT/INT/Decimal)
                .input("anoPublicacao", sql.SmallInt, anoPublicacao) 
                .input("anoAutor", sql.SmallInt, anoAutor)
                .input("quantidadeExemplares", sql.Int, quantidadeExemplares) 
                .query(querySql);

            res.status(200).json({ message: "Livro atualizado com sucesso" }); // Mensagem de erro

        } catch (error) {
            console.error("Erro ao atualizar o livro", error); // Mensagem de erro
            res.status(500).json({ erro: "Erro ao atualizar o livro." });
        }
    }
}


const clienteController = {

    listarClientes: async (req, res) => {

    },
    criarCliente: async (req, res) => {
        
    }
};

module.exports = {
    livroController,
    clienteController
};