
// for in loop use for object


const myObject={
    js:"javaScript",
    java:"java-app",
    switft:"swift by apple",
    py:"python",
}
for (const key in myObject) {
   console.log(key);
   console.log(myObject[key]);
    
    console.log(`${key} for ${myObject[key]}`);
}