const http = require('http')

//const server = http.createServer((req, res) => {
   // res.write("Servidor rodando!")
    //res.end()
//})

//const server = http.createServer((req, res) => {
   
//})

const server = http.createServer((req, res) => {
    if (req.url == "/") {
        res.end("Home")
    }

      else if (req.url == "/alunos") {
        res.end("Lista dos alunos")
    }

    else {
        res.statusCode = 404
        res.end("Rota não encontrada")
    }

})


server.listen(3000, () => {
    console.log("Servidor em http://localhost:3000")
})