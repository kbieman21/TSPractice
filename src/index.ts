// data types and defining those

let grade: string = "B";
let isStudent: boolean = true;
let age: number = 10;

// if statements
console.log("\n===============================if statements=============");
if(age >=18){
    console.log("he is an adult");
    
}else{
    console.log("He is not an adult");
    
}

if(grade === "A"){
    console.log("Excelent");
    
}else if(grade==="B"){
    console.log("Waytogo");
    
}else{
    console.log("Comeon");
    
}

if(isStudent){
    console.log("Welcome back");
    
}else{
    console.log("Please check in the office");
    
}

// Arrays and for loops
console.log("\n===============================Arrays and Loops=============");
let numbers: number[] = [];

for(let i=1; i<=5;i++){
    numbers.push(i);
}

console.log(numbers);

let double: number[] = [];
for(let num of numbers){
    double.push(num*2);
}
console.log(double);

// functions
console.log("\n========================functions================");
//below function returns a number
function add(a:number, b: number): number{
    return a+b;
    //this wouldn't work
    //console.log(a+b);
    
}

//if we aren't returning anything, then we signify with 'void keyword
function adds(a:number, b: number): void{
    //return a+b;
    //this wouldn't work
    console.log(a+b);
    
}

console.log(add(3,4));


function greet(name: string): string{
    return `Hello, ${name}`
}

console.log(greet("OptimusPrima"));

function isEven(num: number): boolean{
    return num%2 == 0;
}

console.log("Is ten even", isEven(152));

console.log("Is seven even", isEven(7));



//Objects
console.log("\n========================User Objects================");

type User = {
    id: number,
    username: string,
    email: string,
    age?: number //this is optional but not the others
}

const user1: User = {id: 1, username: 'OptimasPrima', email: 'bob@gmail.com'}
console.log(user1);


function greeing(name: string, title?: string): string{
    if(title){

        return `Hell ${title} ${name}`
    }else{
        return `Hell ${name}`
    }
    
}

console.log(greeing("Coloton"));
console.log(greeing("Coloton", "Saint"));
