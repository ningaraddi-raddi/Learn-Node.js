const EventEmitter = require('events');

class myEmitter extends EventEmitter{
    constructor(){
        super();
        this.greeting='Hello';
    }

    greet(name){
        console.log('greeting',`${this.greeting}, ${name}!`);
    }
}

const myCustomEventEmitter=new myEmitter();

// Register an event listener for the 'greet' event
myCustomEventEmitter.on('greeting',(name)=>{
    myCustomEventEmitter.greet(name);
})  

// Emit the 'greet' event
myCustomEventEmitter.emit('greeting','Abhishek Reddy');