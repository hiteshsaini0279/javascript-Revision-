const guessField = document.getElementById('guessField');
const submitGuess= document.getElementById('submitGuess');
const feedback= document.getElementById('feedback');
const previousguesses = document.getElementById('previous-guesses');
const remaining= document.getElementById('remaining');
const result= document.getElementById('result');
   let arr=[];
   const random = Math.floor((Math.random()*100)+1);

submitGuess.onclick=function(){
if (arr.length === 10 && val !== random) {
    alert("❌ Game Over! All 10 attempts completed.");
    submitGuess.disabled = true;
    guessField.disabled = true;
}
    const val = Number(guessField.value);
    if(!val){
alert("🎯 Please enter a number!");
    }else{
       
        arr.push(val);
        if(val==random){
      const msg="🎉 Congratulations! You guessed the correct number!";
        const text=document.createTextNode(msg);
        result.appendChild(text);
        alert("🎉 Congratulations! You guessed the correct number!");
       
        }else{
         alert("❌ Wrong guess! Try again.");
         
         const prev=arr[arr.length-1];
         const text=document.createTextNode(prev);
          const text2=document.createTextNode(10-`${arr.length}`);
          remaining.innerHTML="";
          remaining.appendChild(text2);
          previousguesses.innerHTML="";
          previousguesses.appendChild(text);
        }
    }



}