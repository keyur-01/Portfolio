/*==================================================
KB STUDIO PORTFOLIO
MAIN JAVASCRIPT
==================================================*/


// ========================
// MOBILE MENU
// ========================


const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");


if(menuBtn && nav){


menuBtn.addEventListener("click",()=>{

nav.classList.toggle("active");

menuBtn.classList.toggle("open");

});


}


// Close menu when clicking link


document.querySelectorAll("nav a").forEach(link=>{


link.addEventListener("click",()=>{


if(nav){

nav.classList.remove("active");

}


});


});





// ========================
// STICKY HEADER
// ========================


const header = document.getElementById("header");


window.addEventListener("scroll",()=>{


if(!header) return;


if(window.scrollY > 80){


header.classList.add("sticky");


}else{


header.classList.remove("sticky");


}


});





// ========================
// SMOOTH SCROLL
// ========================


document.querySelectorAll('a[href^="#"]').forEach(anchor=>{


anchor.addEventListener("click",function(e){


const target =
document.querySelector(
this.getAttribute("href")
);


if(target){


e.preventDefault();


target.scrollIntoView({

behavior:"smooth"

});


}


});


});






// ========================
// ACTIVE NAVIGATION
// ========================


const sections =
document.querySelectorAll("section");


const navLinks =
document.querySelectorAll("nav a");



window.addEventListener("scroll",()=>{


let current = "";


sections.forEach(section=>{


const sectionTop =
section.offsetTop - 150;


if(window.scrollY >= sectionTop){


current = section.id;


}


});



navLinks.forEach(link=>{


link.classList.remove("active");



if(
link.getAttribute("href")
===
"#"+current
){


link.classList.add("active");


}


});


});






// ========================
// BACK TO TOP BUTTON
// ========================

const topButton = document.getElementById("backTop");

if(topButton){
  window.addEventListener("scroll",()=>{
    if(window.scrollY > 400){
      topButton.classList.add("show");
    }else{
      topButton.classList.remove("show");
    }
  });

  topButton.addEventListener("click",()=>{
    window.scrollTo({
      top:0,
      behavior:"smooth"
    });
  });
}


// ========================
// CURRENT YEAR
// ========================


const year =
document.querySelector(".year");


if(year){


year.textContent =
new Date().getFullYear();


}





// ========================
// CONSOLE MESSAGE
// ========================


console.log(
"%cKB Studio Portfolio Loaded",
"color:#00e5ff;font-size:18px;font-weight:bold;"
);
