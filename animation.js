/*==================================================
KB STUDIO PORTFOLIO
SCROLL & INTERACTIVE ANIMATIONS
==================================================*/


document.addEventListener("DOMContentLoaded",()=>{



// ========================
// SCROLL REVEAL
// ========================


const revealElements =
document.querySelectorAll(
".section, .skill-card, .service-card, .portfolio-card, .about-content"
);



const revealObserver =
new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("active");


revealObserver.unobserve(
entry.target
);


}


});


},
{

threshold:.15

}

);





revealElements.forEach(element=>{


element.classList.add("reveal");


revealObserver.observe(
element
);


});







// ========================
// PORTFOLIO CARD TILT
// ========================


const cards =
document.querySelectorAll(
".portfolio-card, .skill-card, .service-card"
);



cards.forEach(card=>{


card.addEventListener(
"mousemove",
(e)=>{


const rect =
card.getBoundingClientRect();



const x =
e.clientX - rect.left;



const y =
e.clientY - rect.top;



const rotateX =
((y / rect.height)-0.5)*-10;



const rotateY =
((x / rect.width)-0.5)*10;



card.style.transform =
`
perspective(800px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)
`;



});





card.addEventListener(
"mouseleave",
()=>{


card.style.transform =
"translateY(0)";


});



});







// ========================
// BUTTON MAGNET EFFECT
// ========================


const buttons =
document.querySelectorAll(
".btn-primary,.btn-secondary"
);



buttons.forEach(button=>{


button.addEventListener(
"mousemove",
(e)=>{


const rect =
button.getBoundingClientRect();



const x =
e.clientX - rect.left -
rect.width/2;



const y =
e.clientY - rect.top -
rect.height/2;




button.style.transform =
`
translate(
${x*.15}px,
${y*.15}px
)
`;



});





button.addEventListener(
"mouseleave",
()=>{


button.style.transform =
"translate(0,0)";


});


});







// ========================
// HERO IMAGE PARALLAX
// ========================


const heroImage =
document.querySelector(
".hero-image"
);



if(heroImage){



window.addEventListener(
"mousemove",
(e)=>{


const moveX =
(window.innerWidth/2 -
e.clientX)/40;



const moveY =
(window.innerHeight/2 -
e.clientY)/40;




heroImage.style.transform =
`
translate(
${moveX}px,
${moveY}px
)
`;



});


}







// ========================
// NUMBER COUNTER
// ========================


const counters =
document.querySelectorAll(
".hero-stats h3"
);



counters.forEach(counter=>{

const fullText = counter.innerText.trim();
const targetNumber = parseInt(fullText);
const suffix = fullText.replace(/^[0-9]+/, '');

counter.innerText = "0" + suffix;

let current = 0;
const step = Math.max(1, Math.floor(targetNumber / 25));

const update = ()=>{
current += step;

if(current >= targetNumber){
counter.innerText = targetNumber + suffix;
}else{
counter.innerText = current + suffix;
setTimeout(update, 35);
}
};

update();

});





console.log(
"%cAnimations Loaded",
"color:#00e5ff;font-size:16px;"
);



});
