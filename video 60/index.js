console.log("This is string");

let a = "Rishi";
console.log(a);


console.log(a[0]);
console.log(a[1]);
console.log(a[2]);
console.log(a[3]);
console.log(a[4]);

//length
console.log(a.length);


let name = "Rishi";
let friend = "Rohit";
console.log("His name is " + name + " and his friend name is " + friend);

//template literals, we can insert variable directly in template literals. This is called string interpolation
console.log(`his name is ${name} and his friend name is ${friend}`);


//t = tab
//n = newline
//r = carring return
console.log("Ris'hi")
console.log('Ris"hi')
console.log("Ris\"hi")
console.log("Ris\nhi") //new line


//uppper case
let b = "shukla";
console.log(b.toUpperCase());

//lowe case
let c = "SHUKLA";
console.log(c.toLowerCase());

//length
let d = "SHUKLA";
console.log(d.length);


//Slice
let e = "Rishi-Shukla"
console.log(e.slice(1, 6)); //from index 1 to 6
console.log(e.slice(1)); //from index to 1 whole string

//replce 
console.log(e.replace("Shukla", "Messi"));

//concatenated
console.log(e.concat(a, " Virat", " Kholi"));

//remove whitespace
let real_name = " Rohit Sharma ";
console.log(real_name.trim());


//string are immutable
console.log(e);

//more about string functions
console.log(e.charAt(0));

console.log(e.indexOf("S"));

console.log(e.startsWith("Ris"));
console.log(e.endsWith("kla"));