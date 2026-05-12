//Inicialización de variables
nivelpj=0;cac_ataque_base=0;dist_ataq_base=0;tsfortbase=0;tsrefbase=0;tsvolbase=0;
modrazadestreza=0;constitucion_modificada=0;vigor_modificado=0;destreza_modificada=0;constitucion_modificada=0;modrazavigor=0;
modrazadestreza=0;modRazaConstitucion=0;inteligencia_modificada=0;modcarinteligencia=0;sabiduria_modificada=0;modrazasabiduria=0;
carisma_modificada=0;modrazacarisma=0;modEdadVigor=0;modEdadConst=0;modEdadDest=0;
modEdadInt=0;modEdadSab=0;modEdadCar=0;modAlturaCac=0;modAlturaDis=0;modAlturaDef=0;

//Variables Defensa
totalsumadefensa=0,modtamañodef=0,moddefensaraza=0,modificaciondiversadefensa=0,modblindajedefensa=0;
PenalizacionBlindaje=0;
//Variables rangos de habilidad
rango_nivel_min=0,rango_nivel_max=0,rango_fuerza_min=0,rango_fuerza_max=0;

//Variables generales
dadovitalidad=0,valorvitalidad=0,valorheridas=0,valorataquebase=0,puntoshabilidad=0;

//Variables Iniciativa
totalinisuma=0,boniniraza=0,bonclaseiniciativa=0,boninidiversa=0;

//Variables por raza
tsfortraza=0,tsrefraza=0,tsvolraza=0,modcacraza=0,moddistraza=0;

//Variables Reputacion
valorreputacion=0;

//Variables Tiradas de Salvación.
totalsalvacionfort=0,totalsalvacionref=0,totalsalavacionvol=0,tsfortbase=0,tsrefbase=0,tsvolbase=0,tsdivervol=0,tsdiverfort=0,tsdiverref=0;

//Variables seccion características
modclasevigor=0,modclasedestreza=0,modcaseinteligencia=0,modclasesabiduria=0,modclasecarisma=0,modrazavigor=0,modrazadestreza=0,modrazainteligencia=0,modrazasabiduria=0,modrazacarisma=0,modrazaconstitucion=0,modcarvigor=0,modcardestreza=0,modcarinteligencia=0,modcarsabiduria=0,modcarcarisma=0,modcarconstitucion=0;

//Variables puntos de luz y del lado oscuro y reserva de fuerza
reservafuerza=0,puntosluz=0,puntososcuros=0;

//Variables Ataque Base
ataquebasecac=0,ataquebasedist=0,totalsumacac=0,totalsumadist=0,moddivercac=0,moddiverdist=0;

//Variables de habilidades rangos, diversos y raza.

//rangos
actuarran=0,artesaniaran=0,astronavegarran=0,averiguarintencionesran=0,buscarran=0,cono1ran=0,cono2ran=0,curarheridasran=0,demolicionesran=0,diplomaciaran=0,disfrazarseran=0,engañarran=0,equilibrioran=0,escapismoran=0,esconderseran=0,escucharran=0,falsificarran=0,informaticaran=0,intimidarran=0,inutilizarmecanismoran=0,juegosazarran=0,juegosmanosran=0,montarran=0,nadarran=0,observarran=0,pilotarran=0,piruetasran=0,profesionran=0,recabarinformacionran=0,repararran=0,saltarran=0,sigiloran=0,supervivenciaran=0,tasacionran=0,tratoanimalesran=0,treparran=0,afectarmenteran=0,amistadran=0,curaralprojimoran=0,curaraseaunomismoran=0,defensafuerzaran=0,drenarenergiaran=0,empatiaran=0,estrangulamientoran=0,golpedefuerzaran=0,ilusionran=0,mejorarcaracteristicaran=0,mejorarsentidosran=0,mentalidadcombativaran=0,miedoran=0,moverobjetoran=0,rayofuerzaran=0,sigilodelafuerzaran=0,telepatiaran=0,verfuerzaran=0,videnciaran=0;
dominioinstantaneo=0,totalrangos=0;

//diversos	

actuardiver=0,artesaniadiver=0,astronavegardiver=0,averiguarintencionesdiver=0,buscardiver=0,cono1diver=0,cono2diver=0,curarheridasdiver=0,demolicionesdiver=0,diplomaciadiver=0,disfrazarsediver=0,engañardiver=0,equilibriodiver=0,escapismodiver=0,escondersediver=0,escuchardiver=0,falsificardiver=0,informaticadiver=0,intimidardiver=0,inutilizarmecanismodiver=0,juegosazardiver=0,juegosmanosdiver=0,montardiver=0,nadardiver=0,observardiver=0,pilotardiver=0,piruetasdiver=0,profesiondiver=0,recabarinformaciondiver=0,reparardiver=0,saltardiver=0,sigilodiver=0,supervivenciadiver=0,tasaciondiver=0,tratoanimalesdiver=0,trepardiver=0,afectarmentediver=0,amistaddiver=0,curaralprojimodiver=0,curaraseaunomismodiver=0,defensafuerzadiver=0,drenarenergiadiver=0,empatiadiver=0,estrangulamientodiver=0,golpedefuerzadiver=0,ilusiondiver=0,mejorarcaracteristicadiver=0,mejorarsentidosdiver=0,mentalidadcombativadiver=0,miedodiver=0,moverobjetodiver=0,rayofuerzadiver=0,sigilodelafuerzadiver=0,telepatiadiver=0,verfuerzadiver=0,videnciadiver=0;

//raza
actuarraza=0,artesaniaraza=0,astronavegarraza=0,averiguarintencionesraza=0,buscarraza=0,cono1raza=0,cono2raza=0,curarheridasraza=0,demolicionesraza=0,diplomaciaraza=0,disfrazarseraza=0,engañarraza=0,equilibrioraza=0,escapismoraza=0,escondersediver=0,escucharraza=0,falsificarraza=0,informaticaraza=0,intimidarraza=0,inutilizarmecanismoraza=0,juegosazarraza=0,juegosmanosraza=0,montarraza=0,nadarraza=0,observarraza=0,pilotarraza=0,piruetasraza=0,profesionraza=0,recabarinformacionraza=0,repararraza=0,saltarraza=0,sigiloraza=0,supervivenciaraza=0,tasacionraza=0,tratoanimalesraza=0,treparraza=0,afectarmenteraza=0,amistadraza=0,curaralprojimoraza=0,curaraseaunomismoraza=0,defensafuerzaraza=0,drenarenergiaraza=0,empatiaraza=0,estrangulamientoraza=0,golpedefuerzaraza=0,ilusionraza=0,mejorarcaracteristicaraza=0,mejorarsentidosraza=0,mentalidadcombativaraza=0,miedoraza=0,moverobjetoraza=0,rayofuerzaraza=0,sigilodelafuerzaraza=0,telepatiaraza=0,verfuerzaraza=0,videnciaraza=0;
	

//puntos de experiencia
totalpuntosdepersonaje=0,totalpuntosdeexperiencia=0;


//Heridas
totalheridas=0,heridaspornivel=0;

//Puntos de habilidad
totalpuntosdehabilidad=0;

//Habilidades generales

nadarvig=0,saltarvig=0,treparvig=0,cacvig=0,equilibriodes=0,escapismodes=0,escondersedes=0,juegos_manosdes=0,montardes=0,pilotardes=0,piruetasdes=0,sigilodes=0,ataqdisdes=0,moddesarmadura=0,tsrefdes=0,moddesini=0,tsfortcons=0,drenarenergiacon=0,merjorarcarcon=0,mentalidadcombativacon=0,artesaniaint=0,astronavegarint=0,buscarint=0,cono1int=0,cono2int=0,demolicionesint=0,falsificarint=0,informaticaint=0,repararint=0,tasacionint=0,estrangularint=0,golpefuerzaint=0,moverobjetoint=0,rayofuerzaint=0,tsvolsab=0,averiguar_intencioessab=0,curarsab=0,escucharsab=0,juegosazarsab=0,observarsab=0,profesionsab=0,supervivenciasab=0,curaralprojimosab=0,empatiasab=0,mejorarsentidossab=0,miedosab=0,telepatiasab=0,verfuerzasab=0,videnciasab=0,actuarcar=0,diplomaciacar=0,disfrazarsecar=0,engañarcar=0,intimidarcar=0,recabarinfocar=0,tratoanimcar=0,afectarmentecar=0,amistadcar=0,curarunomismocar=0,defensafuerzacar=0,ilusioncar=0,sigilofuerzacar=0;
destreza_modificada=0,vigor_modificado=0,inteligencia_modificada=0,carisma_modificada=0,constitucion_modificada=0,sabiduria_modificada=0;

//Definición de raza
var humano,bothan,cereano,duros,ewok,gamorreano,gungan,ithoriano,keldor,moncalamari,quarren,rodiano,sullustano,trandoshano,twilek,wookie,zabrak,jarrel,saurton,yarkorano,arcona,sludir,yuzzem,chadrafan,aqualish,chiss,guudrian,turazza,defel;

//Iniciación de variables para las nuevas habilidades
newhabdes1="";
newhabcon1="";
newhabfor1="";
newhabmec1="";
newhabper1="";
newhabtec1="";

//Array de códigos de D6
var codigosd6=["1d","1d+1","1d+2","2d","2d+1","2d+2","3d","3d+1","3d+2","4d","4d+1","4d+2","5d","5d+1","5d+2","6d","6d+1","6d+2","7d","7d+1","7d+2","8d","8d+1","8d+2","9d","9d+1","9d+2","10d","10d+1","10d+2","11d","11d+1","11d+2","12d","12d+1","12d+2","13d","13d+1","13d+2","14d","14d+1","14d+2","15d","15+1","15d+2","16d","16d+1","16d+2","17d","17d+1","17d+2","18d","18d+1","18d+2","19d","19d+1","19d+2","20d","20d+1","20d+2"];

//Inicialización de Arrays para las nuevas habilidades
r_totalNHD=[];
r_totalNHF=[];
r_totalNHM=[];
r_totalNHP=[];
r_totalNHC=[];
r_totalNHT=[];

//Inicialización de variables de los poderes de la Fuerza.
var poderes_fuerza;

//Dotes básicas

let Acrobacia=false; let AfinidadconlosAnimales=false; let agil=false; let aguante=false;
let alerta=false; let ambidiestro=false; let ardid=false; let artesMarciales=false; let artesMarcialesDefensivas=false;
let artesMarcialesMejoradas=false; let artesMarcialesAvanzadas=false; let ataquePoderoso=false; let continuacion=false;
let continuacionMejorada=false; let embestidaBanthamejorada=false; let hender=false; let atletismo=false; let cautela=false; let cirugia=false;
let combateconDosArmas=false; let combateconDosArmasMejorado=false; let competenciaconunArma=false; let competenciaconArmaExotica=false; let competenciaConBlindajeLigero=false;
let competenciaconBlindajeIntermedio=false; let competenciaconBlindajePesado=false; let competenciaconBlindajePotenciado=false; competenciaconSableLaser=false;
let correr=false; let criticoMejorado=false; let deFiar=false; let desapercibido=false; let desenfundadoRapido=false; let disparoaBocajarro=false;
let disparoaLargaDistancia=false; let disparoPreciso=false; let disparoRapido=false; let disparoMultiple=false; let disparoenCarrera=false;
let dureza=false; let energiaHeroica=false; let enfasisEnUnaHabilidadSupervivencia=false; let enfasisEnUnaHabilidad2=false; let enfasisEnUnaHabilidad3=false;
let entrenamientoEnIngravided=false; let esquiva=false; let movilidad=false; let ataqueElastico=false; let esquivaconAstronaves1=false;let esquivaconAstronaves2=false;
let esquivaconAstronaves3=false; let fama=false; let firma=false; let granFortaleza=false; let CompetenciaConGrupodeArmasSencillas=false;
let CompetenciaConGrupodeArmasPistolasBlaster=false;let CompetenciaConGrupodeArmasFusilesBlaster=false;let CompetenciaConGrupodeArmasPrimitivas=false;
let CompetenciaConGrupodeArmasLanzaProyectiles=false; let CompetenciaConGrupodeArmasPesadas=false; let CompetenciaConGrupodeArmasVibroArmas=false; let CompetenciaConGrupodeArmasRiflesBlaster=false;
let imitacion=false; let infamia=false; let influencia=false; let iniciativaMejorada=false; let invisible=false; let luchaACiegas=false; let manejoDeAstronavesCazaEstelar=false;
let manejoDeAstronavesNaveDeLinea=false; let manitas=false; let obstinacion=false; let ojoAvizor=false; let periciaEnCombate=false; let ataqueTorbellino=false;
let derriboMejorado=false; let desarmeMejorado=false; let Persuasion=false; let presenciaAmedrentadora=false; let rapidez=false; let rastrear=false; let reflejosdeCombate=false;
let reflejosRapidos=false; let resistencia=false; let robustez=false; let sensiblealaFuerza=false; let solturaConUnArmaPistolasBlaster=false; let solturaConUnArmaRiflesBlaster=false;
let solturaConUnArmaFusilesBlaster=false; let solturaConUnArmaSableLaser=false; let solturaConUnArmaVibroHacha=false; let solturaConUnArmaVibroCuchillo=false; let solturaConUnArmaVibroEspada=false;
let sutilezaConunArma=false; let viajeroEspacial=false; let voluntadDeHierro=false; valor=false;



//Dotes de la Fuerza

//Alterar

let  alterar=false; let compasion=false; let concentracion=false; let torbellinodelaFuerza=false; let trucoMental=false; let vueloMediantelaFuerza=false;
rayoDeFuerza=false;
//Controlar

let controlar=false; let aceleron=false; let velocidaddelaFuerza=false; let velocidaddeCaballero=false; let velocidaddeMaestro=false; let defensaconSableLaser=false; let defensadeCaballero=false; let defensadeMaestro=false;
let disiparEnergia=false; let enSintonia=false; let furia=false; let dominiodelaFuerza=false; let dominioSuperiordelaFuerza=false; let entereza=false;

//Sentir

let sentir=false; let atencion=false; let malevolencia=false; let mentalidadelaFuerza=false; let mentalidadMejoradadelaFuerza=false; let mentalidaddeCaballero=false; let mentalidadeMaestro=false; let vinculo=false;	
let desviarBlaster=false;

//Inicio de la función de conversión
function convertir() {

//variables hoja D6
totalDadoCar="",totalDadoInt="",totalDadoSab="";


//Destreza
/*Esta sección calcula los pips de la habilidad destreza y sus atributos*/	
var destreza=document.getElementsByName("val_destreza");
var s_destreza=destreza[0].options[destreza[0].selectedIndex].value;
    posdestreza=codigosd6.indexOf(s_destreza);
            posdestreza=parseInt(posdestreza);
                    
            

            var blaster=document.getElementsByName("val_blaster");
            var s_blaster=blaster[0].options[blaster[0].selectedIndex].value;	
                var posblaster=codigosd6.indexOf(s_blaster);
                
                 totalpipsblaster=parseInt(posblaster)-parseInt(posdestreza);
                
                if (s_blaster===""){
                    totalpipsblaster=0;
                    
                }else{
                    totalpipsblaster;
                }
                
                         
            var parar_sin_armas=document.getElementsByName("val_parar_sin_armas");
            var s_parar_sin_armas=parar_sin_armas[0].options[parar_sin_armas[0].selectedIndex].value;
               
            var pospararsarmas=codigosd6.indexOf(s_parar_sin_armas);
                
                   totalpipspararsarmas=parseInt(pospararsarmas)-parseInt(posdestreza);
                  
                  if(s_parar_sin_armas===""){
                     totalpipspararsarmas=0;  
                  }else{
                    totalpipspararsarmas;
                  }
                
                  
            var esquivar=document.getElementsByName("val_esquivar");
            var s_esquivar=esquivar[0].options[esquivar[0].selectedIndex].value;
                var posesquivar=codigosd6.indexOf(s_esquivar);
                
                  totalpipsesquivar=parseInt(posesquivar)-parseInt(posdestreza);
                 if(s_esquivar===""){
                     totalpipsesquivar=0;
                 }else{
                    totalpipsesquivar;
                 }
                
                 
            var granada=document.getElementsByName("val_granada");
            var s_granada=granada[0].options[granada[0].selectedIndex].value;
                var posgranada=codigosd6.indexOf(s_granada);
                
                  totalpipsgranada=parseInt(posgranada)-parseInt(posdestreza);
                 
                 if(s_granada===""){
                    
                    totalpipsgranada=0; 
                     
                 }else{
                     totalpipsgranada;	 
                 }
                

            var armas_pesadas=document.getElementsByName("val_armaspesadas");
            var s_armas_pesadas=armas_pesadas[0].options[armas_pesadas[0].selectedIndex].value;	
                var posarmas_pesadas=codigosd6.indexOf(s_armas_pesadas);
                
                      totalpipsarmas_pesadas=parseInt(posarmas_pesadas)-parseInt(posdestreza);
                
                if(s_armas_pesadas===""){
                    
                    totalpipsarmas_pesadas=0; 
                     
                 }else{
                
                    totalpipsarmas_pesadas;
                 }
                
            
            var parar_con_armas=document.getElementsByName("val_parar_con_armas");
            var s_parar_con_armas=parar_con_armas[0].options[parar_con_armas[0].selectedIndex].value;
                var posparar_con_armas=codigosd6.indexOf(s_parar_con_armas);
                
                      totalpipsparar_con_armas=parseInt(posparar_con_armas)-parseInt(posdestreza);
                
                if(s_parar_con_armas===""){
                    
                    totalpipsparar_con_armas=0; 
                     
                 }else{
                    
                    totalpipsparar_con_armas;
                
                 }
                

            var atacar_con_armas=document.getElementsByName("val_atacar_con_armas");
            var s_atacar_con_armas=atacar_con_armas[0].options[atacar_con_armas[0].selectedIndex].value;
                var posatacar_con_armas=codigosd6.indexOf(s_atacar_con_armas);
                
                      totalpipsatacar_con_armas=parseInt(posatacar_con_armas)-parseInt(posdestreza);
            
                if(s_atacar_con_armas===""){
                    
                    totalpipsatacar_con_armas=0; 
                     
                 }else{
                    
                    totalpipsatacar_con_armas;
                 }

                
                 
            var vaciar_bolsillos=document.getElementsByName("val_vaciar_bolsillos");
            var s_vaciar_bolsillos=vaciar_bolsillos[0].options[vaciar_bolsillos[0].selectedIndex].value;
                var posvaciar_bolsillos=codigosd6.indexOf(s_vaciar_bolsillos);
                
                      totalpipsvaciar_bolsillos=parseInt(posvaciar_bolsillos)-parseInt(posdestreza);
                    
                if(s_vaciar_bolsillos===""){
                    
                    totalpipsvaciar_bolsillos=0; 
                     
                 }else{	
                
                    totalpipsvaciar_bolsillos;
                            
                 }

                
                 
            var armas_arrojadizas=document.getElementsByName("val_armas_arrojadizas");
            var s_armas_arrojadizas=armas_arrojadizas[0].options[armas_arrojadizas[0].selectedIndex].value;
                var posarmas_arrojadizas=codigosd6.indexOf(s_armas_arrojadizas);
                
                      totalpipsarmas_arrojadizas=parseInt(posarmas_arrojadizas)-parseInt(posdestreza);
                
                if(s_armas_arrojadizas===""){
                    
                    totalpipsarmas_arrojadizas=0; 
                     
                 }else{			
                
                    totalpipsarmas_arrojadizas;
                 }

                
                 
            var vibrohacha=document.getElementsByName("val_vibrohacha");
            var s_vibrohacha=vibrohacha[0].options[vibrohacha[0].selectedIndex].value;
                var posvibrohacha=codigosd6.indexOf(s_vibrohacha);
                
                      totalpipsvibrohacha=parseInt(posvibrohacha)-parseInt(posdestreza);
                
                if(s_vibrohacha===""){
                    
                    totalpipsvibrohacha=0; 
                     
                 }else{	
                
                    totalpipsvibrohacha;
                 }

               
                 
            var correr=document.getElementsByName("val_correr");
            var s_correr=correr[0].options[correr[0].selectedIndex].value;
                var poscorrer=codigosd6.indexOf(s_correr);
                
                      totalpipscorrer=parseInt(poscorrer)-parseInt(posdestreza);
                
                if(s_correr===""){
                    
                    totalpipscorrer=0; 
                     
                 }else{	
                
                    totalpipscorrer;
                 }

                
                 
            var luchar_a_ciegas=document.getElementsByName("val_luchar_a_ciegas");
            var s_luchar_a_ciegas=luchar_a_ciegas[0].options[luchar_a_ciegas[0].selectedIndex].value;		
                var posluchar_a_ciegas=codigosd6.indexOf(s_luchar_a_ciegas);
                
                      totalpipsluchar_a_ciegas=parseInt(posluchar_a_ciegas)-parseInt(posdestreza);
                
                if(s_luchar_a_ciegas===""){
                    
                    totalpipsluchar_a_ciegas=0; 
                     
                 }else{	
                
                
                    totalpipsluchar_a_ciegas;
                 }

                //Se calculan los pips de las habilidades añadidas por el usuario.
                 
            
               if (newhabdes1!=""){
            
                        for (var i=0;i<valores_dadoNHD.length;i++){
                            
                               
                            s_newhabdes1=valores_dadoNHD[i]; 
                               
                            postotalNHD=codigosd6.indexOf(s_newhabdes1); 

                            

                            r_totalNHD.push(postotalNHD);

                        } 

                        var totalNHD = r_totalNHD.reduce(function(sumaNHD,totalND){
                            return sumaNHD + totalND;
                          }, 0);
                       
                            
                        totalpipsnewhabdes1=parseInt(totalNHD)-parseInt(posdestreza);
                                 
               }else {  
                   
                    totalpipsnewhabdes1=0;
                    
                }
            
                     
            pips_totales_destreza=parseInt(totalpipsblaster)+parseInt(totalpipspararsarmas)+parseInt(totalpipsesquivar)+parseInt(totalpipsgranada)+parseInt(totalpipsarmas_pesadas)+parseInt(totalpipsparar_con_armas)+parseInt(totalpipsatacar_con_armas)+parseInt(totalpipsvaciar_bolsillos)+parseInt(totalpipsarmas_arrojadizas)+parseInt(totalpipsvibrohacha)+parseInt(totalpipscorrer)+parseInt(totalpipsluchar_a_ciegas)+parseInt(totalpipsnewhabdes1);
            
            
            if(parseInt(pips_totales_destreza)<0){
                parseInt(pips_totales_destreza)*(-1);
                
                
            }else{
                parseInt(pips_totales_destreza);
                	
            }
            


//Conocimientos

var conocimientos=document.getElementsByName("val_conocimientos");
		var s_conocimientos=conocimientos[0].options[conocimientos[0].selectedIndex].value;	
		var posconocimientos=codigosd6.indexOf(s_conocimientos);
				posconocimientos=parseInt(posconocimientos);
										
		var razas_alien=document.getElementsByName("val_razas_alien");
		var s_razas_alien=razas_alien[0].options[razas_alien[0].selectedIndex].value;	
		var posrazas_alien=codigosd6.indexOf(s_razas_alien);
		
		 totalpipsrazas_alien=parseInt(posrazas_alien)-parseInt(posconocimientos);
		
		if (s_razas_alien===""){
			totalpipsrazas_alien=0;
			
		}else{
			totalpipsrazas_alien;
		}
		 		
	var burocracia=document.getElementsByName("val_burocracia");
	var s_burocracia=burocracia[0].options[burocracia[0].selectedIndex].value;	
		var posburocracia=codigosd6.indexOf(s_burocracia);
		
		   totalpipsburocracia=parseInt(posburocracia)-parseInt(posconocimientos);
		  
		  if(s_burocracia===""){
			 totalpipsburocracia=0;  
		  }else{
			totalpipsburocracia;
		  }
		  
	var culturas=document.getElementsByName("val_culturas");
	var s_culturas=culturas[0].options[culturas[0].selectedIndex].value;	
		var posculturas=codigosd6.indexOf(s_culturas);
		
		  totalpipsculturas=parseInt(posculturas)-parseInt(posconocimientos);
		 if(s_culturas===""){
		 	totalpipculturas=0;
		 }else{
			totalpipsculturas;
		 }
		 
	var lenguas=document.getElementsByName("val_lenguas");
	var s_lenguas=lenguas[0].options[lenguas[0].selectedIndex].value;	
		var poslenguas=codigosd6.indexOf(s_lenguas);
		
		  totalpipslenguas=parseInt(poslenguas)-parseInt(posconocimientos);
		 
		 if(s_lenguas===""){
			
			totalpipslenguas=0; 
			 
		 }else{
		 	totalpipslenguas;	 
		 }
		 
	var sistemas_planetarios=document.getElementsByName("val_sistemas_planetarios");
	var s_sistemas_planetarios=sistemas_planetarios[0].options[sistemas_planetarios[0].selectedIndex].value;		
		var possistemas_planetarios=codigosd6.indexOf(s_sistemas_planetarios);
		
			  totalpipssistemas_planetarios=parseInt(possistemas_planetarios)-parseInt(posconocimientos);
		
		if(s_sistemas_planetarios===""){
			
			totalpipssistemas_planetarios=0; 
			 
		 }else{
		
			totalpipssistemas_planetarios;
		 }
	
	var bajos_fondos=document.getElementsByName("val_bajos_fondos");
	var s_bajos_fondos=bajos_fondos[0].options[bajos_fondos[0].selectedIndex].value;	
		var posbajos_fondos=codigosd6.indexOf(s_bajos_fondos);
		
			  totalpipsbajos_fondos=parseInt(posbajos_fondos)-parseInt(posconocimientos);
		
		if(s_bajos_fondos===""){
			
			totalpipsbajos_fondos=0; 
			 
		 }else{
			
			totalpipsbajos_fondos;
		
		 }
		 
	var supervivencia=document.getElementsByName("val_supervivencia");
	var s_supervivencia=supervivencia[0].options[supervivencia[0].selectedIndex].value;	
		var possupervivencia=codigosd6.indexOf(s_supervivencia);
		
			  totalpipssupervivencia=parseInt(possupervivencia)-parseInt(posconocimientos);
	
		if(s_supervivencia===""){
			
			totalpipssupervivencia=0; 
			 
		 }else{
			
			totalpipssupervivencia;
		 }
		 
	var tasar=document.getElementsByName("val_tasar");
	var s_tasar=tasar[0].options[tasar[0].selectedIndex].value;	
		var postasar=codigosd6.indexOf(s_tasar);
		
			  totalpipstasar=parseInt(postasar)-parseInt(posconocimientos);
			
		if(s_tasar===""){
			
			totalpipstasar=0; 
			 
		 }else{	
		
			totalpipstasar;
					
		 }
		 
	var tecnologia=document.getElementsByName("val_tecnologia");
	var s_tecnologia=tecnologia[0].options[tecnologia[0].selectedIndex].value;	
		var postecnologia=codigosd6.indexOf(s_tecnologia);
		
			  totalpipstecnologia=parseInt(postecnologia)-parseInt(posconocimientos);
		
		if(s_tecnologia===""){
			
			totalpipstecnologia=0; 
			 
		 }else{			
		
			totalpipstecnologia;
		 }
		 
	var administracion=document.getElementsByName("val_administracion");
	var s_administracion=administracion[0].options[administracion[0].selectedIndex].value;	
		var posadministracion=codigosd6.indexOf(s_administracion);
		
			  totalpipsadministracion=parseInt(posadministracion)-parseInt(posconocimientos);
		
		if(s_administracion===""){
			
			totalpipsadministracion=0; 
			 
		 }else{	
		
			totalpipsadministracion;
		 }
		 
	var intimidar=document.getElementsByName("val_intimidar");
	var s_intimidar=intimidar[0].options[intimidar[0].selectedIndex].value;	
		var posintimidar=codigosd6.indexOf(s_intimidar);

		
			  totalpipsintimidar=parseInt(posintimidar)-parseInt(posconocimientos);
		
		if(s_intimidar===""){
			
			totalpipsintimidar=0; 
			 
		 }else{	
		
			totalpipsintimidar;
		 }
		 
	var fvoluntad=document.getElementsByName("val_fvoluntad");
	var s_fvoluntad=fvoluntad[0].options[fvoluntad[0].selectedIndex].value;			
		var posfvoluntad=codigosd6.indexOf(s_fvoluntad);
		
			  totalpipsfvoluntad=parseInt(posfvoluntad)-parseInt(posconocimientos);
		
		if(s_fvoluntad===""){
			
			totalpipsfvoluntad=0; 
			 
		 }else{	
		
		
			totalpipsfvoluntad;
		 }
		 
	var orden_publico=document.getElementsByName("val_orden_publico");
	var s_orden_publico=orden_publico[0].options[orden_publico[0].selectedIndex].value;			
		var posorden_publico=codigosd6.indexOf(s_orden_publico);
		
			  totalpipsorden_publico=parseInt(posorden_publico)-parseInt(posconocimientos);
		
		if(s_orden_publico===""){
			
			totalpipsorden_publico=0; 
			 
		 }else{	
		
		
			totalpipsorden_publico;
		 }
		 
	var interrogatorio=document.getElementsByName("val_interrogatorio");
	var s_interrogatorio=interrogatorio[0].options[interrogatorio[0].selectedIndex].value;			
		var posinterrogatorio=codigosd6.indexOf(s_interrogatorio);
		
			  totalpipsinterrogatorio=parseInt(posinterrogatorio)-parseInt(posconocimientos);
		
		if(s_interrogatorio===""){
			
			totalpipsinterrogatorio=0; 
			 
		 }else{	
		
		
			totalpipsinterrogatorio;
         }
         
         //Se calculan los pips de las habilidades añadidas por el usuario.
                 
            
     if (newhabcon1!=""){
            
        for (var i=0;i<valores_dadoNHC.length;i++){
            
               
            s_newhabcon1=valores_dadoNHC[i]; 
               
            postotalNHC=codigosd6.indexOf(s_newhabcon1); 

            

            r_totalNHC.push(postotalNHC);

        } 

        var totalNHC = r_totalNHC.reduce(function(sumaNHC,totalNC){
            return sumaNHC + totalNC;
          }, 0);
       
            
        totalpipsnewhabcon1=parseInt(totalNHC)-parseInt(posconocimientos);
                 
}else {  
   
    totalpipsnewhabcon1=0;
    
}
			 
	 pips_totales_conocimientos=parseInt(totalpipsrazas_alien)+parseInt(totalpipsburocracia)+parseInt(totalpipsculturas)+parseInt(totalpipslenguas)+parseInt(totalpipssistemas_planetarios)+parseInt(totalpipsbajos_fondos)+parseInt(totalpipssupervivencia)+parseInt(totalpipstasar)+parseInt(totalpipstecnologia)+parseInt(totalpipsadministracion)+parseInt(totalpipsintimidar)+parseInt(totalpipsfvoluntad);+parseInt(totalpipsorden_publico)+parseInt(totalpipsinterrogatorio)+parseInt(totalpipsnewhabcon1);
	
	
	if(parseInt(pips_totales_conocimientos)<0){
		parseInt(pips_totales_conocimientos)*(-1);
	}else{
		parseInt(pips_totales_conocimientos);	
		
		
	}


//MECÁNICA

var mecanica=document.getElementsByName("val_mecanica");
		var s_mecanica=mecanica[0].options[mecanica[0].selectedIndex].value;	
		var posmecanica=codigosd6.indexOf(s_mecanica);
				posmecanica=parseInt(posmecanica);
										
		var astrogracion=document.getElementsByName("val_astrogracion");
		var s_astrogracion=astrogracion[0].options[astrogracion[0].selectedIndex].value;	
		var posastrogracion=codigosd6.indexOf(s_astrogracion);
		
		 totalpipsastrogracion=parseInt(posastrogracion)-parseInt(posmecanica);
		
		if (s_astrogracion===""){
			totalpipsastrogracion=0;
			
		}else{
			totalpipsastrogracion;
		}
		 		
	var cabalgar=document.getElementsByName("val_cabalgar");
	var s_cabalgar=cabalgar[0].options[cabalgar[0].selectedIndex].value;	
		var poscabalgar=codigosd6.indexOf(s_cabalgar);
		
		   totalpipscabalgar=parseInt(poscabalgar)-parseInt(posmecanica);
		  
		  if(s_cabalgar===""){
			 totalpipscabalgar=0;  
		  }else{
			totalpipscabalgar;
		  }
		  
	var man_repulsores=document.getElementsByName("val_man_repulsores");
	var s_man_repulsores=man_repulsores[0].options[man_repulsores[0].selectedIndex].value;	
		var posman_repulsores=codigosd6.indexOf(s_man_repulsores);
		
		  totalpipsman_repulsores=parseInt(posman_repulsores)-parseInt(posmecanica);
		 if(s_man_repulsores===""){
		 	totalpipsman_repulsores=0;
		 }else{
			totalpipsman_repulsores;
		 }
		 
	var artilleria_naval=document.getElementsByName("val_artilleria_naval");
	var s_artilleria_naval=artilleria_naval[0].options[artilleria_naval[0].selectedIndex].value;	
		var posartilleria_naval=codigosd6.indexOf(s_artilleria_naval);
		
		  totalpipsartilleria_naval=parseInt(posartilleria_naval)-parseInt(posmecanica);
		 
		 if(s_artilleria_naval===""){
			
			totalpipsartilleria_naval=0; 
			 
		 }else{
		 	totalpipsartilleria_naval;	 
		 }
		 
	var escudos_navales=document.getElementsByName("val_escudos_navales");
	var s_escudos_navales=escudos_navales[0].options[escudos_navales[0].selectedIndex].value;		
		var posescudos_navales=codigosd6.indexOf(s_escudos_navales);
		
			  totalpipsescudos_navales=parseInt(posescudos_navales)-parseInt(posmecanica);
		
		if(s_escudos_navales===""){
			
			totalpipsescudos_navales=0; 
			 
		 }else{
		
			totalpipsescudos_navales;
		 }
	
	var escudos_caza=document.getElementsByName("val_escudos_caza");
	var s_escudos_caza=escudos_caza[0].options[escudos_caza[0].selectedIndex].value;	
		 posescudos_caza=codigosd6.indexOf(s_escudos_caza);
		
			  totalpipsescudos_caza=parseInt(posescudos_caza)-parseInt(posmecanica);
		
		if(s_escudos_caza===""){
			
			totalpipsescudos_caza=0; 
			 
		 }else{
			
			totalpipsescudos_caza;
		
		 }
		 
	var conducir=document.getElementsByName("val_conducir");
	var s_conducir=conducir[0].options[conducir[0].selectedIndex].value;	
		 posconducir=codigosd6.indexOf(s_conducir);
		
			  totalpipsconducir=parseInt(posconducir)-parseInt(posmecanica);
	
		if(s_conducir===""){
			
			totalpipsconducir=0; 
			 
		 }else{
			
			totalpipsconducir;
		 }
		 
	var comunicaciones=document.getElementsByName("val_comunicaciones");
	var s_comunicaciones=comunicaciones[0].options[comunicaciones[0].selectedIndex].value;	
		 poscomunicaciones=codigosd6.indexOf(s_comunicaciones);
		
			  totalpipscomunicaciones=parseInt(poscomunicaciones)-parseInt(posmecanica);
			
		if(s_comunicaciones===""){
			
			totalpipscomunicaciones=0; 
			 
		 }else{	
		
			totalpipscomunicaciones;
					
		 }
		 
	var sensores=document.getElementsByName("val_sensores");
	var s_sensores=sensores[0].options[sensores[0].selectedIndex].value;	
		 possensores=codigosd6.indexOf(s_sensores);
		
			  totalpipssensores=parseInt(possensores)-parseInt(posmecanica);
		
		if(s_sensores===""){
			
			totalpipssensores=0; 
			 
		 }else{			
		
			totalpipssensores;
		 }
		 
	var mineria=document.getElementsByName("val_mineria");
	var s_mineria=mineria[0].options[mineria[0].selectedIndex].value;	
		 posmineria=codigosd6.indexOf(s_mineria);
		
			  totalpipsmineria=parseInt(posmineria)-parseInt(posmecanica);
		
		if(s_mineria===""){
			
			totalpipsmineria=0; 
			 
		 }else{	
		
			totalpipsmineria;
		 }
		 
	var transportes_espaciales=document.getElementsByName("val_transportes_espaciales");
	var s_transportes_espaciales=transportes_espaciales[0].options[transportes_espaciales[0].selectedIndex].value;	
		 postransportes_espaciales=codigosd6.indexOf(s_transportes_espaciales);

		
			  totalpipstransportes_espaciales=parseInt(postransportes_espaciales)-parseInt(posmecanica);
		
		if(s_transportes_espaciales===""){
			
			totalpipstransportes_espaciales=0; 
			 
		 }else{	
		
			totalpipstransportes_espaciales;
		 }
		 
	var pilotar_cazas=document.getElementsByName("val_pilotar_cazas");
	var s_pilotar_cazas=pilotar_cazas[0].options[pilotar_cazas[0].selectedIndex].value;			
		var pospilotar_cazas=codigosd6.indexOf(s_pilotar_cazas);
		
			  totalpipspilotar_cazas=parseInt(pospilotar_cazas)-parseInt(posmecanica);
		
		if(s_pilotar_cazas===""){
			
			totalpipspilotar_cazas=0; 
			 
		 }else{	
		
		
			totalpipspilotar_cazas;
		 }
	var tanque_bacta=document.getElementsByName("val_tanque_bacta");
	var s_tanque_bacta=tanque_bacta[0].options[tanque_bacta[0].selectedIndex].value;			
		var postanque_bacta=codigosd6.indexOf(s_tanque_bacta);
		
			  totalpipstanque_bacta=parseInt(postanque_bacta)-parseInt(posmecanica);
		
		if(s_falsificar===""){
			
			totalpipstanque_bacta=0; 
			 
		 }else{	
		
		
			totalpipstanque_bacta;
         }
         
    //Se calculan los pips de las habilidades añadidas por el usuario.
                    
                
    if (newhabmec1!=""){
                
        for (var i=0;i<valores_dadoNHM.length;i++){
            
            
            s_newhabmec1=valores_dadoNHM[i]; 
            
            postotalNHM=codigosd6.indexOf(s_newhabmec1); 

            

            r_totalNHM.push(postotalNHM);

        } 

        var totalNHM = r_totalNHM.reduce(function(sumaNHM,totalNM){
            return sumaNHM + totalNM;
        }, 0);
    
            
     totalpipsnewhabmec1=parseInt(totalNHM)-parseInt(posconocimientos);
                
    }else {  

    totalpipsnewhabmec1=0;

    }

			 
	 pips_totales_mecanica=parseInt(totalpipsastrogracion)+parseInt(totalpipscabalgar)+parseInt(totalpipsman_repulsores)+parseInt(totalpipsartilleria_naval)+parseInt(totalpipsescudos_navales)+parseInt(totalpipsescudos_caza)+parseInt(totalpipsconducir)+parseInt(totalpipscomunicaciones)+parseInt(totalpipssensores)+parseInt(totalpipsmineria)+parseInt(totalpipstransportes_espaciales)+parseInt(totalpipspilotar_cazas)+parseInt(totalpipstanque_bacta)+parseInt(totalpipsnewhabmec1);
	
	
	if(parseInt(pips_totales_mecanica)<0){
		parseInt(pips_totales_mecanica)*(-1);
	}else{
		parseInt(pips_totales_mecanica);	
		
		
    }
    
    //PERCEPCIÓN

    var percepcion=document.getElementsByName("val_percepcion");
		var s_percepcion=percepcion[0].options[percepcion[0].selectedIndex].value;	
		var pospercepcion=codigosd6.indexOf(s_percepcion);
				pospercepcion=parseInt(pospercepcion);
										
		var negociar=document.getElementsByName("val_negociar");
		var s_negociar=negociar[0].options[negociar[0].selectedIndex].value;	
		var posnegociar=codigosd6.indexOf(s_negociar);
		
		 totalpipsnegociar=parseInt(posnegociar)-parseInt(pospercepcion);
		
		if (s_negociar===""){
			totalpipsnegociar=0;
			
		}else{
			totalpipsnegociar;
		}
		 		
	var mando=document.getElementsByName("val_mando");
	var s_mando=mando[0].options[mando[0].selectedIndex].value;	
		var posmando=codigosd6.indexOf(s_mando);
		
		   totalpipsmando=parseInt(posmando)-parseInt(pospercepcion);
		  
		  if(s_mando===""){
			 totalpipsmando=0;  
		  }else{
			totalpipsmando;
		  }
		  
	var timar=document.getElementsByName("val_timar");
	var s_timar=timar[0].options[timar[0].selectedIndex].value;	
		var postimar=codigosd6.indexOf(s_timar);
		
		  totalpipstimar=parseInt(postimar)-parseInt(pospercepcion);
		 if(s_timar===""){
		 	totalpipstimar=0;
		 }else{
			totalpipstimar;
		 }
		 
	var jugar=document.getElementsByName("val_jugar");
	var s_jugar=jugar[0].options[jugar[0].selectedIndex].value;	
		var posjugar=codigosd6.indexOf(s_jugar);
		
		  totalpipsjugar=parseInt(posjugar)-parseInt(pospercepcion);
		 
		 if(s_jugar===""){
			
			totalpipsjugar=0; 
			 
		 }else{
		 	totalpipsjugar;	 
		 }
		 
	var esconderse_furtivo=document.getElementsByName("val_esconderse_furtivo");
	var s_esconderse_furtivo=esconderse_furtivo[0].options[esconderse_furtivo[0].selectedIndex].value;		
		var posesconderse_furtivo=codigosd6.indexOf(s_esconderse_furtivo);
		
			  totalpipsesconderse_furtivo=parseInt(posesconderse_furtivo)-parseInt(pospercepcion);
		
		if(s_esconderse_furtivo===""){
			
			totalpipsesconderse_furtivo=0; 
			 
		 }else{
		
			totalpipsesconderse_furtivo;
		 }
	
	var buscar=document.getElementsByName("val_buscar");
	var s_buscar=buscar[0].options[buscar[0].selectedIndex].value;	
		var posbuscar=codigosd6.indexOf(s_buscar);
		
			  totalpipsbuscar=parseInt(posbuscar)-parseInt(pospercepcion);
		
		if(s_buscar===""){
			
			totalpipsbuscar=0; 
			 
		 }else{
			
			totalpipsbuscar;
		
		 }
		 
	var persuasion=document.getElementsByName("val_persuasion");
	var s_persuasion=persuasion[0].options[persuasion[0].selectedIndex].value;	
		var pospersuasion=codigosd6.indexOf(s_persuasion);
		
			  totalpipspersuasion=parseInt(pospersuasion)-parseInt(pospercepcion);
	
		if(s_persuasion===""){
			
			totalpipspersuasion=0; 
			 
		 }else{
			
			totalpipspersuasion;
		 }
		 
	var ocultar=document.getElementsByName("val_ocultar");
	var s_ocultar=ocultar[0].options[ocultar[0].selectedIndex].value;	
		var posocultar=codigosd6.indexOf(s_ocultar);
		
			  totalpipsocultar=parseInt(posocultar)-parseInt(pospercepcion);
			
		if(s_ocultar===""){
			
			totalpipsocultar=0; 
			 
		 }else{	
		
			totalpipsocultar;
					
		 }
		 
	var rastrear=document.getElementsByName("val_rastrear");
	var s_rastrear=rastrear[0].options[rastrear[0].selectedIndex].value;	
		var posrastrear=codigosd6.indexOf(s_rastrear);
		
			  totalpipsrastrear=parseInt(posrastrear)-parseInt(pospercepcion);
		
		if(s_rastrear===""){
			
			totalpipsrastrear=0; 
			 
		 }else{			
		
			totalpipsrastrear;
		 }
		 
	var diagnosticar=document.getElementsByName("val_diagnosticar");
	var s_diagnosticar=diagnosticar[0].options[diagnosticar[0].selectedIndex].value;	
		var posdiagnosticar=codigosd6.indexOf(s_diagnosticar);
		
			  totalpipsdiagnosticar=parseInt(posdiagnosticar)-parseInt(pospercepcion);
		
		if(s_diagnosticar===""){
			
			totalpipsdiagnosticar=0; 
			 
		 }else{	
		
			totalpipsdiagnosticar;
		 }
		 
	var investigar=document.getElementsByName("val_investigar");
	var s_investigar=investigar[0].options[investigar[0].selectedIndex].value;	
		var posinvestigar=codigosd6.indexOf(s_investigar);
		
			  totalpipsinvestigar=parseInt(posinvestigar)-parseInt(pospercepcion);
		
		if(s_investigar===""){
			
			totalpipsinvestigar=0; 
			 
		 }else{	
		
			totalpipsinvestigar;
		 }
		 
	var falsificar=document.getElementsByName("val_falsificar");
	var s_falsificar=falsificar[0].options[falsificar[0].selectedIndex].value;			
		var posfalsificar=codigosd6.indexOf(s_falsificar);
		
			  totalpipsfalsificar=parseInt(posfalsificar)-parseInt(pospercepcion);
		
		if(s_falsificar===""){
			
			totalpipsfalsificar=0; 
			 
		 }else{	
		
		
			totalpipsfalsificar;
         }
         
    //Se calculan los pips de las habilidades añadidas por el usuario.
                    
                
    if (newhabper1!=""){
                
        for (var i=0;i<valores_dadoNHP.length;i++){
            
            
            s_newhabper1=valores_dadoNHP[i]; 
            
            postotalNHP=codigosd6.indexOf(s_newhabper1); 

            

            r_totalNHP.push(postotalNHP);

        } 

        var totalNHP = r_totalNHP.reduce(function(sumaNHP,totalNP){
            return sumaNHP + totalNP;
        }, 0);
    
            
     totalpipsnewhabper1=parseInt(totalNHP)-parseInt(posconocimientos);
                
    }else {  

    totalpipsnewhabper1=0;

    }


    		 
	 pips_totales_percepcion=parseInt(totalpipsnegociar)+parseInt(totalpipsmando)+parseInt(totalpipstimar)+parseInt(totalpipsjugar)+parseInt(totalpipsesconderse_furtivo)+parseInt(totalpipsbuscar)+parseInt(totalpipspersuasion)+parseInt(totalpipsocultar)+parseInt(totalpipsrastrear)+parseInt(totalpipsdiagnosticar)+parseInt(totalpipsinvestigar)+parseInt(totalpipsfalsificar)+parseInt(totalpipsnewhabper1);
	
	
	if(parseInt(pips_totales_percepcion)<0){
		parseInt(pips_totales_percepcion)*(-1);
	}else{
		parseInt(pips_totales_percepcion);	
		
		
    }
    
    //FORTALEZA
	
	var fortaleza=document.getElementsByName("val_fortaleza");
    var s_fortaleza=fortaleza[0].options[fortaleza[0].selectedIndex].value;	
    var posfortaleza=codigosd6.indexOf(s_fortaleza);
            posfortaleza=parseInt(posfortaleza);
                                    
    var atacar_sin_armas=document.getElementsByName("val_atacar_sin_armas");
    var s_atacar_sin_armas=atacar_sin_armas[0].options[atacar_sin_armas[0].selectedIndex].value;	
    var posatacar_sin_armas=codigosd6.indexOf(s_atacar_sin_armas);
    
     totalpipsatacar_sin_armas=parseInt(posatacar_sin_armas)-parseInt(posfortaleza);
    
    if (s_atacar_sin_armas===""){
        totalpipsatacar_sin_armas=0;
        
    }else{
        totalpipsatacar_sin_armas;
    }
             
var escalar_saltar=document.getElementsByName("val_escalar_saltar");
var s_escalar_saltar=escalar_saltar[0].options[escalar_saltar[0].selectedIndex].value;	
    var posescalar_saltar=codigosd6.indexOf(s_escalar_saltar);
    
       totalpipsescalar_saltar=parseInt(posescalar_saltar)-parseInt(posfortaleza);
      
      if(s_escalar_saltar===""){
         totalpipsescalar_saltar=0;  
      }else{
        totalpipsescalar_saltar;
      }
      
var levantar=document.getElementsByName("val_levantar");
var s_levantar=levantar[0].options[levantar[0].selectedIndex].value;	
    var poslevantar=codigosd6.indexOf(s_levantar);
    
      totalpipslevantar=parseInt(poslevantar)-parseInt(posfortaleza);
     if(s_levantar===""){
         totalpipslevantar=0;
     }else{
        totalpipslevantar;
     }
     
var vigor=document.getElementsByName("val_vigor");
var s_vigor=vigor[0].options[vigor[0].selectedIndex].value;	
    var posvigor=codigosd6.indexOf(s_vigor);
    
     totalpipsvigor=parseInt(posvigor)-parseInt(posfortaleza);
     
     if(s_vigor===""){
        
        totalpipsvigor=0; 
         
     }else{
         totalpipsvigor;	 
     }
     
var nadar=document.getElementsByName("val_nadar");
var s_nadar=nadar[0].options[nadar[0].selectedIndex].value;		
    var posnadar=codigosd6.indexOf(s_nadar);
    
         totalpipsnadar=parseInt(posnadar)-parseInt(posfortaleza);
    
    if(s_nadar===""){
        
        totalpipsnadar=0; 
         
     }else{
    
        totalpipsnadar;
     }

//Se calculan los pips de las habilidades añadidas por el usuario.
                    
                
if (newhabfor1!=""){
                
    for (var i=0;i<valores_dadoNHF.length;i++){
        
        
        s_newhabfor1=valores_dadoNHF[i]; 
        
        postotalNHF=codigosd6.indexOf(s_newhabfor1); 

        

        r_totalNHF.push(postotalNHF);

    } 

    var totalNHF = r_totalNHF.reduce(function(sumaNHF,totalNF){
        return sumaNHF + totalNF;
    }, 0);

        
 totalpipsnewhabfor1=parseInt(totalNHF)-parseInt(posconocimientos);
            
}else {  

totalpipsnewhabfor1=0;

}

         
pips_totales_fortaleza=parseInt(totalpipsatacar_sin_armas)+parseInt(totalpipsescalar_saltar)+parseInt(totalpipslevantar)+parseInt(totalpipsvigor)+parseInt(totalpipsnadar)+parseInt(totalpipsnewhabfor1);


if(parseInt(pips_totales_fortaleza)<0){
    parseInt(pips_totales_fortaleza)*(-1);
}else{
    parseInt(pips_totales_fortaleza);	
    
    
}


//TÉCNICA
	
var tecnica=document.getElementsByName("val_tecnica");
var s_tecnica=tecnica[0].options[tecnica[0].selectedIndex].value;	
var postecnica=codigosd6.indexOf(s_tecnica);
        postecnica=parseInt(postecnica);
                                
var recomputadores=document.getElementsByName("val_recomputadores");
var s_recomputadores=recomputadores[0].options[recomputadores[0].selectedIndex].value;	
var posrecomputadores=codigosd6.indexOf(s_recomputadores);

 totalpipsrecomputadores=parseInt(posrecomputadores)-parseInt(postecnica);

if (s_recomputadores===""){
    totalpipsrecomputadores=0;
    
}else{
    totalpipsrecomputadores;
}

var demolicion=document.getElementsByName("val_demolicion");
var s_demolicion=demolicion[0].options[demolicion[0].selectedIndex].value;	
var posdemolicion=codigosd6.indexOf(s_demolicion);

 totalpipsdemolicion=parseInt(posdemolicion)-parseInt(postecnica);

if (s_demolicion===""){
    totalpipsdemolicion=0;
    
}else{
    totalpipsdemolicion;
}

var droides=document.getElementsByName("val_droides");
var s_droides=droides[0].options[droides[0].selectedIndex].value;	
var posdroides=codigosd6.indexOf(s_droides);

 totalpipsdroides=parseInt(posdroides)-parseInt(postecnica);

if (s_droides===""){
    totalpipsrdroides=0;
    
}else{
    totalpipsdroides;
}

var medicina=document.getElementsByName("val_medicina");
var s_medicina=medicina[0].options[medicina[0].selectedIndex].value;	
var posmedicina=codigosd6.indexOf(s_medicina);

 totalpipsmedicina=parseInt(posmedicina)-parseInt(postecnica);

if (s_medicina===""){
    totalpipsmedicina=0;
    
}else{
    totalpipsmedicina;
}

var rep_repulsores=document.getElementsByName("val_rep_repulsores");
var s_rep_repulsores=rep_repulsores[0].options[rep_repulsores[0].selectedIndex].value;	
var posrep_repulsores=codigosd6.indexOf(s_rep_repulsores);

 totalpipsrep_repulsores=parseInt(posrep_repulsores)-parseInt(postecnica);

if (s_rep_repulsores===""){
    totalpipsrep_repulsores=0;
    
}else{
    totalpipsrep_repulsores;
}

var seguridad=document.getElementsByName("val_seguridad");
var s_seguridad=seguridad[0].options[seguridad[0].selectedIndex].value;	
var posseguridad=codigosd6.indexOf(s_seguridad);

totalpipsseguridad=parseInt(posseguridad)-parseInt(postecnica);

if (s_seguridad===""){
    totalpipsseguridad=0;
    
}else{
    totalpipsseguridad;
}

var rep_naves_espaciales=document.getElementsByName("val_rep_naves_espaciales");
var s_rep_naves_espaciales=rep_naves_espaciales[0].options[rep_naves_espaciales[0].selectedIndex].value;	
var posrep_naves_espaciales=codigosd6.indexOf(s_rep_naves_espaciales);

 totalpipsrep_naves_espaciales=parseInt(posrep_naves_espaciales)-parseInt(postecnica);

if (s_rep_naves_espaciales===""){
    totalpipsrep_naves_espaciales=0;
    
}else{
    totalpipsrep_naves_espaciales;
}

var primeros_auxilios=document.getElementsByName("val_primeros_auxilios");
var s_primeros_auxilios=primeros_auxilios[0].options[primeros_auxilios[0].selectedIndex].value;	
var posprimeros_auxilios=codigosd6.indexOf(s_primeros_auxilios);

 totalpipsprimeros_auxilios=parseInt(posprimeros_auxilios)-parseInt(postecnica);

if (s_primeros_auxilios===""){
    totalpipsprimeros_auxilios=0;
    
}else{
    totalpipsprimeros_auxilios;
}

var rep_armamento=document.getElementsByName("val_rep_armamento");
var s_rep_armamento=rep_armamento[0].options[rep_armamento[0].selectedIndex].value;	
var posrep_armamento=codigosd6.indexOf(s_rep_armamento);

 totalpipsrep_armamento=parseInt(posrep_armamento)-parseInt(postecnica);

if (s_rep_armamento===""){
    totalpipsrep_armamento=0;
    
}else{
    totalpipsrep_armamento;
}

var rep_transportes_espaciales=document.getElementsByName("val_rep_transportes_espaciales");
var s_rep_transportes_espaciales=rep_transportes_espaciales[0].options[rep_transportes_espaciales[0].selectedIndex].value;	
var posrep_transportes_espaciales=codigosd6.indexOf(s_rep_transportes_espaciales);

 totalpipsrep_transportes_espaciales=parseInt(posrep_transportes_espaciales)-parseInt(postecnica);

if (s_rep_transportes_espaciales===""){
    totalpipsrep_transportes_espaciales=0;
    
}else{
    totalpipsrep_transportes_espaciales;
}

var computadores=document.getElementsByName("val_computadores");
var s_computadores=computadores[0].options[computadores[0].selectedIndex].value;	
var poscomputadores=codigosd6.indexOf(s_computadores);

 totalpipscomputadores=parseInt(poscomputadores)-parseInt(postecnica);

if (s_computadores===""){
    totalpipscomputadores=0;
    
}else{
    totalpipscomputadores;
}

var rep_caza_espacial=document.getElementsByName("val_rep_caza_espacial");
var s_rep_caza_espacial=rep_caza_espacial[0].options[rep_caza_espacial[0].selectedIndex].value;	
var posrep_caza_espacial=codigosd6.indexOf(s_rep_caza_espacial);

 totalpipsrep_caza_espacial=parseInt(posrep_caza_espacial)-parseInt(postecnica);

if (s_rep_caza_espacial===""){
    totalpipsrep_caza_espacial=0;
    
}else{
    totalpipsrep_caza_espacial;
}

var rep_arm_cazas=document.getElementsByName("val_rep_arm_cazas");
var s_rep_arm_cazas=rep_arm_cazas[0].options[rep_arm_cazas[0].selectedIndex].value;	
var posrep_arm_cazas=codigosd6.indexOf(s_rep_arm_cazas);

 totalpipsrep_arm_cazas=parseInt(posrep_arm_cazas)-parseInt(postecnica);

if (s_rep_arm_cazas===""){
    totalpipsrep_arm_cazas=0;
    
}else{
    totalpipsrep_arm_cazas;
}

var rep_blasters=document.getElementsByName("val_rep_blasters");
var s_rep_blasters=rep_blasters[0].options[rep_blasters[0].selectedIndex].value;	
var posrep_blasters=codigosd6.indexOf(s_rep_blasters);

 totalpipsrep_blasters=parseInt(posrep_blasters)-parseInt(postecnica);

if (s_rep_blasters===""){
    totalpipsrep_blasters=0;
    
}else{
    totalpipsrep_blasters;
}	

//Se calculan los pips de las habilidades añadidas por el usuario.
                    
                
if (newhabtec1!=""){
                
    for (var i=0;i<valores_dadoNHT.length;i++){
        
        
        s_newhabtec1=valores_dadoNHT[i]; 
        
        postotalNHT=codigosd6.indexOf(s_newhabtec1); 

        

        r_totalNHT.push(postotalNHT);

    } 

    var totalNHT = r_totalNHT.reduce(function(sumaNHT,totalNT){
        return sumaNHT + totalNT;
    }, 0);

        
totalpipsnewhabtec1=parseInt(totalNHT)-parseInt(posconocimientos);
            
}else {  

totalpipsnewhabtec1=0;

}

     
 pips_totales_tecnica=parseInt(totalpipsrecomputadores)+parseInt(totalpipsdemolicion)+parseInt(totalpipsdroides)+parseInt(totalpipsmedicina)+parseInt(totalpipsrep_repulsores)+parseInt(totalpipsseguridad)+parseInt(totalpipsprimeros_auxilios)+parseInt(totalpipsrep_armamento)+parseInt(totalpipsrep_transportes_espaciales)+parseInt(totalpipscomputadores)+parseInt(totalpipsrep_caza_espacial)+parseInt(totalpipsrep_arm_cazas)+parseInt(totalpipsrep_blasters)+parseInt(totalpipsnewhabtec1);


if(parseInt(pips_totales_tecnica)<0){
parseInt(pips_totales_tecnica)*(-1);
}else{
parseInt(pips_totales_tecnica);	


}


//PODERES DE LA FUERZA
	

	
if (poderes_fuerza=""){	
        poderes_fuerza=0;
}else{
poderes_fuerza="1d"		
var controlar=document.getElementsByName("val_controlar");
var s_controlar=controlar[0].options[controlar[0].selectedIndex].value;			
    var poscontrolar=codigosd6.indexOf(s_controlar);
    
          totalpipscontrolar=parseInt(poscontrolar)-parseInt(poderes_fuerza);
    
    if(s_controlar===""){
        
        totalpipscontrolar=0; 
         
     }else{	
    
    
        totalpipscontrolar;
     }
     
var sentir=document.getElementsByName("val_sentir");
var s_sentir=sentir[0].options[sentir[0].selectedIndex].value;			
    var possentir=codigosd6.indexOf(s_sentir);
    
          totalpipssentir=parseInt(possentir)-parseInt(poderes_fuerza);
    
    if(s_sentir===""){
        
        totalpipssentir=0; 
         
     }else{	
    
    
        totalpipssentir;
     }
     
var alterar=document.getElementsByName("val_alterar");
var s_alterar=alterar[0].options[alterar[0].selectedIndex].value;			
    var posalterar=codigosd6.indexOf(s_alterar);
    
          totalpipsalterar=parseInt(posalterar)-parseInt(poderes_fuerza);
    
    if(s_alterar===""){
        
        totalpipsalterar=0; 
         
     }else{	
    
    
        totalpipsalterar;
     }
}
        
var pips_totales_poderes_fuerza;

if (poderes_fuerza=0){
    
    pips_totales_poderes_fuerza=0;
    
}else {
     pips_totales_poderes_fuerza=parseInt(totalpipscontrolar)+parseInt(totalpipssentir)+parseInt(totalpipsalterar);		

if(parseInt(pips_totales_poderes_fuerza)<0){
    parseInt(pips_totales_poderes_fuerza)*(-1);
}else{
    parseInt(pips_totales_poderes_fuerza);	
}
    
}

total_nivel=parseInt(pips_totales_destreza)+parseInt(pips_totales_percepcion)+parseInt(pips_totales_conocimientos)+parseInt(pips_totales_fortaleza)+parseInt(pips_totales_tecnica)+parseInt(pips_totales_mecanica)+parseInt(pips_totales_poderes_fuerza);

parseInt(total_nivel);

//Puntos de personaje:

 puntos_de_personaje=document.getElementById("puntos_de_personaje_d6").value;



//Puntos del Lado Luminoso:
 puntos_lado_luminoso=document.getElementById("puntos_luz_d6").value;


document.getElementById("puntos_luz").textContent=puntos_lado_luminoso;

//Puntos del Lado Oscuro:
 puntos_lado_oscuro=document.getElementById("puntos_lado_oscuro_d6").value;

document.getElementById("puntos_lado_oscuro").textContent=puntos_lado_oscuro;


//Créditos:

creditosd6=document.getElementById("creditosd6").value;
document.getElementById("creditos").textContent=creditosd6;

//Idiomas:

 idiomas=[];


//Equipo
equipod6=document.getElementById("equipoD6").value;

document.getElementById("equipoD20").textContent=equipod6;

armasd6=document.getElementById("armas").value;

document.getElementById("armas_D20").textContent=armasd6;

armadurasd6=document.getElementById("armaduras").value;
document.getElementById("armaduras_D20").textContent=armadurasd6;

utilesd6=document.getElementById("utiles").value;
document.getElementById("utiles_D20").textContent=utilesd6;

//Cálculo de nivel


		if (total_nivel<=41 || total_nivel==0 || total_nivel<0){
			
				nivelpj=1,rango_nivel_min=2,rango_nivel_max=4;
			
				document.getElementById("val_nivel").textContent=nivelpj;

				document.getElementById("rango_nivel_min").textContent=rango_nivel_min;
				document.getElementById("rango_nivel_max").textContent=rango_nivel_max;
				document.getElementById("rango_fuerza_min").textContent=2;
				document.getElementById("rango_fuerza_max").textContent=4;
				document.getElementById("px").textContent=0;
				
				
		}
			else if (total_nivel=42 || total_nivel<=62){
				nivelpj=2,rango_nivel_min=2.5,rango_nivel_max=5;

				document.getElementById("val_nivel").textContent=2;
				document.getElementById("rango_nivel_min").textContent=2.5;
				document.getElementById("rango_nivel_max").textContent=5;
				document.getElementById("rango_fuerza_min").textContent=2.5;
				document.getElementById("rango_fuerza_max").textContent=5;
				document.getElementById("px").textContent=1000;
				
		}
			else if (total_nivel=63 || total_nivel<=83){
				nivelpj=3,rango_nivel_min=3,rango_nivel_max=6;
				document.getElementById("val_nivel").innerHTML=3;
				document.getElementById("rango_nivel_min").textContent=3;
				document.getElementById("rango_nivel_max").textContent=6;
				document.getElementById("rango_fuerza_min").textContent=3;
				document.getElementById("rango_fuerza_max").textContent=6;
				document.getElementById("px").textContent=3000;
				
		}
			else if (total_nivel=84 || total_nivel<=104){
				nivelpj=4,rango_nivel_min=3.5,rango_nivel_max=7;
				document.getElementById("val_nivel").innerHTML=4;
				document.getElementById("rango_nivel_min").textContent=3.5;
				document.getElementById("rango_nivel_max").textContent=7;
				document.getElementById("rango_fuerza_min").textContent=3.5;
				document.getElementById("rango_fuerza_max").textContent=7;
				document.getElementById("px").textContent=6000;
				
		}
			else if (total_nivel=105 || total_nivel<=125){
				nivelpj=5,rango_nivel_min=4,rango_nivel_max=8;
				document.getElementById("val_nivel").innerHTML=5;
				document.getElementById("rango_nivel_min").textContent=4;
				document.getElementById("rango_nivel_max").textContent=8;
				document.getElementById("rango_fuerza_min").textContent=4;
				document.getElementById("rango_fuerza_max").textContent=8;
				document.getElementById("px").textContent=10000;
				
		}
			else if (total_nivel=126 || total_nivel<=146){
				nivelpj=6,rango_nivel_min=4.5,rango_nivel_max=9;
				document.getElementById("val_nivel").innerHTML=6;
				document.getElementById("rango_nivel_min").textContent=4.5;
				document.getElementById("rango_nivel_max").textContent=9;
				document.getElementById("rango_fuerza_min").textContent=4.5;
				document.getElementById("rango_fuerza_max").textContent=9;
				document.getElementById("px").textContent=15000;
				
		}
			else if (total_nivel=147 || total_nivel<=167){
				nivelpj=7,rango_nivel_min=5,rango_nivel_max=10;
				document.getElementById("val_nivel").innerHTML=7;
				document.getElementById("rango_nivel_min").textContent=5;
				document.getElementById("rango_nivel_max").textContent=10;
				document.getElementById("rango_fuerza_min").textContent=5;
				document.getElementById("rango_fuerza_max").textContent=10;
				document.getElementById("px").textContent=21000;
				
		}
			else if (total_nivel=168 || total_nivel<=188){
				nivelpj=8,rango_nivel_min=5.5,rango_nivel_max=11;
				document.getElementById("val_nivel").innerHTML=8;
				document.getElementById("rango_nivel_min").textContent=5.5;
				document.getElementById("rango_nivel_max").textContent=11;
				document.getElementById("rango_fuerza_min").textContent=5.5;
				document.getElementById("rango_fuerza_max").textContent=11;
				document.getElementById("px").textContent=28000;
				
				
		}
			else if (total_nivel=189 || total_nivel<=209){
				nivelpj=9,rango_nivel_min=6,rango_nivel_max=12;
				document.getElementById("val_nivel").innerHTML=9;
				document.getElementById("rango_nivel_min").textContent=6;
				document.getElementById("rango_nivel_max").textContent=12;
				document.getElementById("rango_fuerza_min").textContent=6;
				document.getElementById("rango_fuerza_max").textContent=12;
				document.getElementById("px").textContent=36000;
				
		}
			else if (total_nivel=210 || total_nivel<=230){
				nivelpj=10,rango_nivel_min=6.5,rango_nivel_max=13;
				document.getElementById("val_nivel").innerHTML=10;
				document.getElementById("rango_nivel_min").textContent=6.5;
				document.getElementById("rango_nivel_max").textContent=13;
				document.getElementById("rango_fuerza_min").textContent=6.5;
				document.getElementById("rango_fuerza_max").textContent=13;
				document.getElementById("px").textContent=45000;
				
		}
			else if (total_nivel=231 || total_nivel<=251){
				nivelpj=11,rango_nivel_min=7,rango_nivel_max=14;
				document.getElementById("val_nivel").innerHTML=11;
				document.getElementById("rango_nivel_min").textContent=7;
				document.getElementById("rango_nivel_max").textContent=14;
				document.getElementById("rango_fuerza_min").textContent=7;
				document.getElementById("rango_fuerza_max").textContent=14;
				document.getElementById("px").textContent=55000;
				
		}
			else if (total_nivel=252 || total_nivel<=272){
				nivelpj=12,rango_nivel_min=7.5,rango_nivel_max=15;
				document.getElementById("val_nivel").innerHTML=12;
				document.getElementById("rango_nivel_min").textContent=7.5;
				document.getElementById("rango_nivel_max").textContent=15;
				document.getElementById("rango_fuerza_min").textContent=7.5;
				document.getElementById("rango_fuerza_max").textContent=15;
				document.getElementById("px").textContent=66000;
				
		}
			else if (total_nivel=273 || total_nivel<=293){
				nivelpj=13,rango_nivel_min=8,rango_nivel_max=16;
				document.getElementById("val_nivel").innerHTML=13;
				document.getElementById("rango_nivel_min").textContent=8;
				document.getElementById("rango_nivel_max").textContent=16;
				document.getElementById("rango_fuerza_min").textContent=8;
				document.getElementById("rango_fuerza_max").textContent=16;
				document.getElementById("px").textContent=78000;
				
		}
			else if (total_nivel=294 || total_nivel<=314){
				nivelpj=14,rango_nivel_min=8.5,rango_nivel_max=17;
				document.getElementById("val_nivel").innerHTML=14;
				document.getElementById("rango_nivel_min").textContent=8.5;
				document.getElementById("rango_nivel_max").textContent=17;
				document.getElementById("rango_fuerza_min").textContent=8.5;
				document.getElementById("rango_fuerza_max").textContent=17;
				document.getElementById("px").textContent=91000;
				
		}
			else if (total_nivel=315 || total_nivel<=335){
				nivelpj=15,rango_nivel_min=9,rango_nivel_max=18;
				document.getElementById("val_nivel").innerHTML=15;
				document.getElementById("rango_nivel_min").textContent=9;
				document.getElementById("rango_nivel_max").textContent=18;
				document.getElementById("rango_fuerza_min").textContent=9;
				document.getElementById("rango_fuerza_max").textContent=18;
				document.getElementById("px").textContent=105000;
				
		}
			else if (total_nivel=336 || total_nivel<=356){
				nivelpj=16,rango_nivel_min=9.5,rango_nivel_max=19;
				document.getElementById("val_nivel").innerHTML=16;
				document.getElementById("rango_nivel_min").textContent=9.5;
				document.getElementById("rango_nivel_max").textContent=19;
				document.getElementById("rango_fuerza_min").textContent=9.5;
				document.getElementById("rango_fuerza_max").textContent=19;
				document.getElementById("px").textContent=120000;
				
				
		}
			else if (total_nivel=357 || total_nivel<=377){
				nivelpj=17,rango_nivel_min=10,rango_nivel_max=20;
				document.getElementById("val_nivel").innerHTML=17;
				document.getElementById("rango_nivel_min").textContent=10;
				document.getElementById("rango_nivel_max").textContent=20;
				document.getElementById("rango_fuerza_min").textContent=10;
				document.getElementById("rango_fuerza_max").textContent=20;
				document.getElementById("px").textContent=136000;
				
		}
			else if (total_nivel=378 || total_nivel<=398){
				nivelpj=18,rango_nivel_min=10.5,rango_nivel_max=21;
				document.getElementById("val_nivel").innerHTML=18;
				document.getElementById("rango_nivel_min").textContent=10.5;
				document.getElementById("rango_nivel_max").textContent=21;
				document.getElementById("rango_fuerza_min").textContent=10.5;
				document.getElementById("rango_fuerza_max").textContent=21;
				document.getElementById("px").textContent=153000;
				
		}
			else if (total_nivel=399 || total_nivel<=419){
				nivelpj=19,rango_nivel_min=11,rango_nivel_max=22;
				document.getElementById("val_nivel").innerHTML=19;
				document.getElementById("rango_nivel_min").textContent=11;
				document.getElementById("rango_nivel_max").textContent=22;
				document.getElementById("rango_fuerza_min").textContent=11;
				document.getElementById("rango_fuerza_max").textContent=22;
				document.getElementById("px").textContent=171000;
				
		}
			else if (total_nivel=420){
				nivelpj=20,rango_nivel_min=11.5,rango_nivel_max=23;
				document.getElementById("val_nivel").innerHTML=20;
				document.getElementById("rango_nivel_min").textContent=11.5;
				document.getElementById("rango_nivel_max").textContent=23;
				document.getElementById("rango_fuerza_min").textContent=11.5;
				document.getElementById("rango_fuerza_max").textContent=23;
				document.getElementById("px").textContent=190000;
				
		}
			else if (total_nivel>420){
				
				document.getElementById("val_nivel").innerHTML="¡Esta ficha es de nivel épico!";
				
										
		}else{
			document.getElementById("val_nivel").innerHTML="Los Atributos no deben estar vacíos";
		
	}

    


//Conversión a características WEDG
//Correspondencia entre atributos	
caracteristicasD6=["1d","1d+1","1d+2","2d","2d+1","2d+2","3d","3d+1","3d+2","4d","4d+1","4d+2","5d","5d+1","5d+2"];
//Vigor
 dadovig=document.getElementsByName("val_fortaleza");
	 s_dadovig=dadovig[0].options[dadovig[0].selectedIndex].value;
	 
	
//DEStreza
 dadodes=document.getElementsByName("val_destreza");
	 s_dadodes=dadodes[0].options[dadodes[0].selectedIndex].value;
	 

//CONstitución
 dadocons=document.getElementsByName("val_fortaleza");
	 s_dadocons=dadocons[0].options[dadocons[0].selectedIndex].value;
	 
	 
//Valores para Int, Sab y Car.
 dadotec=document.getElementsByName("val_tecnica");
	 s_dadotec=dadotec[0].options[dadotec[0].selectedIndex].value;
var dadoper=document.getElementsByName("val_percepcion");
	 s_dadoper=dadoper[0].options[dadoper[0].selectedIndex].value;
 dadocon=document.getElementsByName("val_conocimientos");
	 s_dadocon=dadocon[0].options[dadocon[0].selectedIndex].value;

var dadoint;
	
	
var dadosab;
	
	
var dadocar;
	

//calculo de inteligencia, sabiduria y carisma	
	//separo los dados de conocimientos
    var s_dadocon1=s_dadocon.split("d",1);
		parseInt(s_dadocon1);
	var s_dadocon2=s_dadocon.slice(s_dadocon.length-1);
	if (s_dadocon2=="d"){
		
		s_dadocon2=0;
		
		
	}else {
		parseInt(s_dadocon2);
		
	}
	//separo los dados de técnica
	var s_dadotec1=s_dadotec.split("d",1);
		parseInt(s_dadotec1);
	var s_dadotec2=s_dadotec.slice(s_dadotec.length-1);
	
	if (s_dadotec2=="d"){
		
		s_dadotec2=0;
	
	}else{
		parseInt(s_dadotec2);
		
	}
	//sumo los dados y los divido para Inteligencia
	var sumaDado1Int=Math.round((parseInt(s_dadocon1)+parseInt(s_dadotec1))/2);
	var sumaDado2Int=Math.round((parseInt(s_dadocon2)+parseInt(s_dadotec2))/2);
	totalDadoInt;
	if (sumaDado2Int==0){
		totalDadoInt=sumaDado1Int.toString()+"d";
	}else{
		totalDadoInt=sumaDado1Int.toString()+"d+"+sumaDado2Int.toString();
	}
	
		dadoint=totalDadoInt;
		dadoint=caracteristicasD6.indexOf(dadoint);
		
		
	
	//separo los dados de percepcion
	var s_dadoper1=s_dadoper.split("d",1);
		parseInt(s_dadoper1);
	var s_dadoper2=s_dadoper.slice(s_dadoper.length-1);
	
	if (s_dadoper2=="d"){
		
		s_dadoper2=0;
	
	}else{
		parseInt(s_dadoper2);
		
	}
		
	//sumo los dados y los divido para SABiduría
	var sumaDado1Sab=Math.round((parseInt(s_dadoper1)+parseInt(s_dadotec1))/2);
	var sumaDado2Sab=Math.round((parseInt(s_dadoper2)+parseInt(s_dadotec2))/2);
    totalDadoSab;
	if (sumaDado2Sab==0){
		totalDadoSab=sumaDado1Sab.toString()+"d";
	}else{
		totalDadoSab=sumaDado1Sab.toString()+"d+"+sumaDado2Sab.toString();
	}
	
		dadosab=totalDadoSab;
		dadosab=caracteristicasD6.indexOf(dadosab);
		
	//Saco el valor para la caracteristica de CARisma.
	
	var sumaDado1Car=Math.round((parseInt(s_dadoper1)+parseInt(s_dadoper1)+parseInt(s_dadocon1))/3);
	var sumaDado2Car=Math.round((parseInt(s_dadoper2)+parseInt(s_dadoper2)+parseInt(s_dadocon2))/3);
	totalDadoCar;
	if(sumaDado2Car==0){
		totalDadoCar=sumaDado1Car.toString()+"d";
	}else{
		totalDadoCar=sumaDado1Car.toString()+"d+"+sumaDado2Car.toString();
	}
		dadocar=totalDadoCar;
		dadocar=caracteristicasD6.indexOf(dadocar);	

	
	modificadores_atributo();
	AlturayPeso();



	//Asignación de modificadores según la raza.
	razas();


	calculoPuntosCaracteristicas ();
		


	blindajes();
	
	caracteristicas_vitales(calcularClases,clase);
	
	dotes(calcularClases,clase,nivelpj);
	// calcularRangos (nivelpj, rango_nivel_min, rango_nivel_max, rango_fuerza_min, rango_fuerza_max,totalpipsastrogracion,totalpipscabalgar,totalpipsvaciar_bolsillos,totalpipsrazas_alien,totalpipsburocracia,totalpipsculturas,
	// 	totalpipslenguas,totalpipsbajos_fondos,totalpipssupervivencia,totalpipstecnologia,totalpipstasar,totalpipsadministracion,totalpipsintimidar,totalpipsinterrogatorio,totalpipsman_repulsores,totalpipsconducir,totalpipscomunicaciones,
	// 	totalpipssensores,totalpipstanque_bacta,totalpipsnegociar,totalpipstimar,totalpipsjugar,totalpipsesconderse_furtivo,totalpipsbuscar,totalpipspersuasion,totalpipsdiagnosticar,totalpipsinvestigar,totalpipsfalsificar,totalpipsescalar_saltar,
	// 	totalpipsnadar,totalpipsrecomputadores,totalpipsdemolicion,totalpipsdroides,totalpipsmedicina,totalpipsrep_repulsores,totalpipsseguridad,totalpipsrep_naves_espaciales,totalpipsprimeros_auxilios,totalpipsrep_armamento,totalpipsrep_transportes_espaciales,
	// 	totalpipscomputadores,totalpipsrep_armamento,totalpipsrep_transportes_espaciales,totalpipsrep_caza_espacial,totalpipsrep_blasters,totalpipsrep_arm_cazas);
	if($("#d20closed").attr("class")==="container bd20_c"){
		$("#d20closed").removeClass("container bd20c").addClass("container bd20_op");
	}

	


}