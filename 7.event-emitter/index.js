const EventEmitter = require('events');

const myEmitter=new EventEmitter();

// Register an event listener for the 'greet' event
myEmitter.on('greet',(name)=>{
    console.log(`Hello, ${name}!`);
})

// Emit the 'greet' event
myEmitter.emit('greet','Abhishek Reddy');