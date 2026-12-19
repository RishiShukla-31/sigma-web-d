//Write a program to caluculate the Factorial of a number using reduce() and for loops 

//Reduce() is function 
let arr = [1,2,3,4,5]
let fact = arr.reduce((a,b)=>{
    return a*b;
})
console.log(fact);


//using for loop
// let a = 1;
// for(let i = 1; i <= 6; i++){
//     a = i*a;
// }

// console.log(a);