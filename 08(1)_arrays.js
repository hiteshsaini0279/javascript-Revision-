const marvel_heroes=["ironman","Thor","spiderman"];
const DC_heroes=["batman","flash","superman"];
// marvel_heroes.push(DC_heroes); /// o/p->[ 'ironman', 'Thor', 'spiderman', [ 'batman', 'flash', 'superman' ] ]
// here  arrray take another array as a data in it complete 
console.log(marvel_heroes);

// console.log(marvel_heroes[3][2]);

const allHeroes= marvel_heroes.concat(DC_heroes);// element me save krne ka reason h ki concat naya array return karta h us array me change nahi karta h
///[ 'ironman', 'Thor', 'spiderman', 'batman', 'flash', 'superman' ]
console.log(allHeroes);

// new method and good to use

// spread
const all_neHeres=[...marvel_heroes,...DC_heroes];//[ 'ironman', 'Thor', 'spiderman', 'batman', 'flash', 'superman' ]
console.log(all_neHeres);

//flat methold
const anotherArray=[1,2,[2,58.96],[1,2,8],43,45,[1,23,4,[123,45,56]]];

const ansArray=anotherArray.flat(Infinity);// o/p->[
    // 1,  2,  2, 58.96,
    // 1,  2,  8,    43,
//    45,  1, 23,     4,
//   123, 45, 56
// ]
console.log(ansArray); 


console.log(Array.isArray("hitesh"));// false;
console.log(Array.from("Hitesh")); //[H,i,t,e,s,h]
console.log(Array.from({name:"hitesh"}));//o/p-> [] && reason-> because we did not mentioned which shoulld be convert key or value
let score=2334;
let score2=125;
let score3=145;
console.log(Array.of(score,score2,score3));//o/p->[ 2334, 125, 145 ]
