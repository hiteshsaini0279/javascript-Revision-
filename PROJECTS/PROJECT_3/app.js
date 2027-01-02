const hour= document.getElementById('hours');
const minute= document.getElementById('minutes');
const second= document.getElementById('seconds');
const ap=document.getElementById('ampm');

setInterval(function(){
    const time = new Date();
const H=time.getHours();
const m=time.getMinutes();
const s=time.getSeconds();


const ampm = H >= 12 ? "PM" : "AM";
    const text_1=document.createTextNode(H);
const text_2=document.createTextNode(m);
const text_3=document.createTextNode(s);
const text_4=document.createTextNode(ampm);
hour.innerHTML="";
second.innerHTML="";
minute.innerHTML="";
ap.innerHTML="";
hour.appendChild(text_1);
minute.appendChild(text_2);
second.appendChild(text_3);
ap.appendChild(text_4);
},1000);