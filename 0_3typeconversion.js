let score="234";

console.log(typeof(score));

let valueConversion=Number(score);

console.log(valueConversion);
console.log(typeof(valueConversion));

/// if put a number  in string "1234ffbdr" then  terminal will return NaN

// "33"-> 33
// "33DEFV"-> NaN  /// BUT ITS TYPE WILL be number  cause of conversion
 let  isLoggedin=1;

 let booleanIsLoggedIn=Boolean(isLoggedin);
   console.log(booleanIsLoggedIn);
// in boolean   string =>      ""-> false "anything"-> true


let num=125635;
let str=String(num);
console.log(str);
console.log(typeof str);


//*******************************************operations************************************* */

let value=3;
let val=-value; // this value will become the negative value
console.log(val);
let str1="hello";
let str2=" hitesh";
let str3=str1+str2;
console.log(str3);

console.log("1"+2);
console.log(1+"2");
console.log("1"+2+2); // op=> 122 if string in fitst first then  complete things gonna conversion in string 
console.log(1+2+"2");// op=> 23 if string in last then string conversion will perform in the last



//****************************** comparisions *************************************** */

console.log("2">1);//true
console.log("02">1);//true
console.log(null==0);//false
console.log(null>0);//false
console.log(null>=0);//true

/// ===

console.log("2"===2);//false
console.log("2"==="2");//true