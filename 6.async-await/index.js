//wait for the promise to return 

function delayfn(time){
    return new Promise((resolve)=>{
        setTimeout(resolve,time);
    })
}

console.log("Before delay");

async function waitDelay(){
    //wait for the promise to resolve
    await delayfn(2000);
    console.log("2 seconds have passed");
}

waitDelay();



//async await with error handling
async function dividefn(num1,num2){
    try {
        if(num2===0){
            throw new Error("Denominator cannot be zero");
            
           
        }
        return num1/num2;
        
    } catch (error) {
        console.log(err);
    }
}

async function mainFn(){
    console.log(await dividefn(10,2));
    console.log(await dividefn(10,0));
}

mainFn();