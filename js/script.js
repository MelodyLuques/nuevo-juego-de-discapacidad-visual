/*sonido = document.getElementById("miau");
const gato = document.getElementById("gato");
const mensaje = document.getElementById("mensaje");

document.addEventListener("mousemove",(e)=>{

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const gatoRect = gato.getBoundingClientRect();

    const gatoX = gatoRect.left + gatoRect.width/2;
    const gatoY = gatoRect.top + gatoRect.height/2;

    const distancia = Math.sqrt(
        (mouseX-gatoX)**2 +
        (mouseY-gatoY)**2
    );

    if(distancia < 40){
        mensaje.innerText = "🎉 ¡Encontraste al gatito!";
        sonido.currentTime = 0;
        sonido.play();
       
    }
    else if(distancia < 200){
        mensaje.innerText = "😺 ¡Muy cerca!";
        sonido.play();
    }
    else if(distancia < 400){
        mensaje.innerText = "🐾 Te estás acercando...";
        sonido.play();
    }
    else{
        mensaje.innerText = "Busca al gatito 🐱";
        sonido.play();
    } 

});*/

/*const gato = document.getElementById("gato");
const mensaje = document.getElementById("mensaje");

// 🎵 Sonidos (tenés que tener estos IDs en tu HTML)
const sonidoLejos = document.getElementById("miau");
const sonidoMedio = document.getElementById("miau");
const sonidoCerca = document.getElementById("miau");
const sonidoWin = document.getElementById("miau");

let ultimoEstado = "";

document.addEventListener("mousemove", (e) => {

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const gatoRect = gato.getBoundingClientRect();

    const gatoX = gatoRect.left + gatoRect.width / 2;
    const gatoY = gatoRect.top + gatoRect.height / 2;

    const distancia = Math.sqrt(
        (mouseX - gatoX) ** 2 +
        (mouseY - gatoY) ** 2
    );

    let estado = "";
    let texto = "";

    // 📍 ZONAS
    if (distancia < 40) {
        estado = "win";
        texto = "🎉 ¡Encontraste al gatito!";
    }
    else if (distancia < 200) {
        estado = "cerca";
        texto = "😺 ¡Muy cerca!";
    }
    else if (distancia < 400) {
        estado = "medio";
        texto = "🐾 Te estás acercando...";
    }
    else {
        estado = "lejos";
        texto = "Busca al gatito 🐱";
    }

    mensaje.innerText = texto;

    // 🔊 SOLO CAMBIA AUDIO SI CAMBIA LA ZONA
    if (estado !== ultimoEstado) {

        // detener todos primero (evita superposición)
        sonidoLejos.pause();
        sonidoMedio.pause();
        sonidoCerca.pause();
        sonidoWin.pause();

        sonidoLejos.currentTime = 0;
        sonidoMedio.currentTime = 0;
        sonidoCerca.currentTime = 0;
        sonidoWin.currentTime = 0;

        // reproducir el correspondiente
        if (estado === "lejos") sonidoLejos.play();
        if (estado === "medio") sonidoMedio.play();
        if (estado === "cerca") sonidoCerca.play();
        if (estado === "win") sonidoWin.play();

        ultimoEstado = estado;
    }

});*/

/*const gato = document.getElementById("gato");
const mensaje = document.getElementById("mensaje");

// 🎵 Sonidos (TENÉS que tener estos IDs distintos en el HTML)
const sonidoLejos = document.getElementById("sonidoLejos");
const sonidoMedio = document.getElementById("sonidoMedio");
const sonidoCerca = document.getElementById("sonidoCerca");
const sonidoWin = document.getElementById("sonidoWin");
const sonidoMiau = document.getElementById("miau")

let ultimoEstado = "";

/* 🐱 POSICIÓN ALEATORIA DEL GATO */
/*function posicionAleatoriaGato() {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;

    const rect = gato.getBoundingClientRect();

    const maxX = ancho - rect.width;
    const maxY = alto - rect.height;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    gato.style.position = "absolute";
    gato.style.left = x + "px";
    gato.style.top = y + "px";
}

// 🔥 inicializa posición
posicionAleatoriaGato();


document.addEventListener("mousemove", (e) => {

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const gatoRect = gato.getBoundingClientRect();

    const gatoX = gatoRect.left + gatoRect.width / 2;
    const gatoY = gatoRect.top + gatoRect.height / 2;

    const distancia = Math.sqrt(
        (mouseX - gatoX) ** 2 +
        (mouseY - gatoY) ** 2
    );

    let estado = "";
    let texto = "";

    // 📍 ZONAS
    if (distancia < 40) {
        estado = "miauu";
        texto = "🎉 ¡Encontraste al gatito!";
        estado = "win";
    }
    else if (distancia < 200) {
        estado = "Estas muy cerca";
        texto = "😺 ¡Muy cerca!";
    }
    else if (distancia < 400) {
        estado = "medio";
        texto = "🐾 Te estás acercando...";
    }
    else {
        estado = "lejos";
        texto = "Busca al gatito 🐱";
    }

    mensaje.innerText = texto;

    // 🔊 SOLO CAMBIA AUDIO SI CAMBIA LA ZONA
    if (estado !== ultimoEstado) {

        sonidoLejos.pause();
        sonidoMedio.pause();
        sonidoCerca.pause();
        sonidoWin.pause();
        sonidoMiau.pause();

        sonidoLejos.currentTime = 0;
        sonidoMedio.currentTime = 0;
        sonidoCerca.currentTime = 0;
        sonidoWin.currentTime = 0;
        sonidoMiau.currentTime = 0;

        if (estado === "lejos") sonidoLejos.play();
        if (estado === "medio") sonidoMedio.play();
        if (estado === "cerca") sonidoCerca.play();
        if (estado === "win") sonidoWin.play();
        if (estado === "miauu") sonidoWin.play();

        ultimoEstado = estado;
    }
});*/

//ultima funcional
/*const gato = document.getElementById("gato");
const mensaje = document.getElementById("mensaje");

// 🎵 Sonidos
const sonidoLejos = document.getElementById("sonidoLejos");
const sonidoMedio = document.getElementById("sonidoMedio");
const sonidoCerca = document.getElementById("sonidoCerca");
const sonidoWin = document.getElementById("sonidoWin");
const sonidoMiau = document.getElementById("miau");

let ultimoEstado = "";

/* //🐱 POSICIÓN ALEATORIA DEL GATO 
function posicionAleatoriaGato() {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;

    const rect = gato.getBoundingClientRect();

    const maxX = ancho - rect.width;
    const maxY = alto - rect.height;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    gato.style.position = "absolute";
    gato.style.left = x + "px";
    gato.style.top = y + "px";
}

// 🔥 inicializa posición
posicionAleatoriaGato();


document.addEventListener("mousemove", (e) => {

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const gatoRect = gato.getBoundingClientRect();

    const gatoX = gatoRect.left + gatoRect.width / 2;
    const gatoY = gatoRect.top + gatoRect.height / 2;

    const distancia = Math.sqrt(
        (mouseX - gatoX) ** 2 +
        (mouseY - gatoY) ** 2
    );

    let estado = "";
    let texto = "";

    // 📍 ZONAS
    if (distancia < 40) {
        estado = "win";
        texto = "🎉 ¡Encontraste al gatito!";
    }
    else if (distancia < 200) {
        estado = "cerca";
        texto = "😺 ¡Muy cerca!";
    }
    else if (distancia < 400) {
        estado = "medio";
        texto = "🐾 Te estás acercando...";
    }
    else {
        estado = "lejos";
        texto = "Busca al gatito 🐱";
    }

    mensaje.innerText = texto;

    // 🔊 SOLO CAMBIA SI CAMBIA LA ZONA
    if (estado !== ultimoEstado) {

        sonidoLejos.pause();
        sonidoMedio.pause();
        sonidoCerca.pause();
        sonidoWin.pause();
        sonidoMiau.pause();

        sonidoLejos.currentTime = 0;
        sonidoMedio.currentTime = 0;
        sonidoCerca.currentTime = 0;
        sonidoWin.currentTime = 0;
        sonidoMiau.currentTime = 0;

        // 🎵 sonidos normales
        if (estado === "lejos") sonidoLejos.play();
        if (estado === "medio") sonidoMedio.play();
        if (estado === "cerca") sonidoCerca.play();

        // 🐱 + 🎉 WIN encadenado
        if (estado === "win") {

            sonidoMiau.currentTime = 0;
            sonidoMiau.play();

            sonidoMiau.onended = () => {
                sonidoWin.currentTime = 0;
                sonidoWin.play();
            };
        }

        ultimoEstado = estado;
    }

});*/

const gato = document.getElementById("gato");
const mensaje = document.getElementById("mensaje");

// 🎵 Sonidos
const sonidoLejos = document.getElementById("sonidoLejos");
const sonidoCerca = document.getElementById("sonidoCerca");
const sonidoWin = document.getElementById("sonidoWin");
const sonidoMiau = document.getElementById("miau");

// 🎵 Nuevos sonidos de orientación
const sonidoDerecha = document.getElementById("sonidoDerecha");
const sonidoIzquierda = document.getElementById("sonidoIzquierda");
const sonidoArriba = document.getElementById("sonidoArriba");
const sonidoAbajo = document.getElementById("sonidoAbajo");

let ultimoEstado = "";

/* 🐱 POSICIÓN ALEATORIA DEL GATO */
function posicionAleatoriaGato() {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;

    const rect = gato.getBoundingClientRect();

    const maxX = ancho - rect.width;
    const maxY = alto - rect.height;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    gato.style.position = "absolute";
    gato.style.left = x + "px";
    gato.style.top = y + "px";
}

posicionAleatoriaGato();

document.addEventListener("mousemove", (e) => {

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const gatoRect = gato.getBoundingClientRect();

    const gatoX = gatoRect.left + gatoRect.width / 2;
    const gatoY = gatoRect.top + gatoRect.height / 2;

    const distancia = Math.sqrt(
        (mouseX - gatoX) ** 2 +
        (mouseY - gatoY) ** 2
    );

    let estado = "";
    let texto = "";

    // 🎉 GANÓ
    if (distancia < 40) {
        estado = "win";
        texto = "🎉 ¡Encontraste al gatito!";
    }

    // 😺 MUY CERCA
    else if (distancia < 200) {
        estado = "cerca";
        texto = "😺 ¡Muy cerca!";
    }

    // 🧭 ORIENTACIÓN
    else if (distancia < 400) {

        const diferenciaX = gatoX - mouseX;
        const diferenciaY = gatoY - mouseY;

        if (Math.abs(diferenciaX) > Math.abs(diferenciaY)) {

            if (diferenciaX > 0) {
                estado = "derecha";
                texto = "➡️ Ve hacia la derecha";
            } else {
                estado = "izquierda";
                texto = "⬅️ Ve hacia la izquierda";
            }

        } else {

            if (diferenciaY > 0) {
                estado = "abajo";
                texto = "⬇️ Ve hacia abajo";
            } else {
                estado = "arriba";
                texto = "⬆️ Ve hacia arriba";
            }

        }
    }

    // 🐾 LEJOS
    else {
        estado = "lejos";
        texto = "Busca al gatito 🐱";
    }

    mensaje.innerText = texto;

    if (estado !== ultimoEstado) {

        // detener todos
        [
            sonidoLejos,
            sonidoCerca,
            sonidoWin,
            sonidoMiau,
            sonidoDerecha,
            sonidoIzquierda,
            sonidoArriba,
            sonidoAbajo
        ].forEach(audio => {
            audio.pause();
            audio.currentTime = 0;
        });

        // sonidos
        if (estado === "lejos") sonidoLejos.play();
        if (estado === "cerca") sonidoCerca.play();

        if (estado === "derecha") sonidoDerecha.play();
        if (estado === "izquierda") sonidoIzquierda.play();
        if (estado === "arriba") sonidoArriba.play();
        if (estado === "abajo") sonidoAbajo.play();

        if (estado === "win") {

            sonidoMiau.play();

            sonidoMiau.onended = () => {
                sonidoWin.currentTime = 0;
                sonidoWin.play();
            };
        }

        ultimoEstado = estado;
    }

});