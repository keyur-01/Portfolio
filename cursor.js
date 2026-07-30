/*==================================================
KB STUDIO PORTFOLIO
CUSTOM CURSOR
==================================================*/


const cursor = document.querySelector(".cursor");


if(cursor){


let mouseX = 0;
let mouseY = 0;

let cursorX = 0;
let cursorY = 0;



// Mouse position

document.addEventListener("mousemove",(e)=>{


mouseX = e.clientX;

mouseY = e.clientY;


});





// Smooth movement

function animateCursor(){


cursorX += (mouseX - cursorX) * 0.15;

cursorY += (mouseY - cursorY) * 0.15;



cursor.style.left =
cursorX + "px";


cursor.style.top =
cursorY + "px";



requestAnimationFrame(animateCursor);


}



animateCursor();







// Hover effect


const hoverElements =
document.querySelectorAll(

"a,button,.btn-primary,.btn-secondary,.portfolio-card,.skill-card,.service-card"

);



hoverElements.forEach(element=>{


element.addEventListener("mouseenter",()=>{


cursor.classList.add("cursor-hover");


});



element.addEventListener("mouseleave",()=>{


cursor.classList.remove("cursor-hover");


});


});






// Click animation


document.addEventListener("mousedown",()=>{


cursor.classList.add("cursor-click");


});



document.addEventListener("mouseup",()=>{


cursor.classList.remove("cursor-click");


});





// Hide on touch devices


if(
window.matchMedia("(pointer:coarse)").matches
){


cursor.style.display="none";


}


}
