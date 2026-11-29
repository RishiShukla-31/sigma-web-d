console.log("hey this is Rishi");

//data type and variables
var a = 5;
//a = a+1;
let b = 6;
let c = "Rishi";

//variables not start with number
let _d = 10; //vaild
// var 55e = 10; // not valid because variable name start with a number


/*console.log( a + b + 9);
console.log(typeof a, typeof b, typeof c)*/


//const a1 = 6; // const value cannnot be change because it is constant
//a1 = a1 + 1;  // this will not work , this is Not Allowed 

// var vs let data type 
//var is global and let is scope which means let can only use in function or near by it

{
    let a = 67;
    console.log(a);
}
console.log(a);



let x = "Rishi";
let y = 22;
let z = 3.55;
const p =  true; 
let q = undefined;
let r = null;


console.log(x, y, z, p, q, r)
console.log(typeof x, typeof y, typeof z, typeof p, typeof q, typeof r)


//object o
let o = {
    name: "Risih",          //here name is key and Risi is value,
    "Job role": "web dev",   // job role is key and web dev is value
    "is_handsome":true
}
console.log(o);
o.salary = "100croroes";
console.log(o);
o.salary = "500croroes";
console.log(o);