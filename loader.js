/*==================================================
KB STUDIO PORTFOLIO
LOADER ANIMATION
==================================================*/


const loader = document.getElementById("loader");
const loadingBar = document.querySelector(".loading-bar span");




// Loading progress

let progress = 0;



const loadingInterval = setInterval(()=>{


progress += Math.random() * 15;



if(progress >= 100){


progress = 100;


clearInterval(loadingInterval);



setTimeout(()=>{


hideLoader();


},500);


}




if(loadingBar){


loadingBar.style.width =
progress + "%";


}



},150);







// Hide loader

function hideLoader(){


if(!loader) return;



loader.style.opacity = "0";

loader.style.visibility = "hidden";



document.body.style.overflow =
"auto";



}





// Start page animation after loading


window.addEventListener("load",()=>{


setTimeout(()=>{


hideLoader();


},1200);



});






// Prevent scrolling while loading


if(loader){


document.body.style.overflow =
"hidden";


}






console.log(
"%cLoader Ready",
"color:#00e5ff;font-size:16px;"
);
