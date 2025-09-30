const fs=require('fs');

fs.readFile('input.txt','utf-8',(err,data)=>{
    if(err){
        console.log("error reading the file",err);
        return;
    }

    console.log(data);
    const modifyFile=data.toUpperCase();

    fs.writeFile('output.txt',modifyFile,(err)=>{
        if(err){
            console.log("error writing the file",err);
        }
        console.log("file written successfully");


        fs.readFile('output.txt','utf-8',(err,data)=>{
            if(err){
                console.log("error reading the file",err);
                return;
            }
            console.log("data from the output file",data);
        })
    })
})