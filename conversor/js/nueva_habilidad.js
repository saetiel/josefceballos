var valores_dadoNHD=[];
var valores_dadoNHC=[];
var valores_dadoNHM=[];
var valores_dadoNHP=[];
var valores_dadoNHF=[];
var valores_dadoNHT=[];
//DESTREZA

 function addnewhabdes() {
        var h = document.getElementById("destreza_attrb");
        var i=document.getElementById("atributoDes");
        var reclase=document.getElementById("atributoDes").value;
        var dadoNHD=document.getElementsByName("dadoDes");
        
        reclase=(reclase.replace(/ /g, ""));
        h.insertAdjacentHTML("beforeend", "<p class='atributosNH my-auto col-8' id='$newhab'>"+i.value+"</p>");
        document.getElementById('$newhab').id=reclase;
        h.insertAdjacentHTML("beforeend","<option class='dadosNH my-auto col-4' name='newhabdes' id='$newhab'>"+dadoNHD[0].value+"</option>");
        document.getElementById('$newhab').id=dadoNHD[0].value;
        newhabdes1=dadoNHD[0].value;
        valores_dadoNHD.push(newhabdes1);
        
                                                       
                            }
                            
//CONOCIMIENTOS
 function addnewhabcono() {
        
        var h = document.getElementById("conocimientos_attrb");
        var i=document.getElementById("atributoCon");
        var reclase=document.getElementById("atributoCon").value;
        var dadoNHC=document.getElementsByName("dadoCon");
        reclase=(reclase.replace(/ /g, ""));
        h.insertAdjacentHTML("beforeend", "<p class='atributosNH my-auto col-8' id='$newhab'>"+i.value+"</p>");
        document.getElementById('$newhab').id=reclase;
        h.insertAdjacentHTML("beforeend", "<p class='dadosNH my-auto col-4' id='$newhab'>"+dadoNHC[0].value+"</p");
        document.getElementById('$newhab').id=dadoNHC[0].value;
        newhabcon1=dadoNHC[0].value;
        valores_dadoNHC.push(newhabcon1);
                                                  
                            }
                            
 //MECÁNICA
 function addnewhabmec() {
        
        var h = document.getElementById("mecanica_attrb");
        var i=document.getElementById("atributoMec");
        var reclase=document.getElementById("atributoMec").value;
        var dadoNHM=document.getElementsByName("dadoMec");
        reclase=(reclase.replace(/ /g, ""));
        h.insertAdjacentHTML("beforeend", "<p class='atributosNH my-auto col-8' id='$newhab'>"+i.value+"</p>");
        document.getElementById('$newhab').id=reclase;
        h.insertAdjacentHTML("beforeend", "<p class='dadosNH my-auto col-4' id='$newhab'>"+dadoNHM[0].value+"</p");
        document.getElementById('$newhab').id=dadoNHM[0].value;
        newhabmec1=dadoNHM[0].value;
        valores_dadoNHM.push(newhabmec1);
                                                     
                            }
//PERCEPCIÓN
 function addnewhabper() {
        
        var h = document.getElementById("percepcion_attrb");
        var i=document.getElementById("atributoPer");
        var reclase=document.getElementById("atributoPer").value;
        var dadoNHP=document.getElementsByName("dadoPer");
        reclase=(reclase.replace(/ /g, ""));
        h.insertAdjacentHTML("beforeend", "<p class='atributosNH my-auto col-8' id='$newhab'>"+i.value+"</p>");
        document.getElementById('$newhab').id=reclase;
        h.insertAdjacentHTML("beforeend", "<p class='dadosNH my-auto col-4' id='$newhab'>"+dadoNHP[0].value+"</p");
        document.getElementById('$newhab').id=dadoNHP[0].value;
        newhabper1=dadoNHP[0].value;
        valores_dadoNHP.push(newhabper1);
                                                     
                            }
                            
//FORTALEZA
 function addnewhabfor() {
        
        var h = document.getElementById("fortaleza_attrb");
        var i=document.getElementById("atributoFor");
        var reclase=document.getElementById("atributoFor").value;
        var dadoNHF=document.getElementsByName("dadoFor");
        reclase=(reclase.replace(/ /g, ""));
        h.insertAdjacentHTML("beforeend", "<p class='atributosNH my-auto col-8' id='$newhab'>"+i.value+"</p>");
        document.getElementById('$newhab').id=reclase;
        h.insertAdjacentHTML("beforeend", "<p class='dadosNH my-auto col-4' id='$newhab'>"+dadoNHF[0].value+"</p");
        document.getElementById('$newhab').id=dadoNHF[0].value;
        newhabfor1=dadoNHF[0].value;
        valores_dadoNHF.push(newhabfor1);
                                                     
                            }
                            
 //TÉCNICA
 function addnewhabtec() {
        
        var h = document.getElementById("tecnica_attrb");
        var i=document.getElementById("atributoTec");
        var reclase=document.getElementById("atributoTec").value;
        var dadoNHT=document.getElementsByName("dadoTec");
        reclase=(reclase.replace(/ /g, ""));
        h.insertAdjacentHTML("beforeend", "<p class='atributosNH my-auto col-8' id='$newhab'>"+i.value+"</p>");
        document.getElementById('$newhab').id=reclase;
        h.insertAdjacentHTML("beforeend", "<p class='dadosNH my-auto col-4' id='$newhab'>"+dadoNHT[0].value+"</p");
        document.getElementById('$newhab').id=dadoNHT[0].value;
        newhabtec1=dadoNHT[0].value;
        valores_dadoNHT.push(newhabtec1);
                                                     
                            }