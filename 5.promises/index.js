


function delayfn(time){
    return new Promise((resolve)=>{
        setTimeout(resolve,time);
    })
}

console.log("Before delay");

delayfn(2000).then(()=>{
    console.log("2 seconds have passed");
})


function dividefn(num1,num2){
    return new Promise((resolve,reject)=>{
        if(num2===0){
            reject("Denominator cannot be zero");
        }
        else{
            resolve(num1/num2);
        }
        
    })
}

dividefn(10,0).then((result)=>{
    console.log("Result is:",result);
}).
catch((err)=>{
    console.log("Error is:",err);
})