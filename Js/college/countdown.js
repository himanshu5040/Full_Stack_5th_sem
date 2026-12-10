let minutes=parseInt(prompt("Enter the time in minutes:"));
let totalsec=minutes*60;
let timer=setInterval(()=>{
    totalsec -=1;
    if(totalsec<0){
        clearInterval(timer);
          alert("Time Up!");
        return;
    }
    updateTimer();
},1000);
function updateTimer(){
    let sec=totalsec%60;
    let min=Number.parseInt(totalsec/60);

    document.getElementById("min").innerHTML=min + "m" ;
    document.getElementById("sec").innerHTML=sec +"s" ;

}
updateTimer();