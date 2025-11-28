const { livroModel } = require("../model/livroModel");

const livroController = { // Nome do Controller
    
    // Método para listar todos os livros
    listarLivros: async (req, res) => { // Nome do método
        try {
            
            // Nome da variável e do método do Model
            const livros = await livroModel.buscarTodos(); 

            res.status(200).json(livros);
            
        } catch (error) {
            
            console.error("Erro ao listar os livros", error); // Mensagem de erro
            
            res.status(500).json({ erro: "Erro ao buscar livros" });
        }
    },

    // Método para atualizar um livro específico
    atualizarLivro: async (req, res) => { // Nome do metodo

        try {
            
            const {idLivro} = req.params; // Parametro do ID
            
            // Propriedades a serem atualizadas no corpo da requisição
            const {anoPublicacao, anoAutor, quantidadeExemplares} = req.body; 

            if (idLivro.length != 36) {
                return res.status(400).json({erro: "ID do livro inválido"}); // Mensagem de erro
            }
            
            const livro = await livroModel.buscarUm(idLivro); // Variavel e o Metodo

            if (!livro || livro.length !== 1) {
                return res.status(404).json({erro: "Livro não encontrado"}); // Mensagem de erro
            }

            const livroAtual = livro[0];
            
            // Lógica para atualizar: Se o novo valor for nulo, mantém o antigo.
            const anoPublicacaoAtualizado = anoPublicacao ?? livroAtual.AnoPublicacao;
            const anoAutorAtualizado = anoAutor ?? livroAtual.AnoAutor;
            const quantidadeAtualizada = quantidadeExemplares ?? livroAtual.QuantidadeExemplares;

            // Método de atualização com as novas propriedades
            await livroModel.atualizarLivro(idLivro, anoPublicacaoAtualizado, anoAutorAtualizado, quantidadeAtualizada);

            res.status(200).json({ mensagem: "Livro atualizado com sucesso" }); // Mensagem de erro

        } catch (error) {
            
            console.error("Erro ao atualizar o livro", error); // Mensagem de erro
            
            res.status(500).json({ erro: "Erro ao atualizar o livro" });
        }
    }
}

module.exports = { livroController };