const user={
    username:"hitesh",
    price:999,
    welcomeMesage:function(){
  console.log(`${this.username},welcome to this website`); // we have used "this" to access or refer  all variables in that object or context .. esme same object ke sare variables ko refer krta h
    }
}
//this ka use only object me ho skta h function me use nahi kar skte if we use that in function that will get back to us undefinded




user.welcomeMesage();//hitesh,welcome to this website
user.username="saini";
user.welcomeMesage();//sam,welcome to this website



//arrow function

const chai=()=>{
    let username=`hitesh`;
    console.log(username);
}
chai();///hitesh
// explicit way to use  arrow function
const addTwo=(num1,num2)=>{
    return num1+num2;
}
// implicit way to use arrow function , es tarike me ek hi line me likhna pdta h or curly {} bracket  use  nahi hote// react me use hota h bhut jyada 
const threeAdd=(num,num1,num2)=>(num+num1+num2);

//calling functions
console.log(addTwo(3,6));//9
console.log(threeAdd(1,2,3));//6
//if we return an object through implicit way
const objret=(num1, num2)=>({username:"hitesh"})//{username:"hitesh"}