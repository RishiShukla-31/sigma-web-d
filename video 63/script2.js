// let a1 = [1, 2, 3];
// let a2 = [4, 5, 6];
// let a3 = [7, 8, 9];

// let array = a1.concat(a2, a3); //it will concat the array [1,2,3,4,5,6,7,8,9] but don't change anything in a1 array

// // console.log(array);
// // console.log(a1);


// let a4 = [1,4,2,5,6,3,9,8,7,10];
// let sorting = a4.sort((a,b)=>a-b);
// console.log(sorting);



//splice
let numbers = [1,2,3,4,5];
// numbers.splice(1, 3); //pick from index 1 to 3 and remove them 
// console.log(numbers);

// numbers.splice(1,3, 222, 333, 444); // remove 1 to 3 and put 222, 333 in place of 
// console.log(numbers);

// slice
let newNum = numbers.slice(1,3);
console.log(newNum);

//reverse
let rev = numbers.reverse();
console.log(rev);
