
function sayMyName(){
    console.log("H");
        console.log("I");
            console.log("T");
                console.log("E");
                    console.log("S"); 
                       console.log("H");
}
sayMyName();
function addTwoNumber(number1, number2){
    console.log(number1+number2);
}
addTwoNumber(4,5);//9
const res=addTwoNumber(9,8);//undefined -reason it does not return  the value it jusst print that value
console.log(res);//undefined -reason it does not return  the value it jusst print that value
function addTwoNumberr(number1, number2){
    return number1+number2;
}
const result=addTwoNumberr(4,56);//60
console.log(result);//60

function WhoisloggedIn(username){
    if(username===undefined){
        return `please enter your username !!`;
    }
    return `${username} just logged in !!`;
}
console.log(WhoisloggedIn("hitesh"));//hitesh just logged in !!
console.log(WhoisloggedIn());//undefined just logged in !! // when value is not given  before to set if conditon
console.log(WhoisloggedIn());//o/p->please enter your username.....after adding if condtion
//// !username and username===undefined both are equal




///rest operator
function addCartPrice(...num1){
    return num1;
}
console.log(addCartPrice(200,120,450,852));//[200,120,450,852]
function addCartPricee(val1,val2,...num1){
    return num1;
}
console.log(addCartPricee(200,120,450,852));//[450,852]// reason -> because first seond value will be gone in val1 and val2 and alll other values will be gone in num1 rest operator and we return in function only resty operator variable 


const user={
    name:"Hitesh",
    price:199,
}
function userAddcartpriceDetails(anyobject){
    console.log(`username is ${anyobject.name} and the price is ${ anyobject.price}`);
}


userAddcartpriceDetails(user);

















































