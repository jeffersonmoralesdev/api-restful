const express = require ("express")
const routesUser = require("./routes/user/index")

const app = express()


app.use(express.json())
app.use(routesUser);



app.listen(3350,"localhost",()=>console.log("server rodando porta 3350"))

/*var http= require("http");

http.createServer((request,Response)=>{
    Response.writeHead(200,{"content-type":"text/plain"});
    Response.end("hello World\n");


}).listen(4000);
console.log("Server running at http://127.0.0.1:8000/");*/