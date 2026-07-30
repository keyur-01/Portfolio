/*==================================================
KB STUDIO PORTFOLIO
PORTFOLIO GALLERY LIGHTBOX
==================================================*/


const portfolioCards = document.querySelectorAll(
".portfolio-card"
);



if(portfolioCards.length){



// Create Lightbox

const lightbox = document.createElement("div");


lightbox.className = "lightbox";



lightbox.innerHTML = `
<div class="lightbox-content">
  <button class="lightbox-close" aria-label="Close modal">&times;</button>
  <div class="lightbox-media">
    <img src="" alt="Project Preview">
  </div>
  <div class="lightbox-info">
    <h2>Project Name</h2>
    <p>Creative design project created by Keyur Babariya.</p>
    <div class="lightbox-tags"></div>
  </div>
</div>
`;

document.body.appendChild(lightbox);






const lightboxImage =
lightbox.querySelector("img");

const lightboxTitle =
lightbox.querySelector("h2");

const lightboxText =
lightbox.querySelector("p");

const closeBtn =
lightbox.querySelector(".lightbox-close");







// Open Gallery


portfolioCards.forEach((card,index)=>{

card.addEventListener("click",()=>{

const image = card.querySelector("img");
const title = card.getAttribute("data-title") || ("Design Project " + (index+1));
const category = card.getAttribute("data-category") || "Graphic Design";
const desc = card.getAttribute("data-desc") || "Premium visual design created by Keyur Babariya.";

if(image){
lightboxImage.src = image.src;
lightboxImage.alt = title;
}

lightboxTitle.textContent = title;
lightboxText.textContent = desc;

const tagsContainer = lightbox.querySelector(".lightbox-tags");
if(tagsContainer){
tagsContainer.innerHTML = `<span>${category}</span><span>Graphic Art</span><span>Visual Concept</span>`;
}

lightbox.classList.add("show");

document.body.style.overflow = "hidden";

});

});







// Close function


function closeGallery(){


lightbox.classList.remove("show");


document.body.style.overflow =
"auto";


}






closeBtn.addEventListener(
"click",
closeGallery
);





lightbox.addEventListener(
"click",
(e)=>{


if(e.target===lightbox){


closeGallery();


}


});






// Escape key close


document.addEventListener(
"keydown",
(e)=>{


if(e.key==="Escape"){


closeGallery();


}


});




}





// Filter handling
const filterBtns = document.querySelectorAll(".filter-btn");

if(filterBtns.length){
  filterBtns.forEach(btn=>{
    btn.addEventListener("click",()=>{
      filterBtns.forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      portfolioCards.forEach(card=>{
        const categoryType = card.getAttribute("data-category-type");
        const show = filter==="all" || categoryType===filter;

        if(show){
          card.style.display = "block";
          // tiny delay so display:block renders before opacity starts
          requestAnimationFrame(()=>{
            requestAnimationFrame(()=>{
              card.style.opacity = "1";
              card.style.transform = "translateY(0) scale(1)";
            });
          });
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(20px) scale(0.96)";
          setTimeout(()=>{ card.style.display = "none"; }, 350);
        }
      });
    });
  });
}


console.log(
"%cGallery & Filters Loaded",
"color:#00e5ff;font-size:16px;"
);
