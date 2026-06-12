let age= 5;

if (age>18){
    console.log("you can drive");
}
else{
    console.log("cannot drive");
}

let grace=2;
console.log(grace*age);
console.log(grace+age);
console.log(grace**age);
console.log(grace%age);
console.log(grace-age);

let num1=3, num2="3"
if(num1==num2){
console.log("values are  equal");
}
if(num1===num2){
console.log("values  and types are  equal");
}
else{
    console.log("values  and types are not  equal");
}
console.log(!true)
console.log(grace!= age && grace==age)
//ternary operator
let a=3, b=5;
let c=a>b ? (a+b) :(b-a);
console.log(c)