function calculoPuntosCaracteristicas () { 
        
//Modificadores por raza a las características

//vigor
vigor_modificado = vigor_modificado + modrazavigor + modEdadVigor;



//Destreza

destreza_modificada = destreza_modificada + modrazadestreza + modEdadDest;


//Constitucion
constitucion_modificada =  constitucion_modificada + modRazaConstitucion + modEdadConst;

   

//inteligencia
inteligencia_modificada = inteligencia_modificada + modrazainteligencia + modEdadInt;


//Sabiduria
sabiduria_modificada = sabiduria_modificada + modrazasabiduria + modEdadSab;

//Carisma
carisma_modificada = carisma_modificada + modrazacarisma + modEdadCar;



//Determino la clase para que se presente correctamente



switch (vigor_modificado){
    case 8:
                
                document.getElementById("modvig").textContent=parseInt(-1);
                document.getElementById("nadarvig").textContent=parseInt(-1);
                document.getElementById("saltarvig").textContent=parseInt(-1);
                document.getElementById("treparvig").textContent=parseInt(-1);
                document.getElementById("cac_vig").textContent=parseInt(-1);
                modcarvigor=parseInt(-1),nadarvig=parseInt(-1),saltarvig=parseInt(-1),treparvig=parseInt(-1),cacvig=parseInt(-1);
            break;	
    case 9:
                document.getElementById("dadovig").textContent=9;
                document.getElementById("modvig").textContent=parseInt(-1);
                document.getElementById("nadarvig").textContent=parseInt(-1);
                document.getElementById("saltarvig").textContent=parseInt(-1);
                document.getElementById("treparvig").textContent=parseInt(-1);
                document.getElementById("cac_vig").textContent=parseInt(-1);
                modcarvigor=parseInt(-1),nadarvig=parseInt(-1),saltarvig=parseInt(-1),treparvig=parseInt(-1),cacvig=parseInt(-1);	
            break;	
    case 10:
                document.getElementById("dadovig").textContent=10;
                document.getElementById("modvig").textContent=0;
                document.getElementById("nadarvig").textContent=0;
                document.getElementById("saltarvig").textContent=0;
                document.getElementById("treparvig").textContent=0;
                document.getElementById("cac_vig").textContent=0;
                modcarvigor=0,nadarvig=0,saltarvig=0,treparvig=0,cacvig=0;
                break;
    case 11:
    document.getElementById("dadovig").textContent=11;
    document.getElementById("modvig").textContent=-0;
                document.getElementById("nadarvig").textContent=0;
                document.getElementById("saltarvig").textContent=0;
                document.getElementById("treparvig").textContent=0;
                document.getElementById("cac_vig").textContent=0;
                modcarvigor=0,nadarvig=0,saltarvig=0,treparvig=0,cacvig=0;
                break;
    case 12:
    document.getElementById("dadovig").textContent=12;
    document.getElementById("modvig").textContent=1;
                document.getElementById("nadarvig").textContent=1;
                document.getElementById("saltarvig").textContent=1;
                document.getElementById("treparvig").textContent=1;
                document.getElementById("cac_vig").textContent=1;
                modcarvigor=1,nadarvig=1,saltarvig=1,treparvig=1,cacvig=1;	
                break;
    case 13:
    document.getElementById("dadovig").textContent=13;
    document.getElementById("modvig").textContent=1;
                document.getElementById("nadarvig").textContent=1;
                document.getElementById("saltarvig").textContent=1;
                document.getElementById("treparvig").textContent=1;
                document.getElementById("cac_vig").textContent=1;
                modcarvigor=1,nadarvig=1,saltarvig=1,treparvig=1,cacvig=1;
                break;
    case 14:
                document.getElementById("dadovig").textContent=14;
                document.getElementById("modvig").textContent=2;
                document.getElementById("nadarvig").textContent=2;
                document.getElementById("saltarvig").textContent=2;
                document.getElementById("treparvig").textContent=2;
                document.getElementById("cac_vig").textContent=2;
                modcarvigor=2,nadarvig=2,saltarvig=2,treparvig=2,cacvig=2;
                break;
    case 15:
    document.getElementById("dadovig").textContent=15;
    document.getElementById("modvig").textContent=2;
                document.getElementById("nadarvig").textContent=2;
                document.getElementById("saltarvig").textContent=2;
                document.getElementById("treparvig").textContent=2;
                document.getElementById("cac_vig").textContent=2;
                modcarvigor=2,nadarvig=2,saltarvig=2,treparvig=2,cacvig=2;
                break;
    case 16:
    document.getElementById("dadovig").textContent=16;
    document.getElementById("modvig").textContent=3;
                document.getElementById("nadarvig").textContent=3;
                document.getElementById("saltarvig").textContent=3;
                document.getElementById("treparvig").textContent=3;
                document.getElementById("cac_vig").textContent=3;
                modcarvigor=3,nadarvig=3,saltarvig=3,treparvig=3,cacvig=3;
                break;
    case 17:
    document.getElementById("dadovig").textContent=17;
    document.getElementById("modvig").textContent=3;
                document.getElementById("nadarvig").textContent=3;
                document.getElementById("saltarvig").textContent=3;
                document.getElementById("treparvig").textContent=3;
                document.getElementById("cac_vig").textContent=3;
                modcarvigor=3,nadarvig=3,saltarvig=3,treparvig=3,cacvig=3;
                break;
    case 18:
    document.getElementById("dadovig").textContent=18;
    document.getElementById("modvig").textContent=4;
                document.getElementById("nadarvig").textContent=4;
                document.getElementById("saltarvig").textContent=4;
                document.getElementById("treparvig").textContent=4;
                document.getElementById("cac_vig").textContent=4;
                modcarvigor=4,nadarvig=4,saltarvig=4,treparvig=4,cacvig=4;
                break;
    case 19:
    document.getElementById("dadovig").textContent=19;
    document.getElementById("modvig").textContent=4;
                document.getElementById("nadarvig").textContent=4;
                document.getElementById("saltarvig").textContent=4;
                document.getElementById("treparvig").textContent=4;
                document.getElementById("cac_vig").textContent=4;
                modcarvigor=4,nadarvig=4,saltarvig=4,treparvig=4,cacvig=4;
                break;
    case 20:
    document.getElementById("dadovig").textContent=20;	
    document.getElementById("modvig").textContent=5;
                document.getElementById("nadarvig").textContent=5;
                document.getElementById("saltarvig").textContent=5;
                document.getElementById("treparvig").textContent=5;
                document.getElementById("cac_vig").textContent=5;
                modcarvigor=5,nadarvig=5,saltarvig=5,treparvig=5,cacvig=5;
                break;
    case 21:
    document.getElementById("dadovig").textContent=21;	
    document.getElementById("modvig").textContent=5;
                document.getElementById("nadarvig").textContent=5;
                document.getElementById("saltarvig").textContent=5;
                document.getElementById("treparvig").textContent=5;
                document.getElementById("cac_vig").textContent=5;
                break;
    case 22:
    document.getElementById("dadovig").textContent=22;
    document.getElementById("modvig").textContent=6;
                document.getElementById("nadarvig").textContent=6;
                document.getElementById("saltarvig").textContent=6;
                document.getElementById("treparvig").textContent=6;
                document.getElementById("cac_vig").textContent=6;
                modcarvigor=6,nadarvig=6,saltarvig=6,treparvig=6,cacvig=6;	
                break;
    case 23:
    document.getElementById("dadovig").textContent=23;
    document.getElementById("modvig").textContent=6;
                document.getElementById("nadarvig").textContent=6;
                document.getElementById("saltarvig").textContent=6;
                document.getElementById("treparvig").textContent=6;
                document.getElementById("cac_vig").textContent=6;
                modcarvigor=6,nadarvig=6,saltarvig=6,treparvig=6,cacvig=6;	
                break;		
    case 24:
    document.getElementById("dadovig").textContent=24;
    document.getElementById("modvig").textContent=7;
                document.getElementById("nadarvig").textContent=7;
                document.getElementById("saltarvig").textContent=7;
                document.getElementById("treparvig").textContent=7;
                document.getElementById("cac_vig").textContent=7;
                modcarvigor=7,nadarvig=7,saltarvig=7,treparvig=7,cacvig=7;
                break;
    case 25:
    document.getElementById("dadovig").textContent=25;
    document.getElementById("modvig").textContent=7;
                document.getElementById("nadarvig").textContent=7;
                document.getElementById("saltarvig").textContent=7;
                document.getElementById("treparvig").textContent=7;
                document.getElementById("cac_vig").textContent=7;
                modcarvigor=7,nadarvig=7,saltarvig=7,treparvig=7,cacvig=7;	
                modcarvigor=5,nadarvig=5,saltarvig=5,treparvig=5,cacvig=5;
                break;
    }
    switch (destreza_modificada){
            
        case 8:
                document.getElementById("dadodes").textContent=8;
                document.getElementById("moddes").textContent=parseInt(-1);
                document.getElementById("equilibriodes").textContent=parseInt(-1);
                document.getElementById("escapismodes").textContent=parseInt(-1);
                document.getElementById("escondersedes").textContent=parseInt(-1);
                document.getElementById("juegos_manosdes").textContent=parseInt(-1);
                document.getElementById("montardes").textContent=parseInt(-1);
                document.getElementById("pilotardes").textContent=parseInt(-1);
                document.getElementById("piruetasdes").textContent=parseInt(-1);
                document.getElementById("sigilodes").textContent=parseInt(-1);
                document.getElementById("ataqdisdes").textContent=parseInt(-1);
                document.getElementById("moddesarmadura").textContent=parseInt(-1);
                document.getElementById("tsrefdes").textContent=parseInt(-1);
                document.getElementById("moddesini").textContent=parseInt(-1);
                modcardestreza=parseInt(-1),equilibriodes=parseInt(-1),escapismodes=parseInt(-1),escondersedes=parseInt(-1),juegos_manosdes=parseInt(-1),montardes=parseInt(-1),pilotardes=parseInt(-1),piruetasdes=parseInt(-1),sigilodes=parseInt(-1),ataqdisdes=parseInt(-1),moddesarmadura=parseInt(-1),tsrefdes=parseInt(-1),moddesini=parseInt(-1);
                break;
        case 9:
                document.getElementById("dadodes").textContent=9;
                document.getElementById("moddes").textContent=parseInt(-1);
                document.getElementById("equilibriodes").textContent=parseInt(-1);
                document.getElementById("escapismodes").textContent=parseInt(-1);
                document.getElementById("escondersedes").textContent=parseInt(-1);
                document.getElementById("juegos_manosdes").textContent=parseInt(-1);
                document.getElementById("montardes").textContent=parseInt(-1);
                document.getElementById("pilotardes").textContent=parseInt(-1);
                document.getElementById("piruetasdes").textContent=parseInt(-1);
                document.getElementById("sigilodes").textContent=parseInt(-1);
                document.getElementById("ataqdisdes").textContent=parseInt(-1);
                document.getElementById("moddesarmadura").textContent=parseInt(-1);
                document.getElementById("tsrefdes").textContent=parseInt(-1);
                document.getElementById("moddesini").textContent=parseInt(-1);
                modcardestreza=parseInt(-1),equilibriodes=parseInt(-1),escapismodes=parseInt(-1),escondersedes=parseInt(-1),juegos_manosdes=parseInt(-1),montardes=parseInt(-1),pilotardes=parseInt(-1),piruetasdes=parseInt(-1),sigilodes=parseInt(-1),ataqdisdes=parseInt(-1),moddesarmadura=parseInt(-1),tsrefdes=parseInt(-1),moddesini=parseInt(-1);
                break;
        case 10:
                document.getElementById("dadodes").textContent=10;
                document.getElementById("moddes").textContent=0;
                document.getElementById("equilibriodes").textContent=0;
                document.getElementById("escapismodes").textContent=0;
                document.getElementById("escondersedes").textContent=0;
                document.getElementById("juegos_manosdes").textContent=0;
                document.getElementById("montardes").textContent=0;
                document.getElementById("pilotardes").textContent=0;
                document.getElementById("piruetasdes").textContent=0;
                document.getElementById("sigilodes").textContent=0;
                document.getElementById("ataqdisdes").textContent=0;
                document.getElementById("moddesarmadura").textContent=0;
                document.getElementById("tsrefdes").textContent=0;
                document.getElementById("moddesini").textContent=0;
                modcardestreza=0,equilibriodes=0,escapismodes=0,escondersedes=0,juegos_manosdes=0,montardes=0,pilotardes=0,piruetasdes=0,sigilodes=0,ataqdisdes=0,moddesarmadura=0,tsrefdes=0,moddesini=0;
                break;
        case 11:
                document.getElementById("dadodes").textContent=11;
                document.getElementById("moddes").textContent=0;
                document.getElementById("equilibriodes").textContent=0;
                document.getElementById("escapismodes").textContent=0;
                document.getElementById("escondersedes").textContent=0;
                document.getElementById("juegos_manosdes").textContent=0;
                document.getElementById("montardes").textContent=0;
                document.getElementById("pilotardes").textContent=0;
                document.getElementById("piruetasdes").textContent=0;
                document.getElementById("sigilodes").textContent=0;
                document.getElementById("ataqdisdes").textContent=0;
                document.getElementById("moddesarmadura").textContent=0;
                document.getElementById("tsrefdes").textContent=0;
                document.getElementById("moddesini").textContent=0;
                modcardestreza=0,equilibriodes=0,escapismodes=0,escondersedes=0,juegos_manosdes=0,montardes=0,pilotardes=0,piruetasdes=0,sigilodes=0,ataqdisdes=0,moddesarmadura=0,tsrefdes=0,moddesini=0;
                break;
        case 12:
                document.getElementById("dadodes").textContent=12;
                document.getElementById("moddes").textContent=1;
                document.getElementById("equilibriodes").textContent=1;
                document.getElementById("escapismodes").textContent=1;
                document.getElementById("escondersedes").textContent=1;
                document.getElementById("juegos_manosdes").textContent=1;
                document.getElementById("montardes").textContent=1;
                document.getElementById("pilotardes").textContent=1;
                document.getElementById("piruetasdes").textContent=1;
                document.getElementById("sigilodes").textContent=1;
                document.getElementById("ataqdisdes").textContent=1;
                document.getElementById("moddesarmadura").textContent=1;
                document.getElementById("tsrefdes").textContent=1;
                document.getElementById("moddesini").textContent=1;
                modcardestreza=1,equilibriodes=1,escapismodes=1,escondersedes=1,juegos_manosdes=1,montardes=1,pilotardes=1,piruetasdes=1,sigilodes=1,ataqdisdes=1,moddesarmadura=1,tsrefdes=1,moddesini=1;
                break;
        case 13:
                document.getElementById("dadodes").textContent=13;
                document.getElementById("moddes").textContent=1;
                document.getElementById("equilibriodes").textContent=1;
                document.getElementById("escapismodes").textContent=1;
                document.getElementById("escondersedes").textContent=1;
                document.getElementById("juegos_manosdes").textContent=1;
                document.getElementById("montardes").textContent=1;
                document.getElementById("pilotardes").textContent=1;
                document.getElementById("piruetasdes").textContent=1;
                document.getElementById("sigilodes").textContent=1;
                document.getElementById("ataqdisdes").textContent=1;
                document.getElementById("moddesarmadura").textContent=1;
                document.getElementById("tsrefdes").textContent=1;
                document.getElementById("moddesini").textContent=1;
                modcardestreza=1,equilibriodes=1,escapismodes=1,escondersedes=1,juegos_manosdes=1,montardes=1,pilotardes=1,piruetasdes=1,sigilodes=1,ataqdisdes=1,moddesarmadura=1,tsrefdes=1,moddesini=1;
                break;
        case 14:
                document.getElementById("dadodes").textContent=14;
                document.getElementById("moddes").textContent=2;
                document.getElementById("equilibriodes").textContent=2;
                document.getElementById("escapismodes").textContent=2;
                document.getElementById("escondersedes").textContent=2;
                document.getElementById("juegos_manosdes").textContent=2;
                document.getElementById("montardes").textContent=2;
                document.getElementById("pilotardes").textContent=2;
                document.getElementById("piruetasdes").textContent=2;
                document.getElementById("sigilodes").textContent=2;
                document.getElementById("ataqdisdes").textContent=2;
                document.getElementById("moddesarmadura").textContent=2;
                document.getElementById("tsrefdes").textContent=2;
                document.getElementById("moddesini").textContent=2;
                modcardestreza=2,equilibriodes=2,escapismodes=2,escondersedes=2,juegos_manosdes=2,montardes=2,pilotardes=2,piruetasdes=2,sigilodes=2,ataqdisdes=2,moddesarmadura=2,tsrefdes=2,moddesini=2;
                break;
        case 15:
                document.getElementById("dadodes").textContent=15;
                document.getElementById("moddes").textContent=2;
                document.getElementById("equilibriodes").textContent=2;
                document.getElementById("escapismodes").textContent=2;
                document.getElementById("escondersedes").textContent=2;
                document.getElementById("juegos_manosdes").textContent=2;
                document.getElementById("montardes").textContent=2;
                document.getElementById("pilotardes").textContent=2;
                document.getElementById("piruetasdes").textContent=2;
                document.getElementById("sigilodes").textContent=2;
                document.getElementById("ataqdisdes").textContent=2;
                document.getElementById("moddesarmadura").textContent=2;
                document.getElementById("tsrefdes").textContent=2;
                document.getElementById("moddesini").textContent=2;
                modcardestreza=2,equilibriodes=2,escapismodes=2,escondersedes=2,juegos_manosdes=2,montardes=2,pilotardes=2,piruetasdes=2,sigilodes=2,ataqdisdes=2,moddesarmadura=2,tsrefdes=2,moddesini=2;
                break;
        case 16:
                document.getElementById("dadodes").textContent=16;
                document.getElementById("moddes").textContent=3;
                document.getElementById("equilibriodes").textContent=3;
                document.getElementById("escapismodes").textContent=3;
                document.getElementById("escondersedes").textContent=3;
                document.getElementById("juegos_manosdes").textContent=3;
                document.getElementById("montardes").textContent=3;
                document.getElementById("pilotardes").textContent=3;
                document.getElementById("piruetasdes").textContent=3;
                document.getElementById("sigilodes").textContent=3;
                document.getElementById("ataqdisdes").textContent=3;
                document.getElementById("moddesarmadura").textContent=3;
                document.getElementById("tsrefdes").textContent=3;
                document.getElementById("moddesini").textContent=3;
                modcardestreza=3,equilibriodes=3,escapismodes=3,escondersedes=3,juegos_manosdes=3,montardes=3,pilotardes=3,piruetasdes=3,sigilodes=3,ataqdisdes=3,moddesarmadura=3,tsrefdes=3,moddesini=3;
                break;
        case 17:
                document.getElementById("dadodes").textContent=17;
                document.getElementById("moddes").textContent=3;
                document.getElementById("equilibriodes").textContent=3;
                document.getElementById("escapismodes").textContent=3;
                document.getElementById("escondersedes").textContent=3;
                document.getElementById("juegos_manosdes").textContent=3;
                document.getElementById("montardes").textContent=3;
                document.getElementById("pilotardes").textContent=3;
                document.getElementById("piruetasdes").textContent=3;
                document.getElementById("sigilodes").textContent=3;
                document.getElementById("ataqdisdes").textContent=3;
                document.getElementById("moddesarmadura").textContent=3;
                document.getElementById("tsrefdes").textContent=3;
                document.getElementById("moddesini").textContent=3;
                modcardestreza=3,equilibriodes=3,escapismodes=3,escondersedes=3,juegos_manosdes=3,montardes=3,pilotardes=3,piruetasdes=3,sigilodes=3,ataqdisdes=3,moddesarmadura=3,tsrefdes=3,moddesini=3;
                break;
        case 18:
                document.getElementById("dadodes").textContent=18;
                document.getElementById("moddes").textContent=4;
                document.getElementById("equilibriodes").textContent=4;
                document.getElementById("escapismodes").textContent=4;
                document.getElementById("escondersedes").textContent=4;
                document.getElementById("juegos_manosdes").textContent=4;
                document.getElementById("montardes").textContent=4;
                document.getElementById("pilotardes").textContent=4;
                document.getElementById("piruetasdes").textContent=4;
                document.getElementById("sigilodes").textContent=4;
                document.getElementById("ataqdisdes").textContent=4;
                document.getElementById("moddesarmadura").textContent=4;
                document.getElementById("tsrefdes").textContent=4;
                document.getElementById("moddesini").textContent=4;
                modcardestreza=4,equilibriodes=4,escapismodes=4,escondersedes=4,juegos_manosdes=4,montardes=4,pilotardes=4,piruetasdes=4,sigilodes=4,ataqdisdes=4,moddesarmadura=4,tsrefdes=4,moddesini=4;
                break;
        case 19:
                document.getElementById("dadodes").textContent=19;
                document.getElementById("moddes").textContent=4;
                document.getElementById("equilibriodes").textContent=4;
                document.getElementById("escapismodes").textContent=4;
                document.getElementById("escondersedes").textContent=4;
                document.getElementById("juegos_manosdes").textContent=4;
                document.getElementById("montardes").textContent=4;
                document.getElementById("pilotardes").textContent=4;
                document.getElementById("piruetasdes").textContent=4;
                document.getElementById("sigilodes").textContent=4;
                document.getElementById("ataqdisdes").textContent=4;
                document.getElementById("moddesarmadura").textContent=4;
                document.getElementById("tsrefdes").textContent=4;
                document.getElementById("moddesini").textContent=4;
                modcardestreza=4,equilibriodes=4,escapismodes=4,escondersedes=4,juegos_manosdes=4,montardes=4,pilotardes=4,piruetasdes=4,sigilodes=4,ataqdisdes=4,moddesarmadura=4,tsrefdes=4,moddesini=4;
                break;
        case 20:
                document.getElementById("dadodes").textContent=20;
                document.getElementById("moddes").textContent=5;
                document.getElementById("equilibriodes").textContent=5;
                document.getElementById("escapismodes").textContent=5;
                document.getElementById("escondersedes").textContent=5;
                document.getElementById("juegos_manosdes").textContent=5;
                document.getElementById("montardes").textContent=5;
                document.getElementById("pilotardes").textContent=5;
                document.getElementById("piruetasdes").textContent=5;
                document.getElementById("sigilodes").textContent=5;
                document.getElementById("ataqdisdes").textContent=5;
                document.getElementById("moddesarmadura").textContent=5;
                document.getElementById("tsrefdes").textContent=5;
                document.getElementById("moddesini").textContent=5;
                modcardestreza=5,equilibriodes=5,escapismodes=5,escondersedes=5,juegos_manosdes=5,montardes=5,pilotardes=5,piruetasdes=5,sigilodes=5,ataqdisdes=5,moddesarmadura=5,tsrefdes=5,moddesini=5;
                break;
        case 21:
                document.getElementById("dadodes").textContent=21;
                document.getElementById("moddes").textContent=5;
                document.getElementById("equilibriodes").textContent=5;
                document.getElementById("escapismodes").textContent=5;
                document.getElementById("escondersedes").textContent=5;
                document.getElementById("juegos_manosdes").textContent=5;
                document.getElementById("montardes").textContent=5;
                document.getElementById("pilotardes").textContent=5;
                document.getElementById("piruetasdes").textContent=5;
                document.getElementById("sigilodes").textContent=5;
                document.getElementById("ataqdisdes").textContent=5;
                document.getElementById("moddesarmadura").textContent=5;
                document.getElementById("tsrefdes").textContent=5;
                document.getElementById("moddesini").textContent=5;
                modcardestreza=5,equilibriodes=5,escapismodes=5,escondersedes=5,juegos_manosdes=5,montardes=5,pilotardes=5,piruetasdes=5,sigilodes=5,ataqdisdes=5,moddesarmadura=5,tsrefdes=5,moddesini=5;
                break;
        case 22:
                document.getElementById("dadodes").textContent=22;
                document.getElementById("moddes").textContent=6;
                document.getElementById("equilibriodes").textContent=6;
                document.getElementById("escapismodes").textContent=6;
                document.getElementById("escondersedes").textContent=6;
                document.getElementById("juegos_manosdes").textContent=6;
                document.getElementById("montardes").textContent=6;
                document.getElementById("pilotardes").textContent=6;
                document.getElementById("piruetasdes").textContent=6;
                document.getElementById("sigilodes").textContent=6;
                document.getElementById("ataqdisdes").textContent=6;
                document.getElementById("moddesarmadura").textContent=6;
                document.getElementById("tsrefdes").textContent=6;
                document.getElementById("moddesini").textContent=6;
                modcardestreza=6,equilibriodes=6,escapismodes=6,escondersedes=6,juegos_manosdes=6,montardes=6,pilotardes=6,piruetasdes=6,sigilodes=6,ataqdisdes=6,moddesarmadura=6,tsrefdes=6,moddesini=6;	
                break;	
        case 23:
                document.getElementById("dadodes").textContent=23;
                document.getElementById("moddes").textContent=6;
                document.getElementById("equilibriodes").textContent=6;
                document.getElementById("escapismodes").textContent=6;
                document.getElementById("escondersedes").textContent=6;
                document.getElementById("juegos_manosdes").textContent=6;
                document.getElementById("montardes").textContent=6;
                document.getElementById("pilotardes").textContent=6;
                document.getElementById("piruetasdes").textContent=6;
                document.getElementById("sigilodes").textContent=6;
                document.getElementById("ataqdisdes").textContent=6;
                document.getElementById("moddesarmadura").textContent=6;
                document.getElementById("tsrefdes").textContent=6;
                document.getElementById("moddesini").textContent=5;
                modcardestreza=6,equilibriodes=6,escapismodes=6,escondersedes=6,juegos_manosdes=6,montardes=6,pilotardes=6,piruetasdes=6,sigilodes=6,ataqdisdes=6,moddesarmadura=6,tsrefdes=6,moddesini=6;
                break;
        case 24:
                document.getElementById("dadodes").textContent=24;
                document.getElementById("moddes").textContent=7;
                document.getElementById("equilibriodes").textContent=7;
                document.getElementById("escapismodes").textContent=7;
                document.getElementById("escondersedes").textContent=7;
                document.getElementById("juegos_manosdes").textContent=7;
                document.getElementById("montardes").textContent=7;
                document.getElementById("pilotardes").textContent=7;
                document.getElementById("piruetasdes").textContent=7;
                document.getElementById("sigilodes").textContent=7;
                document.getElementById("ataqdisdes").textContent=7;
                document.getElementById("moddesarmadura").textContent=7;
                document.getElementById("tsrefdes").textContent=7;
                document.getElementById("moddesini").textContent=7;
                modcardestreza=7,equilibriodes=7,escapismodes=7,escondersedes=7,juegos_manosdes=7,montardes=7,pilotardes=7,piruetasdes=7,sigilodes=7,ataqdisdes=7,moddesarmadura=7,tsrefdes=7,moddesini=7;			
                break;
        case 25:
                document.getElementById("dadodes").textContent=25;
                document.getElementById("moddes").textContent=7;
                document.getElementById("equilibriodes").textContent=7;
                document.getElementById("escapismodes").textContent=7;
                document.getElementById("escondersedes").textContent=7;
                document.getElementById("juegos_manosdes").textContent=7;
                document.getElementById("montardes").textContent=7;
                document.getElementById("pilotardes").textContent=7;
                document.getElementById("piruetasdes").textContent=7;
                document.getElementById("sigilodes").textContent=7;
                document.getElementById("ataqdisdes").textContent=7;
                document.getElementById("moddesarmadura").textContent=7;
                document.getElementById("tsrefdes").textContent=7;
                document.getElementById("moddesini").textContent=7;
                modcardestreza=7,equilibriodes=7,escapismodes=7,escondersedes=7,juegos_manosdes=7,montardes=7,pilotardes=7,piruetasdes=7,sigilodes=7,ataqdisdes=7,moddesarmadura=7,tsrefdes=7,moddesini=7;
                break;			
        default:
                document.getElementById("dadodes").textContent=0;		
                    
        }
    switch (constitucion_modificada){
            
        case 8:
                document.getElementById("dadocons").textContent=8;
                document.getElementById("heridas_pj").textContent=8;
                document.getElementById("modcons").textContent=parseInt(-1);
                document.getElementById("tsfortcons").textContent=parseInt(-1);
                document.getElementById("drenarenergiacon").textContent=parseInt(-1);
                document.getElementById("mejorarcarcon").textContent=parseInt(-1);
                document.getElementById("mentalidadcombativacon").textContent=parseInt(-1);
                modCarConstitucion=parseInt(-1),tsfortcons=parseInt(-1),drenarenergiacon=parseInt(-1),merjorarcarcon=parseInt(-1),mentalidadcombativacon=parseInt(-1);
                break;
        case 9:
                document.getElementById("dadocons").textContent=9;
                document.getElementById("heridas_pj").textContent=9;
                document.getElementById("modcons").textContent=parseInt(-1);
                document.getElementById("tsfortcons").textContent=parseInt(-1);
                document.getElementById("drenarenergiacon").textContent=parseInt(-1);
                document.getElementById("mejorarcarcon").textContent=parseInt(-1);
                document.getElementById("mentalidadcombativacon").textContent=parseInt(-1);
                modCarConstitucion=parseInt(-1),tsfortcons=parseInt(-1),drenarenergiacon=parseInt(-1),merjorarcarcon=parseInt(-1),mentalidadcombativacon=parseInt(-1);
                break;
        case 10:
                document.getElementById("dadocons").textContent=10;
                document.getElementById("heridas_pj").textContent=10;
                document.getElementById("modcons").textContent=0;
                document.getElementById("tsfortcons").textContent=0;
                document.getElementById("drenarenergiacon").textContent=0;
                document.getElementById("mejorarcarcon").textContent=0;
                document.getElementById("mentalidadcombativacon").textContent=0;
                modCarConstitucion=0,tsfortcons=0,drenarenergiacon=0,merjorarcarcon=0,mentalidadcombativacon=0;
                break;
        case 11:
                document.getElementById("dadocons").textContent=11;
                document.getElementById("heridas_pj").textContent=11;
                document.getElementById("modcons").textContent=0;
                document.getElementById("tsfortcons").textContent=0;
                document.getElementById("drenarenergiacon").textContent=0;
                document.getElementById("mejorarcarcon").textContent=0;
                document.getElementById("mentalidadcombativacon").textContent=0;
                modCarConstitucion=0,tsfortcons=0,drenarenergiacon=0,merjorarcarcon=0,mentalidadcombativacon=0;
                break;
        case 12:
                document.getElementById("dadocons").textContent=12;
                document.getElementById("heridas_pj").textContent=12;
                document.getElementById("modcons").textContent=1;
                document.getElementById("tsfortcons").textContent=1;
                document.getElementById("drenarenergiacon").textContent=1;
                document.getElementById("mejorarcarcon").textContent=1;
                document.getElementById("mentalidadcombativacon").textContent=1;
                modCarConstitucion=1,tsfortcons=1,drenarenergiacon=1,merjorarcarcon=1,mentalidadcombativacon=1;
                break;
        case 13:
                document.getElementById("dadocons").textContent=13;
                document.getElementById("heridas_pj").textContent=13;
                document.getElementById("modcons").textContent=1;
                document.getElementById("tsfortcons").textContent=1;
                document.getElementById("drenarenergiacon").textContent=1;
                document.getElementById("mejorarcarcon").textContent=1;
                document.getElementById("mentalidadcombativacon").textContent=1;
                modCarConstitucion=1,tsfortcons=1,drenarenergiacon=1,merjorarcarcon=1,mentalidadcombativacon=1;
                break;
        case 14:
                document.getElementById("dadocons").textContent=14;
                document.getElementById("heridas_pj").textContent=14;
                document.getElementById("modcons").textContent=2;
                document.getElementById("tsfortcons").textContent=2;
                document.getElementById("drenarenergiacon").textContent=2;
                document.getElementById("mejorarcarcon").textContent=2;
                document.getElementById("mentalidadcombativacon").textContent=2;
                modCarConstitucion=2,tsfortcons=2,drenarenergiacon=2,merjorarcarcon=2,mentalidadcombativacon=2;
                break;
        case 15:
                document.getElementById("dadocons").textContent=15;
                document.getElementById("heridas_pj").textContent=15;
                document.getElementById("modcons").textContent=2;
                document.getElementById("tsfortcons").textContent=2;
                document.getElementById("drenarenergiacon").textContent=2;
                document.getElementById("mejorarcarcon").textContent=2;
                document.getElementById("mentalidadcombativacon").textContent=2;
                modCarConstitucion=2,tsfortcons=2,drenarenergiacon=2,merjorarcarcon=2,mentalidadcombativacon=2;
                break;
        case 16:
                document.getElementById("dadocons").textContent=16;
                document.getElementById("heridas_pj").textContent=16;
                document.getElementById("modcons").textContent=3;
                document.getElementById("tsfortcons").textContent=3;
                document.getElementById("drenarenergiacon").textContent=3;
                document.getElementById("mejorarcarcon").textContent=3;
                document.getElementById("mentalidadcombativacon").textContent=3;
                modCarConstitucion=3,tsfortcons=3,drenarenergiacon=3,merjorarcarcon=3,mentalidadcombativacon=3;
                break;
        case 17:
                document.getElementById("dadocons").textContent=17;
                document.getElementById("heridas_pj").textContent=17;
                document.getElementById("modcons").textContent=3;
                document.getElementById("tsfortcons").textContent=3;
                document.getElementById("drenarenergiacon").textContent=3;
                document.getElementById("mejorarcarcon").textContent=3;
                document.getElementById("mentalidadcombativacon").textContent=3;
                modCarConstitucion=3,tsfortcons=3,drenarenergiacon=3,merjorarcarcon=3,mentalidadcombativacon=3;
                break;
        case 18:
                document.getElementById("dadocons").textContent=18;
                document.getElementById("heridas_pj").textContent=18;
                document.getElementById("modcons").textContent=4;
                document.getElementById("tsfortcons").textContent=4;
                document.getElementById("drenarenergiacon").textContent=4;
                document.getElementById("mejorarcarcon").textContent=4;
                document.getElementById("mentalidadcombativacon").textContent=4;
                modCarConstitucion=4,tsfortcons=4,drenarenergiacon=4,merjorarcarcon=4,mentalidadcombativacon=4;
                break;
        case 19:
                document.getElementById("dadocons").textContent=19;
                document.getElementById("heridas_pj").textContent=19;
                document.getElementById("modcons").textContent=4;
                document.getElementById("tsfortcons").textContent=4;
                document.getElementById("drenarenergiacon").textContent=4;
                document.getElementById("mejorarcarcon").textContent=4;
                document.getElementById("mentalidadcombativacon").textContent=4;
                modCarConstitucion=4,tsfortcons=4,drenarenergiacon=4,merjorarcarcon=4,mentalidadcombativacon=4;
                break;
        case 20:
                document.getElementById("dadocons").textContent=20;
                document.getElementById("heridas_pj").textContent=20;
                document.getElementById("modcons").textContent=5;
                document.getElementById("tsfortcons").textContent=5;
                document.getElementById("drenarenergiacon").textContent=5;
                document.getElementById("mejorarcarcon").textContent=5;
                document.getElementById("mentalidadcombativacon").textContent=5;
                modCarConstitucion=5,tsfortcons=5,drenarenergiacon=5,merjorarcarcon=5,mentalidadcombativacon=5;
                break;
        case 21:
                document.getElementById("dadocons").textContent=21;
                document.getElementById("heridas_pj").textContent=21;
                document.getElementById("modcons").textContent=5;
                document.getElementById("tsfortcons").textContent=5;
                document.getElementById("drenarenergiacon").textContent=5;
                document.getElementById("mejorarcarcon").textContent=5;
                document.getElementById("mentalidadcombativacon").textContent=5;
                modCarConstitucion=5,tsfortcons=5,drenarenergiacon=5,merjorarcarcon=5,mentalidadcombativacon=5;;
                break;
        case 22:
                document.getElementById("dadocons").textContent=22;
                document.getElementById("heridas_pj").textContent=22;
                document.getElementById("modcons").textContent=6;
                document.getElementById("tsfortcons").textContent=6;
                document.getElementById("drenarenergiacon").textContent=6;
                document.getElementById("mejorarcarcon").textContent=6;
                document.getElementById("mentalidadcombativacon").textContent=6;
                modCarConstitucion=6,tsfortcons=6,drenarenergiacon=6,merjorarcarcon=6,mentalidadcombativacon=6;		
                break;	
        case 23:
                document.getElementById("dadocons").textContent=23;
                document.getElementById("heridas_pj").textContent=23;
                document.getElementById("modcons").textContent=6;
                document.getElementById("tsfortcons").textContent=6;
                document.getElementById("drenarenergiacon").textContent=6;
                document.getElementById("mejorarcarcon").textContent=6;
                document.getElementById("mentalidadcombativacon").textContent=6;
                modCarConstitucion=6,tsfortcons=6,drenarenergiacon=6,merjorarcarcon=6,mentalidadcombativacon=6;	
                break;
        case 24:
                document.getElementById("dadocons").textContent=24;
                document.getElementById("heridas_pj").textContent=24;
                document.getElementById("modcons").textContent=7;
                document.getElementById("tsfortcons").textContent=7;
                document.getElementById("drenarenergiacon").textContent=7;
                document.getElementById("mejorarcarcon").textContent=7;
                document.getElementById("mentalidadcombativacon").textContent=7;
                modCarConstitucion=7,tsfortcons=7,drenarenergiacon=7,merjorarcarcon=7,mentalidadcombativacon=7;		
                break;
        case 25:
                document.getElementById("dadocons").textContent=25;
                document.getElementById("heridas_pj").textContent=25;
                document.getElementById("modcons").textContent=7;
                document.getElementById("tsfortcons").textContent=7;
                document.getElementById("drenarenergiacon").textContent=7;
                document.getElementById("mejorarcarcon").textContent=7;
                document.getElementById("mentalidadcombativacon").textContent=7;
                modCarConstitucion=7,tsfortcons=7,drenarenergiacon=7,merjorarcarcon=7,mentalidadcombativacon=7;	
                break;			
        default:
                document.getElementById("dadocons").textContent=0;		
                    
        }
    
    switch (inteligencia_modificada){
            
        case 8:
                document.getElementById("cardadoint").textContent=8;
                document.getElementById("modint").textContent=parseInt(-1);
                document.getElementById("artesaniaint").textContent=parseInt(-1);
                document.getElementById("astronavegarint").textContent=parseInt(-1);
                document.getElementById("buscarint").textContent=parseInt(-1);
                document.getElementById("cono1int").textContent=parseInt(-1);
                document.getElementById("cono2int").textContent=parseInt(-1);
                document.getElementById("demolicionesint").textContent=parseInt(-1);
                document.getElementById("falsificarint").textContent=parseInt(-1);
                document.getElementById("informaticaint").textContent=parseInt(-1);
                document.getElementById("repararint").textContent=parseInt(-1);
                document.getElementById("tasacionint").textContent=parseInt(-1);
                document.getElementById("estrangularint").textContent=parseInt(-1);
                document.getElementById("golpefuerzaint").textContent=parseInt(-1);
                document.getElementById("moverobjetoint").textContent=parseInt(-1);
                document.getElementById("rayofuerzaint").textContent=parseInt(-1);
                modcarinteligencia=parseInt(-1),artesaniaint=parseInt(-1),astronavegarint=parseInt(-1),buscarint=parseInt(-1),cono1int=parseInt(-1),cono2int=parseInt(-1),demolicionesint=parseInt(-1),falsificarint=parseInt(-1),informaticaint=parseInt(-1),repararint=parseInt(-1),tasacionint=parseInt(-1),estrangularint=parseInt(-1),golpefuerzaint=parseInt(-1),moverobjetoint=parseInt(-1),rayofuerzaint=parseInt(-1);
                break;
        case 9:
                document.getElementById("cardadoint").textContent=9;
                document.getElementById("modint").textContent=parseInt(-1);
                document.getElementById("artesaniaint").textContent=parseInt(-1);
                document.getElementById("astronavegarint").textContent=parseInt(-1);
                document.getElementById("buscarint").textContent=parseInt(-1);
                document.getElementById("cono1int").textContent=parseInt(-1);
                document.getElementById("cono2int").textContent=parseInt(-1);
                document.getElementById("demolicionesint").textContent=parseInt(-1);
                document.getElementById("falsificarint").textContent=parseInt(-1);
                document.getElementById("informaticaint").textContent=parseInt(-1);
                document.getElementById("repararint").textContent=parseInt(-1);
                document.getElementById("tasacionint").textContent=parseInt(-1);
                document.getElementById("estrangularint").textContent=parseInt(-1);
                document.getElementById("golpefuerzaint").textContent=parseInt(-1);
                document.getElementById("moverobjetoint").textContent=parseInt(-1);
                document.getElementById("rayofuerzaint").textContent=parseInt(-1);
                modcarinteligencia=parseInt(-1),artesaniaint=parseInt(-1),astronavegarint=parseInt(-1),buscarint=parseInt(-1),cono1int=parseInt(-1),cono2int=parseInt(-1),demolicionesint=parseInt(-1),falsificarint=parseInt(-1),informaticaint=parseInt(-1),repararint=parseInt(-1),tasacionint=parseInt(-1),estrangularint=parseInt(-1),golpefuerzaint=parseInt(-1),moverobjetoint=parseInt(-1),rayofuerzaint=parseInt(-1);
                break;
        case 10:
                document.getElementById("cardadoint").textContent=10;
                document.getElementById("modint").textContent=0;
                document.getElementById("artesaniaint").textContent=0;
                document.getElementById("astronavegarint").textContent=0;
                document.getElementById("buscarint").textContent=0;
                document.getElementById("cono1int").textContent=0;
                document.getElementById("cono2int").textContent=0;
                document.getElementById("demolicionesint").textContent=0;
                document.getElementById("falsificarint").textContent=0;
                document.getElementById("informaticaint").textContent=0;
                document.getElementById("repararint").textContent=0;
                document.getElementById("tasacionint").textContent=0;
                document.getElementById("estrangularint").textContent=0;
                document.getElementById("golpefuerzaint").textContent=0;
                document.getElementById("moverobjetoint").textContent=0;
                document.getElementById("rayofuerzaint").textContent=0;
                modcarinteligencia=0,artesaniaint=0,astronavegarint=0,buscarint=0,cono1int=0,cono2int=0,demolicionesint=0,falsificarint=0,informaticaint=0,repararint=0,tasacionint=0,estrangularint=0,golpefuerzaint=0,moverobjetoint=0,rayofuerzaint=0;
                break;
        case 11:
                document.getElementById("cardadoint").textContent=11;
                document.getElementById("modint").textContent=0;
                document.getElementById("artesaniaint").textContent=0;
                document.getElementById("astronavegarint").textContent=0;
                document.getElementById("buscarint").textContent=0;
                document.getElementById("cono1int").textContent=0;
                document.getElementById("cono2int").textContent=0;
                document.getElementById("demolicionesint").textContent=0;
                document.getElementById("falsificarint").textContent=0;
                document.getElementById("informaticaint").textContent=0;
                document.getElementById("repararint").textContent=0;
                document.getElementById("tasacionint").textContent=0;
                document.getElementById("estrangularint").textContent=0;
                document.getElementById("golpefuerzaint").textContent=0;
                document.getElementById("moverobjetoint").textContent=0;
                document.getElementById("rayofuerzaint").textContent=0;
                modcarinteligencia=0,artesaniaint=0,astronavegarint=0,buscarint=0,cono1int=0,cono2int=0,demolicionesint=0,falsificarint=0,informaticaint=0,repararint=0,tasacionint=0,estrangularint=0,golpefuerzaint=0,moverobjetoint=0,rayofuerzaint=0;
                break;
        case 12:
                document.getElementById("cardadoint").textContent=12;
                document.getElementById("modint").textContent=1;
                document.getElementById("artesaniaint").textContent=1;
                document.getElementById("astronavegarint").textContent=1;
                document.getElementById("buscarint").textContent=1;
                document.getElementById("cono1int").textContent=1;
                document.getElementById("cono2int").textContent=1;
                document.getElementById("demolicionesint").textContent=1;
                document.getElementById("falsificarint").textContent=1;
                document.getElementById("informaticaint").textContent=1;
                document.getElementById("repararint").textContent=1;
                document.getElementById("tasacionint").textContent=1;
                document.getElementById("estrangularint").textContent=1;
                document.getElementById("golpefuerzaint").textContent=1;
                document.getElementById("moverobjetoint").textContent=1;
                document.getElementById("rayofuerzaint").textContent=1;
                modcarinteligencia=1,artesaniaint=1,astronavegarint=1,buscarint=1,cono1int=1,cono2int=1,demolicionesint=1,falsificarint=1,informaticaint=1,repararint=1,tasacionint=1,estrangularint=1,golpefuerzaint=1,moverobjetoint=1,rayofuerzaint=1;
                break;
        case 13:
                document.getElementById("cardadoint").textContent=13;
                document.getElementById("modint").textContent=1;
                document.getElementById("artesaniaint").textContent=1;
                document.getElementById("astronavegarint").textContent=1;
                document.getElementById("buscarint").textContent=1;
                document.getElementById("cono1int").textContent=1;
                document.getElementById("cono2int").textContent=1;
                document.getElementById("demolicionesint").textContent=1;
                document.getElementById("falsificarint").textContent=1;
                document.getElementById("informaticaint").textContent=1;
                document.getElementById("repararint").textContent=1;
                document.getElementById("tasacionint").textContent=1;
                document.getElementById("estrangularint").textContent=1;
                document.getElementById("golpefuerzaint").textContent=1;
                document.getElementById("moverobjetoint").textContent=1;
                document.getElementById("rayofuerzaint").textContent=1;
                modcarinteligencia=1,artesaniaint=1,astronavegarint=1,buscarint=1,cono1int=1,cono2int=1,demolicionesint=1,falsificarint=1,informaticaint=1,repararint=1,tasacionint=1,estrangularint=1,golpefuerzaint=1,moverobjetoint=1,rayofuerzaint=1;
                break;
        case 14:
                document.getElementById("cardadoint").textContent=14;
                document.getElementById("modint").textContent=2;
                document.getElementById("artesaniaint").textContent=2;
                document.getElementById("astronavegarint").textContent=2;
                document.getElementById("buscarint").textContent=2;
                document.getElementById("cono1int").textContent=2;
                document.getElementById("cono2int").textContent=2;
                document.getElementById("demolicionesint").textContent=2;
                document.getElementById("falsificarint").textContent=2;
                document.getElementById("informaticaint").textContent=2;
                document.getElementById("repararint").textContent=2;
                document.getElementById("tasacionint").textContent=2;
                document.getElementById("estrangularint").textContent=2;
                document.getElementById("golpefuerzaint").textContent=2;
                document.getElementById("moverobjetoint").textContent=2;
                document.getElementById("rayofuerzaint").textContent=2;
                modcarinteligencia=2,artesaniaint=2,astronavegarint=2,buscarint=2,cono1int=2,cono2int=2,demolicionesint=2,falsificarint=2,informaticaint=2,repararint=2,tasacionint=2,estrangularint=2,golpefuerzaint=2,moverobjetoint=2,rayofuerzaint=2;
                break;
        case 15:
                document.getElementById("cardadoint").textContent=15;
                document.getElementById("modint").textContent=2;
                document.getElementById("artesaniaint").textContent=2;
                document.getElementById("astronavegarint").textContent=2;
                document.getElementById("buscarint").textContent=2;
                document.getElementById("cono1int").textContent=2;
                document.getElementById("cono2int").textContent=2;
                document.getElementById("demolicionesint").textContent=2;
                document.getElementById("falsificarint").textContent=2;
                document.getElementById("informaticaint").textContent=2;
                document.getElementById("repararint").textContent=2;
                document.getElementById("tasacionint").textContent=2;
                document.getElementById("estrangularint").textContent=2;
                document.getElementById("golpefuerzaint").textContent=2;
                document.getElementById("moverobjetoint").textContent=2;
                document.getElementById("rayofuerzaint").textContent=2;
                modcarinteligencia=2,artesaniaint=2,astronavegarint=2,buscarint=2,cono1int=2,cono2int=2,demolicionesint=2,falsificarint=2,informaticaint=2,repararint=2,tasacionint=2,estrangularint=2,golpefuerzaint=2,moverobjetoint=2,rayofuerzaint=2;
                break;
        case 16:
                document.getElementById("cardadoint").textContent=16;
                document.getElementById("modint").textContent=3;
                document.getElementById("artesaniaint").textContent=3;
                document.getElementById("astronavegarint").textContent=3;
                document.getElementById("buscarint").textContent=3;
                document.getElementById("cono1int").textContent=3;
                document.getElementById("cono2int").textContent=3;
                document.getElementById("demolicionesint").textContent=3;
                document.getElementById("falsificarint").textContent=3;
                document.getElementById("informaticaint").textContent=3;
                document.getElementById("repararint").textContent=3;
                document.getElementById("tasacionint").textContent=3;
                document.getElementById("estrangularint").textContent=3;
                document.getElementById("golpefuerzaint").textContent=3;
                document.getElementById("moverobjetoint").textContent=3;
                document.getElementById("rayofuerzaint").textContent=3;
                modcarinteligencia=3,artesaniaint=3,astronavegarint=3,buscarint=3,cono1int=3,cono2int=3,demolicionesint=3,falsificarint=3,informaticaint=3,repararint=3,tasacionint=3,estrangularint=3,golpefuerzaint=3,moverobjetoint=3,rayofuerzaint=3;
                break;
        case 17:
                document.getElementById("cardadoint").textContent=17;
                document.getElementById("modint").textContent=3;
                document.getElementById("artesaniaint").textContent=3;
                document.getElementById("astronavegarint").textContent=3;
                document.getElementById("buscarint").textContent=3;
                document.getElementById("cono1int").textContent=3;
                document.getElementById("cono2int").textContent=3;
                document.getElementById("demolicionesint").textContent=3;
                document.getElementById("falsificarint").textContent=3;
                document.getElementById("informaticaint").textContent=3;
                document.getElementById("repararint").textContent=3;
                document.getElementById("tasacionint").textContent=3;
                document.getElementById("estrangularint").textContent=3;
                document.getElementById("golpefuerzaint").textContent=3;
                document.getElementById("moverobjetoint").textContent=3;
                document.getElementById("rayofuerzaint").textContent=3;
                modcarinteligencia=3,artesaniaint=3,astronavegarint=3,buscarint=3,cono1int=3,cono2int=3,demolicionesint=3,falsificarint=3,informaticaint=3,repararint=3,tasacionint=3,estrangularint=3,golpefuerzaint=3,moverobjetoint=3,rayofuerzaint=3;
                break;
        case 18:
                document.getElementById("cardadoint").textContent=18;
                document.getElementById("modint").textContent=4;
                document.getElementById("artesaniaint").textContent=4;
                document.getElementById("astronavegarint").textContent=4;
                document.getElementById("buscarint").textContent=4;
                document.getElementById("cono1int").textContent=4;
                document.getElementById("cono2int").textContent=4;
                document.getElementById("demolicionesint").textContent=4;
                document.getElementById("falsificarint").textContent=4;
                document.getElementById("informaticaint").textContent=4;
                document.getElementById("repararint").textContent=4;
                document.getElementById("tasacionint").textContent=4;
                document.getElementById("estrangularint").textContent=4;
                document.getElementById("golpefuerzaint").textContent=4;
                document.getElementById("moverobjetoint").textContent=4;
                document.getElementById("rayofuerzaint").textContent=4;
                modcarinteligencia=4,artesaniaint=4,astronavegarint=4,buscarint=4,cono1int=4,cono2int=4,demolicionesint=4,falsificarint=4,informaticaint=4,repararint=4,tasacionint=4,estrangularint=4,golpefuerzaint=4,moverobjetoint=4,rayofuerzaint=4;
                break;
        case 19:
                document.getElementById("cardadoint").textContent=19;
                document.getElementById("modint").textContent=4;
                document.getElementById("artesaniaint").textContent=4;
                document.getElementById("astronavegarint").textContent=4;
                document.getElementById("buscarint").textContent=4;
                document.getElementById("cono1int").textContent=4;
                document.getElementById("cono2int").textContent=4;
                document.getElementById("demolicionesint").textContent=4;
                document.getElementById("falsificarint").textContent=4;
                document.getElementById("informaticaint").textContent=4;
                document.getElementById("repararint").textContent=4;
                document.getElementById("tasacionint").textContent=4;
                document.getElementById("estrangularint").textContent=4;
                document.getElementById("golpefuerzaint").textContent=4;
                document.getElementById("moverobjetoint").textContent=4;
                document.getElementById("rayofuerzaint").textContent=4;
                modcarinteligencia=4,artesaniaint=4,astronavegarint=4,buscarint=4,cono1int=4,cono2int=4,demolicionesint=4,falsificarint=4,informaticaint=4,repararint=4,tasacionint=4,estrangularint=4,golpefuerzaint=4,moverobjetoint=4,rayofuerzaint=4;
                break;
        case 20:
                document.getElementById("cardadoint").textContent=20;
                document.getElementById("modint").textContent=5;
                document.getElementById("artesaniaint").textContent=5;
                document.getElementById("astronavegarint").textContent=5;
                document.getElementById("buscarint").textContent=5;
                document.getElementById("cono1int").textContent=5;
                document.getElementById("cono2int").textContent=5;
                document.getElementById("demolicionesint").textContent=5;
                document.getElementById("falsificarint").textContent=5;
                document.getElementById("informaticaint").textContent=5;
                document.getElementById("repararint").textContent=5;
                document.getElementById("tasacionint").textContent=5;
                document.getElementById("estrangularint").textContent=5;
                document.getElementById("golpefuerzaint").textContent=5;
                document.getElementById("moverobjetoint").textContent=5;
                document.getElementById("rayofuerzaint").textContent=5;
                modcarinteligencia=5,artesaniaint=5,astronavegarint=5,buscarint=5,cono1int=5,cono2int=5,demolicionesint=5,falsificarint=5,informaticaint=5,repararint=5,tasacionint=5,estrangularint=5,golpefuerzaint=5,moverobjetoint=4,rayofuerzaint=5;
                break;
        case 21:
                document.getElementById("cardadoint").textContent=21;
                document.getElementById("modint").textContent=5;
                document.getElementById("artesaniaint").textContent=5;
                document.getElementById("astronavegarint").textContent=5;
                document.getElementById("buscarint").textContent=5;
                document.getElementById("cono1int").textContent=5;
                document.getElementById("cono2int").textContent=5;
                document.getElementById("demolicionesint").textContent=5;
                document.getElementById("falsificarint").textContent=5;
                document.getElementById("informaticaint").textContent=5;
                document.getElementById("repararint").textContent=5;
                document.getElementById("tasacionint").textContent=5;
                document.getElementById("estrangularint").textContent=5;
                document.getElementById("golpefuerzaint").textContent=5;
                document.getElementById("moverobjetoint").textContent=5;
                document.getElementById("rayofuerzaint").textContent=5;
                modcarinteligencia=5,artesaniaint=5,astronavegarint=5,buscarint=5,cono1int=5,cono2int=5,demolicionesint=5,falsificarint=5,informaticaint=5,repararint=5,tasacionint=5,estrangularint=5,golpefuerzaint=5,moverobjetoint=4,rayofuerzaint=5;
                break;
        case 22:
                document.getElementById("cardadoint").textContent=22;
                document.getElementById("modint").textContent=6;
                document.getElementById("artesaniaint").textContent=6;
                document.getElementById("astronavegarint").textContent=6;
                document.getElementById("buscarint").textContent=6;
                document.getElementById("cono1int").textContent=6;
                document.getElementById("cono2int").textContent=6;
                document.getElementById("demolicionesint").textContent=6;
                document.getElementById("falsificarint").textContent=6;
                document.getElementById("informaticaint").textContent=6;
                document.getElementById("repararint").textContent=6;
                document.getElementById("tasacionint").textContent=6;
                document.getElementById("estrangularint").textContent=6;
                document.getElementById("golpefuerzaint").textContent=6;
                document.getElementById("moverobjetoint").textContent=6;
                document.getElementById("rayofuerzaint").textContent=6;
                modcarinteligencia=6,artesaniaint=6,astronavegarint=6,buscarint=6,cono1int=6,cono2int=6,demolicionesint=6,falsificarint=6,informaticaint=6,repararint=6,tasacionint=6,estrangularint=6,golpefuerzaint=6,moverobjetoint=6,rayofuerzaint=6;
                break;	
        case 23:
                document.getElementById("cardadoint").textContent=23;
                document.getElementById("modint").textContent=6;
                document.getElementById("artesaniaint").textContent=6;
                document.getElementById("astronavegarint").textContent=6;
                document.getElementById("buscarint").textContent=6;
                document.getElementById("cono1int").textContent=6;
                document.getElementById("cono2int").textContent=6;
                document.getElementById("demolicionesint").textContent=6;
                document.getElementById("falsificarint").textContent=6;
                document.getElementById("informaticaint").textContent=6;
                document.getElementById("repararint").textContent=6;
                document.getElementById("tasacionint").textContent=6;
                document.getElementById("estrangularint").textContent=6;
                document.getElementById("golpefuerzaint").textContent=6;
                document.getElementById("moverobjetoint").textContent=6;
                document.getElementById("rayofuerzaint").textContent=6;
                modcarinteligencia=6,artesaniaint=6,astronavegarint=6,buscarint=6,cono1int=6,cono2int=6,demolicionesint=6,falsificarint=6,informaticaint=6,repararint=6,tasacionint=6,estrangularint=6,golpefuerzaint=6,moverobjetoint=6,rayofuerzaint=6;
                break;
        case 24:
                document.getElementById("cardadoint").textContent=24;
                document.getElementById("modint").textContent=7;
                document.getElementById("artesaniaint").textContent=7;
                document.getElementById("astronavegarint").textContent=7;
                document.getElementById("buscarint").textContent=7;
                document.getElementById("cono1int").textContent=7;
                document.getElementById("cono2int").textContent=7;
                document.getElementById("demolicionesint").textContent=7;
                document.getElementById("falsificarint").textContent=7;
                document.getElementById("informaticaint").textContent=7;
                document.getElementById("repararint").textContent=7;
                document.getElementById("tasacionint").textContent=7;
                document.getElementById("estrangularint").textContent=7;
                document.getElementById("golpefuerzaint").textContent=7;
                document.getElementById("moverobjetoint").textContent=7;
                document.getElementById("rayofuerzaint").textContent=7;
                modcarinteligencia=7,artesaniaint=7,astronavegarint=7,buscarint=7,cono1int=7,cono2int=7,demolicionesint=7,falsificarint=7,informaticaint=7,repararint=7,tasacionint=7,estrangularint=7,golpefuerzaint=7,moverobjetoint=7,rayofuerzaint=7;
                break;
        case 25:
                document.getElementById("cardadoint").textContent=25;
                document.getElementById("modint").textContent=7;
                document.getElementById("artesaniaint").textContent=7;
                document.getElementById("astronavegarint").textContent=7;
                document.getElementById("buscarint").textContent=7;
                document.getElementById("cono1int").textContent=7;
                document.getElementById("cono2int").textContent=7;
                document.getElementById("demolicionesint").textContent=7;
                document.getElementById("falsificarint").textContent=7;
                document.getElementById("informaticaint").textContent=7;
                document.getElementById("repararint").textContent=7;
                document.getElementById("tasacionint").textContent=7;
                document.getElementById("estrangularint").textContent=7;
                document.getElementById("golpefuerzaint").textContent=7;
                document.getElementById("moverobjetoint").textContent=7;
                document.getElementById("rayofuerzaint").textContent=7;
                modcarinteligencia=7,artesaniaint=7,astronavegarint=7,buscarint=7,cono1int=7,cono2int=7,demolicionesint=7,falsificarint=7,informaticaint=7,repararint=7,tasacionint=7,estrangularint=7,golpefuerzaint=7,moverobjetoint=7,rayofuerzaint=7;
                break;			
        default:
                document.getElementById("cardadoint").textContent=0;		
                    
        }
            
        
    switch (sabiduria_modificada){
            
        case 8:
                document.getElementById("cardadosab").textContent=8;
                document.getElementById("modsab").textContent=parseInt(-1);
                document.getElementById("tsvolsab").textContent=parseInt(-1);
                document.getElementById("averiguar_intencionessab").textContent=parseInt(-1);
                document.getElementById("curarsab").textContent=parseInt(-1);
                document.getElementById("escucharsab").textContent=parseInt(-1);
                document.getElementById("juegosazarsab").textContent=parseInt(-1);
                document.getElementById("observarsab").textContent=parseInt(-1);
                document.getElementById("profesionsab").textContent=parseInt(-1);
                document.getElementById("supervivenciasab").textContent=parseInt(-1);
                document.getElementById("curaralprojimosab").textContent=parseInt(-1);
                document.getElementById("empatiasab").textContent=parseInt(-1);
                document.getElementById("mejorarsentidossab").textContent=parseInt(-1);
                document.getElementById("miedosab").textContent=parseInt(-1);
                document.getElementById("telepatiasab").textContent=parseInt(-1);
                document.getElementById("verfuerzasab").textContent=parseInt(-1);
                document.getElementById("videnciasab").textContent=parseInt(-1);
                modcarsabiduria=parseInt(-1),tsvolsab=parseInt(-1),averiguar_intencioessab=parseInt(-1),curarsab=parseInt(-1),escucharsab=parseInt(-1),juegosazarsab=parseInt(-1),observarsab=parseInt(-1),profesionsab=parseInt(-1),supervivenciasab=parseInt(-1),curaralprojimosab=parseInt(-1),empatiasab=parseInt(-1),mejorarsentidossab=parseInt(-1),miedosab=parseInt(-1),telepatiasab=parseInt(-1),verfuerzasab=parseInt(-1),videnciasab=parseInt(-1);
                break;
        case 9:
                document.getElementById("cardadosab").textContent=9;
                document.getElementById("modsab").textContent=parseInt(-1);
                document.getElementById("tsvolsab").textContent=parseInt(-1);
                document.getElementById("averiguar_intencionessab").textContent=parseInt(-1);
                document.getElementById("curarsab").textContent=parseInt(-1);
                document.getElementById("escucharsab").textContent=parseInt(-1);
                document.getElementById("juegosazarsab").textContent=parseInt(-1);
                document.getElementById("observarsab").textContent=parseInt(-1);
                document.getElementById("profesionsab").textContent=parseInt(-1);
                document.getElementById("supervivenciasab").textContent=parseInt(-1);
                document.getElementById("curaralprojimosab").textContent=parseInt(-1);
                document.getElementById("empatiasab").textContent=parseInt(-1);
                document.getElementById("mejorarsentidossab").textContent=parseInt(-1);
                document.getElementById("miedosab").textContent=parseInt(-1);
                document.getElementById("telepatiasab").textContent=parseInt(-1);
                document.getElementById("verfuerzasab").textContent=parseInt(-1);
                document.getElementById("videnciasab").textContent=parseInt(-1);
                modcarsabiduria=parseInt(-1),tsvolsab=parseInt(-1),averiguar_intencioessab=parseInt(-1),curarsab=parseInt(-1),escucharsab=parseInt(-1),juegosazarsab=parseInt(-1),observarsab=parseInt(-1),profesionsab=parseInt(-1),supervivenciasab=parseInt(-1),curaralprojimosab=parseInt(-1),empatiasab=parseInt(-1),mejorarsentidossab=parseInt(-1),miedosab=parseInt(-1),telepatiasab=parseInt(-1),verfuerzasab=parseInt(-1),videnciasab=parseInt(-1);
                break;
        case 10:
                document.getElementById("cardadosab").textContent=10;
                document.getElementById("modsab").textContent=0;
                document.getElementById("tsvolsab").textContent=0;
                document.getElementById("averiguar_intencionessab").textContent=0;
                document.getElementById("curarsab").textContent=0;
                document.getElementById("escucharsab").textContent=0;
                document.getElementById("juegosazarsab").textContent=0;
                document.getElementById("observarsab").textContent=0;
                document.getElementById("profesionsab").textContent=0;
                document.getElementById("supervivenciasab").textContent=0;
                document.getElementById("curaralprojimosab").textContent=0;
                document.getElementById("empatiasab").textContent=0;
                document.getElementById("mejorarsentidossab").textContent=0;
                document.getElementById("miedosab").textContent=0;
                document.getElementById("telepatiasab").textContent=0;
                document.getElementById("verfuerzasab").textContent=0;
                document.getElementById("videnciasab").textContent=0;
                modcarsabiduria=0,tsvolsab=0,averiguar_intencioessab=0,curarsab=0,escucharsab=0,juegosazarsab=0,observarsab=0,profesionsab=0,supervivenciasab=0,curaralprojimosab=0,empatiasab=0,mejorarsentidossab=0,miedosab=0,telepatiasab=0,verfuerzasab=0,videnciasab=0;
                break;
        case 11:
                document.getElementById("cardadosab").textContent=11;
                document.getElementById("modsab").textContent=0;
                document.getElementById("tsvolsab").textContent=0;
                document.getElementById("averiguar_intencionessab").textContent=0;
                document.getElementById("curarsab").textContent=0;
                document.getElementById("escucharsab").textContent=0;
                document.getElementById("juegosazarsab").textContent=0;
                document.getElementById("observarsab").textContent=0;
                document.getElementById("profesionsab").textContent=0;
                document.getElementById("supervivenciasab").textContent=0;
                document.getElementById("curaralprojimosab").textContent=0;
                document.getElementById("empatiasab").textContent=0;
                document.getElementById("mejorarsentidossab").textContent=0;
                document.getElementById("miedosab").textContent=0;
                document.getElementById("telepatiasab").textContent=0;
                document.getElementById("verfuerzasab").textContent=0;
                document.getElementById("videnciasab").textContent=0;
                    modcarsabiduria=0,tsvolsab=0,averiguar_intencioessab=0,curarsab=0,escucharsab=0,juegosazarsab=0,observarsab=0,profesionsab=0,supervivenciasab=0,curaralprojimosab=0,empatiasab=0,mejorarsentidossab=0,miedosab=0,telepatiasab=0,verfuerzasab=0,videnciasab=0;
                break;
        case 12:
                document.getElementById("cardadosab").textContent=12;
                document.getElementById("modsab").textContent=1;
                document.getElementById("tsvolsab").textContent=1;
                document.getElementById("averiguar_intencionessab").textContent=1;
                document.getElementById("curarsab").textContent=1;
                document.getElementById("escucharsab").textContent=1;
                document.getElementById("juegosazarsab").textContent=1;
                document.getElementById("observarsab").textContent=1;
                document.getElementById("profesionsab").textContent=1;
                document.getElementById("supervivenciasab").textContent=1;
                document.getElementById("curaralprojimosab").textContent=1;
                document.getElementById("empatiasab").textContent=1;
                document.getElementById("mejorarsentidossab").textContent=1;
                document.getElementById("miedosab").textContent=1;
                document.getElementById("telepatiasab").textContent=1;
                document.getElementById("verfuerzasab").textContent=1;
                document.getElementById("videnciasab").textContent=1;
                modcarsabiduria=1,tsvolsab=1,averiguar_intencioessab=1,curarsab=1,escucharsab=1,juegosazarsab=1,observarsab=1,profesionsab=1,supervivenciasab=1,curaralprojimosab=1,empatiasab=1,mejorarsentidossab=1,miedosab=1,telepatiasab=1,verfuerzasab=1,videnciasab=1;
                break;
        case 13:
                document.getElementById("cardadosab").textContent=13;
                document.getElementById("modsab").textContent=1;
                document.getElementById("tsvolsab").textContent=1;
                document.getElementById("averiguar_intencionessab").textContent=1;
                document.getElementById("curarsab").textContent=1;
                document.getElementById("escucharsab").textContent=1;
                document.getElementById("juegosazarsab").textContent=1;
                document.getElementById("observarsab").textContent=1;
                document.getElementById("profesionsab").textContent=1;
                document.getElementById("supervivenciasab").textContent=1;
                document.getElementById("curaralprojimosab").textContent=1;
                document.getElementById("empatiasab").textContent=1;
                document.getElementById("mejorarsentidossab").textContent=1;
                document.getElementById("miedosab").textContent=1;
                document.getElementById("telepatiasab").textContent=1;
                document.getElementById("verfuerzasab").textContent=1;
                document.getElementById("videnciasab").textContent=1;
                modcarsabiduria=1,tsvolsab=1,averiguar_intencioessab=1,curarsab=1,escucharsab=1,juegosazarsab=1,observarsab=1,profesionsab=1,supervivenciasab=1,curaralprojimosab=1,empatiasab=1,mejorarsentidossab=1,miedosab=1,telepatiasab=1,verfuerzasab=1,videnciasab=1;
                break;
        case 14:
                document.getElementById("cardadosab").textContent=14;
                document.getElementById("modsab").textContent=2;
                document.getElementById("tsvolsab").textContent=2;
                document.getElementById("averiguar_intencionessab").textContent=2;
                document.getElementById("curarsab").textContent=2;
                document.getElementById("escucharsab").textContent=2;
                document.getElementById("juegosazarsab").textContent=2;
                document.getElementById("observarsab").textContent=2;
                document.getElementById("profesionsab").textContent=2;
                document.getElementById("supervivenciasab").textContent=2;
                document.getElementById("curaralprojimosab").textContent=2;
                document.getElementById("empatiasab").textContent=2;
                document.getElementById("mejorarsentidossab").textContent=2;
                document.getElementById("miedosab").textContent=2;
                document.getElementById("telepatiasab").textContent=2;
                document.getElementById("verfuerzasab").textContent=2;
                document.getElementById("videnciasab").textContent=2;
                modcarsabiduria=2,tsvolsab=2,averiguar_intencioessab=2,curarsab=2,escucharsab=2,juegosazarsab=2,observarsab=2,profesionsab=2,supervivenciasab=2,curaralprojimosab=2,empatiasab=2,mejorarsentidossab=2,miedosab=2,telepatiasab=2,verfuerzasab=2,videnciasab=2;;
                break;
        case 15:
                document.getElementById("cardadosab").textContent=15;
                document.getElementById("modsab").textContent=2;
                document.getElementById("tsvolsab").textContent=2;
                document.getElementById("averiguar_intencionessab").textContent=2;
                document.getElementById("curarsab").textContent=2;
                document.getElementById("escucharsab").textContent=2;
                document.getElementById("juegosazarsab").textContent=2;
                document.getElementById("observarsab").textContent=2;
                document.getElementById("profesionsab").textContent=2;
                document.getElementById("supervivenciasab").textContent=2;
                document.getElementById("curaralprojimosab").textContent=2;
                document.getElementById("empatiasab").textContent=2;
                document.getElementById("mejorarsentidossab").textContent=2;
                document.getElementById("miedosab").textContent=2;
                document.getElementById("telepatiasab").textContent=2;
                document.getElementById("verfuerzasab").textContent=2;
                document.getElementById("videnciasab").textContent=2;
                modcarsabiduria=2,tsvolsab=2,averiguar_intencioessab=2,curarsab=2,escucharsab=2,juegosazarsab=2,observarsab=2,profesionsab=2,supervivenciasab=2,curaralprojimosab=2,empatiasab=2,mejorarsentidossab=2,miedosab=2,telepatiasab=2,verfuerzasab=2,videnciasab=2;;
                break;
        case 16:
                document.getElementById("cardadosab").textContent=16;
                document.getElementById("modsab").textContent=3;
                document.getElementById("tsvolsab").textContent=3;
                document.getElementById("averiguar_intencionessab").textContent=3;
                document.getElementById("curarsab").textContent=3;
                document.getElementById("escucharsab").textContent=3;
                document.getElementById("juegosazarsab").textContent=3;
                document.getElementById("observarsab").textContent=3;
                document.getElementById("profesionsab").textContent=3;
                document.getElementById("supervivenciasab").textContent=3;
                document.getElementById("curaralprojimosab").textContent=3;
                document.getElementById("empatiasab").textContent=3;
                document.getElementById("mejorarsentidossab").textContent=3;
                document.getElementById("miedosab").textContent=3;
                document.getElementById("telepatiasab").textContent=3;
                document.getElementById("verfuerzasab").textContent=3;
                document.getElementById("videnciasab").textContent=3;
                modcarsabiduria=3,tsvolsab=3,averiguar_intencioessab=3,curarsab=3,escucharsab=3,juegosazarsab=3,observarsab=3,profesionsab=3,supervivenciasab=3,curaralprojimosab=3,empatiasab=3,mejorarsentidossab=3,miedosab=3,telepatiasab=3,verfuerzasab=3,videnciasab=3;
                break;
        case 17:
                document.getElementById("cardadosab").textContent=17;
                document.getElementById("modsab").textContent=3;
                document.getElementById("tsvolsab").textContent=3;
                document.getElementById("averiguar_intencionessab").textContent=3;
                document.getElementById("curarsab").textContent=3;
                document.getElementById("escucharsab").textContent=3;
                document.getElementById("juegosazarsab").textContent=3;
                document.getElementById("observarsab").textContent=3;
                document.getElementById("profesionsab").textContent=3;
                document.getElementById("supervivenciasab").textContent=3;
                document.getElementById("curaralprojimosab").textContent=3;
                document.getElementById("empatiasab").textContent=3;
                document.getElementById("mejorarsentidossab").textContent=3;
                document.getElementById("miedosab").textContent=3;
                document.getElementById("telepatiasab").textContent=3;
                document.getElementById("verfuerzasab").textContent=3;
                document.getElementById("videnciasab").textContent=3;
                modcarsabiduria=3,tsvolsab=3,averiguar_intencioessab=3,curarsab=3,escucharsab=3,juegosazarsab=3,observarsab=3,profesionsab=3,supervivenciasab=3,curaralprojimosab=3,empatiasab=3,mejorarsentidossab=3,miedosab=3,telepatiasab=3,verfuerzasab=3,videnciasab=3;
                break;
        case 18:
                document.getElementById("cardadosab").textContent=18;
                document.getElementById("modsab").textContent=4;
                document.getElementById("tsvolsab").textContent=4;
                document.getElementById("averiguar_intencionessab").textContent=4;
                document.getElementById("curarsab").textContent=4;
                document.getElementById("escucharsab").textContent=4;
                document.getElementById("juegosazarsab").textContent=4;
                document.getElementById("observarsab").textContent=4;
                document.getElementById("profesionsab").textContent=4;
                document.getElementById("supervivenciasab").textContent=4;
                document.getElementById("curaralprojimosab").textContent=4;
                document.getElementById("empatiasab").textContent=4;
                document.getElementById("mejorarsentidossab").textContent=4;
                document.getElementById("miedosab").textContent=4;
                document.getElementById("telepatiasab").textContent=4;
                document.getElementById("verfuerzasab").textContent=4;
                document.getElementById("videnciasab").textContent=4;
                modcarsabiduria=4,tsvolsab=4,averiguar_intencioessab=4,curarsab=4,escucharsab=4,juegosazarsab=4,observarsab=4,profesionsab=4,supervivenciasab=4,curaralprojimosab=4,empatiasab=4,mejorarsentidossab=4,miedosab=4,telepatiasab=4,verfuerzasab=4,videnciasab=4;
                break;
        case 19:
                document.getElementById("cardadosab").textContent=19;
                document.getElementById("modsab").textContent=4;
                document.getElementById("tsvolsab").textContent=4;
                document.getElementById("averiguar_intencionessab").textContent=4;
                document.getElementById("curarsab").textContent=4;
                document.getElementById("escucharsab").textContent=4;
                document.getElementById("juegosazarsab").textContent=4;
                document.getElementById("observarsab").textContent=4;
                document.getElementById("profesionsab").textContent=4;
                document.getElementById("supervivenciasab").textContent=4;
                document.getElementById("curaralprojimosab").textContent=4;
                document.getElementById("empatiasab").textContent=4;
                document.getElementById("mejorarsentidossab").textContent=4;
                document.getElementById("miedosab").textContent=4;
                document.getElementById("telepatiasab").textContent=4;
                document.getElementById("verfuerzasab").textContent=4;
                document.getElementById("videnciasab").textContent=4;
                modcarsabiduria=4,tsvolsab=4,averiguar_intencioessab=4,curarsab=4,escucharsab=4,juegosazarsab=4,observarsab=4,profesionsab=4,supervivenciasab=4,curaralprojimosab=4,empatiasab=4,mejorarsentidossab=4,miedosab=4,telepatiasab=4,verfuerzasab=4,videnciasab=4;
                break;
        case 20:
                document.getElementById("cardadosab").textContent=20;
                document.getElementById("modsab").textContent=5;
                document.getElementById("tsvolsab").textContent=5;
                document.getElementById("averiguar_intencionessab").textContent=5;
                document.getElementById("curarsab").textContent=5;
                document.getElementById("escucharsab").textContent=5;
                document.getElementById("juegosazarsab").textContent=5;
                document.getElementById("observarsab").textContent=5;
                document.getElementById("profesionsab").textContent=5;
                document.getElementById("supervivenciasab").textContent=5;
                document.getElementById("curaralprojimosab").textContent=5;
                document.getElementById("empatiasab").textContent=5;
                document.getElementById("mejorarsentidossab").textContent=5;
                document.getElementById("miedosab").textContent=5;
                document.getElementById("telepatiasab").textContent=5;
                document.getElementById("verfuerzasab").textContent=5;
                document.getElementById("videnciasab").textContent=5;
                modcarsabiduria=5,tsvolsab=5,averiguar_intencioessab=5,curarsab=5,escucharsab=5,juegosazarsab=5,observarsab=5,profesionsab=5,supervivenciasab=5,curaralprojimosab=5,empatiasab=5,mejorarsentidossab=5,miedosab=5,telepatiasab=5,verfuerzasab=5,videnciasab=5;
                break;
        case 21:
                document.getElementById("cardadosab").textContent=21;
                document.getElementById("modsab").textContent=5;
                document.getElementById("tsvolsab").textContent=5;
                document.getElementById("averiguar_intencionessab").textContent=5;
                document.getElementById("curarsab").textContent=5;
                document.getElementById("escucharsab").textContent=5;
                document.getElementById("juegosazarsab").textContent=5;
                document.getElementById("observarsab").textContent=5;
                document.getElementById("profesionsab").textContent=5;
                document.getElementById("supervivenciasab").textContent=5;
                document.getElementById("curaralprojimosab").textContent=5;
                document.getElementById("empatiasab").textContent=5;
                document.getElementById("mejorarsentidossab").textContent=5;
                document.getElementById("miedosab").textContent=5;
                document.getElementById("telepatiasab").textContent=5;
                document.getElementById("verfuerzasab").textContent=5;
                document.getElementById("videnciasab").textContent=5;
                modcarsabiduria=5,tsvolsab=5,averiguar_intencioessab=5,curarsab=5,escucharsab=5,juegosazarsab=5,observarsab=5,profesionsab=5,supervivenciasab=5,curaralprojimosab=5,empatiasab=5,mejorarsentidossab=5,miedosab=5,telepatiasab=5,verfuerzasab=5,videnciasab=5;
                break;
        case 22:
                document.getElementById("cardadosab").textContent=22;
                document.getElementById("modsab").textContent=6;
                document.getElementById("tsvolsab").textContent=6;
                document.getElementById("averiguar_intencionessab").textContent=6;
                document.getElementById("curarsab").textContent=6;
                document.getElementById("escucharsab").textContent=6;
                document.getElementById("juegosazarsab").textContent=6;
                document.getElementById("observarsab").textContent=6;
                document.getElementById("profesionsab").textContent=6;
                document.getElementById("supervivenciasab").textContent=6;
                document.getElementById("curaralprojimosab").textContent=6;
                document.getElementById("empatiasab").textContent=6;
                document.getElementById("mejorarsentidossab").textContent=6;
                document.getElementById("miedosab").textContent=6;
                document.getElementById("telepatiasab").textContent=6;
                document.getElementById("verfuerzasab").textContent=6;
                document.getElementById("videnciasab").textContent=6;
                modcarsabiduria=6,tsvolsab=6,averiguar_intencioessab=6,curarsab=6,escucharsab=6,juegosazarsab=6,observarsab=6,profesionsab=6,supervivenciasab=6,curaralprojimosab=6,empatiasab=6,mejorarsentidossab=6,miedosab=6,telepatiasab=6,verfuerzasab=6,videnciasab=6;
                break;	
        case 23:
                document.getElementById("cardadosab").textContent=23;
                document.getElementById("modsab").textContent=6;
                document.getElementById("tsvolsab").textContent=6;
                document.getElementById("averiguar_intencionessab").textContent=6;
                document.getElementById("curarsab").textContent=6;
                document.getElementById("escucharsab").textContent=6;
                document.getElementById("juegosazarsab").textContent=6;
                document.getElementById("observarsab").textContent=6;
                document.getElementById("profesionsab").textContent=6;
                document.getElementById("supervivenciasab").textContent=6;
                document.getElementById("curaralprojimosab").textContent=6;
                document.getElementById("empatiasab").textContent=6;
                document.getElementById("mejorarsentidossab").textContent=6;
                document.getElementById("miedosab").textContent=6;
                document.getElementById("telepatiasab").textContent=6;
                document.getElementById("verfuerzasab").textContent=6;
                document.getElementById("videnciasab").textContent=6;
                modcarsabiduria=6,tsvolsab=6,averiguar_intencioessab=6,curarsab=6,escucharsab=6,juegosazarsab=6,observarsab=6,profesionsab=6,supervivenciasab=6,curaralprojimosab=6,empatiasab=6,mejorarsentidossab=6,miedosab=6,telepatiasab=6,verfuerzasab=6,videnciasab=6;
                break;
        case 24:
                document.getElementById("cardadosab").textContent=24;
                document.getElementById("modsab").textContent=7;
                document.getElementById("tsvolsab").textContent=7;
                document.getElementById("averiguar_intencionessab").textContent=7;
                document.getElementById("curarsab").textContent=7;
                document.getElementById("escucharsab").textContent=7;
                document.getElementById("juegosazarsab").textContent=7;
                document.getElementById("observarsab").textContent=7;
                document.getElementById("profesionsab").textContent=7;
                document.getElementById("supervivenciasab").textContent=7;
                document.getElementById("curaralprojimosab").textContent=7;
                document.getElementById("empatiasab").textContent=7;
                document.getElementById("mejorarsentidossab").textContent=7;
                document.getElementById("miedosab").textContent=7;
                document.getElementById("telepatiasab").textContent=7;
                document.getElementById("verfuerzasab").textContent=7;
                document.getElementById("videnciasab").textContent=7;
                modcarsabiduria=7,tsvolsab=7,averiguar_intencioessab=7,curarsab=7,escucharsab=7,juegosazarsab=7,observarsab=7,profesionsab=7,supervivenciasab=7,curaralprojimosab=7,empatiasab=7,mejorarsentidossab=7,miedosab=7,telepatiasab=7,verfuerzasab=7,videnciasab=7;
                break;
        case 25:
                document.getElementById("cardadosab").textContent=25;
                document.getElementById("modsab").textContent=7;
                document.getElementById("tsvolsab").textContent=7;
                document.getElementById("averiguar_intencionessab").textContent=7;
                document.getElementById("curarsab").textContent=7;
                document.getElementById("escucharsab").textContent=7;
                document.getElementById("juegosazarsab").textContent=7;
                document.getElementById("observarsab").textContent=7;
                document.getElementById("profesionsab").textContent=7;
                document.getElementById("supervivenciasab").textContent=7;
                document.getElementById("curaralprojimosab").textContent=7;
                document.getElementById("empatiasab").textContent=7;
                document.getElementById("mejorarsentidossab").textContent=7;
                document.getElementById("miedosab").textContent=7;
                document.getElementById("telepatiasab").textContent=7;
                document.getElementById("verfuerzasab").textContent=7;
                document.getElementById("videnciasab").textContent=7;
                modcarsabiduria=7,tsvolsab=7,averiguar_intencioessab=7,curarsab=7,escucharsab=7,juegosazarsab=7,observarsab=7,profesionsab=7,supervivenciasab=7,curaralprojimosab=7,empatiasab=7,mejorarsentidossab=7,miedosab=7,telepatiasab=7,verfuerzasab=7,videnciasab=7;
                break;			
        default:
                document.getElementById("cardadosab").textContent=0;		
                    
        }	
        
    switch (carisma_modificada){
            
        case 8:
                document.getElementById("cardadocar").textContent=8;
                document.getElementById("modcar").textContent=parseInt(-1);
                document.getElementById("actuarcar").textContent=parseInt(-1);
                document.getElementById("diplomaciacar").textContent=parseInt(-1);
                document.getElementById("disfrazarsecar").textContent=parseInt(-1);
                document.getElementById("enganyarcar").textContent=parseInt(-1);
                document.getElementById("intimidarcar").textContent=parseInt(-1);
                document.getElementById("recabarinfocar").textContent=parseInt(-1);
                document.getElementById("tratoanimcar").textContent=parseInt(-1);
                document.getElementById("afectarmentecar").textContent=parseInt(-1);
                document.getElementById("amistadcar").textContent=parseInt(-1);
                document.getElementById("curarunomismocar").textContent=parseInt(-1);
                document.getElementById("defensafuerzacar").textContent=parseInt(-1);
                document.getElementById("ilusioncar").textContent=parseInt(-1);
                document.getElementById("sigilofuerzacar").textContent=parseInt(-1);
                
                modcarcarisma=parseInt(-1),actuarcar=parseInt(-1),diplomaciacar=parseInt(-1),disfrazarsecar=parseInt(-1),enganyarcar=parseInt(-1),intimidarcar=parseInt(-1),recabarinfocar=parseInt(-1),tratoanimcar=parseInt(-1),afectarmentecar=parseInt(-1),amistadcar=parseInt(-1),curarunomismocar=parseInt(-1),defensafuerzacar=parseInt(-1),ilusioncar=parseInt(-1),sigilofuerzacar=parseInt(-1);
                break;
        case 9:
                document.getElementById("cardadocar").textContent=9;
                document.getElementById("modcar").textContent=parseInt(-1);
                document.getElementById("actuarcar").textContent=parseInt(-1);
                document.getElementById("diplomaciacar").textContent=parseInt(-1);
                document.getElementById("disfrazarsecar").textContent=parseInt(-1);
                document.getElementById("enganyarcar").textContent=parseInt(-1);
                document.getElementById("intimidarcar").textContent=parseInt(-1);
                document.getElementById("recabarinfocar").textContent=parseInt(-1);
                document.getElementById("tratoanimcar").textContent=parseInt(-1);
                document.getElementById("afectarmentecar").textContent=parseInt(-1);
                document.getElementById("amistadcar").textContent=parseInt(-1);
                document.getElementById("curarunomismocar").textContent=parseInt(-1);
                document.getElementById("defensafuerzacar").textContent=parseInt(-1);
                document.getElementById("ilusioncar").textContent=parseInt(-1);
                document.getElementById("sigilofuerzacar").textContent=parseInt(-1);
                
                modcarcarisma=parseInt(-1),actuarcar=parseInt(-1),diplomaciacar=parseInt(-1),disfrazarsecar=parseInt(-1),enganyarcar=parseInt(-1),intimidarcar=parseInt(-1),recabarinfocar=parseInt(-1),tratoanimcar=parseInt(-1),afectarmentecar=parseInt(-1),amistadcar=parseInt(-1),curarunomismocar=parseInt(-1),defensafuerzacar=parseInt(-1),ilusioncar=parseInt(-1),sigilofuerzacar=parseInt(-1);
                break;
        case 10:
                document.getElementById("cardadocar").textContent=10;
                document.getElementById("modcar").textContent=0;
                document.getElementById("actuarcar").textContent=0;
                document.getElementById("diplomaciacar").textContent=0;
                document.getElementById("disfrazarsecar").textContent=0;
                document.getElementById("enganyarcar").textContent=0;
                document.getElementById("intimidarcar").textContent=0;
                document.getElementById("recabarinfocar").textContent=0;
                document.getElementById("tratoanimcar").textContent=0;
                document.getElementById("afectarmentecar").textContent=0;
                document.getElementById("amistadcar").textContent=0;
                document.getElementById("curarunomismocar").textContent=0;
                document.getElementById("defensafuerzacar").textContent=0;
                document.getElementById("ilusioncar").textContent=0;
                document.getElementById("sigilofuerzacar").textContent=0;
                
                modcarisma=0,actuarcar=0,diplomaciacar=0,disfrazarsecar=0,enganyarcar=0,intimidarcar=0,recabarinfocar=0,tratoanimcar=0,afectarmentecar=0,amistadcar=0,curarunomismocar=0,defensafuerzacar=0,ilusioncar=0,sigilofuerzacar=0;
                break;
        case 11:
            document.getElementById("cardadocar").textContent=11;
                document.getElementById("modcar").textContent=0;
                document.getElementById("actuarcar").textContent=0;
                document.getElementById("diplomaciacar").textContent=0;
                document.getElementById("disfrazarsecar").textContent=0;
                document.getElementById("enganyarcar").textContent=0;
                document.getElementById("intimidarcar").textContent=0;
                document.getElementById("recabarinfocar").textContent=0;
                document.getElementById("tratoanimcar").textContent=0;
                document.getElementById("afectarmentecar").textContent=0;
                document.getElementById("amistadcar").textContent=0;
                document.getElementById("curarunomismocar").textContent=0;
                document.getElementById("defensafuerzacar").textContent=0;
                document.getElementById("ilusioncar").textContent=0;
                document.getElementById("sigilofuerzacar").textContent=0;
                
                modcarisma=0,actuarcar=0,diplomaciacar=0,disfrazarsecar=0,enganyarcar=0,intimidarcar=0,recabarinfocar=0,tratoanimcar=0,afectarmentecar=0,amistadcar=0,curarunomismocar=0,defensafuerzacar=0,ilusioncar=0,sigilofuerzacar=0;
                break;
        case 12:
                document.getElementById("cardadocar").textContent=12;
                document.getElementById("modcar").textContent=1;
                document.getElementById("actuarcar").textContent=1;
                document.getElementById("diplomaciacar").textContent=1;
                document.getElementById("disfrazarsecar").textContent=1;
                document.getElementById("enganyarcar").textContent=1;
                document.getElementById("intimidarcar").textContent=1;
                document.getElementById("recabarinfocar").textContent=1;
                document.getElementById("tratoanimcar").textContent=1;
                document.getElementById("afectarmentecar").textContent=1;
                document.getElementById("amistadcar").textContent=1;
                document.getElementById("curarunomismocar").textContent=1;
                document.getElementById("defensafuerzacar").textContent=1;
                document.getElementById("ilusioncar").textContent=1;
                document.getElementById("sigilofuerzacar").textContent=1;
                
                modcarisma=1,actuarcar=1,diplomaciacar=1,disfrazarsecar=1,enganyarcar=1,intimidarcar=1,recabarinfocar=1,tratoanimcar=1,afectarmentecar=1,amistadcar=1,curarunomismocar=1,defensafuerzacar=1,ilusioncar=1,sigilofuerzacar=1;
                break;
        case 13:
                document.getElementById("cardadocar").textContent=13;
                document.getElementById("modcar").textContent=1;
                document.getElementById("actuarcar").textContent=1;
                document.getElementById("diplomaciacar").textContent=1;
                document.getElementById("disfrazarsecar").textContent=1;
                document.getElementById("enganyarcar").textContent=1;
                document.getElementById("intimidarcar").textContent=1;
                document.getElementById("recabarinfocar").textContent=1;
                document.getElementById("tratoanimcar").textContent=1;
                document.getElementById("afectarmentecar").textContent=1;
                document.getElementById("amistadcar").textContent=1;
                document.getElementById("curarunomismocar").textContent=1;
                document.getElementById("defensafuerzacar").textContent=1;
                document.getElementById("ilusioncar").textContent=1;
                document.getElementById("sigilofuerzacar").textContent=1;
                
                modcarisma=1,actuarcar=1,diplomaciacar=1,disfrazarsecar=1,enganyarcar=1,intimidarcar=1,recabarinfocar=1,tratoanimcar=1,afectarmentecar=1,amistadcar=1,curarunomismocar=1,defensafuerzacar=1,ilusioncar=1,sigilofuerzacar=1;
                break;
        case 14:
                document.getElementById("cardadocar").textContent=14;
                document.getElementById("modcar").textContent=2;
                document.getElementById("actuarcar").textContent=2;
                document.getElementById("diplomaciacar").textContent=2;
                document.getElementById("disfrazarsecar").textContent=2;
                document.getElementById("enganyarcar").textContent=2;
                document.getElementById("intimidarcar").textContent=2;
                document.getElementById("recabarinfocar").textContent=2;
                document.getElementById("tratoanimcar").textContent=2;
                document.getElementById("afectarmentecar").textContent=2;
                document.getElementById("amistadcar").textContent=2;
                document.getElementById("curarunomismocar").textContent=2;
                document.getElementById("defensafuerzacar").textContent=2;
                document.getElementById("ilusioncar").textContent=2;
                document.getElementById("sigilofuerzacar").textContent=2;
                
                modcarisma=2,actuarcar=2,diplomaciacar=2,disfrazarsecar=2,enganyarcar=2,intimidarcar=2,recabarinfocar=2,tratoanimcar=2,afectarmentecar=2,amistadcar=2,curarunomismocar=2,defensafuerzacar=2,ilusioncar=2,sigilofuerzacar=2;
                break;
        case 15:
                document.getElementById("cardadocar").textContent=15;
                document.getElementById("modcar").textContent=2;
                document.getElementById("actuarcar").textContent=2;
                document.getElementById("diplomaciacar").textContent=2;
                document.getElementById("disfrazarsecar").textContent=2;
                document.getElementById("enganyarcar").textContent=2;
                document.getElementById("intimidarcar").textContent=2;
                document.getElementById("recabarinfocar").textContent=2;
                document.getElementById("tratoanimcar").textContent=2;
                document.getElementById("afectarmentecar").textContent=2;
                document.getElementById("amistadcar").textContent=2;
                document.getElementById("curarunomismocar").textContent=2;
                document.getElementById("defensafuerzacar").textContent=2;
                document.getElementById("ilusioncar").textContent=2;
                document.getElementById("sigilofuerzacar").textContent=2;
                
                modcarisma=2,actuarcar=2,diplomaciacar=2,disfrazarsecar=2,enganyarcar=2,intimidarcar=2,recabarinfocar=2,tratoanimcar=2,afectarmentecar=2,amistadcar=2,curarunomismocar=2,defensafuerzacar=2,ilusioncar=2,sigilofuerzacar=2;
                break;
        case 16:
                document.getElementById("cardadocar").textContent=16;
                document.getElementById("modcar").textContent=3;
                document.getElementById("actuarcar").textContent=3;
                document.getElementById("diplomaciacar").textContent=3;
                document.getElementById("disfrazarsecar").textContent=3;
                document.getElementById("enganyarcar").textContent=3;
                document.getElementById("intimidarcar").textContent=3;
                document.getElementById("recabarinfocar").textContent=3;
                document.getElementById("tratoanimcar").textContent=3;
                document.getElementById("afectarmentecar").textContent=3;
                document.getElementById("amistadcar").textContent=3;
                document.getElementById("curarunomismocar").textContent=3;
                document.getElementById("defensafuerzacar").textContent=3;
                document.getElementById("ilusioncar").textContent=3;
                document.getElementById("sigilofuerzacar").textContent=3;
                
                modcarisma=3,actuarcar=3,diplomaciacar=3,disfrazarsecar=3,enganyarcar=3,intimidarcar=3,recabarinfocar=3,tratoanimcar=3,afectarmentecar=3,amistadcar=3,curarunomismocar=3,defensafuerzacar=3,ilusioncar=3,sigilofuerzacar=3;
                break;
        case 17:
            document.getElementById("cardadocar").textContent=17;
                document.getElementById("modcar").textContent=3;
                document.getElementById("actuarcar").textContent=3;
                document.getElementById("diplomaciacar").textContent=3;
                document.getElementById("disfrazarsecar").textContent=3;
                document.getElementById("enganyarcar").textContent=3;
                document.getElementById("intimidarcar").textContent=3;
                document.getElementById("recabarinfocar").textContent=3;
                document.getElementById("tratoanimcar").textContent=3;
                document.getElementById("afectarmentecar").textContent=3;
                document.getElementById("amistadcar").textContent=3;
                document.getElementById("curarunomismocar").textContent=3;
                document.getElementById("defensafuerzacar").textContent=3;
                document.getElementById("ilusioncar").textContent=3;
                document.getElementById("sigilofuerzacar").textContent=3;
                
                modcarisma=3,actuarcar=3,diplomaciacar=3,disfrazarsecar=3,enganyarcar=3,intimidarcar=3,recabarinfocar=3,tratoanimcar=3,afectarmentecar=3,amistadcar=3,curarunomismocar=3,defensafuerzacar=3,ilusioncar=3,sigilofuerzacar=3;
                break;
        case 18:
                document.getElementById("cardadocar").textContent=18;
                document.getElementById("modcar").textContent=4;
                document.getElementById("actuarcar").textContent=4;
                document.getElementById("diplomaciacar").textContent=4;
                document.getElementById("disfrazarsecar").textContent=4;
                document.getElementById("enganyarcar").textContent=4;
                document.getElementById("intimidarcar").textContent=4;
                document.getElementById("recabarinfocar").textContent=4;
                document.getElementById("tratoanimcar").textContent=4;
                document.getElementById("afectarmentecar").textContent=4;
                document.getElementById("amistadcar").textContent=4;
                document.getElementById("curarunomismocar").textContent=4;
                document.getElementById("defensafuerzacar").textContent=4;
                document.getElementById("ilusioncar").textContent=4;
                document.getElementById("sigilofuerzacar").textContent=4;
                
                modcarisma=4,actuarcar=4,diplomaciacar=4,disfrazarsecar=4,enganyarcar=4,intimidarcar=4,recabarinfocar=4,tratoanimcar=4,afectarmentecar=4,amistadcar=4,curarunomismocar=4,defensafuerzacar=4,ilusioncar=4,sigilofuerzacar=4;
                break;
        case 19:
                document.getElementById("cardadocar").textContent=19;
                document.getElementById("modcar").textContent=4;
                document.getElementById("actuarcar").textContent=4;
                document.getElementById("diplomaciacar").textContent=4;
                document.getElementById("disfrazarsecar").textContent=4;
                document.getElementById("enganyarcar").textContent=4;
                document.getElementById("intimidarcar").textContent=4;
                document.getElementById("recabarinfocar").textContent=4;
                document.getElementById("tratoanimcar").textContent=4;
                document.getElementById("afectarmentecar").textContent=4;
                document.getElementById("amistadcar").textContent=4;
                document.getElementById("curarunomismocar").textContent=4;
                document.getElementById("defensafuerzacar").textContent=4;
                document.getElementById("ilusioncar").textContent=4;
                document.getElementById("sigilofuerzacar").textContent=4;
                
                modcarisma=4,actuarcar=4,diplomaciacar=4,disfrazarsecar=4,enganyarcar=4,intimidarcar=4,recabarinfocar=4,tratoanimcar=4,afectarmentecar=4,amistadcar=4,curarunomismocar=4,defensafuerzacar=4,ilusioncar=4,sigilofuerzacar=4;
                break;
        case 20:
                document.getElementById("cardadocar").textContent=20;
                document.getElementById("modcar").textContent=5;
                document.getElementById("actuarcar").textContent=5;
                document.getElementById("diplomaciacar").textContent=5;
                document.getElementById("disfrazarsecar").textContent=5;
                document.getElementById("enganyarcar").textContent=5;
                document.getElementById("intimidarcar").textContent=5;
                document.getElementById("recabarinfocar").textContent=5;
                document.getElementById("tratoanimcar").textContent=5;
                document.getElementById("afectarmentecar").textContent=5;
                document.getElementById("amistadcar").textContent=5;
                document.getElementById("curarunomismocar").textContent=5;
                document.getElementById("defensafuerzacar").textContent=5;
                document.getElementById("ilusioncar").textContent=5;
                document.getElementById("sigilofuerzacar").textContent=5;
                
                modcarisma=5,actuarcar=5,diplomaciacar=5,disfrazarsecar=5,enganyarcar=5,intimidarcar=5,recabarinfocar=5,tratoanimcar=5,afectarmentecar=5,amistadcar=5,curarunomismocar=5,defensafuerzacar=5,ilusioncar=5,sigilofuerzacar=5;
                break;
        case 21:
                document.getElementById("cardadocar").textContent=21;
                document.getElementById("modcar").textContent=5;
                document.getElementById("actuarcar").textContent=5;
                document.getElementById("diplomaciacar").textContent=5;
                document.getElementById("disfrazarsecar").textContent=5;
                document.getElementById("enganyarcar").textContent=5;
                document.getElementById("intimidarcar").textContent=5;
                document.getElementById("recabarinfocar").textContent=5;
                document.getElementById("tratoanimcar").textContent=5;
                document.getElementById("afectarmentecar").textContent=5;
                document.getElementById("amistadcar").textContent=5;
                document.getElementById("curarunomismocar").textContent=5;
                document.getElementById("defensafuerzacar").textContent=5;
                document.getElementById("ilusioncar").textContent=5;
                document.getElementById("sigilofuerzacar").textContent=5;
                
                modcarisma=5,actuarcar=5,diplomaciacar=5,disfrazarsecar=5,enganyarcar=5,intimidarcar=5,recabarinfocar=5,tratoanimcar=5,afectarmentecar=5,amistadcar=5,curarunomismocar=5,defensafuerzacar=5,ilusioncar=5,sigilofuerzacar=5;
                break;
        case 22:
                document.getElementById("cardadocar").textContent=22;
                document.getElementById("modcar").textContent=6;
                document.getElementById("actuarcar").textContent=6;
                document.getElementById("diplomaciacar").textContent=6;
                document.getElementById("disfrazarsecar").textContent=6;
                document.getElementById("enganyarcar").textContent=6;
                document.getElementById("intimidarcar").textContent=6;
                document.getElementById("recabarinfocar").textContent=6;
                document.getElementById("tratoanimcar").textContent=6;
                document.getElementById("afectarmentecar").textContent=6;
                document.getElementById("amistadcar").textContent=6;
                document.getElementById("curarunomismocar").textContent=6;
                document.getElementById("defensafuerzacar").textContent=6;
                document.getElementById("ilusioncar").textContent=6;
                document.getElementById("sigilofuerzacar").textContent=6;
                
                modcarisma=6,actuarcar=6,diplomaciacar=6,disfrazarsecar=6,enganyarcar=6,intimidarcar=6,recabarinfocar=6,tratoanimcar=6,afectarmentecar=6,amistadcar=6,curarunomismocar=6,defensafuerzacar=6,ilusioncar=6,sigilofuerzacar=6;
                break;	
        case 23:
                document.getElementById("cardadocar").textContent=23;
                document.getElementById("modcar").textContent=6;
                document.getElementById("actuarcar").textContent=6;
                document.getElementById("diplomaciacar").textContent=6;
                document.getElementById("disfrazarsecar").textContent=6;
                document.getElementById("enganyarcar").textContent=6;
                document.getElementById("intimidarcar").textContent=6;
                document.getElementById("recabarinfocar").textContent=6;
                document.getElementById("tratoanimcar").textContent=6;
                document.getElementById("afectarmentecar").textContent=6;
                document.getElementById("amistadcar").textContent=6;
                document.getElementById("curarunomismocar").textContent=6;
                document.getElementById("defensafuerzacar").textContent=6;
                document.getElementById("ilusioncar").textContent=6;
                document.getElementById("sigilofuerzacar").textContent=6;
                
                modcarisma=6,actuarcar=6,diplomaciacar=6,disfrazarsecar=6,enganyarcar=6,intimidarcar=6,recabarinfocar=6,tratoanimcar=6,afectarmentecar=6,amistadcar=6,curarunomismocar=6,defensafuerzacar=6,ilusioncar=6,sigilofuerzacar=6;
                break;
        case 24:
                document.getElementById("cardadocar").textContent=24;
                document.getElementById("modcar").textContent=7;
                document.getElementById("actuarcar").textContent=7;
                document.getElementById("diplomaciacar").textContent=7;
                document.getElementById("disfrazarsecar").textContent=7;
                document.getElementById("enganyarcar").textContent=7;
                document.getElementById("intimidarcar").textContent=7;
                document.getElementById("recabarinfocar").textContent=7;
                document.getElementById("tratoanimcar").textContent=7;
                document.getElementById("afectarmentecar").textContent=7;
                document.getElementById("amistadcar").textContent=7;
                document.getElementById("curarunomismocar").textContent=7;
                document.getElementById("defensafuerzacar").textContent=7;
                document.getElementById("ilusioncar").textContent=7;
                document.getElementById("sigilofuerzacar").textContent=7;
                
                modcarisma=7,actuarcar=7,diplomaciacar=7,disfrazarsecar=7,enganyarcar=7,intimidarcar=7,recabarinfocar=7,tratoanimcar=7,afectarmentecar=7,amistadcar=7,curarunomismocar=7,defensafuerzacar=7,ilusioncar=7,sigilofuerzacar=7;
                break;
        case 25:
                document.getElementById("cardadocar").textContent=25;
                document.getElementById("modcar").textContent=7;
                document.getElementById("actuarcar").textContent=7;
                document.getElementById("diplomaciacar").textContent=7;
                document.getElementById("disfrazarsecar").textContent=7;
                document.getElementById("enganyarcar").textContent=7;
                document.getElementById("intimidarcar").textContent=7;
                document.getElementById("recabarinfocar").textContent=7;
                document.getElementById("tratoanimcar").textContent=7;
                document.getElementById("afectarmentecar").textContent=7;
                document.getElementById("amistadcar").textContent=7;
                document.getElementById("curarunomismocar").textContent=7;
                document.getElementById("defensafuerzacar").textContent=7;
                document.getElementById("ilusioncar").textContent=7;
                document.getElementById("sigilofuerzacar").textContent=7;
                
                
                modcarisma=7,actuarcar=7,diplomaciacar=7,disfrazarsecar=7,enganyarcar=7,intimidarcar=7,recabarinfocar=7,tratoanimcar=7,afectarmentecar=7,amistadcar=7,curarunomismocar=7,defensafuerzacar=7,ilusioncar=7,sigilofuerzacar=7;
                break;			
        default:
                document.getElementById("cardadocar").textContent=0;	
    }

    
    
}