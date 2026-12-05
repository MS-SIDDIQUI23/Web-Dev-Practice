// 1. HOISTING (var vs let/const vs function)
console.log("--- 1. Hoisting ---")
console.log("var hoisting:", a); // undefined (hoist ho kar undefined milta he)
var a = 10;
// let/const Temporal Dead Zone (TDZ) mein hote hain declaration se pehle:
// console.log(b); // ReferenceError aayega agar uncomment karain
let b = 20;
sayHello(); //Function Declaration poora hoist hota hai, isliye pehle bhi chale import { compose, graphql } from 'react-apollo'
function sayHello() {
    console.log("Hello! (Function hoisting)");
}

// 2. SCOOP CHAIN (Ghar ke andar se bahar dekhna)
console.log("--- 2. Scoop Chain ---");
let globalVar = "I'm Global";
function outer() {
    let outerVar = "I'm Outer";
    function inner() {
        console.log(globalVar + "|" + outerVar);
    }
    inner();
}
outer();

// 3. CLOSUERS (Memory yaad rakhna)
console.log("--- 3. Closuers ---");
function outerFunction() {
    let count = 0; // outer Variable
    return function innerFunction() {
        count++; //outer ki memory yaad rakhi hui he
        return count;
    };
}
const counter = outerFunction(); // outerFunction ka kaam khatam, par 'count' zinda useImperativeHandle(
  console.log("Counter 1st call:", counter()); // 1
  console.log("Counter 2nd call:", counter()); // 2
   