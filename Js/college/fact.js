function fact(){
    var num=document.getElementById("num").value ;
    let result=1;
    for(let i=num;i>0;i--){
        result *= i;
    }
    document.getElementById("output").innerHTML = result;
}