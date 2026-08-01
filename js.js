
const musica = document.getElementById("bgMusic");
const inicio = document.getElementById("inicio");
const sobre = document.getElementById("sobre");
const razones = document.getElementById("razones");
const regalo = document.getElementById("regalo");
const final = document.getElementById("final");

const btnComenzar = document.getElementById("btnComenzar");
const btnAbrirRegalo = document.getElementById("abrirRegalo");
const btnLluvia = document.getElementById("lluvia");

const botonesNext = document.querySelectorAll(".next");



btnComenzar.addEventListener("click", () => {

    musica.play();
    inicio.classList.add("hidden");
    sobre.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});



botonesNext[0].addEventListener("click", () => {

    sobre.classList.add("hidden");
    razones.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});



botonesNext[1].addEventListener("click", () => {

    razones.classList.add("hidden");
    regalo.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});



btnAbrirRegalo.addEventListener("click", () => {

    regalo.classList.add("hidden");
    final.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});




const container = document.getElementById("hearts-container");

function crearCorazon() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "absolute";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.top = "100%";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heart.style.opacity = Math.random();

    heart.style.animation = `subir ${4 + Math.random() * 5}s linear`;

    container.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 9000);

}


setInterval(crearCorazon, 300);




const style = document.createElement("style");

style.innerHTML = `

@keyframes subir{

0%{

transform:translateY(0) rotate(0deg);

opacity:0;

}

10%{

opacity:1;

}

100%{

transform:translateY(-120vh) rotate(360deg);

opacity:0;

}

}

`;

document.head.appendChild(style);




btnLluvia.addEventListener("click", () => {

    for(let i=0;i<150;i++){

        setTimeout(()=>{

            explosion();

        },i*35);

    }

});



function explosion(){

    const heart = document.createElement("div");

    heart.innerHTML="💖";

    heart.style.position="fixed";

    heart.style.left=Math.random()*100+"vw";

    heart.style.top="-30px";

    heart.style.fontSize=(18+Math.random()*30)+"px";

    heart.style.zIndex="9999";

    heart.style.pointerEvents="none";

    heart.style.transition="5s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.top="110vh";

        heart.style.transform=`rotate(${Math.random()*720}deg)`;

    },20);

    setTimeout(()=>{

        heart.remove();

    },5200);

}




console.log(`
❤️
Si estás leyendo esto...

Espero que Ana sonría mucho
cuando vea este pequeño regalo.

Feliz Día de la Novia ❤️
`);