// const crypto=require("crypto"); 
// crypto.pbkdf2("password","salt",5000,10,"sha512",(error,key)=>{
//     console.log("key",key)
// })
console.log("Start");

const fs=require("fs")
fs.readFile("./file.txt","utf8",()=>{
    console.log("in file");
    
})
setTimeout(()=>{
    console.log("In timeout");
    
},50000)
console.log("end");
