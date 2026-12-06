console.log("hello i am learning conditional")


// let a = 5;

// if(a > 18){
//     console.log("you can drive")
// }else{
//     console.log("you can't drive")
// }



let age = 17;
let grace = 2;

//Arithmetic Operator
console.log(age + grace)
console.log(age - grace)
console.log(age * grace)
console.log(age / grace)
console.log(age ** grace)   //this is 17^2 
console.log(age % grace)    //modulus    

//Assignment Operator
age+=grace;
console.log(age);   //17+2 = 19
age-=grace;
console.log(age);   //19-2 = 17
age*=grace;
console.log(age);   //17*2 = 34
age/=grace;
console.log(age);   //34/2 = 17
age**=grace;
console.log(age);   //17^2 = 289


if((age + grace) > 18){
    console.log("you can drive")
}else{
    console.log("you can't drive")
}