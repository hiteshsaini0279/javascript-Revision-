// singlton object -> where we can create only object
// Object.create



// object literals
const mySym=Symbol("key1");
const myObj={
    name:"hitesh",
    "full name":"hitehs Kumar",//for access this we do have to use ["full name"]
    class:4,
    [mySym]:"mykey1",/// this do have way to create to create symbol in object
    number:9212357878,
    email:"hitseh@google.com",
    location:"mundru",
}

console.log(myObj.name);// first way access
console.log(myObj["name"]);// second way 
console.log(myObj["email"]);
console.log(myObj["full name"]);// this is only way  to access the this type of values
console.log(myObj[mySym]);// this is only way  to access the symbol


//changes in object

myObj.email="hitesh@openAi.com";
// Object.freeze(myObj);//-> after this no change will work with it
myObj.email="hitesh@amazon.com";
console.log(myObj);

myObj.greetings=function(){
    console.log(`helllo loggo ${myObj.name}`);
}
console.log(myObj.greetings());//for function we  do have to use patentheses()

//singleton object  define way

const tinderUser=new Object();
tinderUser.id="a34w234675";
tinderUser.name="anumpam kher";
tinderUser.isLoggedIn=true;
console.log(tinderUser);//{ id: 'a34w234675', name: 'anumpam kher', isLoggedIn: true }

const regularUser={
email:"hitusaini0738@gmail.com",
fullname:{
    userName:{
        firstName:"hitesh",
        lastName:"saini",
    }
}
}
console.log(regularUser.fullname.userName?.firstName);
console.log(regularUser.fullname.userName?.lastName);
//// object merging in single objext


const obj1={1:"a",2:"b"};
const obj2={3:"c",4:"d"};
//first way of ibject merging
const obj3=Object.assign(obj1,obj2);
console.log(obj3);
//second way array spreading method
const obj4={...obj1,...obj2};
console.log(obj4);
//both ways willl return same output

const  objArr=[
    {
        id:1,
        name:"ranu modal",
    },
      {
        id:1,
        name:"ranu modal",
    },  {
        id:1,
        name:"ranu modal",
    },  {
        id:1,
        name:"ranu modal",
    },
]
console.log(objArr[1].id);
console.log(Object.keys(myObj));// through this we can find the all keys of object in array
console.log(Object.values(myObj));// through this we can find the all values of object in array

//destructuring
const course={
    courseName:"javascipt mastery",
    coursePrice:"1258",
    courseInstructor:"Hitesh saini",
}
console.log(course.courseInstructor);

//another way to use  object parameter

const{courseInstructor}=course;
 console.log(courseInstructor);// o/p->Hitesh saini
 //another second way to use  object parameter
 const{courseInstructor:Instructor}=course;
 console.log(Instructor);// o/p->Hitesh saini

 