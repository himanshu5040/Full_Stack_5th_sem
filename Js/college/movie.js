var objArr=[];
function addobject(){
    let movie=document.getElementById("val1").value ;
    let rating=document.getElementById("val2").value ;
    let obj={
        name:movie, rating:rating
    };
    objArr.push(obj);
    console.log(objArr);
}