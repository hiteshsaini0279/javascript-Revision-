/// map  -> it return the values

const myNums=[1,2,3,6,5,4,9,8,7,10];

const newNUms=myNums.map((num)=>num+10);

console.log(newNUms);

/// chaining of functions


const userPrice=myNums
                      .map((num)=> num*15)
                      .map((num)=> num+1)
                      .filter((num)=> num>50);
    
console.log(userPrice);