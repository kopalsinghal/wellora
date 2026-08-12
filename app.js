const bottle=document.getElementById("bottle");

const cap=document.getElementById("cap");

const water=document.getElementById("water");

const glass=document.getElementById("glass");


const bottleHand=document.querySelector(".bottle-hand");

const glassHand=document.querySelector(".glass-hand");


const count=document.getElementById("count");

const progress=document.getElementById("progressBar");


let pouring=false;

let glasses=0;



// BOTTLE CLICK


bottle.onclick=function(){


if(pouring) return;


pouring=true;



// remove click hint

bottleHand.style.display="none";



// 1. POP CAP

cap.classList.add("pop");




// 2. RISE

setTimeout(()=>{

bottle.classList.add("rise");


},800);






// 3. MOVE + TILT

setTimeout(()=>{

bottle.classList.add("pour");


},1800);






// WATER POUR

setTimeout(()=>{


water.style.height="15%";


bottle.classList.add("pouring-water");



setTimeout(()=>{


glass.classList.add("full");


// bottle comes back

setTimeout(()=>{


bottle.classList.remove("pour");

bottle.classList.remove("rise");

bottle.classList.add("return");


// now show drink hand

setTimeout(()=>{

glassHand.style.display="flex";

},1000);



},1200);



},1500);



},2800);



};








// GLASS CLICK


glass.onclick=function(){


if(!pouring) return;



glassHand.style.display="none";



glasses++;


if(glasses>8)

glasses=8;



count.innerHTML=
`${glasses} / 8 Glasses`;



progress.style.width=
`${glasses*12.5}%`;



glass.classList.remove("full");





// RESET

setTimeout(()=>{


cap.classList.remove("pop");


bottle.classList.remove("rise");


bottle.classList.remove("pour");


bottle.classList.remove("return");



water.style.height="90%";


bottleHand.style.display="flex";


pouring=false;



},800);



if(glasses===8){

    count.innerHTML="🎉 Goal Completed";

}

};