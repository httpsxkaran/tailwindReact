// var a = document.querySelector("#center");

// a.addEventListener("mousemove", function(){
//     console.log("Hey");
//     console.log(a.getBoundingClientRect());
// });

// let a = 12, b = 25, c = 7, d = 18;

// let e = (a > b && a > c && a > d) ? a :(b > c && b > d) ? b : (c > d) ? c : d;

// console.log("Largest number is : ", e);

// (function(a, b, c, d) 

// let a = 3;
// a = a++ + a++ + ++a;
// console.log(a); 

// let a = 9;
// a = --a + a++ + --a
// console.log(a); 

// let c = 100;
// while(c>=80){
//     console.log(c);
//     c--;
// }

// let d = 123;
// let sum=0;
// while(d>0){
//     let r = d%10;
//     sum+=r;
//     d= Math.floor(d/10);
// }
// console.log("Sum of digits is : ", sum);

// let f = 23456
// let e = f;
// let even = []
// let odd = []
// while(e>0){
//  let r = e%10;
//  if(r%2==0) even.push(r);
//  else odd.push(r);
//  e = Math.floor(e/10);
// }
// console.log(`The even number in ${f} are ${even}`)
// console.log(`The odd number in ${f} are ${odd}`)

// let add = even.reduce((sum, current)=>{return sum+current},0);
// // console.log(add);
// let add2 = odd.reduce((sum, current)=>{return sum+current},0);
// console.log(`The sum of even number is : ${add}`);
// console.log(`The sum of odd number is : ${add2}`);

function one (i= 0){
    console.log(i);
    if(i>3)return;
    one(i+1);
    console.log(i);
}
one();