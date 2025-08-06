const http=require('http');
const fs=require('fs');
const url=require('url');

const server=http.createServer((req,res)=>{
    if(req.url==="/favicon.ico")return res.end();// to remove extra statementt coming in log.txt alomg with actual url
    
    const log=`${Date.now()} : ${req.method} ${req.url}:new req recieved\n`;
const myurl=url.parse(req.url,true);
    console.log(myurl);
    fs.appendFile("log.txt",log,(error,data)=>{
        switch(myurl.pathname){
            
            case '/':
          res.end("Hello from Server again");break;
          case '/about':
            const username=myurl.query.name;
            res.end(` Hi ${username}`);break;   // http://localhost:8000/about?name=ishiks
            case '/search':
                const search=myurl.query.search_query;
                res.end("here. are results for"+search);break; // http://localhost:8000/search?search_query=ticktac+toe+tt
            default:
                res.end("404 nott found");
        }
    });
    
});
server.listen(8000,()=>console.log("server strated"));

