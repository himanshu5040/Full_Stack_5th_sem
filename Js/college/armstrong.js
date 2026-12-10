// write the program in js to check number is armstrong or not

// let n=153 ,order=0;
// let temp=n;
// let sum=0;
// const len=Math.abs(n).toString().length;

// while(temp>1){
//     let b=temp/10;
//     let rem=temp%10;
//     sum += Math.trunc(rem)**len;
//     temp=b;
// }
// if(sum==n){
//     console.log("Armstrong");
// }
// else{
//     console.log("Not Armstrong");
// }


//using function

// function isArmstrong(n){
// let order=0;
// let temp=n;
// let sum=0;
// const len=Math.abs(n).toString().length;

// while(temp>1){
//     let b=temp/10;
//     let rem=temp%10;
//     sum += Math.trunc(rem)**len;
//     temp=b;
// }
// if(sum==n){
//     return true;
// }
// else{
//     return false;
// }
// }
// function checkAndShow(){
//     let val1=document.getElementById("val1").value;
//     if(isArmstrong(val1)){
//         console.log("Armstrong");
//     }
//     else{
//         console.log("Not Armstrong");
//     }
// }


 // Arrow Function
const isArmstrong = (num) => {
    let original = num;
    let digits = num.toString().length;
    let sum = 0;

    while (num > 0) {
        let digit = num % 10;
        sum += digit ** digits;
        num = Math.floor(num / 10);
    }

    return sum === original;
};

let number = parseInt(prompt("Enter a number:"));

if (isArmstrong(number)) {
    alert(number + " is an Armstrong Number");
} else {
    alert(number + " is NOT an Armstrong Number");
}