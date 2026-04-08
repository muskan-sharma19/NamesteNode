const http=require("http")
const server=http.createServer((req,res)=>{
res.end("Hello my Rinku")
});
server.listen(5000)
