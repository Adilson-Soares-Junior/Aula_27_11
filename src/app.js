const express = require("express");
const app = express();
const { livroRoutes } = require("./src/routes/livroRoutes"); 
const PORT = 8003;

app.use(express.json());
app.use("/livros", livroRoutes); 

app.listen(PORT, ()=> {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});