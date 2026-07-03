// =======================
// TEXTO ANIMADO
// =======================

let titulo = "Hola mi amor ❤️";
let mensaje = "Hace exactamente un mes comenzó la historia más bonita de mi vida.";

let i = 0;
let j = 0;

function escribirTitulo() {
    const texto = document.getElementById("texto");

    if (!texto) return;

    if (i < titulo.length) {
        texto.innerHTML += titulo.charAt(i);
        i++;
        setTimeout(escribirTitulo, 90);
    } else {
        escribirMensaje();
    }
}

function escribirMensaje() {
    const msg = document.getElementById("mensaje");

    if (!msg) return;

    if (j < mensaje.length) {
        msg.innerHTML += mensaje.charAt(j);
        j++;
        setTimeout(escribirMensaje, 35);
    }
}

escribirTitulo();

// =======================
// CAMBIO DE PANTALLA
// =======================

function continuar() {
    document.getElementById("pantalla1").classList.add("oculto");
    document.getElementById("pantalla2").classList.remove("oculto");
}

// =======================
// CORAZONES
// =======================

const corazones = document.getElementById("hearts");

function crearCorazon() {
    if (!corazones) return;

    const corazon = document.createElement("div");
    corazon.classList.add("heart");
    corazon.innerHTML = "❤️";

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.fontSize = (15 + Math.random() * 30) + "px";
    corazon.style.animationDuration = (5 + Math.random() * 5) + "s";

    corazones.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 10000);
}

setInterval(crearCorazon, 500);

// =======================
// PÉTALOS
// =======================

const petalos = document.getElementById("petals");

function crearPetalo() {
    if (!petalos) return;

    const petalo = document.createElement("div");
    petalo.classList.add("petal");
    petalo.innerHTML = "🌸";

    petalo.style.left = Math.random() * 100 + "vw";
    petalo.style.fontSize = (18 + Math.random() * 18) + "px";
    petalo.style.animationDuration = (7 + Math.random() * 6) + "s";

    petalos.appendChild(petalo);

    setTimeout(() => {
        petalo.remove();
    }, 13000);
}

setInterval(crearPetalo, 900);

// =======================
// BRILLOS
// =======================

const sparkles = document.getElementById("sparkles");

if (sparkles) {
    for (let k = 0; k < 40; k++) {
        const s = document.createElement("div");
        s.classList.add("sparkle");

        s.style.left = Math.random() * 100 + "vw";
        s.style.top = Math.random() * 100 + "vh";
        s.style.animationDelay = Math.random() * 2 + "s";

        sparkles.appendChild(s);
    }
}

// =======================
// GALERÍA PROFESIONAL (SWIPER)
// =======================

const btnFotos = document.getElementById("btnFotos");
const galeria = document.getElementById("galeria");

let swiper = null;

if (btnFotos && galeria) {
    btnFotos.onclick = function () {

        galeria.classList.remove("oculto");

        setTimeout(() => {

            if (!swiper) {

                swiper = new Swiper(".mySwiper", {

                    effect: "coverflow",
                    grabCursor: true,
                    centeredSlides: true,
                    slidesPerView: "auto",
                    loop: false,

                    autoplay: {
                        delay: 2500,
                        disableOnInteraction: false
                    },

                    coverflowEffect: {
                        rotate: 25,
                        stretch: 0,
                        depth: 120,
                        modifier: 1,
                        slideShadows: true,
                        scale: 0.9
                    },

                    pagination: {
                        el: ".swiper-pagination",
                        clickable: true
                    }

                });

            } else {
                swiper.update();
            }

        }, 300);

    };
}
swiper = new Swiper(".mySwiper", {

    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    loop: false, // 🔥 IMPORTANTE cambiar a false

    autoplay: {
        delay: 2500,
        disableOnInteraction: false
    },

    on: {
        reachEnd: function () {
            document.getElementById("videoFinal").classList.remove("oculto");

            setTimeout(() => {
                document.getElementById("miVideo").play();
            }, 500);
        }
    },

    coverflowEffect: {
        rotate: 25,
        stretch: 0,
        depth: 120,
        modifier: 1,
        slideShadows: true,
        scale: 0.9
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true
    }

});
const musica = document.getElementById("musica");

function continuar() {
    document.getElementById("pantalla1").classList.add("oculto");
    document.getElementById("pantalla2").classList.remove("oculto");

    // 🔥 activar música aquí
    musica.play();
}
const cartaFinal = document.getElementById("cartaFinal");
const textoCarta = document.getElementById("textoCarta");
const firma = document.getElementById("firma");

// 💌 TU CARTA COMPLETA
const cartaTexto = `Mi amor ❤️

Hoy cumplimos nuestro primer mes juntos, y aunque suene poco tiempo, para mí ha sido suficiente para darme cuenta de lo importante que eres en mi vida. A veces me pongo a pensar en cómo algo tan bonito pudo llegar tan de repente, y sinceramente, todavía me sorprende que seas tú la persona que tengo a mi lado.

Desde que llegaste a mi vida, todo cambió de una forma que ni yo mismo esperaba. Mis días tienen otro sentido, mis pensamientos siempre terminan en ti, y mi corazón encontró una calma que no sabía que necesitaba. Contigo aprendí que el amor no solo se trata de decir “te quiero”, sino de sentirlo en cada detalle, en cada mensaje, en cada momento compartido, incluso en los silencios.

Gracias por este primer mes, amor mío. Gracias por tu paciencia, por tu cariño, por tu forma de preocuparte por mí, por tu manera de estar incluso cuando no hace falta decir nada. Gracias por hacerme sentir especial, por verme de una forma que me hace querer ser mejor persona cada día.

No todo ha sido perfecto, y eso es lo más real y bonito de todo esto. Hemos tenido momentos buenos, momentos de cansancio, días difíciles, pero aun así seguimos aquí, eligiéndonos. Y eso es lo que más valoro: que incluso en lo simple o en lo complicado, seguimos intentando, seguimos cuidándonos, seguimos construyendo algo que para mí ya es muy importante.

Hice esta pequeña página con mucho cariño para ti… no fue gran cosa lo que hice, pero la hice pensando en nosotros, en lo que siento por ti y en este primer mes que significa tanto para mí. Quizá no sea perfecta ni la más elaborada, pero cada detalle está hecho con amor, y eso es lo que realmente importa. Tú sabes, mi amor, que a veces no necesito grandes cosas para demostrarte lo que siento, porque lo que siento por ti es verdadero.

Quiero que sepas que tú también has cambiado mi vida. Me has enseñado a querer de una forma más sincera, más profunda, más real. Me has mostrado que el amor no es solo emoción, sino también compromiso, apoyo y ganas de no soltar a la otra persona.

Prometo seguir dando lo mejor de mí por nosotros. Prometo cuidarte, respetarte, escucharte y estar contigo en lo bueno y en lo difícil. No soy perfecto, pero sí soy sincero cuando te digo que te quiero de verdad y que quiero seguir construyendo este camino contigo.

Este es solo nuestro primer mes, y me emociona pensar en todo lo que viene. Me imagino más risas, más abrazos, más recuerdos, más aventuras, más momentos que un día vamos a recordar con una sonrisa diciendo “mira todo lo que hemos vivido juntos”.

Gracias por existir, gracias por elegirme, gracias por quedarte.

Y si algún día dudas de lo que siento por ti, solo recuerda esto: tú eres de las cosas más bonitas que me ha pasado en la vida.

Te amo con todo mi corazón ❤️🫶🏼
Feliz primer mes, mi amor… y que sean muchísimos más..`;

// 💌 efecto escribir
function escribirCarta(i = 0){
    if(i < cartaTexto.length){
        textoCarta.innerHTML += cartaTexto.charAt(i);
        setTimeout(() => escribirCarta(i + 1), 25);
    } else {
        firma.style.display = "block";
    }
}

// 💥 mostrar carta + iniciar escritura
function mostrarCarta(){
    cartaFinal.classList.remove("oculto");
    escribirCarta();
}
const video = document.querySelector("video");

video.addEventListener("ended", function(){
    mostrarCarta();
});