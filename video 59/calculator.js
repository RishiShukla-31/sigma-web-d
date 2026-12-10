/*create a faulty calculator using JavaScript

this is faulty calculator does following:
1. it take tow number as input from the user
2. It perform wrong operation as follow 
+ = -
* = + 
- = /
/ = **

it performs wrong operation 10% of the time 

*/


let num1 = Number(prompt("Enter a number:- "));
let num2 = Number(prompt("Enter a number:- "));

let operation = prompt("Enter operator (+, -, /, *)");

let random = Math.random();

if(random < 0.1){
    //faulty caculator

    if(operation == "+"){
        console.log(num1 - num2);
    }
    else if(operation == "*"){
        console.log(num1 + num2);
    }
    else if(operation == "-"){
        console.log(num1 / num2);
    }else if(operation == "/"){
        console.log(num1 ** num2);
    }
}
else{
    // correct caculator
       if(operation == "+"){
        console.log(num1 + num2);
    }
    else if(operation == "*"){
        console.log(num1 * num2);
    }
    else if(operation == "-"){
        console.log(num1 - num2);
    }else if(operation == "/"){
        console.log(num1 / num2);
    }

}

console.log()