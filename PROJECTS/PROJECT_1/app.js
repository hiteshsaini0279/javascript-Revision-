const redButton= document.getElementById('red');
const blueButton= document.getElementById('blue');
const greenButton= document.getElementById('green');
const yellowButton= document.getElementById('yellow');
const resetButton= document.getElementById('reset');
const body=document.querySelector('body');


redButton.onclick=function (){
      body.style.backgroundColor='red';
}

blueButton.onclick=function (){
      body.style.backgroundColor='blue';
}


greenButton.onclick=function (){
     body.style.backgroundColor='green';
}

yellowButton.onclick=function (){
  body.style.backgroundColor='yellow';
}

resetButton.onclick=function() {
     body.style.backgroundColor='white';
}
