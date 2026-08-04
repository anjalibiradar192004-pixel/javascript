// 
// let age = 18;
// if(age >= 18) {
//     console.log("Eligible");
// }
// 
//     let num = 0;
//     if(num >= 0) {
//         console.log("It is positive");
//     }
//     else{
//         console.log("Its negative");
//     }
//

// 
//     let markes  = 60;
//     if(markes >= 40) {
//         console.log("He is passed");
//     }
//     else if(markes >= 80){
//         console.log("he is distinction")
//     }
//     else {
//         console.log("He is failed");
//     }
// 


// 
//     let i = 0;
//     for(i = 0; i<=10; i++) {
//         console.log(i)
//     }
// 

// 
//     let num = 1;
//     while(num <= 5) {
//         console.log(num)
//         num++
//     }
// 

// 
//     let result = "A";
//     switch(result) {
//     case "A":
//         console.log("Excellent")
//         break;
//     case "B":
//         console.log("Good")
//         break;
//     case "C":
//         console.log("Average")
//         break;
//     }
// 
// 
//     let result = 3;
//     switch(result) {
//     case 3:
//     case 4:
//         case 5:
//         console.log("Summer")
//         break;
//     case 11:
//     case 12:
//     case 1:
//     case 2:
//         console.log("Winter")
//         break;
//     case 6:
//     case 7:
//     case 8:
//     case 9:
//         console.log("Rainy")
//         break;
//     }
// 

//   do{
//         pin = parseInt(prompt("Enter PIN: "));
//     } while (pin !== 1234 );
//     console.log("Access Geanted");

//  let fruits = ["Apple", "Banana", "Mango"];
//  for (let fruit of fruits) {
//     console.log(fruit);
//  }
 
let student = {name:"John", age:22, grade:"A"};
for(let key in student) {
    console.log(key + " is " + student[key]);
}