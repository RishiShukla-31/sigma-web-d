// arrays are mutable, but string are immutable
let arr = [1,2,3,4,5];
// Index   0,1,2,3,4

arr[0] = 200;
// console.log(typeof arr);
// console.log(arr);
// console.log(arr.length);


// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);
// console.log(arr[3]);
// console.log(arr[4]);


// toString and Join
console.log(arr.toString());
console.log(arr.join(" 🦁 ")); 



// shift brother of pop
// unshift brother of push


console.log(arr.pop(5))         //pop means pit it up from the array (Nikal lo)
console.log(arr);

console.log(arr.push(100));     //push , push a element at the end
console.log(arr);

console.log(arr.push("Rishi")); //push , push a element at the end
console.log(arr);


arr.shift();                    //shift remove the element from the beginning(shift is bother of pop) 
console.log(arr);

arr.unshift(1000)               //unshift put a element in the beginning(unshift is brother of push)
console.log(arr);


delete arr[5]; 
console.log(arr);
console.log(arr.length)
console.log(arr[6]); // it's show's undefined beacuse memory is allocated but there is no value that's why it's showing up undefined