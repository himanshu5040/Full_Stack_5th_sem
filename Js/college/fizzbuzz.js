function fizzbuzz(){
    var num=document.getElementById("num").value;
    if(num%3==0 && num%5==0){
        console.log("fizzbuzz");
    }
    else if(num%3==0){
        console.log("fizz");
    }
    else if(num%5==0){
        console.log("buzz");
    }
}