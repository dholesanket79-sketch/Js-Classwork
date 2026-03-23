const fruits = ["Apple", "Banana", "Mango"];

const [a1, a2, a3] = fruits;

console.log(a3);  
console.log(a1); 
console.log(a2);  

//(B)
const student = {
    name: "Sanket",
    age: 20,
    course: "BSC-IT"
};

const { name, age, course } = student;

console.log(name, age, course);