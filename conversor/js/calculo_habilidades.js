
function calcularRangos(actuarAjena,artesania_ajena,astronavegarAjena,averiguarintencionesAjena,buscarAjena,conocimientos1_ajena,conocimientos2_ajena,curarheridasAjena,demolicionesAjena,diplomaciaAjena,disfrazarseAjena,enganyarAjena,equilibrioAjena,escapismoAjena,esconderseAjena,escucharAjena,falsificarAjena,hablaridioma1Ajena,hablaridioma2Ajena,informaticaAjena,intimidarAjena,inutilizarmecanismoAjena,juegosdeazarAjena,juegosdemanosAjena,leesescribiridioma1Ajena,leerescribiridioma2Ajena,montarAjena,nadarAjena,observarAjena,pilotarAjena,piruetasAjena,profesionAjena,recabarinformacionAjena,repararAjena,saltarAjena,sigiloAjena,supervivenciaAjena,tasacionAjena,tratoconanimalesAjena,treparAjena) {
    nivelpj, rango_nivel_min, rango_nivel_max, rango_fuerza_min, rango_fuerza_max,totalpipsastrogracion,totalpipscabalgar,totalpipsvaciar_bolsillos,totalpipsrazas_alien,totalpipsburocracia,totalpipsculturas,
		totalpipslenguas,totalpipsbajos_fondos,totalpipssupervivencia,totalpipstecnologia,totalpipstasar,totalpipsadministracion,totalpipsintimidar,totalpipsinterrogatorio,totalpipsman_repulsores,totalpipsconducir,totalpipscomunicaciones,
		totalpipssensores,totalpipstanque_bacta,totalpipsnegociar,totalpipstimar,totalpipsjugar,totalpipsesconderse_furtivo,totalpipsbuscar,totalpipspersuasion,totalpipsdiagnosticar,totalpipsinvestigar,totalpipsfalsificar,totalpipsescalar_saltar,
		totalpipsnadar,totalpipsrecomputadores,totalpipsdemolicion,totalpipsdroides,totalpipsmedicina,totalpipsrep_repulsores,totalpipsseguridad,totalpipsrep_naves_espaciales,totalpipsprimeros_auxilios,totalpipsrep_armamento,totalpipsrep_transportes_espaciales,
		totalpipscomputadores,totalpipsrep_armamento,totalpipsrep_transportes_espaciales,totalpipsrep_caza_espacial,totalpipsrep_blasters
    
    //Agrupar pips. Reparar
    
    let reparar = [];
    if (totalpipsrep_blasters>0){
        reparar.push(totalpipsrep_blasters);
    }
    if (totalpipsrep_armamento>0){
        reparar.push(totalpipsrep_armamento);
    }
    if (totalpipsrep_repulsores>0){
        reparar.push(totalpipsrep_repulsores);
    }
    if (totalpipsrep_naves_espaciales>0){
        reparar.push(totalpipsrep_naves_espaciales);
    }
    if (totalpipsrep_transportes_espaciales>0){
        reparar.push(totalpipsrep_transportes_espaciales);
    }
    if (totalpipsrep_caza_espacial>0){
        reparar.push(totalpipsrep_caza_espacial);
    }
    if (totalpipsrecomputadores>0){
        reparar.push(totalpipsrecomputadores);
    }
    if (totalpipsdroides>0){
        reparar.push(totalpipsdroides);
    }
    if (totalpipsrep_arm_cazas>0){
        reparar.push(totalpipsrep_arm_cazas);
    }
  
    //Contar elementos en un array
    let contarElementosReparar;
    contarElementosReparar=reparar.length;
    
    //Calcular pips Reparar
    let sumaReparar=reparar.reduce((a, b) => (a + b)/parseInt(contarElementosReparar), 0);
    
    //Rangos en Reparar
    
    if (repararAjena==true){
        if (sumaReparar>parseInt(rango_nivel_min)) {
            document.getElementById("reparar_ran").innerText=rango_nivel_min;
        }else if (sumaReparar>0){
            document.getElementById("reparar_ran").innerText=parseInt(sumaReparar)/2;
        }
    }else if (sumaReparar>rango_nivel_max){
        document.getElementById("reparar_ran").innerText=rango_nivel_max;
    }else{
        document.getElementById("reparar_ran").innerText=sumaReparar;
    }
    //Moddiver
    let RepararModDiver=document.getElementById("reparardiver").innerHTML;
    if (RepararModDiver==""){
        document.getElementById("reparardiver").innerText=0;
    }
    //Suma habilidad Reparar
    let valorRepararRan=document.getElementById("reparar_ran").innerHTML;
    
    let sumaTotalReparar=parseInt(modcarinteligencia)+parseInt(valorRepararRan)+parseInt(RepararModDiver);
    document.getElementById("total_mod_reparar").innerText=sumaTotalReparar;


//Agrupar Pips Pilotar
    let pilotar=[];

    if (totalpipsman_repulsores>0){
        pilotar.push(totalpipsman_repulsores);
    }
    if (totalpipsconducir>0){
        pilotar.push(totalpipsconducir);
    }

 //Contar elementos en un array
 let contarElementosPilotar;
 contarElementosPilotar=pilotar.length;

 //Calcular pips Pilotar
 let sumaPilotar=pilotar.reduce((a, b) => (a + b)/parseInt(contarElementosPilotar), 0);

 //Rangos en Pilotar
    
 if (pilotarAjena==true){
    if (sumaPilotar>parseInt(rango_nivel_min)) {
        document.getElementById("pilotar_ran").innerText=rango_nivel_min;
    }else if (sumaPilotar>0){
        document.getElementById("pilotar_ran").innerText=parseInt(sumaPilotar)/2;
    }
}else if (sumaPilotar>rango_nivel_max){
    document.getElementById("pilotar_ran").innerText=rango_nivel_max;
}else{
    document.getElementById("pilotar_ran").innerText=sumaPilotar;
}
//Moddiver
let PilotarModDiver=document.getElementById("pilotardiver").innerHTML;
if ( PilotarModDiver==""){
    document.getElementById("pilotardiver").innerText=0;
}
//Suma habilidad Pilotar
let valorPilotarRan=document.getElementById("pilotar_ran").innerHTML;

let sumaTotalPilotar=parseInt(modcarinteligencia)+parseInt(valorPilotarRan)+parseInt(PilotarModDiver);
document.getElementById("total_mod_pilotar").innerText=sumaTotalPilotar;


//Agrupar Pips Conocimientos
let pilotar=[];

if (totalpipsman_repulsores>0){
    pilotar.push(totalpipsman_repulsores);
}
if (totalpipsconducir>0){
    pilotar.push(totalpipsconducir);
}

//Contar elementos en un array
let contarElementosPilotar;
contarElementosPilotar=pilotar.length;

//Calcular pips Pilotar
let sumaPilotar=pilotar.reduce((a, b) => (a + b)/parseInt(contarElementosPilotar), 0);

//Rangos en Pilotar

if (pilotarAjena==true){
if (sumaPilotar>parseInt(rango_nivel_min)) {
    document.getElementById("pilotar_ran").innerText=rango_nivel_min;
}else if (sumaPilotar>0){
    document.getElementById("pilotar_ran").innerText=parseInt(sumaPilotar)/2;
}
}else if (sumaPilotar>rango_nivel_max){
document.getElementById("pilotar_ran").innerText=rango_nivel_max;
}else{
document.getElementById("pilotar_ran").innerText=sumaPilotar;
}
//Moddiver
let PilotarModDiver=document.getElementById("pilotardiver").innerHTML;
if ( PilotarModDiver==""){
document.getElementById("pilotardiver").innerText=0;
}
//Suma habilidad Reparar
let valorPilotarRan=document.getElementById("pilotar_ran").innerHTML;

let sumaTotalPilotar=parseInt(modcarinteligencia)+parseInt(valorPilotarRan)+parseInt(PilotarModDiver);
document.getElementById("total_mod_pilotar").innerText=sumaTotalPilotar;



}//Fin funcion.