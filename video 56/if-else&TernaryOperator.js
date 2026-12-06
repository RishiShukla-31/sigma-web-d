//if else-if else ladder


let a = 16;
let grace = 2;
let c = a+grace;

if(a > 18){
    console.log("you can ride and drive a car")
}else if(a > 15 && a < 18){
    console.log("you get grace " + c +" so now you can ride a bike")
}else{
    console.log("you are not allowed to ride or drive a car")
}


//Ternary Operator
// ? 
// : 

let x = 8;
let y = 10;
let z = x > y ? (x-y):(y-x);  //kind of short hand of if else condition in single line
console.log(z)
