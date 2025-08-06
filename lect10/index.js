const http=require('http');
const express=require('express');
const app=express(); // this app is basically a myhandler function

app.get('/',(req,res)=>{
   res.end("hello from /");
})

app.get('/about',(req,res)=>{
    res.end("hello from about hey "+ req.query.name);     // http://localhost:8000/about?name=ishiks
})
// function myhandler(req,res){
//     if(req.url==="/favicon.ico")return res.end();
    
//     const log=`${Date.now()} : ${req.method} ${req.url}:new req recieved\n`;
// const myurl=url.parse(req.url,true);
//     console.log(myurl);
//     fs.appendFile("log.txt",log,(error,data)=>{
//         switch(myurl.pathname){
            
//             case '/':
//           res.end("Hello from Server again");break;
//           case '/about':
//             const username=myurl.query.name;
//             res.end(` Hi ${username}`);break;
//             case '/search':
//                 const search=myurl.query.search_query;
//                 res.end("here. are results for"+search);break;
//             default:
//                 res.end("404 nott found");
//         }
//     });
// }

app.listen(8000,()=>console.log("server strated"))
// const server=http.createServer(app)
// server.listen(8000,()=>console.log("server strated"));

