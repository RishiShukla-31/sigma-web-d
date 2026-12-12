/*create a business name generator by combining list of adjectives and shop name and another word

Adjectives:
crazy
Amazing
hub

Shop Name:
Engine
Food 
Garments

Another Word:
Bros
Limited
Hub 
*/


//Adjectives;
let adj1 = "Crazy";
let adj2 = "Amazing";
let adj3 = "Hub";


//Shop Name;
let shop1 = "Engine";
let shop2 = "food";
let shop3 = "garments";


//Another Wrod
let AW1 = "Bros";
let AW2 = "Limited";
let AW3 = "Hub";



//Math.floor is use to remove decimal value
let random1 = Math.floor(Math.random() * 3) + 1; 
let random2 = Math.floor(Math.random() * 3) + 1;
let random3 = Math.floor(Math.random() * 3) + 1;


let Adjectives;
if(random1 == 1){
    Adjectives = adj1;
}
else if(random2 == 2){
    Adjectives = adj2;
}
else{
    Adjectives = adj3;
}

let Shop;
if(random1 == 1){
    Shop = shop1;
}
else if(random2 == 2){
    Shop = shop2;
}
else{
    Shop = shop3;
}

let  AnotherWord;
if(random1 == 1){
    AnotherWord = AW1;
}
else if(random2 == 2){
    AnotherWord = AW2;
}
else{
    AnotherWord = AW3;
}

console.log(Adjectives + " " + Shop + " " + AnotherWord);