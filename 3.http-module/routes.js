const http=require('http');

const server=http.createServer((req,res)=>{
    const url=req.url;
    if(url==='/'){
        res.writeHead(200,{'content-type':'text/plain'});
        res.end("we are in the home page");
    }
    else if(url==='/about'){
        res.writeHead(200,{'content-type':'text/plain'});
        res.end("i am Abhishek Reddy, a web developer");
    }
    else{
        res.writeHead(404,{'content-type':'text/plain'});
        res.end("page not found");
    }
});


const port=3000;
server.listen(port,()=>{
    console.log(`server is running on the port ${port}`);
})