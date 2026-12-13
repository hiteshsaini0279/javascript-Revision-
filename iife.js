//immmediately invokewd  function expression


// ye apn esliye karkte h qki function turant excute ho jaye jyada time na le execution me 
// main ye b h ki ye gobal variable pollution ko b kam krta h  example -> dataase connection me 
 // iife ka use 

// named iife
 (function chai(){
    console.log(`DB CONNECTED`);
 })();// yaha semi colon jaruri  function ko end karne ke liye 
// ()();  -> aise me first parantheses function ke liye or second execution ke liye 


//unnamed iife 
((name)=>{
    console.log(`${name} db second connected`);
})('hitesh');//hitesh db second connected