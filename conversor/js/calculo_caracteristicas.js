//Conversión a características WEDG
//Correspondencia entre atributos	
 caracteristicasD6=["1d","1d+1","1d+2","2d","2d+1","2d+2","3d","3d+1","3d+2","4d","4d+1","4d+2","5d","5d+1","5d+2"];
//Vigor
 dadovig=document.getElementById("val_fortaleza");
	 s_dadovig=dadovig.options[dadovig.selectedIndex].value;
	
//DEStreza
 dadodes=document.getElementById("val_destreza");
	 s_dadodes=dadodes.options[dadodes.selectedIndex].value;
//CONstitución
 dadocons=document.getElementById("val_fortaleza");
	 s_dadocons=dadocons.options[dadocons.selectedIndex].value;
//Valores para Int, Sab y Car.
 dadotec=document.getElementById("val_tecnica");
	 s_dadotec=dadotec.options[dadotec.selectedIndex].value;
var dadoper=document.getElementById("val_percepcion");
	 s_dadoper=dadoper.options[dadoper.selectedIndex].value;
 dadocon=document.getElementById("val_conocimientos");
	 s_dadocon=dadocon.options[dadocon.selectedIndex].value;

dadoint;
	
	
dadosab;
	
	
dadocar;
	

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
	var totalDadoInt;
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
		
	//sumo los dados y los divido para Sabiduría
	var sumaDado1Sab=Math.round((parseInt(s_dadoper1)+parseInt(s_dadotec1))/2);
	var sumaDado2Sab=Math.round((parseInt(s_dadoper2)+parseInt(s_dadotec2))/2);
	var totalDadoSab;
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
	var totalDadoCar;
	if(sumaDado2Car==0){
		totalDadoCar=sumaDado1Car.toString()+"d";
	}else{
		totalDadoCar=sumaDado1Car.toString()+"d+"+sumaDado2Car.toString();
	}
		dadocar=totalDadoCar;
		dadocar=caracteristicasD6.indexOf(dadocar);	

		console.log(bonclasedefensa);