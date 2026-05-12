function AlturayPeso() {
edadPj=document.getElementById("edad_pj").value;
alturaPj=document.getElementById("altura_pj").value;

switch (edadPj) {
    case "infante":
        document.getElementById("edad").innerText="Niño";
        modEdadVigor=parseInt(-3);
        modEdadConst=parseInt(-3);
        modEdadDest=parseInt(-1);
        modEdadInt=parseInt(-1);
        modEdadSab=parseInt(-1);
        modEdadCar=parseInt(-1);
        break;

    case "adolescente":
        document.getElementById("edad").innerText="Adolescente";
        modEdadVigor=parseInt(-1);
        modEdadConst=parseInt(-1);
        modEdadDest=parseInt(-1);
        modEdadInt=parseInt(-1);
        modEdadSab=parseInt(-1);
        modEdadCar=parseInt(-1);
        break;

    case "adulto":
        document.getElementById("edad").innerText="Adulto";
        
        break;

    case "medianaEdad":
        document.getElementById("edad").innerText="Mediana Edad";
        modEdadVigor= -1;
        modEdadConst= -1;
        modEdadDest=-1;
        modEdadInt=1;
        modEdadSab=1;
        modEdadCar=1;
        
        break;
    
    case "viejo":
            document.getElementById("edad").innerText="Viejo";
            modEdadVigor= -2;
            modEdadConst= -2;
            modEdadDest= -2;
            modEdadInt=1;
            modEdadSab=1;
            modEdadCar=1;
            
            break;

    case "venerable":
            document.getElementById("edad").innerText="Venerable";
            modEdadVigor= -3;
            modEdadConst= -3;
            modEdadDest= -3;
            modEdadInt=1;
            modEdadSab=1;
            modEdadCar=1;
                
             break;

    }

switch (alturaPj){

    case "little":
        document.getElementById("altura").textContent="Pequeño";
        document.getElementById("cac_raza").innerText="1";
        document.getElementById("cac_raza").innerText="1";
        document.getElementById("bonrazades").innerText="1";
        moddefensaraza=1;
        modAlturaDis=1;
        modAlturaDef=1;
  
    break;

    case "mediano":
        document.getElementById("altura").innerText="Mediano";
        
  
    break;

    case "grande":
        document.getElementById("altura").innerText="Grande";
        document.getElementById("cac_raza").innerText="-1";
        document.getElementById("cac_raza").innerText="-1";
        document.getElementById("bonrazades").innerText="-1";
        moddefensaraza= -1;
        modAlturaDis= -1;
        modAlturaDef= -1;
  
    break;
}
}