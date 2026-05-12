
razapj=document.getElementById("especie_pj");

function raza_personaje() {
	
switch (razapj){

case "humano":
	vigor_modificado,destreza_modificada,constitucion_modificada,inteligencia_modificada,carisma_modificada,sabiduria_modificada;
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada,s_dadocons=constitucion_modificada,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada;
break;
	
case "bothan":
	s_dadodes=destreza_modificada+modrazadestreza;
	s_dadocons=constitucion_modificada+modrazaconstitucion;
	s_dadovig=vigor_modificado,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada;
	
break;
//cereano,duros,ewok,gamorreano,gungan,ithoriano,keldor,moncalamari,quarren,rodiano,sullustano,trandoshano,twilek,wookie,zabrak,jarrel,saurton,yarkorano,arcona,sludir,yuzzem,chadrafan,aqualish,chiss,guudrian,turazza,defel

case "cereano":
 totalDadoInt=inteligencia_modificada+modrazainteligencia;
 totalDadoSab=sabiduria_modificada+modrazasabiduria;
 s_dadodes=destreza_modificada+modrazadestreza;

break;

case "duros":
totalDadoInt=inteligencia_modificada+modrazainteligencia,s_dadodes=destreza_modificada+modrazadestreza,s_dadovig=vigor_modificado+modrazavigor,s_dadocons=constitucion_modificada+modrazaconstitucion;
totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada;
break;

case "ewok":
 s_dadodes=destreza_modificada+modrazadestreza,s_dadovig=vigor_modificado+modrazavigor;
s_dadocons=constitucion_modificada,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada;

break;

case "gamorreano":
s_dadovig=vigor_modificado+modrazavigor,s_dadodes=destreza_modificada+modrazadestreza,s_dadocons=constitucion_modificada,totalDadoInt=inteligencia_modificada+modrazainteligencia,totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada;
break;

case "gungan":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada,s_dadocons=constitucion_modificada+modrazaconstitucion,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada;
break;
	
case "ithoriano":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada+modrazadestreza,s_dadocons=constitucion_modificada,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada+modrazacarisma;

break;
case "keldor":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada+modrazadestreza,s_dadocons=constitucion_modificada+modrazaconstitucion,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada;

break;
case "moncal":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada,s_dadocons=constitucion_modificada+modrazaconstitucion,totalDadoInt=inteligencia_modificada+modrazainteligencia,totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada;

//quarren,rodiano,sullustano,trandoshano,twilek,wookie,zabrak,jarrel,saurton,yarkorano,arcona,sludir,yuzzem,chadrafan,aqualish,chiss,guudrian,turazza,defel
break;
case "quarren":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada,s_dadocons=constitucion_modificada+modrazaconstitucion,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada+modrazacarisma;

break;
case "rodiano":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada+modrazadestreza,s_dadocons=constitucion_modificada,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada;

break;
case "sullustano":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada+modrazadestreza,s_dadocons=constitucion_modificada+modrazaconstitucion,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada;

break;
case "trandoshano":
	s_dadovig=vigor_modificado+modrazavigor,s_dadodes=destreza_modificada+modrazadestreza,s_dadocons=constitucion_modificada,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada;

break;
case "twilek":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada,s_dadocons=constitucion_modificada,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada+modrazacarisma;
break;
case "wookie":
	s_dadovig=vigor_modificado+modrazavigor,s_dadodes=destreza_modificada+modrazadestreza,s_dadocons=constitucion_modificada,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada+modrazacarisma;

break;
case "zabrak":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada,s_dadocons=constitucion_modificada,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada;
break;
case "jarrel":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada,s_dadocons=constitucion_modificada+modrazaconstitucion,totalDadoInt=inteligencia_modificada+modrazainteligencia,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada;
break;
case "saurton":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada+modrazadestreza,s_dadocons=constitucion_modificada,totalDadoInt=inteligencia_modificada+modrazainteligencia,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada;

break;
case "yarkorano":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada+modrazadestreza,s_dadocons=constitucion_modificada,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada+modrazacarisma;

break;
case "arcona":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada,s_dadocons=constitucion_modificada+modrazaconstitucion,totalDadoInt=inteligencia_modificada+modrazainteligencia,totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada+modrazacarisma;

break;
case "sludir":
	s_dadovig=vigor_modificado+modrazavigor,s_dadodes=destreza_modificada,s_dadocons=constitucion_modificada+modrazaconstitucion,totalDadoInt=inteligencia_modificada+modrazainteligencia,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada+modrazacarisma;

break;
//yuzzem,chadrafan,aqualish,wroonia,guudrian,turazza,defel
case "yuzzem":
	s_dadovig=vigor_modificado+modrazavigor,s_dadodes=destreza_modificada,s_dadocons=constitucion_modificada,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada+modrazacarisma;

break;
case "chadrafan":
	s_dadovig=vigor_modificado+modrazavigor,s_dadodes=destreza_modificada+modrazavigor,s_dadocons=constitucion_modificada,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada+modrazacarisma;
break;
case "aqualish":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada,s_dadocons=constitucion_modificada+modrazaconstitucion,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada+modrazasabiduria,totalDadoCar=carisma_modificada+modrazacarisma;
break;
case "wroonia":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada+modrazadestreza,s_dadocons=constitucion_modificada+modrazaconstitucion,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada;

break;
case "guudrian":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada,s_dadocons=constitucion_modificada+modrazaconstitucion,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada+modrazacarisma;

break;
case "turazza":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada+modrazadestreza,s_dadocons=constitucion_modificada+modrazaconstitucion,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada;

break;
case "defel":
	s_dadovig=vigor_modificado,s_dadodes=destreza_modificada+modrazadestreza,s_dadocons=constitucion_modificada+modrazaconstitucion,totalDadoInt=inteligencia_modificada,totalDadoSab=sabiduria_modificada,totalDadoCar=carisma_modificada;
break;
}

}

