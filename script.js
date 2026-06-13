/* ==========================
   TECHFEST FUTURE UNIVERSE
   ========================== */

window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 1800);
});

/* ==========================
   CUSTOM CURSOR
   ========================== */

const cursor = document.querySelector(".cursor");
const glow = document.querySelector(".cursor-glow");
const mouseLight = document.getElementById("mouseLight");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    glow.style.left = e.clientX - 20 + "px";
    glow.style.top = e.clientY - 20 + "px";

    mouseLight.style.left = e.clientX + "px";
    mouseLight.style.top = e.clientY + "px";
});

/* ==========================
   PARTICLE UNIVERSE
   ========================== */

const particleContainer =
document.getElementById("particles");

for(let i=0;i<120;i++){

    const particle =
    document.createElement("div");

    particle.classList.add("particle");

    const size =
    Math.random()*4+1;

    particle.style.width =
    size+"px";

    particle.style.height =
    size+"px";

    particle.style.left =
    Math.random()*100+"vw";

    particle.style.animationDuration =
    10 + Math.random()*20 + "s";

    particle.style.animationDelay =
    Math.random()*10 + "s";

    particle.style.opacity =
    Math.random();

    particleContainer.appendChild(
        particle
    );
}

/* ==========================
   COUNTDOWN TIMER
   ========================== */

const eventDate =
new Date("December 27, 2026 09:00:00")
.getTime();

const countdown = () => {

    const now = new Date().getTime();

    const gap = eventDate - now;

    const day =
    Math.floor(gap/(1000*60*60*24));

    const hour =
    Math.floor(
    (gap%(1000*60*60*24))
    /(1000*60*60)
    );

    const minute =
    Math.floor(
    (gap%(1000*60*60))
    /(1000*60)
    );

    const second =
    Math.floor(
    (gap%(1000*60))
    /1000
    );

    document.getElementById("days")
    .innerText = String(day).padStart(2,"0");

    document.getElementById("hours")
    .innerText = String(hour).padStart(2,"0");

    document.getElementById("minutes")
    .innerText = String(minute).padStart(2,"0");

    document.getElementById("seconds")
    .innerText = String(second).padStart(2,"0");
};

countdown();
setInterval(countdown,1000);

/* ==========================
   REVEAL ANIMATIONS
   ========================== */

const reveals =
document.querySelectorAll(
".reveal,.reveal-card"
);

const revealObserver =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add(
"active"
);

}

});

},
{
threshold:0.15
}

);

reveals.forEach(el=>{
revealObserver.observe(el);
});

/* ==========================
   COUNTERS
   ========================== */

const counters =
document.querySelectorAll(".counter");

const counterObserver =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(!entry.isIntersecting)
return;

const counter =
entry.target;

const target =
+counter.dataset.target;

let current = 0;

const increment =
target/200;

const update = ()=>{

current += increment;

if(current < target){

counter.innerText =
Math.floor(current)
.toLocaleString();

requestAnimationFrame(
update
);

}
else{

counter.innerText =
target.toLocaleString();

}

};

update();

counterObserver.unobserve(
counter
);

});

},
{
threshold:0.4
}

);

counters.forEach(counter=>{
counterObserver.observe(counter);
});

/* ==========================
   MAGNETIC BUTTONS
   ========================== */

const magneticButtons =
document.querySelectorAll(
".magnetic-btn"
);

magneticButtons.forEach(btn=>{

btn.addEventListener(
"mousemove",
(e)=>{

const rect =
btn.getBoundingClientRect();

const x =
e.clientX -
rect.left -
rect.width/2;

const y =
e.clientY -
rect.top -
rect.height/2;

btn.style.transform =
`translate(${x*0.2}px,
${y*0.2}px)
scale(1.05)`;

});

btn.addEventListener(
"mouseleave",
()=>{

btn.style.transform =
"translate(0,0) scale(1)";

});

});

/* ==========================
   HERO PARALLAX
   ========================== */

const hero =
document.querySelector(".hero");

document.addEventListener(
"mousemove",
(e)=>{

const x =
(e.clientX /
window.innerWidth
-0.5);

const y =
(e.clientY /
window.innerHeight
-0.5);

const cube1 =
document.querySelector(".cube1");

const cube2 =
document.querySelector(".cube2");

const sphere =
document.querySelector(".sphere");

if(cube1){

cube1.style.transform =
`translate3d(
${x*50}px,
${y*50}px,
0)
rotateX(${y*120}deg)
rotateY(${x*120}deg)`;

}

if(cube2){

cube2.style.transform =
`translate3d(
${-x*60}px,
${-y*60}px,
0)
rotateX(${x*120}deg)
rotateY(${y*120}deg)`;

}

if(sphere){

sphere.style.transform =
`translate(
${x*40}px,
${y*40}px)`;

}

});

/* ==========================
   SCROLL DEPTH EFFECT
   ========================== */

window.addEventListener(
"scroll",
()=>{

const scrollY =
window.scrollY;

const layers =
document.querySelectorAll(
".parallax"
);

layers.forEach(
(layer,index)=>{

const speed =
(index+1)*0.15;

layer.style.transform =
`translateY(
${scrollY*speed}px)`;

}
);

});

/* ==========================
   EVENT NODES INTERACTION
   ========================== */

const nodes =
document.querySelectorAll(".node");

nodes.forEach(node=>{

node.addEventListener(
"mouseenter",
()=>{

node.style.boxShadow =
"0 0 60px rgba(0,229,255,.8)";

});

node.addEventListener(
"mouseleave",
()=>{

node.style.boxShadow =
"0 0 0 rgba(0,0,0,0)";

});

});

/* ==========================
   SPONSOR 3D HOVER
   ========================== */

const sponsors =
document.querySelectorAll(
".sponsor-card"
);

sponsors.forEach(card=>{

card.addEventListener(
"mousemove",
(e)=>{

const rect =
card.getBoundingClientRect();

const x =
e.clientX - rect.left;

const y =
e.clientY - rect.top;

const rotateY =
((x/rect.width)-0.5)*25;

const rotateX =
((y/rect.height)-0.5)*-25;

card.style.transform =
`
perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.08)
`;

});

card.addEventListener(
"mouseleave",
()=>{

card.style.transform =
"rotateY(0deg) scale(1)";

});

});

/* ==========================
   DYNAMIC TITLE GLOW
   ========================== */

const title =
document.querySelector(".title");

setInterval(()=>{

if(title){

title.style.filter =
`drop-shadow(
0 0 ${20+Math.random()*30}px
rgba(0,229,255,.9)
)`;

}

},1200);

/* ==========================
   CTA ENERGY PULSE
   ========================== */

const portal =
document.querySelector(
".energy-portal"
);

if(portal){

setInterval(()=>{

portal.animate(

[
{
transform:
"scale(1)",
opacity:1
},
{
transform:
"scale(1.08)",
opacity:.7
},
{
transform:
"scale(1)",
opacity:1
}
],

{
duration:3000,
iterations:1
}

);

},3000);

}

/* ==========================
   SMOOTH SECTION HIGHLIGHT
   ========================== */

const sections =
document.querySelectorAll(
"section"
);

const navLinks =
document.querySelectorAll(
".navbar nav a"
);

window.addEventListener(
"scroll",
()=>{

let current = "";

sections.forEach(section=>{

const top =
section.offsetTop;

if(
pageYOffset >= top - 250
){
current =
section.getAttribute("id");
}

});

navLinks.forEach(link=>{

link.classList.remove(
"active-link"
);

if(
link.getAttribute("href")
=== "#" + current
){

link.classList.add(
"active-link"
);

}

});

});

/* ==========================
   RANDOM FLOATING MOTION
   ========================== */

const floatingElements =
document.querySelectorAll(
".tech-card,.node,.sponsor-card"
);

floatingElements.forEach(
(el,index)=>{

setInterval(()=>{

const x =
(Math.random()-0.5)*8;

const y =
(Math.random()-0.5)*8;

el.animate(
[
{
transform:
`translate(${x}px,${y}px)`
},
{
transform:
`translate(${-x}px,${-y}px)`
}
],
{
duration:4000 +
(index*100),
fill:"forwards"
}
);

},5000);

});

/* ==========================
   PERFORMANCE
   ========================== */

window.addEventListener(
"resize",
()=>{

document.body.style.overflowX =
"hidden";

});

/* ==========================
   TECHFEST FUTURE UNIVERSE
   COMPLETE
   ========================== */