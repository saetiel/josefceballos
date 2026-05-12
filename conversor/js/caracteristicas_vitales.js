async function caracteristicas_vitales(calcularClases) {
    
    const {nivelDatos, dadoVitalidadNivel}=await calcularClases();

    //Defensa

    document.getElementById("bonclasearmadura").textContent=nivelDatos.bonificacion_defensadefensa;
    bonclasedefensa=nivelDatos.bonificacion_defensadefensa;
    let totalDefensa=(bonclasedefensa)*1 + (modcardestreza)*1 + (moddefensaraza)*1 + (modAlturaCac)*1 + 10;
    document.getElementById("total_defensa").textContent=totalDefensa;
    
    //Heridas

    document.getElementById("heridas_pj").innerText=constitucion_modificada;

    //Ataque base
        valorataquebase=nivelDatos.ataque_base;
        document.getElementById("ataque_base_pj").textContent=valorataquebase;

        document.getElementById("cac_ataque_base").textContent=parseInt(valorataquebase);
        document.getElementById("cac_vig").textContent=modcarvigor;
        document.getElementById("cac_raza").textContent=modrazavigor;
        document.getElementById("cac_diver").textContent=moddivercac;
        document.getElementById("cac_total").textContent=parseInt(valorataquebase) + parseInt(modcarvigor) + parseInt(modrazavigor) + parseInt(moddivercac);
        

        document.getElementById("dist_ataq_base").textContent=parseInt(valorataquebase);
        document.getElementById("ataqdisdes").textContent=modcardestreza;
        document.getElementById("ataqdis_raza").textContent=modrazadestreza;
        document.getElementById("ataqdis_diver").textContent=moddiverdist;
        document.getElementById("dist_total").textContent=parseInt(valorataquebase) + parseInt(modcardestreza) + parseInt(modrazadestreza) + parseInt(moddiverdist);
        
    //Reputación
        
        document.getElementById("reputacion_pj").textContent=nivelDatos.bonificacion_reputacion;
        
        //Tiradas de Salvación

            //Fortaleza
            tsfortbase=nivelDatos.salvacion_fortaleza;
            totalsalvacionfort=parseInt(tsfortbase)+parseInt(modCarConstitucion)+parseInt(tsdiverfort)+parseInt(tsfortraza);
            document.getElementById("tsfortbase").textContent=tsfortbase;
            document.getElementById("tsfortcons").textContent=modCarConstitucion;
            document.getElementById("tsfortdiver").textContent=tsdiverfort;
            document.getElementById("tsfortraza").textContent=tsfortraza;
            document.getElementById("tsfortotal").textContent=totalsalvacionfort;

             //Reflejos
             tsrefbase=nivelDatos.salvacion_reflejos;
             totalsalvacionref=parseInt(tsrefbase)+parseInt(modcardestreza)+parseInt(tsdiverref)+parseInt(tsrefraza);
             document.getElementById("tsrefbase").textContent=tsrefbase;
             document.getElementById("tsrefdes").textContent=modcardestreza;
             document.getElementById("tsrefdiver").textContent=tsdiverref;
             document.getElementById("tsrefraza").textContent=tsrefraza;
             document.getElementById("tsreftotal").textContent=totalsalvacionref;
            
             //Voluntad
             tsvolbase=nivelDatos.salvacion_voluntad;
             totalsalvacionvol=parseInt(tsvolbase)+parseInt(modcarsabiduria)+parseInt(tsdivervol)+parseInt(tsvolraza);
             document.getElementById("tsvolbase").textContent=tsvolbase;
             document.getElementById("tsvolsab").textContent=modcarsabiduria;
             document.getElementById("tsvoldiver").textContent=tsdivervol;
             document.getElementById("tsvolraza").textContent=tsvolraza;
             document.getElementById("tsvoltotal").textContent=totalsalvacionvol;
            
        
        

    //Vitalidad
    
    switch (dadoVitalidadNivel) {
        case "1d6":
            
            if (nivelpj > 1){
                test=document.getElementById("vitalidad_pj").innerText=(3*nivelpj)+modCarConstitucion;
                

            }else {

                document.getElementById("vitalidad_pj").innerText=6+modCarConstitucion;
            }
        break;

        case "1d8":
            
            if (nivelpj > 1){
                test=document.getElementById("vitalidad_pj").innerText=(4*nivelpj)+modCarConstitucion;
                

            }else {

                document.getElementById("vitalidad_pj").innerText=8+modCarConstitucion;
            }
        break;

        case "1d10":
            
            if (nivelpj > 1){
                test=document.getElementById("vitalidad_pj").innerText=(5*nivelpj)+modCarConstitucion;
                

            }else {

                document.getElementById("vitalidad_pj").innerText=10+modCarConstitucion;
            }
        break;
    }
   
    
    

    //Penalización por Blindaje

    document.getElementById("mod_blindaje").textContent=PenalizacionBlindaje;

    //Iniciativa

    document.getElementById("total_iniciativa").textContent=modcardestreza;
    
    //Puntos de Luz y del Lado Oscuro
    
    puntosluz=document.getElementById("puntos_luz_d6").value;
    puntososcuros=document.getElementById("puntos_lado_oscuro_d6").value;

    document.getElementById("puntos_luz").innerText=puntosluz;
    document.getElementById("puntos_lado_oscuro").innerText=puntososcuros;
    
    //Puntos de personaje
    puntosPersonaje=document.getElementById("puntos_de_personaje_d6").value;
    document.getElementById("puntos_personaje").innerText=puntosPersonaje;

    //Sensible a la Fuerza

    if (totalpipsalterar>0 || totalpipssentir>0 || totalpipscontrolar>0){
        sensiblealaFuerza=true;
        return {sensiblealaFuerza}
    }

    
 

}



