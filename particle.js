/*==================================================
KB STUDIO PORTFOLIO
PARTICLE BACKGROUND
==================================================*/


const canvas = document.createElement("canvas");

canvas.id = "particles";


document.body.appendChild(canvas);



const ctx = canvas.getContext("2d");



let particles = [];



canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.pointerEvents = "none";
canvas.style.zIndex = "-1";





function resizeCanvas(){


canvas.width = window.innerWidth;

canvas.height = window.innerHeight;


}



resizeCanvas();



window.addEventListener(
"resize",
resizeCanvas
);






// Particle Object


class Particle{


constructor(){


this.x =
Math.random()*canvas.width;


this.y =
Math.random()*canvas.height;


this.size =
Math.random()*2+1;


this.speedX =
(Math.random()-0.5)*0.5;


this.speedY =
(Math.random()-0.5)*0.5;


this.opacity =
Math.random()*0.5+0.2;


}





update(){


this.x += this.speedX;

this.y += this.speedY;



if(this.x<0 ||
this.x>canvas.width){

this.speedX *= -1;

}



if(this.y<0 ||
this.y>canvas.height){

this.speedY *= -1;

}



}





draw(){


ctx.beginPath();


ctx.arc(
this.x,
this.y,
this.size,
0,
Math.PI*2
);



ctx.fillStyle =
`rgba(0,229,255,${this.opacity})`;



ctx.fill();



}



}








// Create particles


for(let i=0;i<90;i++){


particles.push(
new Particle()
);


}







// Mouse interaction


let mouse={

x:null,

y:null,

radius:120

};



window.addEventListener(
"mousemove",
(e)=>{


mouse.x=e.clientX;

mouse.y=e.clientY;


});








// Connect particles


function connect(){


for(
let a=0;
a<particles.length;
a++
){



for(
let b=a;
b<particles.length;
b++
){



let dx =
particles[a].x -
particles[b].x;



let dy =
particles[a].y -
particles[b].y;



let distance =
Math.sqrt(
dx*dx+
dy*dy
);



if(distance < 130){



ctx.beginPath();



ctx.strokeStyle =
`rgba(0,229,255,${
0.12-distance/1000
})`;



ctx.lineWidth=1;



ctx.moveTo(
particles[a].x,
particles[a].y
);



ctx.lineTo(
particles[b].x,
particles[b].y
);



ctx.stroke();



}



}



}


}









// Mouse push effect


function mouseEffect(){


if(mouse.x===null)
return;



particles.forEach(p=>{


let dx =
p.x-mouse.x;


let dy =
p.y-mouse.y;



let distance =
Math.sqrt(
dx*dx+dy*dy
);



if(distance < mouse.radius){


p.x += dx*0.02;

p.y += dy*0.02;


}



});



}








// Animation loop


function animate(){



ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);



particles.forEach(p=>{


p.update();

p.draw();


});



connect();


mouseEffect();



requestAnimationFrame(
animate
);



}



animate();



console.log(
"%cParticles Loaded",
"color:#00e5ff;font-size:16px;"
);
