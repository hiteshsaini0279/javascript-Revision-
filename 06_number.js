const score=400;
console.log(score);


const balance=new Number(100);//object

console.log(balance);

console.log(balance.toFixed(2));//100.00
const balNUmber=123.5689;

console.log(balNUmber.toPrecision(4))//123.6

const value=1000000;
console.log(value.toLocaleString('en-IN'));//10,00,000


// ++++++++++++++++++++++ Maths ++++++++++++++++++++++++++++++++++++++++
console.log(Math.abs(-56));
console.log(Math.round(4.4)); // 4.4->4 and 4.6-> 5

//interesting
console.log(Math.ceil(4.2));// 4.2-> 5
console.log(Math.floor(4.2));// 4.2-> 4



//Math random 

console.log(Math.random()*10);

console.log(Math.floor((Math.random()*10)));
const min= 10;
const max=20;

console.log(Math.floor(Math.random()*(max-min+1))+min);