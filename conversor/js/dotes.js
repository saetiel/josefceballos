//Dotes ganadas por clase y nivel
EscribirDotes=document.getElementById("dotes");
let dotesClaseExplorador;
let dotesClaseFronterizo;
let HabilidadClaseAdicional;
let EnfasisHabGranuja;
var actuarAjena, artesania_ajena,astronavegarAjena,averiguarintencionesAjena,buscarAjena,conocimientos1_ajena,conocimientos2_ajena,curarheridasAjena,demolicionesAjena,diplomaciaAjena,disfrazarseAjena,enganyarAjena,equilibrioAjena,escapismoAjena,esconderseAjena,escucharAjena,falsificarAjena,hablaridioma1Ajena,hablaridioma2Ajena,informaticaAjena,intimidarAjena,inutilizarmecanismoAjena,juegosdeazarAjena,juegosdemanosAjena,leesescribiridioma1Ajena,leerescribiridioma2Ajena,montarAjena,nadarAjena,observarAjena,pilotarAjena,piruetasAjena,profesionAjena,recabarinformacionAjena,repararAjena,saltarAjena,sigiloAjena,supervivenciaAjena,tasacionAjena,tratoconanimalesAjena,treparAjena;


async function dotes(calcularClases, clase, nivelpj, razapj, dotesraza) {
    
    const {nivelDatos, dadoVitalidadNivel}=await calcularClases(clase);

 
//Variable para div dotes

const divDotes=document.getElementById("dotes");
const divDotesRaza=document.getElementById("dotesraza");



    //Requisitos de las Dotes

//Acelerón 
if (sensiblealaFuerza===true && controlar===true && nivelpj>=3) {
    aceleron=true;
}

//Alterar
if (sensiblealaFuerza===true && nivelpj>=1 && totalpipsalterar>0){
    alterar=true;
}

//Ambidiestro
if (destreza_modificada<15) {
    ambidiestro=true;
}

//Artes marciales avanzadas

if (artesMarciales===true && artesMarcialesMejoradas===true && valorataquebase>7){
    artesMarcialesAvanzadas=true;
}

//Artes marciales defensivas

if (artesMarciales===true){
    artesMarcialesDefensivas==true;
}

//Artes marciales mejoradas

if (artesMarciales===true && valorataquebase>3){
    artesMarcialesMejoradas=true;
}

//Ataque elástico

if (destreza_modificada>12 && esquiva===true && movilidad==true && valorataquebase>4){
    ataqueElastico=true;
}

//ATaque poderoso

if (vigor_modificado>12){
    ataqueElastico=true;
}

//Ataque torbellino

if (destreza_modificada>12 && inteligencia_modificada>12 && esquiva==true){
    ataqueTorbellino=true;
}

//Atención (DF)

if (sensiblealaFuerza===true && sentir===true){
    atencion=true;
}

//Cirugía

if (document.getElementById('curar_ran').value>3){
    cirugia=true;
}

//Combate con dos armas mejorado

if (combateconDosArmas===true && ambidiestro===true && valorataquebase>8){
    combateconDosArmasMejorado=true;
}

//Compasión (DF)

if (sensiblealaFuerza===true && alterar===true){
    compasion=true;
}

//Competencia con arma exótica

if (valorataquebase>0){
    competenciaconArmaExotica=true;
}

//Competencia con blindaje intermedio

if (competenciaConBlindajeLigero===true){
    competenciaconBlindajeIntermedio=true;
}

//Competencia con blindaje pesado

if (competenciaConBlindajeLigero===true && competenciaconBlindajeIntermedio===true){
    competenciaconBlindajePesado=true;
    competenciaconBlindajePotenciado=true;
}

//Concentración (DF)

if (sensiblealaFuerza===true && alterar===true && controlar===true){
    concentracion=true;
}

//Continuacion

if (vigor_modificado>12 && ataquePoderoso===true){
    continuacion=true;
}

//Controlar
if (sensiblealaFuerza===true && nivelpj>=1 && totalpipscontrolar>0){
    controlar=true;
}

//Crítico mejorado

if (competenciaconunArma===true && valorataquebase>7){
    combateconDosArmasMejorado=true;
}

//Defensa con sable de luz (DF)

if (sensiblealaFuerza===true && destreza_modificada>12 && controlar===true && competenciaconSableLaser===true && nivelpj>2){
    defensaconSableLaser=true;
}

//Defensa de caballero (DF)

if (sensiblealaFuerza===true && destreza_modificada>12 && controlar===true && competenciaconSableLaser===true && nivelpj>6 && competenciaconArmaExotica===true){
    defensadeCaballero=true;
}

//Defensa de Maestro (DF)

if (sensiblealaFuerza===true && destreza_modificada>12 && controlar===true && competenciaconSableLaser===true && nivelpj>10 && defensaconSableLaser===true){
    defensadeMaestro=true;
}

//Derribo mejorado

if (inteligencia_modificada>12 && periciaEnCombate===true) {
    derriboMejorado=true;
}

//Desarme mejorado

if (inteligencia_modificada>12 && periciaEnCombate===true) {
    desarmeMejorado=true;
}

//Desenfundado rápido

if (valorataquebase>0) {
    desenfundadoRapido=true;
}

//Desviar blasters (DF)

if (sensiblealaFuerza===true && destreza_modificada>12 && sentir===true && competenciaconSableLaser===true && nivelpj>3){
    desviarBlaster=true;
}

//Disipar energía (DF)

if (sensiblealaFuerza===true && controlar===true && nivelpj>3){
    disiparEnergia=true;
}

//Disparo a largar distancia

if (disparoaBocajarro==true){
    disparoaLargaDistancia=true;
}

//Disparo rápido

if (disparoaBocajarro==true && destreza_modificada>12) {
    disparoRapido=true;
}
//Disparo en carrera

if (destreza_modificada>12 && disparoaBocajarro===true && esquiva===true && movilidad===true){
    disparoenCarrera=true;
}

//Disparo Múltiple

if (destreza_modificada>12 && disparoaBocajarro===true && disparoRapido===true){
    disparoMultiple=true;
}

//Disparo preciso

if (disparoaBocajarro===true) {
    disparoPreciso=true;
}

//Dominio de la Fuerza (DF)

if (sabiduria_modificada>16 && nivelpj>6){
    dominiodelaFuerza=true;
}

//Dominio Superior de la Fuerza (DF)

if (sensiblealaFuerza==true && dominiodelaFuerza===true && sabiduria_modificada>16 && nivelpj>10){
    dominioSuperiordelaFuerza=true;
}

//Embestida bantha mejorada

if (vigor_modificado>12 && ataquePoderoso===true) {
    embestidaBanthamejorada=true;
}

//En sintonía(DF)

if (sensiblealaFuerza==true && controlar===true){
    enSintonia=true;
}

//Entereza (DF)

if (sensiblealaFuerza==true && controlar===true){
    entereza=true;
}

//Entrenamiento en ingravidez

if (destreza_modificada>12 && document.getElementById("piruetas_ran").value>3){
    entrenamientoEnIngravided=true;
}

//Esquiva

if (destreza_modificada>12){
    esquiva=true;
}
//Manejo de astronaves
 if (document.getElementById("pilotar_ran").value>1){
     manejoDeAstronavesNaveDeLinea=true;
     manejoDeAstronavesCazaEstelar=true;
 }

//Esquiva con astronaves

if (destreza_modificada>12 && document.getElementById("pilotar_ran").value>5 && manejoDeAstronavesCazaEstelar===true || manejoDeAstronavesNaveDeLinea===true){
    esquivaconAstronaves1=true;
    esquivaconAstronaves2=true;
    esquivaconAstronaves3=true;
}

//Furia (DF)

if (sensiblealaFuerza===true && controlar===true && puntososcuros>1){
    furia=true;
}

//Hender

if (vigor_modificado>12 && ataquePoderoso===true) {
    hender=true;
}

//Malevolencia (DF)

if (sensiblealaFuerza===true && sentir===true && alterar===true){
    malevolencia=true;
}
//Mentalidad de la Fuerza (DF)

if (sensiblealaFuerza===true && sentir===true && nivelpj>3 && sabiduria_modificada>14){
    mentalidadelaFuerza=true;
}

//Mentalidad de Caballero (DF)

if (sensiblealaFuerza===true && sentir===true && nivelpj>6 && sabiduria_modificada>14){
    mentalidaddeCaballero=true;
}

//Mentalidad mejorada de la Fuerza

if (sensiblealaFuerza===true && sentir===true && nivelpj>6 && sabiduria_modificada>14){
    mentalidadMejoradadelaFuerza=true;
}

//Mentalidad de maestro

if (sensiblealaFuerza===true && sentir===true && mentalidadelaFuerza===true && nivelpj>10 && sabiduria_modificada>14){
    mentalidadMejoradadelaFuerza=true;
}

//Movilidad

if (destreza_modificada>12 && esquiva===true){
    movilidad=true;
}

//Pericia en combate

if (inteligencia_modificada>12){
    periciaEnCombate=true;
}

//Presencia amedrentadora

if (carisma_modificada>14 && document.getElementById("intimidar_ran").value>8){
    presenciaAmedrentadora=true;
}

//Rayo de Fuerza (DF)

if (sensiblealaFuerza===true && alterar===true && nivelpj>6) {
    rayoDeFuerza=true;
}

//Resistencia

if (constitucion_modificada>12){
    resistencia=true;
}
// Sensible a la Fuerza
if (sensiblealaFuerza===true){
EscribirDotes.insertAdjacentHTML('beforeend','<p>Sensible a la Fuerza</p>');
}
//Sentir (DF)

if (sensiblealaFuerza===true &&nivelpj>0 &&totalpipssentir>0){
    sentir=true;
}

//Soltura con un arma

if (competenciaconunArma===true && valorataquebase>0){
    solturaConUnArmaFusilesBlaster=true;
    solturaConUnArmaPistolasBlaster=true;
    solturaConUnArmaVibroCuchillo=true;
    solturaConUnArmaVibroEspada=true;
    solturaConUnArmaVibroHacha=true;
}

//Sutileza con un arma

if (competenciaconunArma===true && valorataquebase>0){
    sutilezaConunArma=true;
}

//Torbellino de Fuerza (DF)

if (sensiblealaFuerza===true && inteligencia_modificada>12 && alterar===true && document.getElementById("moverobjeto_ran").value>4 && nivelpj>5){
    torbellinodelaFuerza=true;
}

//Truco mental (DF) 
if (sensiblealaFuerza===true && alterar===true){
    trucoMental=true;
}

//Velocidad de Caballero

if (sensiblealaFuerza===true && controlar===true && aceleron===true && nivelpj>6){
    velocidaddeCaballero=true;
}

//Velocidad de la Fuerza

if (sensiblealaFuerza===true && controlar===true && aceleron===true && nivelpj>6){
    velocidaddelaFuerza=true;
}

//Velocidad de Maestro

if (sensiblealaFuerza===true && controlar===true && aceleron===true && nivelpj>12 && destreza_modificada>12){
    velocidaddeCaballero=true;
}

//Vínculo

if (sensiblealaFuerza===true && sentir===true){
    vinculo=true;
}

//Vuelo mediante la Fuerza

if (sensiblealaFuerza===true && alterar===true &&  document.getElementById("moverobjeto_ran").value>5 && nivelpj>6){
    vueloMediantelaFuerza=true;
}


//Asignacion de Dotes por Clase y Nivel

    if (clase=="especialista_tecnico") {
        document.getElementById("actuar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("averiguar_intenciones_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("diplomacia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("disfrazarse_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("enganyar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("equilibrio_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("escapismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("esconderse_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("escuchar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("falsificar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("Hablar_idioma1_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("hablar_idioma2_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("intimidar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("juegos_de_azar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("juegos_de_manos_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("montar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("nadar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("observar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("piruetas_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("recabar_informacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("saltar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("sigilo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("supervivencia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("tasacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("trato_con_animales_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("trepar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        actuarAjena=true; averiguarintencionesAjena=true; diplomaciaAjena=true; disfrazarseAjena=true; enganyarAjena=true; equilibrioAjena=true;
        escapismoAjena=true; esconderseAjena=true; escucharAjena=true; falsificarAjena=true; hablaridioma1Ajena=true; hablaridioma2Ajena=true;
        intimidarAjena=true; juegosdeazarAjena=true; juegosdemanosAjena=true; montarAjena=true; nadarAjena=true; observarAjena=true;
        observarAjena=true; piruetasAjena=true; recabarinformacionAjena=true; saltarAjena=true; sigiloAjena=true; supervivenciaAjena=true; tasacionAjena=true;
        tratoconanimalesAjena=true; treparAjena=true;

        switch (nivelpj) {

            case 1:
                
                CompetenciaConGrupodeArmasSencillas=true;
        
                divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Competencia con Grupo de Armas (Armas Sencillas)</p></div>");
                break;
                
                
            case 2:
                    
                CompetenciaConGrupodeArmasSencillas=true;
                
                    
                divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Competencia con Grupo de Armas (Armas Sencillas)</p></div>");
                divDotesRaza.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Investigación</p></div>");

                break;

            } 

            if (nivelpj>2 && nivelpj<17) {
                CompetenciaConGrupodeArmasSencillas=true;
                
                    
                divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Competencia con Grupo de Armas (Armas Sencillas)</p></div>");
                divDotesRaza.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Investigación</p></div>");
                divDotesRaza.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Dominio instantáneo</p></div>");
                
                
                
            }
            
            if (nivelpj>3 && nivelpj<20) {
                CompetenciaConGrupodeArmasSencillas=true;
               
                
                divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Competencia con Grupo de Armas (Armas Sencillas)</p></div>");
                divDotesRaza.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Investigación</p></div>");
                divDotesRaza.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Dominio instantáneo</p></div>");
                divDotesRaza.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Especialidad Técnica</p></div>");
                

                    }
            
            if (nivelpj>4 && nivelpj<21) {
                CompetenciaConGrupodeArmasSencillas=true;
               
                        
                divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Competencia con Grupo de Armas (Armas Sencillas)</p></div>");
                divDotesRaza.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Investigación</p></div>");
                divDotesRaza.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Dominio instantáneo</p></div>");
                divDotesRaza.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Especialidad Técnica</p></div>");
                divDotesRaza.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos' id='acrobacia'>Experto</p></div>");
                        
        
                    }
        }//Aquí termina el especialista técnico


//Explorador
    if (clase=="explorador") {
        document.getElementById("actuar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("averiguar_intenciones_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("curar_heridas_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("demoliciones_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("diplomacia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("enganyar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("equilibrio_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("esconderse_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("escapismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("falsificar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("intimidar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("inutilizar_mecanismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("juegos_de_azar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("juegos_de_manos_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("piruetas_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("recabar_informacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("supervivencia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("tasacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        document.getElementById("trato_con_animales_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
        actuarAjena=true; averiguarintencionesAjena=true; demolicionesAjena=true; diplomaciaAjena=true; enganyarAjena=true; equilibrioAjena=true;
        equilibrioAjena=true; esconderseAjena=true; escapismoAjena=true; falsificarAjena=true; intimidarAjena=true; inutilizarmecanismoAjena=true; juegosdeazarAjena=true;
        juegosdemanosAjena=true; piruetasAjena=true; recabarinformacionAjena=true; supervivenciaAjena=true; tasacionAjena=true; tratoconanimalesAjena=true;      
        
        
       if (nivelpj>0 && nivelpj<21){
        
               
                CompetenciaConGrupodeArmasSencillas=true;
                CompetenciaConGrupodeArmasPistolasBlaster=true;
                CompetenciaConGrupodeArmasFusilesBlaster=true;
        
                divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos>Competencia con Grupo de Armas (Armas Sencillas)</p></div>");
                divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Pistolas Bláster)</p></div>");
                divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Fusiles Bláster)</p></div>");
 
        }
       
        if (nivelpj>0 && nivelpj<19) {

            switch (nivelpj) {
                case nivelpj>7 && nivelpj<9:
                    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Selecciona 1 Dote Adicional</p></div>");
                break;
                case nivelpj>11 && nivelpj<13:
                    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Selecciona 2 Dotes Adicionales</p></div>");
                break;
                case nivelpj>12 && nivelpj<21:
                    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Selecciona 3 Dotes Adicionales</p></div>");
                break;
            }
        }

        if (nivelpj>1 && nivelpj<11){
            divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Valor +1</p></div>");
        }

        if (nivelpj>10 && nivelpj<13){
            divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Valor +2</p></div>");
        }

        if (nivelpj>13 && nivelpj<18){
            divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Valor +3</p></div>");
        }
        if (nivelpj>17){
            divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Valor +4</p></div>");
        }

        if (nivelpj>3 && nivelpj<7) {   
                divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Esquiva Asombrosa (Bonificación por Des a la Def)</p></div>");
        }

        if (nivelpj>6) {         
            divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Esquiva Asombrosa (No puede ser flanqueado)</p></div>");
        }

        if (nivelpj>4 && nivelpj<6) {
            divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Maestría en habilidades</p></div>");
        }
        if (nivelpj>5 && nivelpj<11) {
            divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Maestría en habilidades 2ª hab</p></div>");
        }
        if (nivelpj>10 && nivelpj<15) {
            divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Maestría en habilidades adicional 3ª hab</p></div>");
        }
        if (nivelpj>15) {
            divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Maestría en habilidades adicional 4ª hab</p></div>");
        }
        if (nivelpj>5) {
            divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Evasión</p></div>");
        }
    }//Aquí termina el Explorador




//Fronterizo

if (clase=="fronterizo") {
    document.getElementById("actuar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("astronavegar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("averiguar_intenciones_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("curar_heridas_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("demoliciones_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("diplomacia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("disfrazarse_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("enganyar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("equilibrio_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("escapismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("falsificar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("Hablar_idioma1_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("hablar_idioma2_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("informatica_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("intimidar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("inutilizar_mecanismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("juegos_de_manos_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("leer_escribir1_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("leer_escribir2_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("piruetas_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("recabar_informacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("reparar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("sigilo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("tasacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
actuarAjena=true; astronavegarAjena=true; averiguarintencionesAjena=true; curarheridasAjena=true; demolicionesAjena=true; diplomaciaAjena=true; disfrazarseAjena=true; enganyarAjena=true;
equilibrioAjena=true; escapismoAjena=true; falsificarAjena=true; hablaridioma1Ajena=true; hablaridioma2Ajena=true; intimidarAjena=true; informaticaAjena=true; inutilizarmecanismoAjena=true; juegosdemanosAjena=true;
leesescribiridioma1Ajena=true; leerescribiridioma2Ajena=true; piruetasAjena=true; recabarinformacionAjena=true; repararAjena=true; sigiloAjena=true; tasacionAjena=true;
    
//Dotes Iniciales

if (nivelpj>0) {
    CompetenciaConGrupodeArmasSencillas=true;
    CompetenciaConGrupodeArmasSencillas=true;
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Grupo de Armas (Armas Primitivas)</p></div>");
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Grupo de Armas (Armas Sencillas)</p></div>");
}
//Dotes Adicionales

if (nivelpj<6) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x1</p></div>");
}

if (nivelpj>6 && nivelpj<8) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x2</p></div>");
}

if (nivelpj>7 && nivelpj<14) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x3</p></div>");
}
if (nivelpj>15 && nivelpj<20) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x4</p></div>");
}
if (nivelpj>7 && nivelpj<14) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x5</p></div>");
}

if (nivelpj==20) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x6</p></div>");
}

//Habilidad de clase adicional

if (nivelpj<4) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Habilidad de clase adicional x1</p></div>");
}

if (nivelpj>2 && nivelpj<4) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Habilidad de clase adicional x2</p></div>");
}

if (nivelpj>3 && nivelpj<11) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Habilidad de clase adicional x3</p></div>");
}
if (nivelpj>11 && nivelpj<16) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Habilidad de clase adicional x4</p></div>");
}
if (nivelpj>15) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Habilidad de clase adicional x5</p></div>");
}

//Trueque
if (nivelpj>1) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Trueque</p></div>");
}

//Chapuza

if (nivelpj>3) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Chapuza</p></div>");
}
//Supervivencia

if (nivelpj>4 && nivelpj<10) {
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Supervivencia +2</p></div>");
}

if (nivelpj>9 && nivelpj<18) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Supervivencia +4</p></div>");
}
if (nivelpj>17) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Supervivencia +6</p></div>");
}
}    //Aquí termina el fronterizo.


//Aquí empieza el granuja

//Habilidades Ajenas

if (clase=="granuja") {
    document.getElementById("actuar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("averiguar_intenciones_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("curar_heridas_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("diplomacia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("equilibrio_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("Hablar_idioma1_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("hablar_idioma2_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("intimidar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("leer_escribir1_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("leer_escribir2_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("montar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("nadar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("saltar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("supervivencia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("trato_con_animales_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("trepar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
actuarAjena=true; averiguarintencionesAjena=true; curarheridasAjena=true; diplomaciaAjena=true; equilibrioAjena=true; hablaridioma1Ajena=true; hablaridioma2Ajena=true; intimidarAjena=true;
leesescribiridioma1Ajena=true; leerescribiridioma2Ajena=true; montarAjena=true; nadarAjena=true; saltarAjena=true; supervivenciaAjena=true; tratoconanimalesAjena=true; treparAjena=true;


//Dotes iniciales

if (nivelpj>0) {

    CompetenciaConGrupodeArmasSencillas=true; CompetenciaConGrupodeArmasPistolasBlaster=true;
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Armas Sencillas)</p></div>");
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Pistolas Bláster)</p></div>");
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Trueque Ilegal</p></div>");
     
}
 if (nivelpj>1) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Afortunado</p></div>");

 }
 if (nivelpj>2){
 divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Ataque preciso</p></div>");
 }
 if (nivelpj>3 && nivelpj<8){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Énfasis en una habilidad x1</p></div>");
    }
if (nivelpj>7 && nivelpj<12){
     divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Énfasis en una habilidad x2</p></div>");
    }
if (nivelpj>11 && nivelpj<16){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Énfasis en una habilidad x3</p></div>");
    }
if (nivelpj>15 && nivelpj<20){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Énfasis en una habilidad x4</p></div>");
     }
if (nivelpj==20){
divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Énfasis en una habilidad x5</p></div>");
}
//Dotes adicionales
if (nivelpj>4 && nivelpj<10){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional</p></div>");
   }
if (nivelpj>9 && nivelpj<15){
divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x2</p></div>");
}
if (nivelpj>14){
divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x3</p></div>");
}
}//Fin del granuja

//Noble
if (clase=="noble") {
    
    document.getElementById("astronavegar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("buscar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("curar_heridas_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("demoliciones_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("enganyar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("equilibrio_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("escapismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("esconderse_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("escuchar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("falsificar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("intimidar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("inutilizar_mecanismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("juegos_de_azar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("juegos_de_manos_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("nadar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("observar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("pilotar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("piruetas_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("recabar_informacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("reparar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("saltar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("sigilo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("supervivencia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("trato_con_animales_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("trepar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
   
astronavegarAjena=true; buscarAjena=true; curarheridasAjena=true; demolicionesAjena=true; enganyarAjena=true; equilibrioAjena=true; escapismoAjena=true;
esconderseAjena=true; escucharAjena=true; falsificarAjena=true; intimidarAjena=true; inutilizarmecanismoAjena=true; juegosdeazarAjena=true;juegosdemanosAjena=true; nadar=true;
observarAjena=true; pilotarAjena=true; piruetasAjena=true; recabarinformacionAjena=true; repararAjena=true; saltarAjena=true; sigiloAjena=true; supervivenciaAjena=true; tratoconanimalesAjena=true; treparAjena=true;

//Dotes Iniciales
if (nivelpj>0){
    CompetenciaConGrupodeArmasSencillas=true; CompetenciaConGrupodeArmasPistolasBlaster=true;
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Armas Sencillas)</p></div>");
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Pistolas Bláster)</p></div>");
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Habilidad de clase adicional</p></div>");
}
//Dotes adicionales
if (nivelpj>0) {
   
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Favor +1</p></div>");
}

if (nivelpj>1) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Inspirar confianza</p></div>");
}

if (nivelpj>2) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Acceso a recursos</p></div>");
}
if (nivelpj>10) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Inspirar grandeza</p></div>");
}
//Coordinar
if (nivelpj>3 && nivelpj<8 || nivelpj>7 && nivelpj<13 || nivelpj>12 && nivelpj<18 ||nivelpj>17 && nivelpj<20 || nivelpj==20) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Coordinar</p></div>");
}

//Dotes Adicionales
if (nivelpj>6 && nivelpj<9) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x1</p></div>");
}

if (nivelpj>8 && nivelpj<13) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x2</p></div>");
}

if (nivelpj>12 && nivelpj<15) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x3</p></div>");
}
if (nivelpj>14) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x4</p></div>");
}


}//Aquí acaba el noble

//Aquí empieza el Soldado
if (clase=="soldado") {
    document.getElementById("actuar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("averiguar_intenciones_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("buscar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("diplomacia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("disfrazarse_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("enganyar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("equilibrio_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("escapismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("esconderse_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("escuchar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("falsificar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("Hablar_idioma1_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("hablar_idioma2_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("inutilizar_mecanismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("juegos_de_azar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("juegos_de_manos_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("leer_escribir1_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("leer_escribir2_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("montar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("nadar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("observar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("piruetas_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("recabar_informacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("saltar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("sigilo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("supervivencia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("tasacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("trato_con_animales_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("trepar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    actuarAjena=true;averiguarintencionesAjena=true;buscarAjena=true;diplomaciaAjena=true; disfrazarseAjena=true; enganyarAjena=true; equilibrioAjena=true;escapismoAjena=true;
    esconderseAjena=true; escucharAjena=true; falsificarAjena=true; hablaridioma1Ajena=true; hablaridioma2Ajena=true; inutilizarmecanismoAjena=true; juegosdeazarAjena=true; juegosdemanosAjena=true;
    leesescribiridioma1Ajena=true; leerescribiridioma2Ajena=true; montarAjena=true; nadarAjena=true; observarAjena=true; piruetasAjena=true; recabarinformacionAjena=true;
    saltarAjena=true; sigiloAjena=true; supervivenciaAjena=true;tasacionAjena=true;tratoconanimalesAjena=true;treparAjena=true;

   
    


//Dotes adicionales

if (nivelpj>1 && nivelpj<3) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x1</p></div>");
}
if (nivelpj>2 && nivelpj<4) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x2</p></div>");
}
if (nivelpj>3 && nivelpj<6) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x3</p></div>");
}
if (nivelpj>5 && nivelpj<8) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x4</p></div>");
}
if (nivelpj>7 && nivelpj<10) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x5</p></div>");
}
if (nivelpj>9 && nivelpj<12) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x6</p></div>");
}
if (nivelpj>11 && nivelpj<15) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x7</p></div>");
}
if (nivelpj>14 && nivelpj<16) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x8</p></div>");
}
if (nivelpj>15 && nivelpj<18) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x9</p></div>");
}
if (nivelpj>17 && nivelpj<20) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x10</p></div>");
}
if (nivelpj==20) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote Adicional x11m </p></div>");
}


}//Aquí termina el Soldado

//Aquí empieza el Iniciado a la Fuerza

if (clase=="iniciado_fuerza") {
    document.getElementById("actuar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("astronavegar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("buscar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("demoliciones_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("diplomacia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("disfrazarse_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("enganyar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("equilibrio_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("escapismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("falsificar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("Hablar_idioma1_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("hablar_idioma2_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("informatica_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("intimidar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("inutilizar_mecanismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("juegos_de_azar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("juegos_de_manos_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("leer_escribir1_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("leer_escribir2_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("montar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("pilotar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("piruetas_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("recabar_informacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("reparar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("sigilo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("tasacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    actuarAjena=true;astronavegarAjena=true;buscarAjena=true;demolicionesAjena=true;diplomaciaAjena=true;disfrazarseAjena=true;enganyarAjena=true;
    equilibrioAjena=true;escapismoAjena=true;falsificarAjena=true;hablaridioma1Ajena=true;hablaridioma2Ajena=true;informaticaAjena=true;intimidarAjena=true;
    inutilizarmecanismoAjena=true;juegosdeazarAjena=true;juegosdemanosAjena=true;leesescribiridioma1Ajena=true;leerescribiridioma2Ajena=true;montarAjena=true;pilotarAjena=true;
    piruetasAjena=true;recabarinformacionAjena=true;repararAjena=true;sigiloAjena=true;tasacionAjena=true;

//Dotes iniciales

if (nivelpj>0) {
    CompetenciaConGrupodeArmasSencillas=true; CompetenciaConGrupodeArmasPrimitivas=true;
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Armas Sencillas)</p></div>");
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Armas Primitivas)</p></div>");
}

//Dotes adicionales

 if (nivelpj>0 && nivelpj<2) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional en la fuerza x1</p></div>");
}
if (nivelpj>1 && nivelpj<3) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional en la fuerza x2</p></div>");
}
if (nivelpj>3) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional en la fuerza x3</p></div>");
}
if (nivelpj>3 && nivelpj<10) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x1</p></div>");
}
if (nivelpj>8 && nivelpj<14) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x2</p></div>");
}
if (nivelpj>13 && nivelpj<20) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x3</p></div>");
}
if (nivelpj==20) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x4</p></div>");
}
//Arma de Fuerza
if (nivelpj>4) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Arma de Fuerza</p></div>");
}
//Énfasis en una habilidad
if (nivelpj>5 && nivelpj<12) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Énfasis en una habilidad x1</p></div>");
}
if (nivelpj>11 && nivelpj<18) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Énfasis en una habilidad x2</p></div>");
}
if (nivelpj>18) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Énfasis en una habilidad x3</p></div>");
}
//Comprender idioma
if (nivelpj>6) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Comprender idioma</p></div>");
}
//Talismán de la Fuerza
if (nivelpj>7) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Talismán de la Fuerza</p></div>");
}
//Secreto de la Fuerza
if (nivelpj>10 && nivelpj<16) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Secreto de la Fuerza</p></div>");
}
if (nivelpj>15) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Secreto de la Fuerza</p></div>");
}
}//Aquí termina el Iniciado a la Fuerza

//Aquí empieza el Consul Jedi
if (clase=="consul_jedi") {
    document.getElementById("actuar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("astronavegar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("buscar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("demoliciones_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("disfrazarse_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("equilibrio_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("escapismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("esconderse_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("escuchar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("falsificar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("inutilizar_mecanismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("juegos_de_azar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("juegos_de_manos_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("montar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("nadar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("observar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("piruetas_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("reparar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("saltar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("sigilo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("supervivencia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("tasacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("trato_con_animales_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("trepar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    actuarAjena=true; astronavegarAjena=true;buscarAjena=true;demolicionesAjena=true;disfrazarseAjena=true;equilibrioAjena=true;escapismoAjena=true;esconderseAjena=true;
    escucharAjena=true;falsificarAjena=true;inutilizarmecanismoAjena=true;juegosdeazarAjena=true;juegosdemanosAjena=true;montarAjena=true;nadarAjena=true;observarAjena=true;
    piruetasAjena=true;repararAjena=true;saltarAjena=true;sigiloAjena=true;supervivenciaAjena=true;tasacionAjena=true;tratoconanimalesAjena=true;
    treparAjena=true;

    //Dotes iniciales
    if (nivelpj>0) {
        CompetenciaConGrupodeArmasSencillas=true; competenciaconArmaExotica=true;CompetenciaConGrupodeArmasPistolasBlaster=true;
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Armas Sencillas)</p></div>");
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Armas Exótica (Sáble Láser))</p></div>");
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Pistolas Bláster)</p></div>");
       
    }
    //instrucción en la Fuerza
    if (nivelpj>0 && nivelpj<3){
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional en la Fuerza x1</p></div>");
    }
    if (nivelpj>2 && nivelpj<4){
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional en la Fuerza x2</p></div>");
    }
    if (nivelpj>3){
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional en la Fuerza x3</p></div>");
    }

    //Dotes adicionales
    if (nivelpj>1 && nivelpj<11){
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x1</p></div>");
    }
    if (nivelpj>10 && nivelpj<16){
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x2</p></div>");
    }
    if (nivelpj>15){
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x3</p></div>");
    }

    //Desviar
    if (nivelpj>1 && nivelpj<3){
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar x1</p></div>");
    }
    if (nivelpj>2 && nivelpj<5){
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar x2</p></div>");
    }
    if (nivelpj>4 && nivelpj<10){
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar x3</p></div>");
    }
    if (nivelpj>9 && nivelpj<13){
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar x4</p></div>");
    }
    if (nivelpj>12 && nivelpj<15){
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar x5</p></div>");
    }
    if (nivelpj>14 && nivelpj<17){
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar x6</p></div>");
    }
    if (nivelpj>16){
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar x7</p></div>");
    }
//Caballero Jedi
if (nivelpj>6){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Caballero Jedi (Elegir Dote de la Fuerza)</p></div>");
}
//Curación
if (nivelpj>7){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Curación</p></div>");
}
if (nivelpj>9){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Bloquear</p></div>");
}
//Énfasis en una habilidad
if (nivelpj>8 && nivelpj<14){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Énfasis en una habilidad x1</p></div>");
}
if (nivelpj>13 && nivelpj<19){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Énfasis en una habilidad x2</p></div>");
}
if (nivelpj>18){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Énfasis en una habilidad x3</p></div>");
}

}//Aquí termina el Consul Jedi

//Aquí empieza el Guardián Jedi
if (clase=="guardian_jedi") {
    document.getElementById("actuar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("averiguar_intenciones_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("buscar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("curar_heridas_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("demoliciones_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("diplomacia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("disfrazarse_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("enganyar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("escapismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("esconderse_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("escuchar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("falsificar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("Hablar_idioma1_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("hablar_idioma2_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("inutilizar_mecanismo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("juegos_de_azar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("juegos_de_manos_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("leer_escribir1_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("leer_escribir2_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("montar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("nadar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("observar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("recabar_informacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("reparar_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("sigilo_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("supervivencia_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("tasacion_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    document.getElementById("trato_con_animales_ajena").innerHTML="<img src='assets/img/conversor/simbolo_ajena.png'>";
    actuarAjena=true;averiguarintencionesAjena=true;buscarAjena=true;curarheridasAjena=true;demolicionesAjena=true;diplomaciaAjena=true;disfrazarseAjena=true;
    enganyarAjena=true;escapismoAjena=true;esconderseAjena=true;escucharAjena=true;falsificarAjena=true;hablaridioma1Ajena=true;hablaridioma2Ajena=true;inutilizarmecanismoAjena=true;
    juegosdeazarAjena=true;juegosdemanosAjena=true;leesescribiridioma1Ajena=true;leerescribiridioma2Ajena=true;montarAjena=true;nadarAjena=true;observarAjena=true;recabarinformacionAjena=true;
    repararAjena=true;sigiloAjena=true;supervivenciaAjena=true;tasacionAjena=true;tratoconanimalesAjena=true;

    //Dotes iniciales
    if (nivelpj>0) {
        CompetenciaConGrupodeArmasSencillas=true; competenciaconArmaExotica=true;CompetenciaConGrupodeArmasPistolasBlaster=true;
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Armas Sencillas)</p></div>");
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Armas Exótica (Sáble Láser))</p></div>");
        divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Competencia con Grupo de Armas (Pistolas Bláster)</p></div>");
       
    } 
//Instrucción en la Fuerza
if (nivelpj>0 && nivelpj<3){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional de la Fuerza x1</p></div>");   
}
if (nivelpj>2 && nivelpj<4){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional de la Fuerza x2</p></div>");   
}
if (nivelpj>3){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional de la Fuerza x3</p></div>");   
}

//Desviar
if (nivelpj>0 && nivelpj<9){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar Defensa +1</p></div>");   
}
if (nivelpj>8 && nivelpj<13){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar Defensa +2</p></div>");   
}
if (nivelpj>12 && nivelpj<17){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar Defensa +3</p></div>");   
}
if (nivelpj>16){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar Defensa +4</p></div>");   
}

//Dotes adicionales
if (nivelpj>1 && nivelpj<3){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x1</p></div>");   
}
if (nivelpj>2 && nivelpj<8){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x2</p></div>");   
}
if (nivelpj>7 && nivelpj<12){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x3</p></div>");   
}
if (nivelpj>11 && nivelpj<18){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x4</p></div>");   
}
if (nivelpj>17){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional x5</p></div>");   
}

//Desviar
if (nivelpj>0 && nivelpj<11){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar Ataque -4</p></div>");   
}
if (nivelpj>10 && nivelpj<16){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar Ataque -3</p></div>");   
}
if (nivelpj>15 && nivelpj<19){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar Ataque -2</p></div>");   
}
if (nivelpj>18){
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Desviar Ataque -1</p></div>");   
}

//Caballero Jedi
if (nivelpj>6) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Dote adicional de la Fuerza</p></div>");   

}

//Bloquear
if (nivelpj>8) {
    divDotes.insertAdjacentHTML("beforeend","<div class='row'><div class='col'><p class='attrb_basicos'>Bloquear</p></div>");   

}

}//Aquí termina el Guardián Jedi

// calcularRangos(actuarAjena,artesania_ajena,astronavegarAjena,averiguarintencionesAjena,buscarAjena,conocimientos1_ajena,conocimientos2_ajena,curarheridasAjena,demolicionesAjena,diplomaciaAjena,disfrazarseAjena,enganyarAjena,equilibrioAjena,escapismoAjena,esconderseAjena,escucharAjena,falsificarAjena,hablaridioma1Ajena,hablaridioma2Ajena,informaticaAjena,intimidarAjena,inutilizarmecanismoAjena,juegosdeazarAjena,juegosdemanosAjena,leesescribiridioma1Ajena,leerescribiridioma2Ajena,montarAjena,nadarAjena,observarAjena,pilotarAjena,piruetasAjena,profesionAjena,recabarinformacionAjena,repararAjena,saltarAjena,sigiloAjena,supervivenciaAjena,tasacionAjena,tratoconanimalesAjena,treparAjena);

}//Fin de la función asíncrona
