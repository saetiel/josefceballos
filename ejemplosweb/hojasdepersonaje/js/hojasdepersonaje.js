class Personajes {
    constructor (clase, cuerpo, mente, habilidad, img){
        this.clase=clase;
        this.cuerpo=cuerpo;
        this.mente=mente;
        this.habilidad=habilidad; 
        this.img=img;
    }
}

const Barbaro = new Personajes ("Bárbaro",8,3,"Habilidades de Bárbaro","img/barbaro_heraldica.png");
const Elfa = new Personajes ("Elfa",6,4,"Lanzar hechizos y Habilidades de Elfa","img/elfa_heraldica.png");
const Enano = new Personajes ("Enano",7,3,"Desactivar trampas y habilidades de Enano","img/enano_heraldica.png");
const Mago = new Personajes ("Mago",4,6,"Lanzar hechizos y habilidades de Mago","img/mago_heraldica.png");
const Bardo = new Personajes ("Bardo",4,6,"Lanzar hechizos de Bardo","img/bardo_heraldica.png");
const Bruja = new Personajes ("Hechicera",4,5,"Lanzar hechizos de hechicera","img/bruja_heraldica.png");
const Druida = new Personajes ("Druida",6,4,"Lanzar hechizos de druida","img/druida_heraldica.png");
const Caballero = new Personajes ("Caballero",7,2,"Lanzar habilidades de caballero","img/caballero_heraldica.png");
const Monje = new Personajes ("Monje",6,4,"Artes marciales","img/monje_heraldica.png");
const Picaro = new Personajes ("Pícaro",5,4,"Lanzar habilidades de pícaro","img/picaro_heraldica.png");
const Berserker = new Personajes ("Berserker",7,2,"Lanzar habiliaddes de berserker","img/berserker_heraldica.png");
const Explorador = new Personajes ("Explorador",5,5,"Lanzar habilidades de explorador","img/explorador_heraldica.png");

//Botones del menú
let barbaroBtn=document.getElementById("barbaro");
barbaroBtn.addEventListener("click",mostrarClaseBarbaro);

let elfaBtn=document.getElementById("elfa");
elfaBtn.addEventListener("click",mostrarClaseElfa);

let enanoBtn=document.getElementById("enano");
enanoBtn.addEventListener("click",mostrarClaseEnano);

let magoBtn=document.getElementById("mago");
magoBtn.addEventListener("click",mostrarClaseMago);

let bardoBtn=document.getElementById("bardo");
bardoBtn.addEventListener("click",mostrarClaseBardo);

let brujaBtn=document.getElementById("hechicera");
brujaBtn.addEventListener("click",mostrarClaseBruja);

let druidaBtn=document.getElementById("druida");
druidaBtn.addEventListener("click",mostrarClaseDruida);

let caballeroBtn=document.getElementById("caballero");
caballeroBtn.addEventListener("click",mostrarClaseCaballero);

let monjeBtn=document.getElementById("monje");
monjeBtn.addEventListener("click",mostrarClaseMonje);

let picaroBtn=document.getElementById("picaro");
picaroBtn.addEventListener("click",mostrarClasePicaro);

let berserkerBtn=document.getElementById("berserker");
berserkerBtn.addEventListener("click",mostrarClaseBerserker);

let exploradorBtn=document.getElementById("explorador");
exploradorBtn.addEventListener("click",mostrarClaseExplorador);


function mostrarClaseBarbaro(){
    const clasePJ=document.querySelector("#clase");
    clasePJ.textContent=Barbaro.clase;
     const cuerpoPJ=document.querySelector("#cuerpo");
    cuerpoPJ.textContent=Barbaro.cuerpo;
    const mentePJ=document.querySelector("#mente");
    mentePJ.textContent=Barbaro.mente;
    const habilidadPJ=document.querySelector("#habilidades");
    habilidadPJ.textContent=Barbaro.habilidad;
    let divHeraldica=document.querySelector(".heraldica");
    let heraldicaElement=document.createElement("img");
    heraldicaElement.src=Barbaro.img;
    heraldicaElement.alt="Escudo de bárbaro";
    heraldicaElement.id="imagenheraldica";
    divHeraldica.appendChild(heraldicaElement);
}

function mostrarClaseElfa(){
    const clasePJ=document.querySelector("#clase");
    clasePJ.textContent=Elfa.clase;
     const cuerpoPJ=document.querySelector("#cuerpo");
    cuerpoPJ.textContent=Elfa.cuerpo;
    const mentePJ=document.querySelector("#mente");
    mentePJ.textContent=Elfa.mente;
    const habilidadPJ=document.querySelector("#habilidades");
    habilidadPJ.textContent=Elfa.habilidad;
    let divHeraldica=document.querySelector(".heraldica");
    let heraldicaElement=document.createElement("img");
    heraldicaElement.src=Elfa.img;
    heraldicaElement.alt="Escudo de Elfa";
    heraldicaElement.id="imagenheraldica";
    divHeraldica.appendChild(heraldicaElement);
}

function mostrarClaseEnano(){
    const clasePJ=document.querySelector("#clase");
    clasePJ.textContent=Enano.clase;
     const cuerpoPJ=document.querySelector("#cuerpo");
    cuerpoPJ.textContent=Enano.cuerpo;
    const mentePJ=document.querySelector("#mente");
    mentePJ.textContent=Enano.mente;
    const habilidadPJ=document.querySelector("#habilidades");
    habilidadPJ.textContent=Enano.habilidad;
    let divHeraldica=document.querySelector(".heraldica");
    let heraldicaElement=document.createElement("img");
    heraldicaElement.src=Enano.img;
    heraldicaElement.alt="Escudo de enano";
    heraldicaElement.id="imagenheraldica";
    divHeraldica.appendChild(heraldicaElement);
}

function mostrarClaseMago(){
    const clasePJ=document.querySelector("#clase");
    clasePJ.textContent=Mago.clase;
     const cuerpoPJ=document.querySelector("#cuerpo");
    cuerpoPJ.textContent=Mago.cuerpo;
    const mentePJ=document.querySelector("#mente");
    mentePJ.textContent=Mago.mente;
    const habilidadPJ=document.querySelector("#habilidades");
    habilidadPJ.textContent=Mago.habilidad;
    let divHeraldica=document.querySelector(".heraldica");
    let heraldicaElement=document.createElement("img");
    heraldicaElement.src=Mago.img;
    heraldicaElement.alt="Escudo de mago";
    heraldicaElement.id="imagenheraldica";
    divHeraldica.appendChild(heraldicaElement);
}

function mostrarClaseBardo(){
    const clasePJ=document.querySelector("#clase");
    clasePJ.textContent=Bardo.clase;
     const cuerpoPJ=document.querySelector("#cuerpo");
    cuerpoPJ.textContent=Bardo.cuerpo;
    const mentePJ=document.querySelector("#mente");
    mentePJ.textContent=Bardo.mente;
    const habilidadPJ=document.querySelector("#habilidades");
    habilidadPJ.textContent=Bardo.habilidad;
    let divHeraldica=document.querySelector(".heraldica");
    let heraldicaElement=document.createElement("img");
    heraldicaElement.src=Bardo.img;
    heraldicaElement.alt="Escudo de bardo";
    heraldicaElement.id="imagenheraldica";
    divHeraldica.appendChild(heraldicaElement);
}

function mostrarClaseBruja(){
    const clasePJ=document.querySelector("#clase");
    clasePJ.textContent=Bruja.clase;
     const cuerpoPJ=document.querySelector("#cuerpo");
    cuerpoPJ.textContent=Bruja.cuerpo;
    const mentePJ=document.querySelector("#mente");
    mentePJ.textContent=Bruja.mente;
    const habilidadPJ=document.querySelector("#habilidades");
    habilidadPJ.textContent=Bruja.habilidad;
    let divHeraldica=document.querySelector(".heraldica");
    let heraldicaElement=document.createElement("img");
    heraldicaElement.src=Bruja.img;
    heraldicaElement.alt="Escudo de bruja";
    heraldicaElement.id="imagenheraldica";
    divHeraldica.appendChild(heraldicaElement);
}

function mostrarClaseDruida(){
    const clasePJ=document.querySelector("#clase");
    clasePJ.textContent=Druida.clase;
     const cuerpoPJ=document.querySelector("#cuerpo");
    cuerpoPJ.textContent=Druida.cuerpo;
    const mentePJ=document.querySelector("#mente");
    mentePJ.textContent=Druida.mente;
    const habilidadPJ=document.querySelector("#habilidades");
    habilidadPJ.textContent=Druida.habilidad;
    let divHeraldica=document.querySelector(".heraldica");
    let heraldicaElement=document.createElement("img");
    heraldicaElement.src=Druida.img;
    heraldicaElement.alt="Escudo de druida";
    heraldicaElement.id="imagenheraldica";
    divHeraldica.appendChild(heraldicaElement);
}

function mostrarClaseCaballero(){
    const clasePJ=document.querySelector("#clase");
    clasePJ.textContent=Caballero.clase;
     const cuerpoPJ=document.querySelector("#cuerpo");
    cuerpoPJ.textContent=Caballero.cuerpo;
    const mentePJ=document.querySelector("#mente");
    mentePJ.textContent=Caballero.mente;
    const habilidadPJ=document.querySelector("#habilidades");
    habilidadPJ.textContent=Caballero.habilidad;
    let divHeraldica=document.querySelector(".heraldica");
    let heraldicaElement=document.createElement("img");
    heraldicaElement.src=Caballero.img;
    heraldicaElement.alt="Escudo de caballero";
    heraldicaElement.id="imagenheraldica";
    divHeraldica.appendChild(heraldicaElement);
}

function mostrarClaseMonje(){
    const clasePJ=document.querySelector("#clase");
    clasePJ.textContent=Monje.clase;
     const cuerpoPJ=document.querySelector("#cuerpo");
    cuerpoPJ.textContent=Monje.cuerpo;
    const mentePJ=document.querySelector("#mente");
    mentePJ.textContent=Monje.mente;
    const habilidadPJ=document.querySelector("#habilidades");
    habilidadPJ.textContent=Monje.habilidad;
    let divHeraldica=document.querySelector(".heraldica");
    let heraldicaElement=document.createElement("img");
    heraldicaElement.src=Monje.img;
    heraldicaElement.alt="Escudo de monje";
    heraldicaElement.id="imagenheraldica";
    divHeraldica.appendChild(heraldicaElement);
}

function mostrarClasePicaro(){
    const clasePJ=document.querySelector("#clase");
    clasePJ.textContent=Picaro.clase;
     const cuerpoPJ=document.querySelector("#cuerpo");
    cuerpoPJ.textContent=Picaro.cuerpo;
    const mentePJ=document.querySelector("#mente");
    mentePJ.textContent=Picaro.mente;
    const habilidadPJ=document.querySelector("#habilidades");
    habilidadPJ.textContent=Picaro.habilidad;
   let divHeraldica=document.querySelector(".heraldica");
    let heraldicaElement=document.createElement("img");
    heraldicaElement.src=Picaro.img;
    heraldicaElement.alt="Escudo de pícaro";
    heraldicaElement.id="imagenheraldica";
    divHeraldica.appendChild(heraldicaElement);
}

function mostrarClaseBerserker(){
    const clasePJ=document.querySelector("#clase");
    clasePJ.textContent=Berserker.clase;
     const cuerpoPJ=document.querySelector("#cuerpo");
    cuerpoPJ.textContent=Berserker.cuerpo;
    const mentePJ=document.querySelector("#mente");
    mentePJ.textContent=Berserker.mente;
    const habilidadPJ=document.querySelector("#habilidades");
    habilidadPJ.textContent=Berserker.habilidad;
    let divHeraldica=document.querySelector(".heraldica");
    let heraldicaElement=document.createElement("img");
    heraldicaElement.src=Berserker.img;
    heraldicaElement.alt="Escudo de berserker";
    heraldicaElement.id="imagenheraldica";
    divHeraldica.appendChild(heraldicaElement);
}

function mostrarClaseExplorador(){
    const clasePJ=document.querySelector("#clase");
    clasePJ.textContent=Explorador.clase;
     const cuerpoPJ=document.querySelector("#cuerpo");
    cuerpoPJ.textContent=Explorador.cuerpo;
    const mentePJ=document.querySelector("#mente");
    mentePJ.textContent=Explorador.mente;
    const habilidadPJ=document.querySelector("#habilidades");
    habilidadPJ.textContent=Explorador.habilidad;
    let divHeraldica=document.querySelector(".heraldica");
    let heraldicaElement=document.createElement("img");
    heraldicaElement.src=Explorador.img;
    heraldicaElement.alt="Escudo de explorador";
    heraldicaElement.id="imagenheraldica";
    divHeraldica.appendChild(heraldicaElement);
}


