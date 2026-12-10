function div(){
    var num=document.getElementById("num").value;
    for(let i=1;i<=num;i++){
        if(i%5==0){
            console.log(i);
        }
    }
}