//arrays-> object;
const myArr= [0,1,2,3,4];

const mixArr=[0,1,2,3,3,"hitesh", true];

const newArr=new Array(1,2,3,3,4);
console.log(myArr[0]);


//arrays method

myArr.push(9);//psuh the eleemnt at the last 
console.log(myArr);
myArr.pop();// remove the last elemnt in array 

// interesting functions 

myArr.unshift(9);// add element int the first idx of arraya nd resize  
console.log(myArr);
myArr.shift();//remove element int the first idx of arraya nd resize  
console.log(myArr);
console.log(myArr.includes(8));

console.log(myArr.join());// its converts  array in string as it as // o/p-> 0,1,2,3,4
console.log(typeof(myArr.join()));// string

//// slice and splice 

console.log("orginal:", myArr);
console.log("B",myArr.slice(1,3));// last elemnt is not inclusive // o/p-> B [ 1, 2 ]
console.log("c", myArr.splice(1,3));// imp->  last element is inclusive and its also delete those element  // o/p-> c [ 1, 2, 3 ] this is  deleted in original array  after this only original array will be the [0,4]

