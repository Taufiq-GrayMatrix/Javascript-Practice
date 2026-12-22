const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("message",(username)=>{
    console.log("Welcome",username);
});

emitter.emit("message", "Rahul");