let spinning=false;

document.getElementById("spinBtn").onclick=function(){

let phone=document.getElementById("phone").value;

if(phone==""){
alert("Enter phone number");
return;
}

if(spinning) return;

spinning=true;

let spinAngle=Math.floor(Math.random()*360)+720;

document.getElementById("wheel").style.transition="transform 4s ease-out";
document.getElementById("wheel").style.transform="rotate("+spinAngle+"deg)";

setTimeout(()=>{

let prizes=[
"50 Points","100 Points","200 Points","Try Again",
"500 Points","1000 Points","Spin Again","2000 Points"
];

let prize=prizes[Math.floor(Math.random()*prizes.length)];

document.getElementById("result").innerHTML=
"You won: "+prize+
"<br><a href='claim.html?prize="+prize+"&phone="+phone+"'>Claim</a>";

saveSpin(phone,prize);

spinning=false;

},4000);

}

function saveSpin(phone,prize){

let spins=JSON.parse(localStorage.getItem("spins"))||[];

spins.push({
phone:phone,
prize:prize,
date:new Date().toLocaleString()
});

localStorage.setItem("spins",JSON.stringify(spins));

}