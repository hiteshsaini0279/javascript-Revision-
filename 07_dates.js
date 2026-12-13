// dates /// date is object in js 
//node 07_dates.js
let date= new Date();
console.log(date);// 2026-11-10T11:39:26.653Z

console.log(date.toString());//Tue Nov 10 2026 17:11:09 GMT+0530 (India Standard Time)// imp
console.log(date.toDateString());//Tue Nov 10 2026//imp
console.log(date.toISOString());//2026-11-10T11:43:50.582Z//imp
console.log(date.toLocaleDateString());//10/11/2026 // important 
console.log(date.toLocaleString());//10/11/2026, 5:13:50 pm // imp

//creating date by urself

let myFirstDate= new Date(2026,8,27);//27/9/2026

console.log(myFirstDate.toLocaleDateString());//27/9/2026
console.log(myFirstDate.toDateString());//Sun Sep 27 2026

let secondDate= new Date(`2023-08-26`);// 26/8/2023

console.log(secondDate.toLocaleDateString());


let mytimeStamp= Date.now();// in mili seconds
console.log(mytimeStamp);
console.log(secondDate.getTime());

console.log(Math.floor(Date.now()/1000));// in seconds 


/// note months index start with zero 
let newDate= new Date();
console.log(newDate);
console.log(newDate.getMonth()+1);
console.log(newDate.getFullYear());
console.log(newDate.getDay());