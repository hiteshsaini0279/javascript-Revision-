var c=200;

let a=300;
if(true){
    let a=20;
    console.log("Innner:",a);/// block scope reason to printing 20
    var c =550;
}
console.log(a);// gobal scope value will be printed -> 300
console.log(c);// function will work reason  and o/p-> 550


function one(){
    const element ="hitesh";
    function two(){
        const website="hitesh.com";
        console.log(element); // it will be printed cause it is the lexical scope 
    }
    // console.log(website); /// it will return the error cause this website elememnt is block scope
    two();

}
one();// after the variable declearation value will be printed
//this term also work in nested if else condition
if(true){
    const username="hitesh";
    if(username==="hitesh"){
        const websiteVal="hitesh.com";
        console.log(username);
    }
    // console.log(websiteVal);// it will throw  the error ;
}


//====================================Hoisting(important ) ============================================
console.log(addOne(4));// it will be printed because it is function AND IN IT ANY VARIABLE  DOES NOT HOLLD THE  VALUE
function addOne(num){
    return num+1;
}
addTwo(6); ///it will not be printed because it is expression AND IN IT  VARIABLE   HOLDs THE  VALUE and it also throw the error
const addTwo=function(num){
    return num+2;
}
console.log(addTwo(7));// it will be the printed  but if we  make the the scope bfore called expression


// this called hoisting