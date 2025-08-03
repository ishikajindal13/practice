const http=require('http');
const fs=require('fs');
const url=require('url');
// here server is formed and incmimg req is handled by this callback function
// to run a server we require a port number
// const server=http.createServer((req,res)=>{
//     console.log("new req rec");
//     res.end("Hello from Server");
// });
// server.listen(8000,()=>console.log("server strated"));

const server=http.createServer((req,res)=>{
    if(req.url==="/favicon.ico")return res.end();// to remove extra statementt coming in log.txt alomg with actual url
    const log=`${Date.now()} ${req.url}:new req recieved\n`;

    fs.appendFile("log.txt",log,(error,data)=>{
        switch(req.url){
            
            case '/':
          res.end("Hello from Server again");break;
          case '/about':
            res.end("hii my name is ishiks");break;
            default:
                res.end("404 nott found");
        }
    });
    
});
server.listen(8000,()=>console.log("server strated"));

