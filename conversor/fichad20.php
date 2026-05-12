<!DOCTYPE html>
<html lang="es">
    <head>
        <meta http-equiv="Content-Type" content="text/html"; charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <meta name="description" content="conversor SWD6" />
        <meta name="author" content="Jose Fernando Ceballos Castillo" />
        <link href="css/bootstrap.min.css" rel="stylesheet" type="text/css"/>
        <link href="css/conversor.css" rel="stylesheet" type="text/css"/>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700;900&family=Roboto:wght@400;700;900&display=swap" rel="stylesheet">
        <title>El Tablero de Fer - conversor SWD6</title>
        <!-- Favicon-->
        <link rel="icon" type="image/x-icon" href="assets/img/favicon.ico" />
        <script src="css/jquery/jquery.min.js"></script>
        <script src="js/bootstrap.min.js"></script>
        <script src="js/nueva_habilidad.js"></script>
        <script src="js/conversor.js" async="async"></script>
        
    </head>
<body>
 <!--Aquí empieza la ficha de D20 que rellenará el formulario de la de D6-->
   <?php
    required ("bbdd_conextion.php");
    required ("clasepj.php");
   ?>                                
 <div class="container">
                                            <div class="col">
                                                <p class="d20titulo"><img src="assets/img/conversor/d20.png" class="imagen_dados">Ficha D20<img src="assets/img/conversor/d20.png" class="imagen_dados"></p>
                                                
                                            </div>

                                            <div class="container ficha_d20">
                                                    <div class="row">
                                                    <p class="selectores_ficha col6">Nombre del pj:</p>
                                                    <p class="attrb_basicos_info col ml-2" id="nombre_pj"></p>
                                                    <p class="selectores_ficha col">Especie: </p>
                                                    <p class="attrb_basicos_info col" id="especie_pj_d20"></p>
                                                    <p class="selectores_ficha col">Clase: </p>
                                                    
                                                    <p class="attrb_basicos_info col" id="clase">
                                                    
                                                   
                                                       
                                                    </p>
                                                    </div>

                                                    <div class="row mt-3">
                                                    <p class="selectores_ficha col">Nivel: </p>
                                                    <p class="attrb_basicos_info col-md" id="nivel_pj"></p>
                                                    <p class="selectores_ficha col-3">Nivel de clase: </p>

                                                    <input class="attrb_basicos_info col-md cajas_mod" id="Nivel_Clase" disabled="">
                                                    <p class="selectores_ficha col">PX: </p>
                                                    <input class="attrb_basicos_info col-md cajas_mod" id="px" disabled="">

                                                    </div>

                                                    <div class="row mt-4 modificadoresD20">
                                                    <p class="col mod_l">VIG: </p>

                                                    <p class="col mod_m" id="dadovig"></p>

                                                    <p class="col mod_m" id="modvig"></p>

                                                    <p class="col mod_m" id="modclase_vig"></p>

                                                    <p class="col mod_r" id="modvigraza"></p>

                                                    <p class="col mod_l ml-3">DES: </p>

                                                    <p class="col mod_m" id="dadodes"></p>

                                                    <p class="col mod_m" id="moddes"></p>

                                                    <p class="col mod_m" id="modclase_des"></p>

                                                    <p class="col mod_r" id="modrazades"></p>

                                                    <p class="col mod_l ml-3">CON: </p>

                                                    <p class="col mod_m" id="dadocons"></p>

                                                    <p class="col mod_m" id="modcons"></p>

                                                    <p class="col mod_m" id="clasecons"></p>

                                                    <p class="col mod_r" id="modrazacons"></p>

                                                    </div>

                                                    <div class="row mt-2 modificadoresD20">
                                                    <p class="col mod_l">INT: </p>

                                                    <p class="col mod_m" id="cardadoint"></p>

                                                    <p class="col mod_m" id="modint"></p>

                                                    <p class="col mod_m" id="claseint"></p>

                                                    <p class="col mod_r" id="modrazaint"></p>

                                                    <p class="col mod_l ml-3">SAB: </p>

                                                    <p class="col mod_m" id="cardadosab"></p>

                                                    <p class="col mod_m" id="modsab"></p>

                                                    <p class="col mod_m" id="clasesab"></p>

                                                    <p class="col mod_r" id="modrazasab"></p>

                                                    <p class="col mod_l ml-3">CAR: </p>

                                                    <p class="col mod_m" id="cardadocar"></p>

                                                    <p class="col mod_m" id="modcar"></p>

                                                    <p class="col mod_m" id="clasecar"></p>

                                                    <p class="col mod_r" id="modrazacar"></p>

                                                    

                                                    </div>
                                                    <!--Aquí empiezan las Características Vitales -->
                                           
                                            
                                                                                        
                                        
                                    
                                           
                                             <div class="row mt-5">
                                               <div class="col attrb_basicos">
                                               Vitalidad:
                                               </div>
                                               <div class="col attrb_basicos_info" id="vitalidad_pj">
                                               
                                               </div>
                                                <div class="col attrb_basicos_info ml-1" id="dado_vitalidad_pj">
                                               
                                                </div>
                                                <div class="col attrb_basicos">
                                                Heridas
                                                </div>
                                                <div class="col attrb_basicos_info" id="heridas_pj">
                                                
                                                </div>
                                                <div class="col attrb_basicos">
                                                Defensa:
                                                </div>
                                                <div class="col attrb_basicos_info" id="total_defensa">
                                                 
                                                 </div>
                                                 <div class="col attrb_basicos">
                                                Velocidad:
                                                </div>
                                                <div class="col attrb_basicos_info" id="velocidad_pj">
                                                  
                                                </div>
                                                
                                                <div class="col attrb_basicos">
                                               Ataque Base:
                                               </div>
                                               <div class="col attrb_basicos_info" id="ataque_base_pj">
                                                <?php
                                                    if(isset($_POST["submit"])){
                                                        include ("bbdd_clase.php");
                                                        
                                                        echo ataquebase();
                                                    }
                                                         
                                                ?>
                                                </div>   
                                                
                                                
                                            </div>

                                            <div class="row mt-4">
                                                <div class="col attrb_basicos">                                               
                                                    Reputación:
                                                </div>
                                                <div class="col attrb_basicos_info" id="reputacion_pj">
                                                    R_total
                                                </div>
                                                <div class="col attrb_basicos">
                                                    Iniciativa:
                                                </div>
                                                <div class="col attrb_basicos_info" id="total_iniciativa">
                                                    Ini
                                                </div>
                                                <div class="col attrb_basicos">
                                                    Re. Fuerza:
                                                </div>
                                                <div class="col attrb_basicos_info" id="reserva_fuerza">
                                                     RF
                                                </div>
                                                <div class="col attrb_basicos">
                                                    T.S.For:
                                                </div>
                                                <div class="col attrb_basicos_info" id="tsfortotal">   
                                                    TSF
                                                </div>
                                                <div class="col attrb_basicos">                                              
                                                    T.S.Ref:
                                                </div>
                                                <div class="col attrb_basicos_info" id="tsreftotal">
                                                    TSR
                                                </div>
                                                <div class="col attrb_basicos">
                                                    T.S.Vol:
                                                </div>
                                                <div class="col attrb_basicos_info" id="tsvoltotal">
                                                    TSV
                                                </div>
                                            </div>  

                                              <div class="row mt-4">
                                                <div class="col attrb_basicos">
                                                    Ataque Base CaC:
                                                </div>
                                                    <div class="col attrb_basicos_info" id="cac_total">
                                                    CaC
                                                </div>
                                                <div class="col attrb_basicos">
                                                    Ataque Base Dist:
                                                </div>
                                                <div class="col attrb_basicos_info" id="dist_total">
                                                    Dist
                                                </div>
                                                <div class="col attrb_basicos">
                                                    P. Luz:
                                                </div>
                                                <div class="col attrb_basicos_info" id="puntos_luz">
                                                    
                                                </div>
                                                <div class="col attrb_basicos">
                                                    P. Lado Oscuro:
                                                </div>
                                                <div class="col attrb_basicos_info" id="puntos_lado_oscuro">
                                                    
                                                </div>      
                                            </div>


                                            <!---Aquí empieza el árbol de habilidades de D20--->
                                               
                                            <div  class="container arbol_habilidades mt-5">
                                                <div class="row rangos mt-3">
                                                    
                                                        <p class="attrb_basicos" id="rangos">Rangos:</p>
                                                        <div class="row rango_cubierta ml-5">
                                                        <p class="attrb_basicos ml-2" id="rango_nivel_min"></p>
                                                        <p class="attrb_basicos">/</p>
                                                        <p class="attrb_basicos" id="rango_nivel_max"></p>
                                                        </div>
                                                </div>
                                                
                                                    
                                                    
                                                <div class="row mt-1">
                                                    
                                                        <div class="col-1">
                                                            <p class="leyenda">Ajena</p>
                                                        </div>
                                                    
                                                    
                                                        <div class="col-2">
                                                            <p class="leyenda">Habilidad</p>
                                                        </div>
                                                        <div clas="col-1"></div>
                                                    
                                                        <div class="col-2">
                                                            <p class="leyenda">Mod.Car</p>
                                                        </div>
                                                   
                                                   
                                                        <div class="col-2">
                                                            <p class="leyenda">Rango</p>
                                                        </div>
                                                   
                                                        <div class="col-2">
                                                            <p class="leyenda">Mod.Diver.</p>
                                                        </div>
                                                    
                                                        <div class="col-3">
                                                            <p class="leyenda">Mod. Hab.</p>
                                                        </div>
                                                    
                                                </div>
                                                <div class="row mt-1">
                                                        <div class="col-1">
                                                        <p id="actuar_ajena"></p>
                                                        </div>
                                                        <div class="col-2">
                                                        <p class="attrb_basicos">Actuar <img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                        </div>
                                                        
                                                        <div class="col-2">
                                                        <p class="mods" id="modcar"></p>
                                                        </div>
                                                        <div class="col-2">
                                                        <p class="mods" id="actuar_ran"></p>
                                                        </div>
                                                        <div class="col-2">
                                                        <p class="mods" id="actuardiver"></p>
                                                        </div>
                                                        <div class="col-2">
                                                        <p class="mods mod_hab" id="total_mod_actuar"></p>
                                                        </div>
                                                </div>
                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="artesania_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Artesanía<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>  
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                     </div>
                                                     <div class="col-2">
                                                    <p class="mods" id="artesania_ran"></p>
                                                     </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="artesaniadiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_artesania"></p>
                                                    </div>  
                                                </div>
                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="astronavegar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Astronavegar</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class=" mods" id="astronavegar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="astronavegardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_astronavegar"></p>
                                                    </div>
                                                </div>
                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="averiguar_intenciones_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Aver.Inten.<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="averiguar_intenciones_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="averiguar_intencionesdiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_averiguarintenciones"></p>
                                                    </div>
                                                </div>
                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="buscar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Buscar<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="buscar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="buscardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_buscar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="conocimientos1_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Conocimientos</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="cono1_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="cono1diver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_cono1"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="conocimientos2_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Conocimientos</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="cono2_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="cono2diver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_cono2"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="curar_heridas_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Curar Her.<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="curar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="curardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_curar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="demoliciones_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Demoliciones</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="demoliciones_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="demolicionesdiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_demoliciones"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="diplomacia_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Diplomacia<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modcar"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="diplomacia_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="diplomaciadiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_diplomacia"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="disfrazarse_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Disfraz<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modcar"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="disfrazarse_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="disfrazarsediver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_disfrazarse"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="engañar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Engañar<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modcar"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="enganyar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="enganyardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_enganyar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="equilibrio_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Equilibrio<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="moddes"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="equilibrio_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="equilibriodiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_equilibrio"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="escapismo_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Escapismo<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="moddes"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="escapismno_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="escapismodiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_escapismo"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="esconderse_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Esconderse<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="moddes"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="esconderse_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="escondersediver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_esconderse"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="escuchar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Escuchar<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="escuchar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="escuchardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_escuchar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="falsificar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Falsificar<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="falsificar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="falsificardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_falsificar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="Hablar_idioma1_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Hablar idioma</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="hablar1_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="hablar1diver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_hablar1"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="hablar_idioma2_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Hablar idioma</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="hablar2_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="hablar2diver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_hablar2"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="informatica_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Informática<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="informatica_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="informaticadiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_informatica"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="intimidar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Intimidar<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modcar"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="intimidar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="intimidardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_intimidar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="inutilizar_mecanismo_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Inutilizar mecanismo</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="intulizar_mecanismor_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="inutilizar_mecanismodiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_inutilizar_mecanismo"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="juegos_de_azar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Juegos de azar<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="juegosazar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="juegosazardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_juegos_azar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="juegos_de_manos_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Juegos de manos</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="moddes"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="juegos_manos_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="juegos_manosdiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_juegos_manos"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="leer_escribir1_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Leer/Escribir idioma</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="leer_escribir1_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="leer_escribir1diver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_leer_escribir1"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="leer_escribir2_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Leer/Escribir idioma</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="leer_escribir2_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="leer_escribir2diver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_leer_escribir2"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="montar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Montar<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="moddes"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="montar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="montardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_montar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="nadar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Nadar<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modvig"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="nadar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="nadardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_nadar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="observar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Observar<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="observar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="observardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_observar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="pilotar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Pilotar<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="moddes"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="pilotar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="pilotardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_pilotar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="piruetas_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Piruetas</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="moddes"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="piruetas_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="piruetasdiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_piruetas"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="profesion_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Profesión</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="profesion_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="profesiondiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_profesion"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="recabar_informacion_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Recabar Información<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modcar"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="recabarinfo_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="recabarinfodiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_recabarinfo"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="reparar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Reparar</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="reparar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="reparardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_reparar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="saltar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Saltar<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modvig"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="saltar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="saltardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_saltar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="sigilo_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Sigilo<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="moddes"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="sigilo_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="sigilodiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_sigilo"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="supervivencia_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Superviven.<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="supervivencia_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="supervivenciadiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_supervivencia"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="tasacion_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Tasación<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="tasacion_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="tasaciondiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_tasacion"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="trato_con_animales_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Trato con animales</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modcar"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="tratoanim_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="tratoanimdiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_tratoanim"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-1">
                                                    <p id="trepar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Trepar<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modvig"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="trepar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="trepardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_trepar"></p>
                                                    </div>
                                                </div>
                                                <div class="row mt-1">
                                                <div class="col-12">
                                                    <p class="attrb_basicos">Las habilidades con <img src="assets/img/conversor/simbolo_no_entrenada.png"> pueden usarse sin ser entrenadas.</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <!---Aquí termina el árbol de habilidades de D20--->
                                             
                                             <!--Aquí empiezan las habilidades de la Fuerza-->
                                             <div class="container row row-cols-2"><!--Este contenedor divide en 2 columnas las habilidades y dotes de la Fuerza-->
                                             <div  class="container arbol_habilidades_fuerza mt-5">
                                                <div class="row rangos mt-3">
                                                    
                                                        <p class="attrb_basicos" id="rangos">Rangos:</p>
                                                        <div class="row rango_cubierta ml-5">
                                                        <p class="attrb_basicos ml-2" id="rango_fuerza_min"></p>
                                                        <p class="attrb_basicos">/</p>
                                                        <p class="attrb_basicos" id="rango_fuerza_max"></p>
                                                        </div>
                                                </div>

                                                <div class="row mt-1">
                                                 
                                                                             
                                                    <div class="col-3">
                                                        <p class="leyenda">Habilidad</p>
                                                    </div>
                                                    <div class="col-1">
                                                        <p class="leyenda">Dote</p>
                                                    </div>
                                                
                                                    <div class="col-2">
                                                        <p class="leyenda">Mod.Car</p>
                                                    </div>
                                               
                                               
                                                    <div class="col-2">
                                                        <p class="leyenda">Rango</p>
                                                    </div>
                                               
                                                    <div class="col-2">
                                                        <p class="leyenda">Mod.Diver.</p>
                                                    </div>
                                                
                                                    <div class="col-2">
                                                        <p class="leyenda">Mod. Hab.</p>
                                                    </div>
                                                
                                                </div>
                                                                                                
                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Afectar Mente</p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Alt</p>
                                                    </div>

                                                    <div class="col-2">
                                                    <p class="mods" id="modcar"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="afectarmente_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="afectarmentediver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_mente"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Amistad<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>

                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Fuer</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modcar"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="amistad_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="amistaddiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_amistad"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Curar al prójimo<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Alt</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="curaralprojimo_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="curaralprojimodiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_curaralprojimo"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Curarse a uno mismo<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Con</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modcar"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="curarunomismo_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="curarunomismodiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_curarunomismo"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Defensa con la Fuerza</p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Con</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modcar"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="defensafuerza_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="defensafuerzadiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_defensafuerza"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Drenar Energía<img src="assets/img/conversor/simbolo_no_entrenada.png"><img src="assets/img/conversor/vader.png"></p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Alt</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modcon"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="curarunomismo_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="curarunomismodiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_curarunomismo"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Empatía<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Fuer</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="empatia_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="empatiadiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_empatia"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Estrangular<img src="assets/img/conversor/simbolo_no_entrenada.png"><img src="assets/img/conversor/vader.png"></p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Alt</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="estrangulamiento_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="estrangulamientodiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_estrangulamiento"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Golpe de Fuerza<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Fuer</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="golpefuerza_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="golpefuerzadiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_golpefuerza"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Ilusión</p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Alt</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modcar"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="ilusion_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="ilusiondiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_ilusion"></p>
                                                    </div>
                                                </div>

                                                

                                                <div class="row mt-1">
                                                    <div class="col-12">
                                                    <p class="attrb_basicos">Las habilidades con <img src="assets/img/conversor/simbolo_no_entrenada.png"> pueden usarse sin ser entrenadas. El uso de esta habilidad <img src="assets/img/conversor/vader.png">
                                                confiere 1 punto del Lado Oscuro.</p>
                                                    </div>
                                                    
                                                </div>

                                                
                                            </div><!--Aquí terminan las habilidades de la Fuerza-->
                                            
                                            <!--Aquí empiezan las dotes de la Fuerza-->
                                            
                                            <div class="container arbol_habilidades_fuerza mt-5">

                                            <div class="row rangos mt-5">
                                                    
                                                    
                                            </div>

                                            <div class="row mt-1">
                                                 
                                                                             
                                                 <div class="col-3">
                                                     <p class="leyenda">Habilidad</p>
                                                 </div>
                                                 <div class="col-1">
                                                     <p class="leyenda">Dote</p>
                                                 </div>
                                             
                                                 <div class="col-2">
                                                     <p class="leyenda">Mod.Car</p>
                                                 </div>
                                            
                                            
                                                 <div class="col-2">
                                                     <p class="leyenda">Rango</p>
                                                 </div>
                                            
                                                 <div class="col-2">
                                                     <p class="leyenda">Mod.Diver.</p>
                                                 </div>
                                             
                                                 <div class="col-2">
                                                     <p class="leyenda">Mod. Hab.</p>
                                                 </div>
                                             
                                             </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Mejorar característica</p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Fuer</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modcon"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="mejoracar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="mejoracardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_mejoracar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Mejorar sentidos</p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Sen</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="mejorarsentidos_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="mejorarsentidosdiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_mejorarsentidos"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Mentalidad combativa</p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Con</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="golpefuerza_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="golpefuerzadiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_golpefuerza"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Miedo<img src="assets/img/conversor/simbolo_no_entrenada.png"><img src="assets/img/conversor/vader.png"></p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Sen</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="miedo_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="miedodiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_miedo"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Mover objeto<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Alt</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="moverobjeto_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="moverobjetodiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_moverobjeto"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Rayo de Fuerza<img src="assets/img/conversor/simbolo_no_entrenada.png"><img src="assets/img/conversor/vader.png"></p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Alt</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="alterar_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="alterardiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_alterar"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Sigilo de Fuerza<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Con</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modcar"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="sigilofuerza_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="sigilofuerzadiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_sigilofuerza"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Telepatía</p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Sen</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="telepatia_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="telepatiadiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_telepatia"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Ver Fuerza<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Sen</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="verfuerza_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="verfuerzadiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_verfuerza"></p>
                                                    </div>
                                                </div>

                                                <div class="row mt-1">
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Videncia</p>
                                                    </div>
                                                    <div class="col-1">
                                                    <p class="attrb_basicos">Sen</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="modsab"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="videncia_ran"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="videnciadiver"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods mod_hab" id="total_mod_afectar_videncia"></p>
                                                    </div>
                                                </div>
                                                <div class="row mt-1">
                                                    <div class="col-12">
                                                    <p class="attrb_basicos">Las habilidades con <img src="assets/img/conversor/simbolo_no_entrenada.png"> pueden usarse sin ser entrenadas. El uso de esta habilidad <img src="assets/img/conversor/vader.png">
                                                confiere 1 punto del Lado Oscuro.</p>
                                                    </div>
                                                    
                                                </div>
                                                

                                            </div><!--Aquí terminan las Dotes de la Fuerza-->
                                        </div><!--Aquí termina el contenedor de habilidades y dotes de la Fuerza-->

                                         <!--Aquí empiezan las dotes-->
                            
  <div class="container row row-cols-3 mt-5">
                        <div class="container dotes">
                                       <div class="row">
                                            <div class="col-12">
                                                <p class="rangos_dotes">Dotes</p>
                                            </div>
                                        </div> 
                                         

                                         <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="acrobacia">Acrobacia</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="afinidad_animales">Afinidad con los animales</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="agil">Ágil</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="aguante">Aguante</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="alerta">Alerta</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="ambidiestro">Ambidiestro</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="ardid">Ardid</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="artes_marciales">Artes marciales</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="artes_marciales_defensivas">Artes marciales defensivas</p>
                                            </div>
                                         </div>

                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="artes_marciales_mejoradas">Artes marciales mejoradas</p>
                                            </div>
                                         </div>
                                         
                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="artes_marciales_avanzadas">Artes marciales avanzadas</p>
                                            </div>
                                         </div>

                                         <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="ataque_poderoso">Ataque Poderoso</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="continuación">Continuación</p>
                                            </div>
                                         </div>

                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="continuacion_mejorada">Continuacion Mejorada</p>
                                            </div>
                                         </div>
                                         
                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="embestida_bantha_mejorada">Embestida Bantha mejorada</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="hender">Hender</p>
                                            </div>
                                         </div>
                                        
                                         
                                             
                                         <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="atletismo">Atletismo</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="cautela">Cautela</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="cirugía">Cirugía</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="combate_con_dos_armas">Combate con dos armas</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="combate_con_dos_armas_mejorado">Combate con dos armas mejorado</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="competencia_con_arma_exotica">Competencia con arma exótica</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="competencia_con_blindaje_ligero">Competencia con blindaje (ligero)</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="competencia_con_blindaje_pesado">Competencia con blindaje (pesado)</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="competencia_con_blindaje_potenciado">Competencia con blidnaje (potenciado)</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="correr">Correr</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="critico_mejorado">Crítico mejorado</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="de_fiar">De fiar</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="desapercibido">Desapercibido</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="desenfundado_rapido">Desenfundado rápido</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="disparo_a_bocajarro">Disparo a bocajarro</p>
                                            </div>
                                        </div>

                                        <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos" id="dureza">Dureza</p>
                                            </div>
                                    </div>
</div>

<!--Aquí empiezan las secciones de los créditos y equipo-->

                                        <div class="container">
                                            <div class="row">
                                                <div class="col-3">
                                                <p class="attrb_basicos mr-1">Créditos:</p>
                                                </div>
                                                <div class="col-8">
                                                <p class="mods" id="creditos"></p>
                                                </div>

                                            
                                                <div class="col-3">
                                                <p class="attrb_basicos mr-1">Idiomas:</p>
                                                </div>
                                                <div class="col-8">
                                                <p class="mods" id="notas"></p>
                                                </div>

                                            </div>

                                            <div>
                                                <div class="col-3">
                                                <p class="attrb_basicos mr-1">Equipo:</p>
                                                </div>
                                                <div class="col-3">
                                                <p class="attrb_basicos mr-1">Armas:</p>
                                                </div>
                                                <div class="col-8">
                                                <p class="caja_creditos" id="armas_D20"></p>
                                                </div>
                                                <div class="col-3">
                                                <p class="attrb_basicos mr-1">Armaduras:</p>
                                                </div>
                                                <div class="col-8">
                                                <p class="caja_creditos" id="armaduras_D20"></p>
                                                </div>
                                                <div class="col-3">
                                                <p class="attrb_basicos mr-1">Útiles:</p>
                                                </div>
                                                <div class="col-8">
                                                <p class="caja_creditos" id="utiles_D20"></p>
                                                </div>

                                            </div>



                                        </div><!--Div de cierre de los créditos y equipo-->





                                <div class="container dotes_force">

                                   
                                       <div class="row">
                                            <div class="col-12">
                                                <p class="rangos_dotes">Dotes de la Fuerza</p>
                                            </div>
                                        </div> 
                                         

                                         <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos">ALTERAR</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="compasion">Compasión</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="concentracion">Concentración</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="torbellino_fuerza">Torbellino de la Fuerza</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="truco_mental">Truco mental</p>
                                            </div>
                                         </div>
                                         
                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="vuelo_fuerza">Vuelo mediante la Fuerza</p>
                                            </div>
                                         </div>
                                         
                                         <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos">CONTROLAR</p>
                                            </div>
                                         </div>
                                         
                                         <div class="row">
                                            <div class="col ml-3">
                                                <p class="attrb_basicos" id="aceleron">Acelerón</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="velocidad_fuerza">Velocidad de la Fuerza</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="velocidad_caballero">Velocidad de Caballero</p>
                                            </div>
                                         </div>
                                         
                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="velocidad_maestro">Velocidad de Maestro</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col ml-3">
                                                <p class="attrb_basicos" id="defensa_sable_luz">Defensa con sable de luz</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col ml-3">
                                                <p class="attrb_basicos" id="disipar_energia">Disipar Energía</p>
                                            </div>
                                         </div>
                                         
                                         <div class="row">
                                            <div class="col">
                                                <p class="attrb_basicos">SENTIR</p>
                                            </div>
                                         </div> 

                                         <div class="row">
                                            <div class="col ml-5">
                                                <p class="attrb_basicos" id="atencion">Atención</p>
                                            </div>
                                         </div> 
                                </div>
</div>
                                        




                                    <!--Aquí terminan las dotes-->
                                    
                                        
                                    
                                   
                                    
                                    </div> <!-- Div de cierre del contenedor de la hoja D20-->
                                        

                                        <!--aquí termina la ficha D20-->
</body>
</html>