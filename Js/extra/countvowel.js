function countvowel(){
    const str=document.getElementById("str").value ;
    let c=0;
    for(const i of str){
        if(i=== "a" || i==="e" || i==="i" ||i==="o" || i==="u"){
            c++;
        }
    }
    console.log(c);
}