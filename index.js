const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");

menuBtn.onclick = () => {
    menu.classList.toggle("show");
};

// Sticky Header Shadow
window.addEventListener("scroll", () => {
    const header = document.getElementById("header");

    if(window.scrollY > 50){
        header.style.boxShadow="0 5px 20px rgba(0,0,0,.15)";
    }else{
        header.style.boxShadow="0 2px 15px rgba(0,0,0,.1)";
    }
});

// Scroll Animation
const sections = document.querySelectorAll(".section,.hero");

const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";
        }
    });
});

sections.forEach(section=>{
    section.style.opacity="0";
    section.style.transform="translateY(60px)";
    section.style.transition=".7s";
    observer.observe(section);
});