var bonclasedefensa=0
function calcularClases() {
        
//Capturo en la variable cp el contenido del select clase del d6

  clase=document.getElementById("clase_pj").value;

  
  return fetch('id14506981_clases.json') 
    .then( respuesta => respuesta.json())
    .then (datos => {
    
        const objetoClase = datos.find(claseDB => claseDB.name === clase);
        const nivelDatos = objetoClase.data[nivelpj-1];

        let dadoVitalidadNivel;
        switch (clase) {
      case "especialista_tecnico":
              document.getElementById("clase").textContent="Especialista Técnico";
              document.getElementById("dado_vitalidad_pj").textContent="1d6";
              dadoVitalidadNivel="1d6";
              break;
              case "soldado":
                document.getElementById("clase").textContent="Soldado";
                document.getElementById("dado_vitalidad_pj").textContent="1d10";
                dadoVitalidadNivel="1d10";
                break;
        case "explorador":
                              document.getElementById("clase").textContent="Explorador";
                              document.getElementById("dado_vitalidad_pj").textContent="1d8";
                              dadoVitalidadNivel="1d8";
                              break;
                              case "fronterizo":
                                      document.getElementById("clase").textContent="Fronterizo";
              document.getElementById("dado_vitalidad_pj").textContent="1d8";
              dadoVitalidadNivel="1d8";
              break;
              case "granuja":
                      document.getElementById("clase").textContent="Granuja";
                      document.getElementById("dado_vitalidad_pj").textContent="1d6";
                      dadoVitalidadNivel="1d6";
                      break;
                      case "noble":
                              document.getElementById("clase").textContent="Noble";
                              document.getElementById("dado_vitalidad_pj").textContent="1d6";
                              dadoVitalidadNivel="1d6";
                              break;
                              case "iniciado_fuerza":
                                      document.getElementById("clase").textContent="Iniciado en la Fuerza";
              document.getElementById("dado_vitalidad_pj").textContent="1d8";
              dadoVitalidadNivel="1d8";
              break;
      case "consul_jedi":
              document.getElementById("clase").textContent="Consul Jedi";
              document.getElementById("dado_vitalidad_pj").textContent="1d8";
              dadoVitalidadNivel="1d8";
              break;
              case "guardian_jedi":
                      document.getElementById("clase").textContent="Guardián Jedi";
                      document.getElementById("dado_vitalidad_pj").textContent="1d10";
                      dadoVitalidadNivel="1d10";
                      break;
                      
                }       
                
                return {nivelDatos, dadoVitalidadNivel, clase};
                
        });
}