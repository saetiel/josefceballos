function blindajes() {
    //Asignación de valores de armadura.

    blindaje=document.getElementById("armaduras").value;
    
    switch (blindaje) {

        case "cascoychalecoprotectores":
        modblindajedefensa=parseInt(-1);
        document.getElementById("armaduras_D20").textContent="Casco y chaleco protectores";
        PenalizacionBlindaje=-1;
        if (document.getElementById("moddes")>5){
            document.getElementById("moddes").textContet=5;
            modclasedestreza=parseInt(5);
        }

        break;
        
        case "monodecombate":
            modblindajedefensa=parseInt(-3);
            document.getElementById("armaduras_D20").textContent="Mono de combate";
            PenalizacionBlindaje=-3;
            if (document.getElementById("moddes")>4){
                document.getElementById("moddes").textContet=4;
                modclasedestreza=parseInt(4);
            }
    
            break;

        case "trajedevueloacolchado":
                modblindajedefensa=parseInt(-3);
                document.getElementById("armaduras_D20").textContent="Mono de combate";
                PenalizacionBlindaje=-3;
                if (document.getElementById("moddes")>4){
                    document.getElementById("moddes").textContet=4;
                    modclasedestreza=parseInt(4);
                }
        
                break;
        
        case "trajedevueloacolchado":
                    modblindajedefensa=parseInt(-2);
                    document.getElementById("armaduras_D20").textContent="Traje de vuelo acolchado";
                    PenalizacionBlindaje=-2;
                    if (document.getElementById("moddes")>4){
                        document.getElementById("moddes").textContet=4;
                        modclasedestreza=parseInt(4);
                    }
            
        break;

        case "blindajeacolchadodecombate":
                    modblindajedefensa=parseInt(-4);
                    document.getElementById("armaduras_D20").textContent="Blindaje acolchado de combate";
                    PenalizacionBlindaje=-4;
                    if (document.getElementById("moddes")>3){
                        document.getElementById("moddes").textContet=3;
                        modclasedestreza=parseInt(3);
                    }
            
        break;

        case "blindajeintermediodecombate":
                    modblindajedefensa=parseInt(-5);
                    document.getElementById("armaduras_D20").textContent="Blindaje intermedio de combate";
                    PenalizacionBlindaje=-5;
                    if (document.getElementById("moddes")>2){
                        document.getElementById("moddes").textContet=2;
                        modclasedestreza=parseInt(2);
                    }
            
        break;

        case "trajedevueloblindado":
                    modblindajedefensa=parseInt(-4);
                    document.getElementById("armaduras_D20").textContent="Traje de vuelo blindado";
                    PenalizacionBlindaje=-4;
                    if (document.getElementById("moddes")>3){
                        document.getElementById("moddes").textContet=3;
                        modclasedestreza=parseInt(3);
                    }
            
        break;

        case "blindajepesadodecombate":
                    modblindajedefensa=parseInt(-7);
                    document.getElementById("armaduras_D20").textContent="Blindaje pesado de combate";
                    PenalizacionBlindaje=-7;
                    if (document.getElementById("moddes")>0){
                        document.getElementById("moddes").textContet=0;
                        modclasedestreza=parseInt(0);
                    }
            
        break;

        case "trajeespacialblindado":
            modblindajedefensa=parseInt(-6);
            document.getElementById("armaduras_D20").textContent="Traje espacial blindado";
            PenalizacionBlindaje=-6;
            if (document.getElementById("moddes")>1){
                document.getElementById("moddes").textContet=1;
                modclasedestreza=parseInt(1);
            }
    
        break;

        case "armazondecombate":
            modblindajedefensa=parseInt(-8);
            document.getElementById("armaduras_D20").textContent="Armazon de combate";
            PenalizacionBlindaje=-8;
            if (document.getElementById("moddes")>0){
                document.getElementById("moddes").textContet=0;
                modclasedestreza=parseInt(0);
            }
    
        break;

        case "blindajedesoldadodeasalto":
            modblindajedefensa=parseInt(-2);
            document.getElementById("armaduras_D20").textContent="Blindaje de soldado de asalto";
            PenalizacionBlindaje=-2;
            if (document.getElementById("moddes")>2){
                document.getElementById("moddes").textContet=2;
                modclasedestreza=parseInt(2);
            }
    
        break;

        case "trajepotenciadocorelliano":
            modblindajedefensa=parseInt(-4);
            document.getElementById("armaduras_D20").textContent="Traje potenciado corelliano";
            PenalizacionBlindaje=-4;
            if (document.getElementById("moddes")>0){
                document.getElementById("moddes").textContet=0;
                modclasedestreza=parseInt(0);
            }
    
        break;
    

    }

   
	
}