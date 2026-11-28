//blue cursor
let cursor=document.querySelector(".cursor")
let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX + 20;
    mouseY = e.clientY + 20;
});

function animate() {

    currentX += (mouseX - currentX) * 0.1;
    currentY += (mouseY - currentY) * 0.1;

    cursor.style.transform =
        `translate(${currentX}px, ${currentY}px)`;

    requestAnimationFrame(animate);
}

animate();


const articles = document.querySelectorAll(".item");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }

    });
}, {
    threshold: 0.2
});

articles.forEach((article) => {
    observer.observe(article);
});

gsap.registerPlugin(ScrollTrigger);

//footer nama
const stretchLogo = document.querySelector(
  ".footer_logo_stretch .logo-instance"
);

const baseLogo = document.querySelector(".footer_logo_fill");

if (stretchLogo && baseLogo && window.innerWidth > 767) {
  gsap.fromTo(
    stretchLogo,
    {
      height: "0px",
      transformOrigin: "top"
    },
    {
      height: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: baseLogo,
        start: "top bottom-=51px",
        end: "bottom bottom-=51px",
        scrub: 0.05
      }
    }
  );
}

//text arising footer
const footer = document.querySelectorAll(".footer-section1");

const observer2 = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer2.unobserve(entry.target);
        }

    });
}, {
    threshold: 1
});

footer.forEach((ent)=>{
  observer2.observe(ent)
})
gsap.registerPlugin(ScrollTrigger);

const videoAni = document.querySelector(".video-section");

const obs3 = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            obs3.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.2
});

obs3.observe(videoAni);

// hovering effect for articles

const articles1 = document.querySelectorAll(".item");

articles1.forEach((article) => {

    const link = article.querySelector(".a1");

    const readArticle = document.createElement("div");

    readArticle.classList.add("read-article");
    readArticle.textContent = "READ ARTICLE";

    link.appendChild(readArticle);


    link.addEventListener("mouseenter", () => {

        cursor.classList.add("hide");

        readArticle.classList.add("show");

    });


    link.addEventListener("mousemove", (e) => {

        const rect = link.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        readArticle.style.left = `${x + 20}px`;
        readArticle.style.top = `${y + 20}px`;

    });


    link.addEventListener("mouseleave", () => {

        cursor.classList.remove("hide");

        readArticle.classList.remove("show");

    });

});