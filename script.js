//Using require
//**use only one either require or import


// let n = 5; 

// for(let i=0; i <n ; i++) {
//     console.log("hello" , i);
// }

// console.log("Bye");

// let args = process.argv;
// for(let i=2; i<args.length; i++) {
//     console.log("hello & welcome to : " , args[i]);
// }

// const math = require("./math");

// console.log(math.sum(2,3));
// console.log(math.sub(3,2));
// console.log(math.PI);

// const info = require("./flowers");

// console.log(info[0].name);

//using import
import {sum ,PI} from "./math.js";
// import { generate } from "random-words";

console.log(sum(1,2));
// console.log(generate());