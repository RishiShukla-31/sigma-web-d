//Map filter reduce
let arr = [1, 7, 99, 2, 67];
// let newArr = [];
// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
//     newArr.push(element**2);
// }

// Short Hand of it using map
let newArr = arr.map((element, index, array)=>{
    return element**2;
})

console.log(arr)
console.log(newArr);

// filter
const greaterThanSeven = (e) => {
    if(e >= 7){
        return true; 
    }else{
        return false;
    }
}

console.log(newArr.filter(greaterThanSeven))

//reduce
let arr2 = [1,2,3,4,5,6];
const red = (a, b)=>{
    return a+b;
}
console.log(arr2.reduce(red));


//Array.from is use to convert a string into a array form also used for if i want to make array of any object than i can also use it 
let name = Array.from("Rishi");
console.log(name);