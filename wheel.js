const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

const prizes=[
"50 Points",
"100 Points",
"200 Points",
"Try Again",
"500 Points",
"1000 Points",
"Spin Again",
"2000 Points"
];

const colors=[
"#ff4d4d","#4d79ff","#33cc33","#ffcc00",
"#ff66cc","#00cccc","#ff884d","#9966ff"
];

const arc = Math.PI * 2 / prizes.length;

function drawWheel(){

for(let i=0;i<prizes.length;i++){

let angle=i*arc;

ctx.beginPath();
ctx.fillStyle=colors[i];
ctx.moveTo(160,160);
ctx.arc(160,160,160,angle,angle+arc);
ctx.fill();

ctx.save();
ctx.fillStyle="white";

ctx.translate(
160+Math.cos(angle+arc/2)*100,
160+Math.sin(angle+arc/2)*100
);

ctx.rotate(angle+arc/2);
ctx.fillText(prizes[i],-30,0);

ctx.restore();
}

}

drawWheel();