const math=require('./math');
const fs=require('fs');
const os=require('os');
// // const{add,sub}=require('./math');
// // usimg this i can directly access add and sub functions
// console.log("Hey");
// // console.log(math);
// console.log(math.addfn(2,3));
// console.log(math.subfn(9,2));


// when a server sends a request it goes to event queue 
// after that it goes to event loop(LIFO) 
// if req is blocking(synchronous)->executes then and then only
// if req is non-blocking (async)->goes to thread pool where their are various threads(workers) which  after completing their work returns
// if more async then workers khatam ho jayenge 
// by deafult size of pool is 4 but we can get it by accesing type of cpu
// console.log(os.cpus().length());

// -------------BLOCKING------------ stored in a variable (sath sath execution)
// console.log("1");
// const res=fs.readFileSync('contacts.txt','utf-8');
// console.log(res);
// console.log("2");


// ------------NON-BLOCKING------------ gives result through a call back (badd me execution)
// console.log("1");
// fs.readFile('contacts.txt','utf-8',(err,res)=>{
// console.log(res);
// });

// console.log("2");
