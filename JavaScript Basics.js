const name="Ahnaf";
const ID=233456789;
let cgpa=3.90;
let enrolled = true;
let graduationy=2028;

console.log(name);
console.log(ID);
console.log(cgpa);
console.log(enrolled);
console.log(graduationy);
console.log(typeof name);
console.log(typeof ID);

/* Variables,operators
practical exercise
Let's simulate a university marks calculation.

You have three subjects:
- Web Programming: 85
- Database Systems: 78
- Mathematics: 92
Your tasks:
1. Declare three variables using const.
2. Calculate the total marks.
3. Calculate the average marks.
4. Calculate the remainder when the total is divided by 7.
5. Declare a variable bonus with value 5.
6. Add the bonus to the average using +=.
7. Print the final average.
8. Check whether the final average is greater than or equal to 85 using >=. */

const web=85;
const dbms=78;
const math=92;

let total=web+dbms+math;
let avg=total/3;
let remain=total%7;
let bonus=5;
avg+=bonus;
console.log(avg);
console.log(avg>=85);


/*arrays,functions
Scenario: Student Course Management System

You need to create a small JavaScript program that manages a student's information.

Requirements:
1. Create a variable studentName containing "Ahnaf Shahriar".
2. Create an array named subjects containing three subjects:
   - Web Programming
   - Database Systems
   - Algorithms
3. Print the student's name in uppercase.
4. Print the total number of characters in the student's name.
5. Add "Artificial Intelligence" to the subjects array using .push().
6. Print the complete subjects array.
7. Create a function called displayStudent() that accepts a student's name and prints a welcome message using a template literal.
8. Create another function called getTotal() that accepts three numbers and returns their sum.
9. Call getTotal() with 85, 78 and 92, then print the returned result.*/

const studentName="Ahnaf Shahriar";

let subjects = ["Web Programming" ,"Database Systems", "Algorithms"];

console.log(studentName.toUpperCase(studentName));
console.log(studentName.length);

subjects.push("Artificial Intelligence");
console.log(subjects);

function displayStudent(name){
    console.log('Welcome '+name+'!');
}
displayStudent("Elon");


function getTotal(a,b,c){
    return a+b+c;
}

console.log(getTotal(85,78,92));
