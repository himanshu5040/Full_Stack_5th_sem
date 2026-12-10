function lightsimulator(){
    var light=document.getElementById("color").value;
    if(light=="red"){
        console.log("stop");
    }
    else if(light=="yellow"){
        console.log("slow down");
    }
    else if(light=="green"){
        console.log("Go");
    }
    else{
        console.log("not traffic light color");
    }
}