function razas(){

    //Asignación de modificadores según la raza.

        var razapj=document.getElementById("especie_pj").value;
        
		switch (razapj){
			case "humano":
			document.getElementById("especie_pj_d20").textContent="Humano";
			document.getElementById("velocidad_pj").textContent="10m";
			camponotas="Leer, escribir y hablar Básico.";
			document.getElementById("notas").textContent=camponotas;
					
			break;
			case "bothan":
			  document.getElementById("especie_pj_d20").textContent="Bothan";
			  document.getElementById("velocidad_pj").textContent="10m";
			  camponotas="Leer, escribir y hablar Básico y Bothan.";
		      document.getElementById("notas").textContent=camponotas;
			  document.getElementById("modrazades").textContent=2;
			  document.getElementById("modrazacons").textContent=parseInt(-2);
			  modrazadestreza=2;
			  modRazaConstitucion=parseInt(-2);
			  habrecabarinformacion=2,habobservar=2;
			 
			break;
			
			case "cereano":
			  document.getElementById("especie_pj_d20").textContent="Cereano";
			  document.getElementById("velocidad_pj").textContent="10m";
			  camponotas="Leer, escribir y hablar Básico"+", "+"y Cereano.";
			  document.getElementById("notas").textContent=camponotas;
			  document.getElementById("modrazaint").textContent=2;
			  document.getElementById("modrazasab").textContent=2;
			  document.getElementById("modrazades").textContent=parseInt(-2);
			  
			  modrazainteligencia=2,modrazasabiduria=2;
			  modrazadestreza=parseInt(-2);
			  boniniraza=2;
			break;
			
			case "duros":
			  document.getElementById("especie_pj_d20").textContent="Duros";
			  document.getElementById("velocidad_pj").textContent="10m";
			  camponotas="Leer, escribir y hablar Básico"+", "+"y Durés.";
			  document.getElementById("notas").textContent=camponotas;
			  document.getElementById("modrazaint").textContent=2;
			  document.getElementsByClassName("modvigraza").textContent=parseInt(-2);
			  document.getElementById("modrazades").textContent=2;
			  document.getElementById("modrazacons").textContent=parseInt(-2);
			  dotesraza="Viajero Espacial";
			  viajeroespacial=true;
			  document.getElementById("dotesraza").textContent=dotesraza;
			  document.getElementById("astronavegardiver").textContent=2;
			  document.getElementById("pilotardiver").textContent=2;
			  modrazainteligencia=2,modrazadestreza=2,astronavegardiver=2,pilotardiver=2;
			  modrazavigor=parseInt(-2),modRazaConstitucion=parseInt(-2);
			 break;
			 
			 case "ewok":
			  document.getElementById("especie_pj_d20").textContent="Ewok";
			  document.getElementById("velocidad_pj").textContent="6m";
			  camponotas="Hablar Ewok";
			  document.getElementById("notas").textContent=camponotas;
			  document.getElementsByClassName("modvigraza").textContent=parseInt(-2);
			  document.getElementById("modrazades").textContent=2;
			  document.getElementById("bonrazades").textContent=1;
			  document.getElementById("ataqdis_raza").textContent=1;
			  document.getElementById("cac_raza").textContent=1;
			  dotesraza="Competencia con grupo de armas (Armas Primitivas)"+", "+"Competencia con grupo de armas (Armas Sencillas)"+", "+"Alerta.";
			  CompetenciaConGrupodeArmasPrimitivas=true; CompetenciaConGrupodeArmasSencillas=true; alerta=true;
			  document.getElementById("dotesraza").textContent=dotesraza;
			  document.getElementById("escondersediver").textContent=4;
			  
			  escondersediver=4;
			  moddefensaraza=1,modcacraza=1,moddistraza=1;
			  modrazadestreza=2;
			  modrazavigor=parseInt(-2);
			 break;
			 
			case "gamorreano":
			  document.getElementById("especie_pj_d20").textContent="Gamorreano";
			  document.getElementById("velocidad_pj").textContent="10m";
			  camponotas="Hablar Gamorreano";
			  document.getElementById("notas").textContent=camponotas;
			  document.getElementsByClassName("modvigraza").textContent=2;
			  document.getElementById("modrazades").textContent=parseInt(-2);
			  document.getElementById("modrazaint").textContent=parseInt(-2);
			  document.getElementById("tsfortraza").textContent=2;
			  dotesraza="Competencia con grupo de armas (Armas Primitivas)"+", "+"Competencia con grupo de armas (Armas Sencillas)"+", "+"Ataque Poderoso.";
			  document.getElementById("dotesraza").textContent=dotesraza;
			  CompetenciaConGrupodeArmasPrimitivas=true; CompetenciaConGrupodeArmasSencillas=true; ataquePoderoso=true;
			  tsfortraza=2,modrazavigor=2;
			  modrazadestreza=parseInt(-2);
			  modrazainteligencia=parseInt(-2);
			 break;
			 
			case "gungan":
			  document.getElementById("especie_pj_d20").textContent="Gungan";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("notas").textContent="Leer, escribir y hablar Básico"+", "+"y Gungan.";
			  document.getElementById("modrazacons").textContent=2;
			  document.getElementById("modrazasab").textContent=parseInt(-2);
			  document.getElementById("tsrefraza").textContent=1;
			  document.getElementById("escuchardiver").textContent=2;
			  camponotas="Visión en la penumbra. Aguantar la respiración.";
			  document.getElementById("notas").textContent=camponotas;
			   document.getElementById("nadardiver").textContent=4;
			   
			  nadardiver=4;
			  tsrefraza=1,escuchardiver=2;
			  modRazaConstitucion=2;
			  modrazasabiduria=parseInt(-2);
			 break;
			 
			 case "ithoriano":
			  document.getElementById("especie_pj_d20").textContent="Ithoriano";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("modrazacar").textContent=2;
			  document.getElementById("modrazasab").textContent=2;
			  document.getElementById("modrazades").textContent=parseInt(-2);
			  document.getElementById("tsvolraza").textContent=1;
			  document.getElementById("cono1diver").textContent=2;
			  document.getElementById("supervivenciadiver").textContent=4;
			  camponotas="Saber de la naturaleza. Leer, escribir y hablar Básico e Ithoriano.";
			  document.getElementById("notas").textContent=camponotas;
			  supervivenciadiver=4;
			  tsvolraza=1,cono1diver=2;
			  modrazacarisma=2;
			  modrazasabiduria=2;
			  modrazadestreza=parseInt(-2);
			 break;
			 
			 case "keldor":	
			  document.getElementById("especie_pj_d20").textContent="Kel Dor";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("modrazacons").textContent=parseInt(-2);
			  document.getElementById("modrazasab").textContent=2;
			  document.getElementById("modrazades").textContent=2;
			  document.getElementById("cono1diver").textContent=2;
			  document.getElementById("supervivenciadiver").textContent=4;
			  camponotas="Respiradores de Gas. Ver en la penumbra. Leer, escribir y hablar Básico y Keldor.";
			  document.getElementById("notas").textContent=camponotas;
			  supervivenciadiver=4;
			  cono1diver=2;
			  modRazaConstitucion=parseInt(-2);
			  modrazasabiduria=2;
			  modrazadestreza=2;
			break; 
			 
			 case "moncal":	
			  document.getElementById("especie_pj_d20").textContent="Mon Calamari";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("modrazacons").textContent=parseInt(-2);
			  document.getElementById("modrazaint").textContent=2;
			  document.getElementById("tsvolraza").textContent="1/-1*";
			  document.getElementById("artesaniadiver").textContent=4;
			   document.getElementById("nadardiver").textContent=4;
			   camponotas="*Penalización a T.S.VOluntad en entornos secos o áridos de -1. *T.S. Voluntad de +1 en entornos húmedos o acuáticos. Ver en la penumbra. Leer, escribir y hablar Básico y Moncal.";
			  document.getElementById("notas").textContent=camponotas;
			  artesaniadiver=4,nadardiver=4;
			  tsvolraza=0
			  modRazaConstitucion=parseInt(-2);
			  modrazainteligencia=2;
			 
			break; 
			
			case "quarren":	
			  document.getElementById("especie_pj_d20").textContent="Quarren";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("modrazacons").textContent=2;
			  document.getElementById("modrazasab").textContent=parseInt(-2);
			  document.getElementById("modrazacar").textContent=parseInt(-2);
			  document.getElementById("nadardiver").textContent=4;
			  camponotas="Leer, escribir y hablar Básico y Quarren.Ver en la penumbra.";
			  document.getElementById("notas").textContent=camponotas;
			  nadardiver=4;
			  modRazaConstitucion=2;
			  modrazasabiduria=parseInt(-2);
			  modrazacarisma=parseInt(-2);
			 
			break;
			
			case "rodiano":	
			  document.getElementById("especie_pj_d20").textContent="Rodiano";
			  document.getElementById("velocidad_pj").textContent="10m";
			  camponotas="Leer, escribir y hablar Básico y Rodiano.";
			  document.getElementById("notas").textContent=camponotas;
			  document.getElementById("modrazades").textContent=2;
			  document.getElementById("modrazasab").textContent=parseInt(-2);
			  document.getElementById("buscardiver").textContent=2;
			  document.getElementById("escuchardiver").textContent=2;
			  document.getElementById("observardiver").textContent=2;
			  dotesraza="Rastrear.";
			  rastrear=true;
			  document.getElementById("dotesraza").textContent=dotesraza;
			  buscardiver=2,escuchardiver=2,observardiver=2;
			  modrazadestreza=2;
			  modrazasabiduria=parseInt(-2);
			break; 
			
			case "sullustano":
			  document.getElementById("especie_pj_d20").textContent="Sullustano";
			  document.getElementById("velocidad_pj").textContent="10m";
			  camponotas="Leer, escribir y hablar Básico y Sullustano,visión en la penumbra.";
			  document.getElementById("notas").textContent=camponotas;
			  document.getElementById("modrazades").textContent=2;
			  document.getElementById("modrazacons").textContent=parseInt(-2);
			  document.getElementById("escuchardiver").textContent=2;
			  document.getElementById("trepardiver").textContent=2;
			  modrazadestreza=2,modRazaConstitucion=parseInt(-2),buscardiver=2,trepardiver=2;
			break;
			
			case "trandoshano":
			  document.getElementById("especie_pj_d20").textContent="Trandoshano";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("bonrazades").textContent=1;
			  camponotas="Leer, escribir y hablar Básico y Dosh. Visión en la oscuridad.";
			  document.getElementById("notas").textContent=camponotas;
			  document.getElementsByClassName("modvigraza").textContent=2;
			  document.getElementById("modrazades").textContent=parseInt(-2);
			  modrazavigor=2,modrazadestreza=parseInt(-2),moddefensaraza=1;
			break;
			
			case "twilek":
			  document.getElementById("especie_pj_d20").textContent="Twi'lek";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("modrazasab").textContent=parseInt(-2);
			  document.getElementById("modrazacar").textContent=2;
			  document.getElementById("tsfortraza").textContent=1;
			  camponotas="Leer, escribir y hablar Básico, Lekku y Ryl,visión en la penumbra.";
			  document.getElementById("notas").textContent=camponotas;
			  modrazasabiduria=parseInt(-2),modrazacarisma=2,tsfortraza=1;
			 break;
			 
			 case "wookie":
			  document.getElementById("especie_pj_d20").textContent="Wookie";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("modrazasab").textContent=parseInt(-2);
			  document.getElementById("modrazacar").textContent=parseInt(-2);
			  document.getElementById("modrazades").textContent=parseInt(-2);
			  document.getElementById("trepardiver").textContent=2;
			  document.getElementsByClassName("modvigraza").textContent=2;
			  document.getElementById("intimidardiver").textContent=4;
			  camponotas="Leer, escribir y hablar Shyriiwook. Comprender Básico. Furia Wookie y Recuperación Extraordinaria.";
			  document.getElementById("notas").textContent=camponotas;
			  modrazasabiduria=parseInt(-2),modrazacarisma=parseInt(-2),modrazadestreza=parseInt(-2),modrazavigor=2,trepardiver=2,intimidardiver=4;
			 break;
			 
			 case "zabrak":
			  document.getElementById("especie_pj_d20").textContent="Zabrak";
			  document.getElementById("velocidad_pj").textContent="10m";
			  camponotas="Leer, escribir y hablar básico y Zabrak.";
			  document.getElementById("notas").textContent=camponotas;
			 break;
			 
			  case "jarrel":
			  document.getElementById("especie_pj_d20").textContent="Jarrel";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("modrazacons").textContent=parseInt(-2);
			  document.getElementById("modrazaint").textContent=2;
			  document.getElementById("modrazasab").textContent=2;
			  camponotas="Leer, escribir y hablar básico y Khiles. Trabajador fiable. Espíritu cooperativo. Hullepi.";
			 document.getElementById("notas").textContent=camponotas;
			  modrazasabiduria=2,modRazaConstitucion=parseInt(-2),modrazainteligencia=2;
			 break;
			 
		  case "saurton":
			  document.getElementById("especie_pj_d20").textContent="Saurton";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("modrazacons").textContent=2;
			  document.getElementById("modrazaint").textContent=parseInt(-2);
			  document.getElementById("modrazasab").textContent=parseInt(-2);
			  document.getElementsByClassName("modvigraza").textContent=2;
			  document.getElementById("modrazades").textContent=parseInt(-2);
			  document.getElementById("tsfortraza").textContent=2;
			  camponotas="Leer, escribir y hablar básico, Saurtoni y resistente a enfermedades(+2 a T.S.F.).";
			  document.getElementById("notas").textContent=camponotas;
			  modrazadestreza=parseInt(-2),modrazasabiduria=parseInt(-2),modRazaConstitucion=parseInt(-2),modrazainteligencia=2,tsfortraza=2;
			 break;
			 
		 case "yarkorano":
			  document.getElementById("especie_pj_d20").textContent="Yarkorano";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("modrazacar").textContent=2;
			  document.getElementById("modrazasab").textContent=2;
			  document.getElementById("modrazades").textContent=parseInt(-2);
			  camponotas="Leer, escribir y hablar básico y Yarkorano. Espabilados. Engañosos y Confusión.";
			  document.getElementById("notas").textContent=camponotas;
			  modrazasabiduria=2,modrazacarisma=2,modrazadestreza=2;
			 break;
			
			case "arcona":
			  document.getElementById("especie_pj_d20").textContent="Arcona";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("modrazacar").textContent=parseInt(-2);
			  document.getElementById("modrazaint").textContent=2;
			  document.getElementById("modrazacons").textContent=parseInt(-2);
			  document.getElementById("bonrazades").textContent=1;
			  camponotas="Leer, escribir y hablar Arconiano. Adicto a la sal."
			  document.getElementById("notas").textContent=camponotas;
			  modrazainteligencia=2,modrazacarisma=2,modRazaConstitucion=2,moddefensaraza=1;
			 break; 
			 
			 case "sludir":
			  document.getElementById("especie_pj_d20").textContent="Sludir";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementsByClassName("modvigraza").textContent=2;
			  document.getElementById("modrazaint").textContent=parseInt(-2);
			  document.getElementById("modrazacons").textContent=2;
			  document.getElementById("modrazasab").textContent=parseInt(-2);
			  document.getElementById("modrazacar").textContent=parseInt(-4);
			  camponotas="Leer, escribir y hablar Básico y Sludiano. Sin miedo(+2TSVol). Estabilidad (+4 cargas Bantha y derribos)";
			  document.getElementById("notas").textContent=camponotas;
			  dotesraza="Correr.";
			  correr=true;
			  document.getElementById("dotesraza").textContent=dotesraza;
			  document.getElementById("bonrazades").textContent=parseInt(-1);
			  document.getElementById("escondersediver").textContent=parseInt(-4);
			   document.getElementById("tsvolraza").textContent=2;
			  modrazainteligencia=parseInt(-2),modrazacarisma=parseInt(-4),modRazaConstitucion=2,modrazavigor=2,modrazasabiduria=parseInt(-2),moddefensaraza=parseInt(-1),escondersediver=parseInt(-4),tsvolraza=2;
			 break; 
			 
			 case "yuzzem":
			  document.getElementById("especie_pj_d20").textContent="Yuzzem";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementsByClassName("modvigraza").textContent=4;
			  document.getElementById("modrazasab").textContent=parseInt(-2);
			  document.getElementById("modrazacar").textContent=parseInt(-2);
			  document.getElementById("bonrazades").textContent=parseInt(-1);
			  document.getElementById("buscardiver").textContent=1;
			  camponotas="Leer, escribir y hablar Yuzz. Hablar Básico. Armas naturales(+1d8 atacar sin armas). Olfato. Intimidación física. Sin miedo (+5 TSVol contra efectos miedo). Puedne repetir las tiradas de trepar.";
			  document.getElementById("notas").textContent=camponotas;
			  modrazavigor=4,modrazacarisma=parseInt(-2),modrazasabiduria=parseInt(-2),moddefensaraza=parseInt(-1),buscardiver=1;
			 break; 
			 
			 case "chadrafan":
			  document.getElementById("especie_pj_d20").textContent="Chadra-Fan";
			  document.getElementById("velocidad_pj").textContent="6m";
			  document.getElementsByClassName("modvigraza").textContent=parseInt(-2);
			  document.getElementById("modrazasab").textContent=parseInt(-2);
			  document.getElementById("modrazacar").textContent=2;
			  document.getElementById("modrazades").textContent=2;
			  document.getElementById("bonrazades").textContent=1;
			  document.getElementById("escondersediver").textContent=4;
			  document.getElementById("reparardiver").textContent=1;
			  camponotas="Leer, escribir y hablar Chadra-fan.";
			  document.getElementById("notas").textContent=camponotas;
			  modrazavigor=parseInt(-2),modrazacarisma=2,modrazasabiduria=parseInt(-2),modrazadestreza=2,moddefensaraza=1,escondersediver=4,reparardiver=1;
			 break; 
			 
			case "aqualish":
			  document.getElementById("especie_pj_d20").textContent="Aqualish";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("modrazacons").textContent=2;
			  document.getElementById("modrazasab").textContent=parseInt(-2);
			  document.getElementById("modrazacar").textContent=parseInt(-2);
			  camponotas="Leer, escribir y hablar Aqualish. Respiración subacuática (Bonificación a nadar según planeta natal (Aquala +4; Quara & Ualag +2). Aletas (Solo Aquala -4 a utilizar cualquier aparato que no pueda usarse con sus aletas).";
			  document.getElementById("notas").textContent=camponotas;
			  modRazaConstitucion=2,modrazacarisma=parseInt(-2),modrazasabiduria=parseInt(-2);
			 break; 
			 
			 case "wroonia":
			  document.getElementById("especie_pj_d20").textContent="Wroonia";
			  document.getElementById("velocidad_pj").textContent="10m";
			  document.getElementById("modrazades").textContent=2;
			  document.getElementById("modrazacons").textContent=parseInt(-2);
			  document.getElementById("tsvolraza").textContent=2;
			  camponotas="Leer, escribir y hablar Wrooniano y Básico. Pueden repetir las tiradas de persuasión aceptando el segundo resultado.";
			  document.getElementById("notas").textContent=camponotas;
			  modRazaConstitucion=parseInt(-2),modrazadestreza=2,tsvolraza=2;
			 break; 
		 
			 case "guudrian":
			  document.getElementById("especie_pj_d20").textContent="Guudrian";
			  document.getElementById("velocidad_pj").textContent="2m";
			  document.getElementById("modrazacar").textContent=parseInt(-2);
			  document.getElementById("modrazacons").textContent=2;
			  document.getElementById("bonrazades").textContent=1;
			  document.getElementById("sigilodiver").textContent=5;
			  camponotas="Leer, escribir y hablar Goodriano y Básico. Visión en la penumbra.";
			  document.getElementById("notas").textContent=camponotas;
			  modrazacarisma=parseInt(-2),modRazaConstitucion=2,sigilodiver=5,moddefensaraza=2;
			 break; 
			 
			 case "turazza":
			  document.getElementById("especie_pj_d20").textContent="Turazza";
			  document.getElementById("velocidad_pj").textContent="6m";
			  document.getElementById("modrazacons").textContent=parseInt(-2);
			  document.getElementById("modrazades").textContent=2;
			  document.getElementById("bonrazades").textContent=2;
			  document.getElementById("sigilodiver").textContent=5;
			  camponotas="Leer, escribir y hablar Turazzano. Entender Básico. Visión en la penumbra.";
			  document.getElementById("notas").textContent=camponotas;
			  modrazadestreza=2,modRazaConstitucion=parseInt(-2),sigilodiver=5,moddefensaraza=2;
			  
			   case "defel":
			  document.getElementById("especie_pj_d20").textContent="Defel";
			  document.getElementById("velocidad_pj").textContent="8m";
			  document.getElementsByClassName("modvigraza").textContent=parseInt(-2);
			  document.getElementById("modrazaint").textContent=2;
			  document.getElementById("bonrazades").textContent=1;
			  document.getElementById("escondersediver").textContent=4;
			  document.getElementById("cac_raza").textContent=1;
			  document.getElementById("ataqdis_raza").textContent=1;
			  camponotas="Leer, escribir y hablar Defel. Invisibilidad. Ciego (usa un visor especial de 100 créditos de coste).";
			  document.getElementById("notas").textContent=camponotas;
			  modrazadestreza=2,modRazaConstitucion=parseInt(-2),escondersediver=4,moddefensaraza=1,modcacraza=1,moddistraza=1;
				
				}
			
}