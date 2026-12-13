// primitive 

// 7 types: string,number, boolean, null(empty),undefined,symbol(make element unique),BigInt

const id= Symbol('12');
const accountId=Symbol('12');

console.log(id===accountId); //false

// non primitive / refrence  datatype


// array, object, functions
const arr=[1,2,2,3,3];
const myObj= {
    name:"hitesh",
    age:12
};
console.log(myObj);

const myFunc=function(){
    console.log("hello hitesh");
}
myFunc();

console.log(typeof(myFunc));// function
console.log(typeof(myObj)); // object

// *++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// stack(primitve ) and heap memory(non primitve )


let myYoutubename="hiteshsainidot.com";
let anotherName= myYoutubename;
console.log(anotherName);
anotherName="chaiwithHitesh";

console.log(myYoutubename);
console.log(anotherName);


let user1={
    name:"hitesh",
    email:"hiteshsaini0277@gmail.com",
}
let user2=user1;
user2.email="hitesh@google.com";
console.log(user1.email);
console.log(user2.email);