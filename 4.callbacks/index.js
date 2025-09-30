

function person(name,callbackfn){
    console.log(`hello ${name}`);
    callbackfn();
}


function callme(){
    console.log("i live in india");
}


person("Abhishek Reddy",callme);



const fs=require('fs');


fs.readFile('input.txt','utf-8',(err,data)=>{
    if(err){
        console.log("error reading the file",err);
        return;
    }
    console.log(data);
})