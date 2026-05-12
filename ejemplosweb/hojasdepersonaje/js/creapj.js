function crearPJ(){
    
    let razaPJ=document.querySelector("#razaPJ").value;
    let baseImg=document.querySelector(".selectordeImagenes");
    let baseOpcion=document.querySelector("#clasePJ");
    let crearImgB=document.createElement("img");
    let crearImgBsk=document.createElement("img");
    let crearImgCaba=document.createElement("img");
    let crearImgMago=document.createElement("img");
    let crearImgMonk=document.createElement("img");
    let crearImgRogue=document.createElement("img");
    let crearImgWarrior=document.createElement("img");
    let crearImgExp=document.createElement("img");
    let crearImgBard=document.createElement("img");
    let crearImgDruida=document.createElement("img");
    let crearImgWarlock=document.createElement("img");
    let opcionBarbaro=document.createElement("option");
    let opcionBerserk=document.createElement("option");
    let opcionKnight=document.createElement("option");
    let opcionMago=document.createElement("option");
    let opcionMonk=document.createElement("option");
    let opcionRogue=document.createElement("option");
    let opcionWarrior=document.createElement("option");
    let opcionDruida=document.createElement("option");
    let opcionExp=document.createElement("option");
    let opcionBard=document.createElement("option");
    let opcionWarlock=document.createElement("option");

    switch (razaPJ){
        case "humano":
            baseImg.innerHTML="";
            crearImgB.src="img/barbaro_cuadrado.png";
            crearImgB.alt="Bárbaro para seleccionar";
            crearImgB.id="barbaro_cuadrado";
            crearImgB.className="miniatura";
            baseImg.appendChild(crearImgB);

            crearImgBsk.src="img/berserker_cuadrada.png";
            crearImgBsk.alt="berserker para seleccionar";
            crearImgBsk.id="berserker_cuadrado";
            crearImgBsk.className="miniatura";
            baseImg.appendChild(crearImgBsk);

            crearImgCaba.src="img/caballero_cuadrado.png";
            crearImgCaba.alt="caballero para seleccionar";
            crearImgCaba.id="caballero_cuadrado";
            crearImgCaba.className="miniatura";
            baseImg.appendChild(crearImgCaba);

            crearImgMago.src="img/mago_cuadrado.png";
            crearImgMago.alt="mago para seleccionar";
            crearImgMago.id="mago_cuadrado";
            crearImgMago.className="miniatura";
            baseImg.appendChild(crearImgMago);

            crearImgMonk.src="img/monje_cuadrada.png";
            crearImgMonk.alt="monje para seleccionar";
            crearImgMonk.id="monje_cuadrado";
            crearImgMonk.className="miniatura";
            baseImg.appendChild(crearImgMonk);

            baseOpcion.innerHTML="";
            opcionBarbaro.value="barbaro";
            opcionBarbaro.textContent="Bárbaro";
            baseOpcion.appendChild(opcionBarbaro);
            

            opcionBerserk.value="berserker";
            opcionBerserk.textContent="Berserker";
            baseOpcion.appendChild(opcionBerserk);
            

            opcionKnight.value="caballero";
            opcionKnight.textContent="Caballero";
            baseOpcion.appendChild(opcionKnight);
            

            opcionMago.value="mago";
            opcionMago.textContent="Mago";
            baseOpcion.appendChild(opcionMago);
            

            opcionMonk.value="monje";
            opcionMonk.textContent="Monje";
            baseOpcion.appendChild(opcionMonk);
            
            break;

        case "elfo":
            baseImg.innerHTML="";
            crearImgRogue.src="img/picaro_cuadrado.png";
            crearImgRogue.alt="picaro para seleccionar";
            crearImgRogue.id="picaro_cuadrado";
            crearImgRogue.className="miniatura";
            baseImg.appendChild(crearImgRogue);

            crearImgWarrior.src="img/elfa_cuadrado.png";
            crearImgWarrior.alt="guerrero para seleccionar";
            crearImgWarrior.id="elfa_cuadrado";
            crearImgWarrior.className="miniatura";
            baseImg.appendChild(crearImgWarrior);

            crearImgDruida.src="img/druida_cuadrada.png";
            crearImgDruida.alt="druida para seleccionar";
            crearImgDruida.id="druida_cuadrado";
            crearImgDruida.className="miniatura";
            baseImg.appendChild(crearImgDruida);
            
            baseOpcion.innerHTML="";
            opcionRogue.value="picaro";
            opcionRogue.textContent="Pícaro";
            baseOpcion.appendChild(opcionRogue);

            opcionWarrior.value="guerrero";
            opcionWarrior.textContent="Guerrero";
            baseOpcion.appendChild(opcionWarrior);

            opcionDruida.value="druida";
            opcionDruida.textContent="Druida";
            baseOpcion.appendChild(opcionDruida);
        break;

        case "enano":

            baseImg.innerHTML="";
            crearImgWarrior.src="img/enano_cuadrado.png";
            crearImgWarrior.alt="guerrero para seleccionar";
            crearImgWarrior.id="caballero_cuadrado";
            crearImgWarrior.className="miniatura";
            baseImg.appendChild(crearImgWarrior);

            crearImgExp.src="img/exploradora_cuadrada.png";
            crearImgExp.alt="explorador para seleccionar";
            crearImgExp.id="enano_cuadrado";
            crearImgExp.className="miniatura";
            baseImg.appendChild(crearImgExp);

            crearImgMonk.src="img/enano_monje_cuadrado.png";
            crearImgMonk.alt="monje para seleccionar";
            crearImgMonk.id="enano_monje_cuadrado";
            crearImgMonk.className="miniatura";
            baseImg.appendChild(crearImgMonk);

            baseOpcion.innerHTML="";
            opcionWarrior.value="guerrero";
            opcionWarrior.textContent="Guerrero";
            baseOpcion.appendChild(opcionWarrior);

            opcionExp.value="explorador";
            opcionExp.textContent="Explorador";
            baseOpcion.appendChild(opcionExp);

            opcionMonk.value="monje";
            opcionMonk.textContent="Monje";
            baseOpcion.appendChild(opcionMonk);

        break;

        case "orco":

            baseImg.innerHTML="";
            crearImgExp.src="img/orco_guerrero_cuadrado.png";
            crearImgExp.alt="guerrero para seleccionar";
            crearImgExp.id="orco_guerrero_cuadrado";
            crearImgExp.className="miniatura";
            baseImg.appendChild(crearImgExp);

            crearImgBard.src="img/bardo_cuadrada.png";
            crearImgBard.alt="bardo para seleccionar";
            crearImgBard.id="bardo_cuadrado";
            crearImgBard.className="miniatura";
            baseImg.appendChild(crearImgBard);

            crearImgDruida.src="img/orco_druida_cuadrado.png";
            crearImgDruida.alt="druida para seleccionar";
            crearImgDruida.id="orco_druida_cuadrado";
            crearImgDruida.className="miniatura";
            baseImg.appendChild(crearImgDruida);

            baseOpcion.innerHTML="";
            opcionWarrior.value="guerrero";
            opcionWarrior.textContent="Guerrero";
            baseOpcion.appendChild(opcionWarrior);

            opcionBard.value="bardo";
            opcionBard.textContent="Bardo";
            baseOpcion.appendChild(opcionBard);

            opcionDruida.value="druida";
            opcionDruida.textContent="Druida";
            baseOpcion.appendChild(opcionDruida);


        break;

        case "mediano":

            baseImg.innerHTML="";
            crearImgDruida.src="img/mediano_druida_cuadrado.png";
            crearImgDruida.alt="druida para seleccionar";
            crearImgDruida.id="mediano_druida_cuadrado";
            crearImgDruida.className="miniatura";
            baseImg.appendChild(crearImgDruida);

            crearImgWarlock.src="img/hechicera_cuadrada.png";
            crearImgWarlock.alt="hechicera para seleccionar";
            crearImgWarlock.id="hechicera_cuadrado";
            crearImgWarlock.className="miniatura";
            baseImg.appendChild(crearImgWarlock);
            
            baseOpcion.innerHTML="";
            opcionDruida.value="druida";
            opcionDruida.textContent="Druida";
            baseOpcion.appendChild(opcionDruida);

            opcionWarlock.value="hechicera";
            opcionWarlock.textContent="Hechicero";
            baseOpcion.appendChild(opcionWarlock);
        break;
    }


    const miniaturas=document.querySelectorAll(".miniatura");

miniaturas.forEach(img =>{
    img.addEventListener("click", function(){
        document.querySelector(".imageChecked")?.classList.remove("imageChecked");
        this.classList.add("imageChecked");
        const id=this.id;
        colocarHeraldica(id);
    })
})

function colocarHeraldica(id){

const imagenesHeraldica=document.querySelector(".miniatura").id;

let heraldica=document.querySelector(".heraldicaBase");
let heraldicaImg=document.createElement("img");

switch (id){

    case "barbaro_cuadrado":
    heraldica.innerHTML="";
    heraldicaImg.src="img/barbaro_heraldica.png"
    heraldicaImg.alt="Heráldica de bárbaro";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "berserker_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/berserker_heraldica.png"
    heraldicaImg.alt="Heráldica de berserker";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "bardo_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/bardo_heraldica.png"
    heraldicaImg.alt="Heráldica de bardo";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "caballero_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/caballero_heraldica.png"
    heraldicaImg.alt="Heráldica de caballero";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "druida_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/druida_heraldica.png"
    heraldicaImg.alt="Heráldica de druida";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "enano_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/enano_heraldica.png"
    heraldicaImg.alt="Heráldica de enano";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "elfa_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/elfa_heraldica.png"
    heraldicaImg.alt="Heráldica de elfo";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "exploradora_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/explorador_heraldica.png"
    heraldicaImg.alt="Heráldica de explorador";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "hechicera_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/bruja_heraldica.png"
    heraldicaImg.alt="Heráldica de hechicera";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "mago_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/mago_heraldica.png"
    heraldicaImg.alt="Heráldica de mago";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "monje_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/monje_heraldica.png"
    heraldicaImg.alt="Heráldica de monje";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "picaro_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/picaro_heraldica.png"
    heraldicaImg.alt="Heráldica de pícaro";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "enano_monje_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/enano_monje_heraldica.png"
    heraldicaImg.alt="Heráldica de pícaro";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "orco_guerrero_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/orco_guerrero_heraldica.png"
    heraldicaImg.alt="Heráldica de pícaro";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "orco_druida_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/orco_druida_heraldica.png"
    heraldicaImg.alt="Heráldica de pícaro";
    
    heraldica.appendChild(heraldicaImg);

    break;

    case "mediano_druida_cuadrado":
   
    heraldica.innerHTML="";
    heraldicaImg.src="img/mediano_druida_heraldica.png"
    heraldicaImg.alt="Heráldica de pícaro";
    
    heraldica.appendChild(heraldicaImg);

    break;
}

}

}

function caracteristicas(razaPJ){
    let atributos=document.querySelector(".atributos");
    atributos.classList.remove("atributos");
    atributos.classList.add("atributos_mostrados");
    let clasePJ=document.querySelector("#clasePJ").value;
    let razaPJs=document.querySelector("#razaPJ").value;
if (clasePJ=="barbaro" && razaPJs=="humano"){
        
        document.getElementById("personaje").textContent="Bárbaro";
        document.getElementById("puntosMente").textContent=2;
        document.getElementById("puntosCuerpo").textContent=8;
        document.getElementById("notas").textContent="Sin habilidades";
        document.getElementById("armaIni").textContent="Espada ancha";
        document.getElementById("ataque").textContent=3;
        document.getElementById("defensa").textContent=2;
}else if (clasePJ=="berserker" && razaPJs=="humano"){
        document.getElementById("personaje").textContent="Berserker";
        document.getElementById("puntosMente").textContent=2;
        document.getElementById("puntosCuerpo").textContent=7;
        document.getElementById("notas").textContent="Habilidades de Berserker";
        document.getElementById("armaIni").textContent="Espada ancha";
        document.getElementById("ataque").textContent=3;
        document.getElementById("defensa").textContent=2;
}else if (clasePJ=="caballero" && razaPJs=="humano"){
    document.getElementById("personaje").textContent="Caballero";
         document.getElementById("puntosMente").textContent=2;
        document.getElementById("puntosCuerpo").textContent=7;
        document.getElementById("notas").textContent="Habilidades de caballero";
        document.getElementById("armaIni").textContent="Espada corta y escudo";
        document.getElementById("ataque").textContent=2;
        document.getElementById("defensa").textContent=3;
}else if (clasePJ=="mago" && razaPJs=="humano"){
    document.getElementById("personaje").textContent="Mago";
        document.getElementById("puntosMente").textContent=6;
        document.getElementById("puntosCuerpo").textContent=4;
        document.getElementById("notas").textContent="Hechizos de mago";
        document.getElementById("armaIni").textContent="Daga";
        document.getElementById("ataque").textContent=1;
        document.getElementById("defensa").textContent=2;
}else if (clasePJ=="monje" && razaPJs=="humano"){
        document.getElementById("personaje").textContent="Monje";
        document.getElementById("puntosMente").textContent=4;
        document.getElementById("puntosCuerpo").textContent=6;
        document.getElementById("notas").textContent="Artes marciales";
        document.getElementById("armaIni").textContent="Sin arma inicial";
        document.getElementById("ataque").textContent=1;
        document.getElementById("defensa").textContent=3;
}else if (clasePJ=="picaro" && razaPJs=="elfo"){
        document.getElementById("personaje").textContent="Pícaro";
        document.getElementById("puntosMente").textContent=4;
        document.getElementById("puntosCuerpo").textContent=5;
        document.getElementById("notas").textContent="Habilidades de pícaro";
        document.getElementById("armaIni").textContent="Daga";
        document.getElementById("ataque").textContent=1;
        document.getElementById("defensa").textContent=2;
}else if (clasePJ=="guerrero" && razaPJs=="elfo"){
        document.getElementById("personaje").textContent="Guerrero";
        document.getElementById("puntosMente").textContent=4;
        document.getElementById("puntosCuerpo").textContent=6;
        document.getElementById("notas").textContent="HEchizos de Elfo";
        document.getElementById("armaIni").textContent="Espada corta";
        document.getElementById("ataque").textContent=2;
        document.getElementById("defensa").textContent=2;
}else if (clasePJ=="druida" && razaPJs=="elfo"){
        document.getElementById("personaje").textContent="Druida";
        document.getElementById("puntosMente").textContent=4;
        document.getElementById("puntosCuerpo").textContent=6;
        document.getElementById("notas").textContent="Hechizos de druida";
        document.getElementById("armaIni").textContent="Daga";
        document.getElementById("ataque").textContent=1;
        document.getElementById("defensa").textContent=2;
}else if (clasePJ=="guerrero" && razaPJs=="enano"){
    document.getElementById("personaje").textContent="Guerrero";
        document.getElementById("puntosMente").textContent=3;
        document.getElementById("puntosCuerpo").textContent=7;
        document.getElementById("notas").textContent="Desactivar trampas";
        document.getElementById("armaIni").textContent="Espada corta";
        document.getElementById("ataque").textContent=2;
        document.getElementById("defensa").textContent=2;
}else if (clasePJ=="explorador" && razaPJs=="enano"){
        document.getElementById("personaje").textContent="Explorador";
        document.getElementById("puntosMente").textContent=5;
        document.getElementById("puntosCuerpo").textContent=5;
        document.getElementById("notas").textContent="Habilidades de explorador";
        document.getElementById("armaIni").textContent="Hacha enana";
        document.getElementById("ataque").textContent=2;
        document.getElementById("defensa").textContent=2;
}else if (clasePJ=="monje" && razaPJs=="enano"){
        document.getElementById("personaje").textContent="Monje";
        document.getElementById("puntosMente").textContent=4;
        document.getElementById("puntosCuerpo").textContent=6;
        document.getElementById("notas").textContent="Artes marciales";
        document.getElementById("armaIni").textContent="Sin arma inicial";
        document.getElementById("ataque").textContent=2;
        document.getElementById("defensa").textContent=3;
}else if (clasePJ=="guerrero" && razaPJs=="orco"){
        document.getElementById("personaje").textContent="Guerrero";
        document.getElementById("puntosMente").textContent=2;
        document.getElementById("puntosCuerpo").textContent=8;
        document.getElementById("notas").textContent="Repetir la tirada de un dado de defensa";
        document.getElementById("armaIni").textContent="Hacha de batalla";
        document.getElementById("ataque").textContent=3;
        document.getElementById("defensa").textContent=2;
}else if (clasePJ=="bardo" && razaPJs=="orco"){
        document.getElementById("personaje").textContent="Bardo";
        document.getElementById("puntosMente").textContent=4;
        document.getElementById("puntosCuerpo").textContent=5;
        document.getElementById("notas").textContent="Hechizos de bardo";
        document.getElementById("armaIni").textContent="Espada ropera";
        document.getElementById("ataque").textContent=2;
        document.getElementById("defensa").textContent=2;
}else if (clasePJ=="druida" && razaPJs=="orco"){
        document.getElementById("personaje").textContent="Druida";
        document.getElementById("puntosMente").textContent=6;
        document.getElementById("puntosCuerpo").textContent=5;
        document.getElementById("notas").textContent="Hechizos de druida";
        document.getElementById("armaIni").textContent="Bastón";
        document.getElementById("ataque").textContent=1;
        document.getElementById("defensa").textContent=2;
}else if (clasePJ=="druida" && razaPJs=="mediano"){
        document.getElementById("personaje").textContent="Druida";
        document.getElementById("puntosMente").textContent=6;
        document.getElementById("puntosCuerpo").textContent=5;
        document.getElementById("notas").textContent="Hechizos de druida";
        document.getElementById("armaIni").textContent="Daga";
        document.getElementById("ataque").textContent=1;
        document.getElementById("defensa").textContent=2;
}else if (clasePJ=="hechicero" && razaPJss=="mediano"){
        document.getElementById("personaje").textContent="Hechicero";
        document.getElementById("puntosMente").textContent=5;
        document.getElementById("puntosCuerpo").textContent=4;
        document.getElementById("notas").textContent="Hechizos de hechicero";
        document.getElementById("armaIni").textContent="Varita";
        document.getElementById("ataque").textContent=2;
        document.getElementById("defensa").textContent=2;
}else {
        document.getElementById("puntosMente").textContent="Selecciona un clase";
        document.getElementById("puntosCuerpo").textContent="Selecciona una raza";
}

let nombrePJ=document.getElementById("nombrePJ").value;
let patron3=/[<>]/;
if(patron3.test(nombrePJ)){
   return;
 }else{
    document.querySelector("#nombre").textContent=nombrePJ;
 }



}
let activarRaza=document.getElementById("razaPJ");
activarRaza.addEventListener("click",crearPJ);

let crearHoja=document.getElementById("generarPJ");
crearHoja.addEventListener("click", caracteristicas);


//Imprimir ficha
document.getElementById("generarPJ").addEventListener("click", function() {
    const ficha = document.querySelector(".fichaPJ");
    
    html2canvas(ficha, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL("image/png");
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4"
        });
        
        const imgWidth = 210;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
        pdf.save("Ficha_HeroQuest.pdf");
    });
});
