const height_Value=document.getElementById('height');
const weight_Value=document.getElementById('weight');
const bmi_value=document.getElementById('bmi-value');
const calculateButton=document.getElementById('calculate');


calculateButton.onclick=function(){
    const first=height_Value.value;
  const second=weight_Value.value;
 const bmi=(second*10000)/(first*first);
 bmi_value.innerText='';
 const textNode =document.createTextNode(bmi);
 bmi_value.appendChild(textNode);
}