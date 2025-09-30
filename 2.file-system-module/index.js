const fs=require('fs');
const path=require('path');


console.log(__dirname)
//creating the folder in the current directory
const dataFolder=path.join(__dirname,'/data');

if(!fs.existsSync(dataFolder)){
    fs.mkdirSync(dataFolder);
    console.log("folder created");
}



//now i want to create the file in the data folder
const filePath=path.join(dataFolder,'/hello.txt');

fs.writeFileSync(filePath,"hello from node js file system module");



//now i want to read the file which i created
const readFromFile=fs.readFileSync(filePath,'utf-8');

console.log("File Content:",readFromFile);

//now i want to append some data to the file
fs.appendFileSync(filePath,"\n this is the new line i am adding");



//now we will learn the async way of creating the file 
const asyncFilePath=path.join(dataFolder,'/asyncHello.txt');
fs.writeFile(asyncFilePath,"hello world from the async file",(err)=>{
    if(err){
        throw err;
    }
    console.log("file created successfully");
})

//now we will learn reading from the file we created 
fs.readFile(asyncFilePath,'utf-8',(err,data)=>{
    if(err){
        throw err;
    }
    console.log("async file data",data);
})

//now we will learn appending to the file
fs.appendFile(asyncFilePath,"\n this is the new line added in the async file",(err)=>{
    if(err){
        throw err;
    }
    console.log("data appended successfully");
})