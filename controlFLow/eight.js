const myNums=[1,2,3];



const total =myNums.reduce(function(acc,currentVal){
    console.log(`accumulator: ${acc},&&currentVal:${currentVal}`);
    return acc+currentVal;/// eske bad value accumulator me jake total me jati h
},0)// jaha se accumulator start karna ho

console.log(total);