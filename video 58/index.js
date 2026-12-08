//function
//nice is name of function and name is value/parameter which is send to function
function nice(name) {               
    console.log("hey " + name + " you are nice!")
    console.log("hey " + name + " you are good!")
    console.log("hey " + name + " you are tshirt is nice!")
}

// nice("Rishi")        //Rishi is argument
// nice("Shukla")


function sum(a, b, c=3) {
    // console.log(a + b)
    console.log(a,b,c);
    return a + b + c;
}

result1 = sum(3, 5)
result2 = sum(4, 5)
result3 = sum(5, 5, 1)

console.log("the sum of these number is :- ", result1) 
console.log("the sum of these number is :- ", result2) 
console.log("the sum of these number is :- ", result3)



//Arrow Function
const func1 = (x)=>{        //func1 is a variable and also it is a function
    console.log("I am an arrow function :- ", x)
}

func1(34)
func1(44)
func1(54)