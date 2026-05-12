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
        
        
    </head>
<body>

    <div class="container-fluid fondo_principal">
        <div class="row col-xs-12">
        <header class="col-xl-4 col-xs-12">
        <div class="text_rules">
            <a href="http://www.josefceballos.es/" class="volver">Volver</a><br><br>
            <img src="assets/img/conversor/star_wars_ico.png" class="starwars_ico"><br><br>
            <h1 class="d6_d20_conversor">Conversor <br> D6-D20 System </h1><br>
            <p class="rules_conversor col-xs-12">Bienvenido/a a mi conversor de fichas de juego de Star Wars D6 system de JoC International al sistema D20 de WEG. 
El sistema de WEG D20 es bastante viejo ya, pero he optado a usarlo porque os resultará más fácil así­ convertir esas fichas al nuevo sistema existente.</p>

<p class="rules_conversor"><strong>MODO DE USO:</strong></p>
<p class="rules_conversor">El conversor es muy sencillo de utilizar. Lo primer que debéis hacer es rellenar vuestra ficha del sistema D6 tal y cómo lo harí­ais en papel (siguiendo las reglas de confección de fichas descritas en el manual básico de Star Wars D6 2.0), o simplemente cogiendo una preexistente y <a href="assets\img\ejemplo\abuelita.jpg" target="_blank">rellenando la que teneis en esta misma página</a>.
Si tenéis experiencia sabréis que el juego permite a los usuarios inventarse habilidades si estas no existen en el juego. Esta web también os permite añadir vuestras propias habilidades pues no afecta al cómputo de nivel. Por ejemplo, en lugar de tener Blasters 3D quizá tengáis Arma exótica 3D (para una pistola de pólvora). Simplemente tenéis que darle al icono de añadir <img src="assets/img/conversor/nueva_entrada.png" class="nueva_entrada_ico"> y escribir vuesta propia habilidad, aceptar en el menú emergente, y colocar vuestro valor de dados.
Recordad que los dados de los dados asignados en las habilidades <strong>siempre son menores</strong> que los dados asignados a los atributos.
Cuando tengáis todos los campos rellenos igual que en vuestra ficha original, solo debéis hacer clic en el icono de «convertir».</p>

<p class="rules_conversor">Este sistema solo convirte fichas desde Nivel 1 a Nivel 20. Si es superior os saldrá un mensaje informandoos que su nivel supera el 20.</p>

<p class="rules_conversor"><strong>NOTA:</strong></p>
<p class="rules_conversor">Este sistema está pensado para ser usado por cualquier persona que desee converitir sus fichas de Star Wars D6 a D20. <strong>Es de libre uso.</strong> Lo cree pensando en convertir las fichas y PNJs de la campaña de «El Guardián Oscuro», que es para mí, la mejor campaña publicada para SW D6. Pero sirve para todas. Ha sido testeado usando el Vader del reglamento básico de WEG (y sale personaje Épico, es decir, mayor de nivel 20).
</p>

<p class="rules_conversor">Todos los derechos reservados. SW, sus logos, WEG y JoC International, filiales  y logos son propiedad de sus legÃ­timos propietarios. Esta web ha sido creada sin Ánimo de lucro y únicamente como una ayuda para jugadores. No busca ser un producto oficial ni nada parecido.
</p>
    <p class="firma_footer">©2020 Jose F. Ceballos</p>
        </div>
</header>
     

                    <!----Aquí­ empieza el div para D6 --->
                                <div class="container-fluid col-md">
                                    
                                        <h1 class="dseis_titulo"> <img src="assets/img/conversor/d6.png" class="imagen_dados">Ficha D6 <img src="assets/img/conversor/d6.png" class="imagen_dados"></h1>
                        

                                        <!---Este es el div de la ficha D6-->
                                            <!--Este div divide en dos el div ficha_d6-->
                                        <div class="ficha_d6 row row-col-xl-2 row-col-xs-12">
                                                
                                            <div class="col mt-4 col-xs-12">
                                                <!--Fin de explicación de este div-->
                                            <form method="POST" name="hojad6" autocomplete="off">
                                                    
                                                <div class="container-fluid">

                                                    <div class="row mt-2">
                                                        <label class="selectores_ficha col-xl col-md-6 col-sm-6 col-6">Nombre del PJ:</label>
                                                    
                                                    
                                                        <input class="cajas_texto col-xl col-md-6 col-sm-6 col-6" id="nombre_pj" onkeyup="nombrepj()"></input>
                                                    
                                                    </div>
                                                    <div class="row mt-2">
                                                        <label class="selectores_ficha col-xl col-md-6 col-sm-6 col-6">Especie:</label>
                                                   
                                                    
                                                        <select class="cajas_texto col-xl col-md-6 col-sm-6 col-6 col-6" id="especie_pj">
                                                             <?php
                                                                        
                                                            include ("php/especie.php");

                                                            ?>
   
                                                        </select>
                                                    </div>

                                                    <div class="row mt-2">
                                                    <label class="selectores_ficha col">Clase:</label>
                                                    
                                                    
                                                        <select class="cajas_texto col" id="clase_pj" name="clase_pj">
                                                           <?php
                                                           
                                                           include ("php/clase.php");
                                                           ?>
                                                        </select>
                                                    </div>
                                                    <div class="row mt-2">
                                                        <label class="selectores_ficha col">Edad:</label>

                                                        <select  class="cajas_texto col" name="edad_pj" id="edad_pj">
                                                            <?php

                                                                include ("php/edad_pj.php");
                                                            ?>
                                                        </select>
                                                    
                                                    </div>
                                                    <div class="row mt-2">
                                                        <label class="selectores_ficha col">Altura:</label>

                                                        <select  class="cajas_texto col" name="altura_pj" id="altura_pj">
                                                            <?php

                                                                include ("php/altura_pj.php");
                                                            ?>
                                                        </select>
                                                    
                                                    </div>
                                                    


                                                    <div class="row mt-4">
                                                    <!---DESTREZA-->
                                                    
                                                        <p class="desplegable col-12"><a data-toggle="collapse" data-target="#destreza_attrb">^</a></p>
                                                    
                                                   
                                                        <label class="atributos_ficha col">DESTREZA</label>
                                                    
                                                    
                                                        <select class="cajas_texto col-4" name="val_destreza">
                                                         
                                                                   <?php
                                                                        
                                                                    include ("php/codigo_dados_d6.php");

                                                                    ?>
                                                        
                                                        </select>
                                                   
                                                        <a href="#popupDes" id="newHabDes" class="col- ml-1"><img src="assets/img/conversor/nueva_entrada.png" class="nueva_entrada_ico"></a>
                                                    </div>



                                                    <!--Aquí­ empiezan las habilidades de Destreza-->
                                                        <div class="col-12">
                                                                <div class="collapse row" id="destreza_attrb">
                                                                    <div class="my-auto col-8">
                                                                        <label class="atributos">Blásters</label>
                                                                    </div>
                                                                    <div class="my-auto col-4">   
                                                                    <select class="cajas_texto"  name="val_blaster">
                                                                    
                                                                           <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                    </select>
                                                                     </div>
                                                               

                                                               
                                                                    <div class="my-auto col-8">
                                                                        <label class="atributos">Parar sin armas</label>
                                                                    </div>
                                                                    <div class="my-auto col-4">   
                                                                    <select class="cajas_texto"  name="val_parar_sin_armas">
                                                                        <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 

                                                                    </select>
                                                                     </div>
                                                                

                                                                
                                                                    <div class="my-auto col-8">
                                                                        <label class="atributos">Esquivar</label>
                                                                    </div>
                                                                    <div class="my-auto col-4">   
                                                                    <select class="cajas_texto"  name="val_esquivar">
                                                                        <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 

                                                                    </select>
                                                                     </div>
                                                                
                                                                    
                                                                
                                                                    <div class="my-auto col-8">
                                                                        <label class="atributos">Granada</label>
                                                                    </div>
                                                                    <div class="my-auto col-4">   
                                                                    <select class="cajas_texto" name="val_granada">
                                                                       <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                    </select>
                                                                     </div>
                                                               
                                                              
                                                                
                                                                    <div class="my-auto col-8">
                                                                        <label class="atributos">Armas Pesadas</label>
                                                                    </div>
                                                                    <div class="my-auto col-4">   
                                                                    <select class="cajas_texto"  name="val_armaspesadas">
                                                                       <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                    </select>
                                                                     </div>
                                                               
                                                        
                                                                
                                                                    <div class="my-auto col-8">
                                                                        <label class="atributos">Parar con armas</label>
                                                                    </div>
                                                                    <div class="my-auto col-4">   
                                                                    <select class="cajas_texto" name="val_parar_con_armas">
                                                                       <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 

                                                                    </select>
                                                                     </div>
                                                                

                                                                
                                                                    <div class="my-auto col-8">
                                                                        <label class="atributos">Atacar con armas</label>
                                                                    </div>
                                                                    <div class="my-auto col-4">   
                                                                    <select class="cajas_texto"  name="val_atacar_con_armas">
                                                                       <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 

                                                                    </select>
                                                                     </div>
                                                                


                                                              
                                                                    <div class="my-auto col-8">
                                                                        <label class="atributos">Vaciar bolsillos</label>
                                                                    </div>
                                                                    <div class="my-auto col-4">   
                                                                    <select class="cajas_texto"  name="val_vaciar_bolsillos">
                                                                         <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 

                                                                    </select>
                                                                     </div>
                                                                

                                                              
                                                                    <div class="my-auto col-8">
                                                                        <label class="atributos">Armas arrojadizas</label>
                                                                    </div>
                                                                    <div class="my-auto col-4">   
                                                                    <select class="cajas_texto" name="val_armas_arrojadizas">
                                                                        <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                    </select>
                                                                     </div>
                                                                

                                                              
                                                                    <div class="my-auto col-8">
                                                                        <label class="atributos">Vibrohacha</label>
                                                                    </div>
                                                                    <div class="my-auto col-4">   
                                                                    <select class="cajas_texto"  name="val_vibrohacha">
                                                                        <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 

                                                                    </select>
                                                                     </div>

                                                                

                                                                
                                                                    <div class="my-auto col-8">
                                                                        <label class="atributos">Correr</label>
                                                                    </div>
                                                                    <div class="my-auto col-4">   
                                                                    <select class="cajas_texto" name="val_correr">
                                                                        <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 

                                                                    </select>
                                                                     </div>
                                                                

                                                               
                                                                    <div class="my-auto col-8">
                                                                        <label class="atributos">Luchar a ciegas</label>
                                                                    </div>
                                                                    <div class="my-auto col-4">   
                                                                    <select class="cajas_texto"  name="val_luchar_a_ciegas">
                                                                         <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 

                                                                    </select>
                                                                     </div>
                                                            </div>
                                                            
                                                                  
                                                            
                                                                

                                                                

                                                        </div><!--Aquí terminan las habilidades de Destreza-->



                                                    <!--CONOCIMIENTOS-->
                                                    <div class="row mt-4">
                                                        <p class="desplegable col-12"><a data-toggle="collapse" data-target="#conocimientos_attrb">^</a></p>
                                                   
                                                        <label class="atributos_ficha col-7">CONOCIMIENTOS</label>
                                                    
                                                        <select class="cajas_texto col-4 ml-1" name="val_conocimientos">
                                                            
                                                               <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                        </select>
                                                        </select>
                                                        
                                                        <a href="#popupCon" id="newHabCon" class="ml-1"><img src="assets/img/conversor/nueva_entrada.png" class="nueva_entrada_ico"></a>
                                                    </div>


                                                    <!--Aquí­ empiezan las habilidades de Conocimientos-->
                                                    <div class="col-12">
                                                        <div class="collapse row" id="conocimientos_attrb">
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Razas Aliení­genas</label>
                                                            </div>
                                                            <div class="my-auto col-4" >   
                                                            <select class="cajas_texto" name="val_razas_alien">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                             </select>
                                                                
                                                             </div>
                                                        

                                                        
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Burocracia</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_burocracia">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                        </select>
                                                                

                                                            </select>
                                                             </div>
                                                       

                                                      
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Culturas</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_culturas">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?>    
                                                        </select>
                                                                

                                                            </select>
                                                             </div>
                                                      
                                                            
                                                      
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Lenguas</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_lenguas">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                        </select>
                                                                

                                                            </select>
                                                             </div>
                                                       
                                                      
                                                      
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Sistemas Planetarios</label>
                                                            </div>
                                                            <div class="my-auto col-4" >   
                                                            <select class="cajas_texto" name="val_sistemas_planetarios">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                        </select>
                                                                

                                                            </select>
                                                             </div>
                                                      
                                                
                                                       
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Bajos Fondos</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_bajos_fondos">
                                                                
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 

                                                            </select>
                                                             </div>
                                                       

                                                       
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Superviviencia</label>
                                                            </div>
                                                            <div class="my-auto col-4" >   
                                                            <select class="cajas_texto" name="val_supervivencia">
                                                                
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 

                                                            </select>
                                                             </div>
                                                       

                                                        
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Tasar</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_tasar">
                                                                
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 

                                                            </select>
                                                             </div>
                                                        

                                                       
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Tecnologí­a</label>
                                                            </div>
                                                            <div class="my-auto col-4" >   
                                                            <select class="cajas_texto" name="val_tecnologia">
                                                               
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 

                                                            </select>
                                                             </div>
                                                        

                                                      
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Administración</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_administracion">
                                                                
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 

                                                            </select>
                                                             </div>

                                                        

                                                       
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Intimidar</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_intimidar">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                        

                                                       
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Fuerza de Voluntad</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_fvoluntad">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                        

                                                        
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Orden Público</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_orden_publico">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                        

                                                        
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Interrogatorio</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_interrogatorio">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                           
                                                     </div>
                                                        
                                                        
                                                        
                                                        


                                                        

                                                </div>



                                                    <!--MECÁNICA-->
                                                    <div class="row mt-4">
                                                        <p class="desplegable col-12"><a data-toggle="collapse" data-target="#mecanica_attrb">^</a></p>
                                                   
                                                        <label class="atributos_ficha col">MECÁNICA</label>
                                                   
                                                        <select class="cajas_texto col-4" name="val_mecanica">
                                                         <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                        </select>
                                                   
                                                        <a href="#popupMec" id="newHabMec" class="ml-1"><img src="assets/img/conversor/nueva_entrada.png" class="nueva_entrada_ico"></a>
                                                    </div>



                                                     <!--Aquí empiezan las habilidades de Mecánica-->
                                                     <div class="col-12">
                                                        <div class="collapse row" id="mecanica_attrb">
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Astrogración</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_astrogracion">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                        

                                                       
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Cabalgar</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_cabalgar">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                        

                                                       
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Manejar Repulsores</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_man_repulsores">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                        
                                                            
                                                      
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Artillerí­a Naval</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_artilleria_naval">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                       
                                                      
                                                        
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Escudos Navales</label>
                                                            </div>
                                                            <div class="my-auto col-4" >   
                                                            <select class="cajas_texto" name="val_escudos_navales">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                      
                                                     
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Escudos de Caza</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_escudos_caza">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                      

                                                     
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Conducir</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_conducir">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                        

                                                      
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Comunicaciones</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_comunicaciones">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                     

                                                       
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Sensores</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_sensores">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                        

                                                        
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Minería</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_mineria">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>

                                                       

                                                       
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Transportes Espaciales</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_transportes_espaciales">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                        

                                                        
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Pilotar Cazas</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_pilotar_cazas">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>
                                                        

                                                        
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Tanque de Bacta</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_tanque_bacta">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                                

                                                            </select>
                                                             </div>

                                                    </div>
                                                       

                                                         

                                                </div>
                    



                                                    <!--PERCEPCIÓN-->
                                                    <div class="row mt-4">
                                                        <p class="desplegable col-12"><a data-toggle="collapse" data-target="#percepcion_attrb">^</a></p>
                                                   
                                                        <label class="atributos_ficha col">PERCEPCIÓN</label>
                                                   
                                                        <select class="cajas_texto col-4" name="val_percepcion">
                                                            
                                                             <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                        </select>
                                                   
                                                        <a href="#popupPer" id="newHabPer" class="ml-1"><img src="assets/img/conversor/nueva_entrada.png" class="nueva_entrada_ico"></a>
                                                    </div>
                                                                                                    
                                                    <!--Aquí empiezan las habilidades de Percepción-->
                                                    <div class="col-12">
                                                        <div class="collapse row" id="percepcion_attrb">
                                                                <div class="my-auto col-8">
                                                                    <label class="atributos">Negociar</label>
                                                                </div>
                                                                <div class="my-auto col-4">   
                                                                <select class="cajas_texto" name="val_negociar">
                                                                    <?php
                                                                        
                                                                                codigoDadosd6();
                                                                        
                                                                                ?> 
                                                                    

                                                                </select>
                                                                </div>
                                                            

                                                           
                                                                <div class="my-auto col-8">
                                                                    <label class="atributos">Mando</label>
                                                                </div>
                                                                <div class="my-auto col-4">   
                                                                <select class="cajas_texto" name="val_mando">
                                                                    <?php
                                                                        
                                                                                codigoDadosd6();
                                                                        
                                                                                ?> 
                                                                    

                                                                </select>
                                                                </div>
                                                          

                                                           
                                                                <div class="my-auto col-8">
                                                                    <label class="atributos">Timar</label>
                                                                </div>
                                                                <div class="my-auto col-4">   
                                                                <select class="cajas_texto" name="val_timar">
                                                                    <?php
                                                                        
                                                                                codigoDadosd6();
                                                                        
                                                                                ?> 
                                                                    

                                                                </select>
                                                                </div>
                                                          

                                                            
                                                                <div class="my-auto col-8">
                                                                    <label class="atributos">Jugar</label>
                                                                </div>
                                                                <div class="my-auto col-4">   
                                                                <select class="cajas_texto" name="val_jugar">
                                                                    <?php
                                                                        
                                                                                codigoDadosd6();
                                                                        
                                                                                ?> 
                                                                    

                                                                </select>
                                                                </div>
                                                            

                                                           
                                                                <div class="my-auto col-8">
                                                                    <label class="atributos">Esconderse/Furtivo</label>
                                                                </div>
                                                                <div class="my-auto col-4">   
                                                                <select class="cajas_texto" name="val_esconderse_furtivo">
                                                                    <?php
                                                                        
                                                                                codigoDadosd6();
                                                                        
                                                                                ?> 
                                                                    

                                                                </select>
                                                                </div>
                                                            

                                                            
                                                                <div class="my-auto col-8">
                                                                    <label class="atributos">Buscar</label>
                                                                </div>
                                                                <div class="my-auto col-4">   
                                                                <select class="cajas_texto" name="val_buscar">
                                                                    <?php
                                                                        
                                                                                codigoDadosd6();
                                                                        
                                                                                ?> 
                                                                    

                                                                </select>
                                                                </div>
                                                            

                                                           
                                                                <div class="my-auto col-8">
                                                                    <label class="atributos">Persuasión</label>
                                                                </div>
                                                                <div class="my-auto col-4" >   
                                                                <select class="cajas_texto" name="val_persuasion">
                                                                    <?php
                                                                        
                                                                                codigoDadosd6();
                                                                        
                                                                                ?> 
                                                                    

                                                                </select>
                                                                </div>
                                                           

                                                            
                                                                <div class="my-auto col-8">
                                                                    <label class="atributos">Ocultar</label>
                                                                </div>
                                                                <div class="my-auto col-4" >   
                                                                <select class="cajas_texto" name="val_ocultar">
                                                                    <?php
                                                                        
                                                                                codigoDadosd6();
                                                                        
                                                                                ?> 
                                                                    

                                                                </select>
                                                                </div>
                                                            

                                                            
                                                                <div class="my-auto col-8">
                                                                    <label class="atributos">Rastrear</label>
                                                                </div>
                                                                <div class="my-auto col-4">   
                                                                <select class="cajas_texto" name="val_rastrear">
                                                                    <?php
                                                                        
                                                                                codigoDadosd6();
                                                                        
                                                                                ?> 
                                                                    

                                                                </select>
                                                                </div>
                                                            

                                                            
                                                                <div class="my-auto col-8">
                                                                    <label class="atributos">Diagnosticar</label>
                                                                </div>
                                                                <div class="my-auto col-4">   
                                                                <select class="cajas_texto" name="val_diagnosticar">
                                                                    <?php
                                                                        
                                                                                codigoDadosd6();
                                                                        
                                                                                ?> 
                                                                    

                                                                </select>
                                                                </div>
                                                            

                                                            
                                                                <div class="my-auto col-8">
                                                                    <label class="atributos">Investigar</label>
                                                                </div>
                                                                <div class="my-auto col-4">   
                                                                <select class="cajas_texto" name="val_investigar">
                                                                    <?php
                                                                        
                                                                                codigoDadosd6();
                                                                        
                                                                                ?> 
                                                                    

                                                                </select>
                                                                </div>
                                                            

                                                            
                                                                <div class="my-auto col-8">
                                                                    <label class="atributos">Falsificar</label>
                                                                </div>
                                                                <div class="my-auto col-4">   
                                                                <select class="cajas_texto" name="val_falsificar">
                                                                    <?php
                                                                        
                                                                                codigoDadosd6();
                                                                        
                                                                                ?> 
                                                                    

                                                                </select>
                                                                </div>
                                                            
                                                                
                                                         
                                                        </div>

                                                            
                                                        </div>




                                                    <!--FORTALEZA-->
                                                    <div class="row mt-4">
                                                        <p class="desplegable col-12"><a data-toggle="collapse" data-target="#fortaleza_attrb">^</a></p>
                                                   
                                                        <label class="atributos_ficha col">FORTALEZA</label>
                                                   
                                                        <select class="cajas_texto col-4" name="val_fortaleza">
                                                            
                                                             <?php
                                                                      
                                                            codigoDadosd6();

                                                            ?> 
                                                        </select>
                                                   
                                                        <a href="#popupFor" id="newHabFor" class="ml-1"><img src="assets/img/conversor/nueva_entrada.png" class="nueva_entrada_ico"></a>
                                                    </div>


                                                    <!--Aquí empiezan las habilidades de Fortaleza-->
                                                   <div class="col-12">
                                                    <div class="collapse row" id="fortaleza_attrb">
                                                        <div class="my-auto col-8">
                                                            <label class="atributos">Atacar sin armas</label>
                                                        </div>
                                                        <div class="my-auto col-4">   
                                                        <select class="cajas_texto" name="val_atacar_sin_armas">
                                                             <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                            

                                                        </select>
                                                         </div>
                                                         <div class="my-auto col-8">
                                                            <label class="atributos">Escalar/ Saltar</label>
                                                        </div>
                                                        <div class="my-auto col-4">   
                                                        <select class="cajas_texto" name="val_escalar_saltar">
                                                             <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                            

                                                        </select>
                                                        </div>
                                                        <div class="my-auto col-8">
                                                            <label class="atributos">Levantar</label>
                                                        </div>
                                                        <div class="my-auto col-4">   
                                                        <select class="cajas_texto"  name="val_levantar">
                                                            <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                            
    
                                                        </select>
                                                        </div>
                                                        <div class="my-auto col-8">
                                                            <label class="atributos">Vigor</label>
                                                        </div>
                                                        <div class="my-auto col-4">   
                                                        <select class="cajas_texto" name="val_vigor">
                                                            <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                            
    
                                                        </select>
                                                        </div>
                                                        <div class="my-auto col-8">
                                                            <label class="atributos">Nadar</label>
                                                        </div>
                                                        <div class="my-auto col-4">   
                                                        <select class="cajas_texto" name="val_nadar">
                                                             <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                            
    
                                                        </select>
                                                        </div>
                                                         <div class="collapse row">
                                                                      
                                                                   
                                                                   
                                                        </div>
                                                    
                                                     </div>
                                                    </div>
                                                       
                                                    
                                                   
                                                    
                                                   
                                                    
                                                    
                                                    
                                                    <!--TÉCNICA-->
                                                    <div class="row mt-4">
                                                        <p class="desplegable col-12"><a data-toggle="collapse" data-target="#tecnica_attrb">^</a></p>

                                                  
                                                        <label class="atributos_ficha col">TÉCNICA</label>

                                                
                                                        <select class="cajas_texto col-4" name="val_tecnica">
                                                             <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                        </select>
                                                    
                                                        <a href="#popupTec" id="newHabTec" class="ml-1"><img src="assets/img/conversor/nueva_entrada.png" class="nueva_entrada_ico"></a>
                                                    </div>


                                                    <!--Aquí­ empiezan las habilidades de Técnica-->
                                                    <div class="col-12">
                                                        <div class="collapse row" id="tecnica_attrb">
                                                            <div class="my-auto col-8">
                                                                <label class="atributos">Prog/ Recomputadores</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto"  name="val_recomputadores">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                               
                                                            </select>
                                                             </div>
                                                             <div class="my-auto col-8">
                                                                <label class="atributos">Demolición</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto"  name="val_demolicion">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                               
                                                            </select>
                                                             </div>
                                                             <div class="my-auto col-8">
                                                                <label class="atributos">Prog/Rep.Droides</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto"  name="val_droides">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                               
                                                            </select>
                                                             </div>
                                                             <div class="my-auto col-8">
                                                                <label class="atributos">Medicina</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto"  name="val_medicina">
                                                               <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                               
                                                            </select>
                                                             </div>
                                                             <div class="my-auto col-8">
                                                                <label class="atributos">Seguridad</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto"  name="val_seguridad">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                               
                                                            </select>
                                                             </div>
                                                             <div class="my-auto col-8">
                                                                <label class="atributos">Reparar Naves Espaciales</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto"  name="val_rep_naves_espaciales">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                               
                                                            </select>
                                                             </div>
                                                             <div class="my-auto col-8">
                                                                <label class="atributos">Primeros Auxilios</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto"  name="val_primeros_auxilios">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                               
                                                            </select>
                                                             </div>
                                                             <div class="my-auto col-8">
                                                                <label class="atributos">Reparar Armamentos</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto"  name="val_rep_armamento">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                               
                                                            </select>
                                                             </div>
                                                             <div class="my-auto col-8">
                                                                <label class="atributos">Rep. Transportes Espaciales</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_rep_transportes_espaciales">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                               
                                                            </select>
                                                             </div>
                                                             <div class="my-auto col-8">
                                                                <label class="atributos">Rep. Repulsores</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_rep_repulsores">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                               
                                                            </select>
                                                             </div>
                                                             <div class="my-auto col-8">
                                                                <label class="atributos">Computadores</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_computadores">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                               
                                                            </select>
                                                             </div>
                                                             <div class="my-auto col-8">
                                                                <label class="atributos">Reparar Caza Espacial</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_rep_caza_espacial">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                               
                                                            </select>
                                                             </div>
                                                             <div class="my-auto col-8">
                                                                <label class="atributos">Rep. Armamento de Cazas</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_rep_arm_cazas">
                                                                 <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                               
                                                            </select>
                                                             </div>
                                                             <div class="my-auto col-8">
                                                                <label class="atributos">Reparar Bláster</label>
                                                            </div>
                                                            <div class="my-auto col-4">   
                                                            <select class="cajas_texto" name="val_rep_blasters">
                                                                <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                            </select>
                                                             </div>
                                                            
                                                    </div>
                                                    
                                                    

                                                     <!--PODERES DE LA FUERZA-->
                                                    <div class="row mt-5">
                                                        <p class="pf col-12">PODERES DE LA FUERZA</p>
                                                    </div>


                                                     <!--CONTROLAR-->
                                                    <div class="row">
                                                        <label class="atributos_ficha col">CONTROLAR</label>
                                                    
                                                        <select class="cajas_texto col" name="val_controlar">
                                                             <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                        </select>
                                                    </div>

                                                    <!--SENTIR-->
                                                    <div class="row mt-2">
                                                        <label class="atributos_ficha col">SENTIR</label>
                                                    
                                                        <select class="cajas_texto col" name="val_sentir">
                                                             <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                        </select>
                                                    </div>

                                                    <!--ALTERAR-->
                                                    <div class="row mt-2">
                                                        <label class="atributos_ficha col">ALTERAR</label>
                                                    
                                                        <select class="cajas_texto col" name="val_alterar">
                                                             <?php
                                                                      
                                                                            codigoDadosd6();
                                                                      
                                                                            ?> 
                                                        </select>
                                                    </div>

                                                    <!--PUNTOS DE PERSONAJE-->
                                                    <div class="row mt-4">
                                                    
                                                        <label class="atributos_ficha col">PUNTOS DE PERSONAJE:</label>
                                                    
                                                        <select class="caja_puntos col-3" maxlength="3" id="puntos_de_personaje_d6">
                                                        
                                                                    <option value="" selected="selected"></option> 
                                                                    <option value="1">1</option>
                                                                    <option value="2">2</option>
                                                                    <option value="3">3</option>
                                                                    <option value="4">4</option>
                                                                    <option value="5">5</option>
                                                                    <option value="6">6</option>
                                                                    <option value="7">7</option>
                                                                    <option value="8">8</option>
                                                                    <option value="9">9</option>
                                                                    <option value="10">10</option>

                                                        </select>
                                                    </div>

                                                     <!--PUNTOS DEL LADO LUMINOSO-->
                                                     <div class="row mt-4">
                                                        <label class="atributos_ficha col-9">PUNTOS DE LA LUZ:</label>
                                                 
                                                        <input class="caja_puntos col-3" maxlength="3" id="puntos_luz_d6" type="number"></input>
                                                     </div>

                                                    <!--PUNTOS DEL LADO OSCURO-->
                                                     <div class="row mt-4">
                                                        <label class="atributos_ficha col-9">PUNTOS DEL LADO OSCURO:</label>
                                                     
                                                        <input class="caja_puntos col-3" maxlength="3" id="puntos_lado_oscuro_d6" type="number"></input>
      
                                                     </div>

                                            </div>
                                        </div>
                                                </div>
                                        <!--Imagen de personaje-->
                                                <div class="col mt-4">    
                                                    <img src="assets/img/conversor/jedi_guardian.jpg" class="avatar_clase">
                                                    <p id="nombre_del_pj_copia" class="nombre_del_pj_copia"></p>
                                                    <div class="container caja_armas">
                                                            
                                                            <div class="row align-items-center">
                                                            <p class="col-4 atributos_ficha">Equipo:</p>
                                                            
                                                            <textarea type="text" class="registro_creditos col-7 mt-2" id="equipoD6"></textarea>
                                                            </div>

                                                            <div class="row align-items-center mt-4">

                                                            <label class="col-4 atributos_ficha">Créditos:</label>
                                                            <input class="registro_creditos col-7" id="creditosd6"></input>
                                                        
                                                            </div>


                                                            <div class="row align-items-center mt-2">
                                                                <p class="col-4 atributos_ficha">Armas:</p>
                                                           
                                                            <textarea class="registro_creditos col-7" id="armas"></textarea>
                                                            </div>
                                                            <div class="row align-items-center mt-2">
                                                            
                                                                <p class="col-4 atributos_ficha">Armaduras:</p>
                                                                <select class="registro_creditos col-7" name="blindaje" id="armaduras">
                                                                    <?php
                                                                           include("php/blindaje.php");                                                                    ?>
                                                                </select>
                                                            </div>
                                                                                                         
                                                               
                                                            <div class="row align-items-center mt-2"> 
                                                                <p class="col-4 atributos_ficha">Útiles:</p>
                                                           
                                                                <textarea class="registro_creditos col-7" id="utiles"></textarea>
                                                            </div>
                                                        
                                                    </div>    
                                                </div> 
                                                
                                                       
                                                        <div class="container mt-4 mb-4">
                                                            <div class="row d-flex justify-content-center botones-d6">
                                                                <input class="d6btn" value="CONVERTIR" id="btn_convertir" type="button" name="submit" onclick="convertir()"></input>
                                                                <button class="d6btn ml-2" value="BORRAR" id="btn_borrar" type="reset">BORRAR</button>
                                                        </div>
                                                            </div>
                                            </div>      
                    
                                                </form> 
                                              
                                            </div>

                                      </div>


                                     
                                            <!--Aquí empieza la ficha de D20 que rellenará el formulario de la de D6-->
                      
                                    <div class="container bd20_c" id="d20closed">
                                        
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
                                                    <p class="attrb_basicos_info col-md" id="val_nivel"></p>
                                                    <p class="selectores_ficha col">PX: </p>
                                                    <p class="attrb_basicos_info col-md" id="px">
                                                    <p class="selectores_ficha col">Edad: </p>
                                                    <p class="attrb_basicos_info col-md" id="edad">
                                                    <p class="selectores_ficha col">Altura: </p>
                                                    <p class="attrb_basicos_info col-md" id="altura">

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
                                           
                                        <div class="container mt-3">

                                            <div clasS="row">

                                               <p class="col attrb_basicos">Vitalidad:</p>
                                               
                                               <p class="col-3 attrb_basicos_info" id="vitalidad_pj"></p>
                                               
                                               <p class="col-3 attrb_basicos_info ml-1" id="dado_vitalidad_pj"></p>

                                                <p class="col attrb_basicos">Heridas</p>
                                                
                                                <p class="col-3 attrb_basicos_info" id="heridas_pj"></p>

                                            </div>

                                            <div class="row">

                                                <p class="col attrb_basicos"> Defensa:</p>
                                                <p class="col attrb_basicos_info" id="total_defensa"></p>
                                                <p class="col attrb_basicos_info ml-1" id="bonclasearmadura"></p>
                                                <p class="col attrb_basicos_info ml-1" id="moddesarmadura"></p>
                                                <p class="col attrb_basicos_info ml-1" id="bonrazades"></p>
                                                <p class="col-3 attrb_basicos ml-1">Penalización por Blindaje </p>
                                                <p class="col-1 attrb_basicos_info ml-1" id="mod_blindaje"></p>

                                            </div>

                                            <div class="row">

                                                <p class="col attrb_basicos">Velocidad:</p>
 
                                                <p class="col attrb_basicos_info" id="velocidad_pj"></p>
 
                                                <p class="col attrb_basicos">Ataque Base:</p>
                                               
                                                <p class="col attrb_basicos_info" id="ataque_base_pj"></p>
                                                <p class="col attrb_basicos">                                               
                                                    Reputación:
                                                </p>
                                                <p class="col attrb_basicos_info ml-1" id="reputacion_pj">
                                                   
                                                </p>
        
                                            </div>

                                            <div class="row mt-2">
                                                
                                                <p class="col attrb_basicos">
                                                    Iniciativa:
                                                </p>
                                                <p class="col attrb_basicos_info ml-1" id="total_iniciativa"></p>
                                                <p class="col attrb_basicos_info ml-1" id="moddesini"></p>
                                                </p>
                                                <p class="col attrb_basicos">
                                                    Puntos de Personaje:
                                                </p>
                                                <p class="col attrb_basicos_info" id="puntos_personaje">
                                                     
                                                </p>
                                            </div>
                                            <div class="row mt-2">
                                                <p class="col-1 attrb_basicos">
                                                    T.S.For:
                                                </p>
                                                <p class="col attrb_basicos_info ml-1" id="tsfortotal">  </p>  
                                                <p class="col attrb_basicos_info ml-1" id="tsfortbase">  </p>
                                                <p class="col attrb_basicos_info ml-1" id="tsfortcons">   </p>   
                                                <p class="col attrb_basicos_info ml-1" id="tsfortdiver"> </p>
                                                <p class="col attrb_basicos_info ml-1" id="tsfortraza">  
                                                </p>
                                                <p class="col-1 attrb_basicos">                                              
                                                    T.S.Ref:
                                                </p>
                                                <p class="col attrb_basicos_info" id="tsreftotal"> </p>
                                                <p class="col attrb_basicos_info ml-1" id="tsrefbase">  </p>
                                                <p class="col attrb_basicos_info ml-1" id="tsrefdes">    </p>  
                                                <p class="col attrb_basicos_info ml-1" id="tsrefdiver"> </p>
                                                <p class="col attrb_basicos_info ml-1" id="tsrefraza">
                                                    
                                                </p>
                                                <p class="col-1 attrb_basicos">
                                                    T.S.Vol:
                                                </p>
                                                <p class="col attrb_basicos_info" id="tsvoltotal"> </p>
                                                <p class="col attrb_basicos_info ml-1" id="tsvolbase">  </p>
                                                <p class="col attrb_basicos_info ml-1" id="tsvolsab">      </p>
                                                <p class="col attrb_basicos_info ml-1" id="tsvoldiver"> </p>
                                                <p class="col attrb_basicos_info ml-1" id="tsvolraza">
                                                    
                                                </p>
                                            </div>  

                                             <div class="row mt-4">
                                                <p class="col-3 attrb_basicos">
                                                    Ataque Base CaC:
                                                </p>
                                                    <p class="col attrb_basicos_info ml-1" id="cac_total"> </p>
                                                    <p class="col attrb_basicos_info ml-1" id="cac_ataque_base"> </p>
                                                    <p class="col attrb_basicos_info ml-1" id="cac_vig"> </p>
                                                    <p class="col attrb_basicos_info ml-1" id="cac_raza">
                                                    <p class="col attrb_basicos_info ml-1" id="cac_diver">
                                                    
                                                    
                                                   
                                                </p>
                                                
                                                <p class="col-3 attrb_basicos">
                                                    Ataque Base Dist:
                                                </p>
                                                
                                                <p class="col attrb_basicos_info ml-1" id="dist_total"> </p>
                                                <p class="col attrb_basicos_info ml-1" id="dist_ataq_base"> </p>
                                                <p class="col attrb_basicos_info ml-1" id="ataqdisdes"> </p>
                                                <p class="col attrb_basicos_info ml-1" id="ataqdis_raza">
                                                <p class="col attrb_basicos_info ml-1" id="ataqdis_diver">
                                                 </p>                                                   
                                            </div>

                                            <div class="row mt-4">
                                                <p class="col attrb_basicos">
                                                    P. Luz:
                                                </p>
                                                <p class="col attrb_basicos_info" id="puntos_luz">
                                                    
                                                </p>
                                                <p class="col attrb_basicos">
                                                    P. Lado Oscuro:
                                                </p>
                                                <p class="col attrb_basicos_info" id="puntos_lado_oscuro">
                                                    
                                                </p>      
                                                

                                            </div>
                                            <!---Aquí empieza el árbol de habilidades de D20--->
                                               
                                            <div class="container arbol_habilidades mt-3">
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
                                                        <p class="mods" id="actuarcar"></p>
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
                                                    <p class="mods" id="artesaniaint"></p>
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
                                                    <p class="mods" id="astronavegarint"></p>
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
                                                    <p class="mods" id="averiguar_intencionessab"></p>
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
                                                    <p class="mods" id="buscarint"></p>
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
                                                    <p class="mods" id="cono1int"></p>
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
                                                    <p class="mods" id="cono2int"></p>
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
                                                    <p class="mods" id="curarsab"></p>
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
                                                    <p class="mods" id="demolicionesint"></p>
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
                                                    <p class="mods" id="diplomaciacar"></p>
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
                                                    <p class="mods" id="disfrazarsecar"></p>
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
                                                    <p id="enganyar_ajena"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="attrb_basicos">Engañar<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="enganyarcar"></p>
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
                                                    <p class="mods" id="equilibriodes"></p>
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
                                                    <p class="mods" id="escapismodes"></p>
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
                                                    <p class="mods" id="escondersedes"></p>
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
                                                    <p class="mods" id="escucharsab"></p>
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
                                                    <p class="mods" id="falsificarint"></p>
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
                                                    <p class="mods" id="informaticaint"></p>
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
                                                    <p class="mods" id="intimidarcar"></p>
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
                                                    <div class="col-3">
                                                    <p class="attrb_basicos">Inutilizar mecanismo</p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="inutilizar_mecanismoint"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="inutilizar_mecanismo_ran"></p>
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
                                                    <p class="mods" id="juegosazarsab"></p>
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
                                                    <p class="mods" id="juegos_manosdes"></p>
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
                                                    <div class="col-3">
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
                                                    <div class="col-3">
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
                                                    <p class="mods" id="montardes"></p>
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
                                                    <p class="mods" id="nadarvig"></p>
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
                                                    <p class="mods" id="observarsab"></p>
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
                                                    <p class="mods" id="pilotardes"></p>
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
                                                    <p class="mods" id="piruetasdes"></p>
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
                                                    <p class="mods" id="profesionsab"></p>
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
                                                    <p class="attrb_basicos">Recabar Info.<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    </div>
                                                    <div class="col-2">
                                                    <p class="mods" id="recabarinfocar"></p>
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
                                                    <p class="mods" id="repararint"></p>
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
                                                    <p class="mods" id="saltarvig"></p>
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
                                                    <p class="mods" id="sigilodes"></p>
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
                                                    <p class="mods" id="supervivenciasab"></p>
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
                                                    <p class="mods" id="tasacionint"></p>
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
                                                    <p class="mods" id="tratoanimcar"></p>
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
                                                    <p class="mods" id="treparvig"></p>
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
                                             <div  class="container arbol_habilidades_fuerza mt-5 justify-content-center align-items-center">
                                                <div class="row rangos mt-3">
                                                    
                                                        <p class="attrb_basicos" id="rangos">Rangos:</p>
                                                        <div class="row rango_cubierta ml-5">
                                                        <p class="attrb_basicos ml-2" id="rango_fuerza_min"></p>
                                                        <p class="attrb_basicos">/</p>
                                                        <p class="attrb_basicos" id="rango_fuerza_max"></p>
                                                        </div>
                                                </div>
                                            
                                                <div class="row mt-1">
                                                 
  
                                                        <p class="col-4 leyenda">Habilidad</p>
                                                   
                                                 
                                                        <p class="col leyenda">Dote</p>
                                                   

                                                        <p class="col leyenda">Mod.Car</p>
                                                    
               
                                                        <p class="col leyenda">Rango</p>
                                                    

                                                        <p class="col leyenda mr-1">Mod.Diver.</p>
                                                   

                                                        <p class="col leyenda">Mod. Hab.</p>
                                                    
                                                
                                                </div>
                                                                                             
                                                <div class="row mt-1">
                                                    
                                                    <p class="col-4 attrb_basicos">Afectar Mente</p>
                                                   
                                                    <p class="col attrb_basicos">Alt</p>
                                                   
                                                    <p class="col mods ml-2" id="afectarmentecar"></p>
                                                   
                                                    <p class="col mods ml-2" id="afectarmente_ran"></p>
                                                  
                                                    <p class="col mods ml-2" id="afectarmentediver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_mente"></p>
                                                    
                                                </div>

                                                <div class="row mt-1">
                                                    
                                                    <p class="col-4 attrb_basicos">Amistad<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                   
                                                    <p class="col attrb_basicos">Fuer</p>
                                                 
                                                    <p class="col mods ml-2" id="amistadcar"></p>
                                                   
                                                    <p class="col mods ml-2" id="amistad_ran"></p>
                                                   
                                                    <p class="col mods ml-2" id="amistaddiver"></p>
                                                    
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_amistad"></p>
                                                   
                                                </div>

                                                <div class="row mt-1">
                                                    
                                                    <p class="col-4 attrb_basicos">Curar al prójimo<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                  
                                                    <p class="col attrb_basicos">Alt</p>
                                                    
                                                    <p class="col mods ml-2" id="curaralprojimosab"></p>
                                                   
                                                    <p class="col mods ml-2" id="curaralprojimo_ran"></p>
                                                   
                                                    <p class="col mods ml-2" id="curaralprojimodiver"></p>
                                                  
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_curaralprojimo"></p>
                                                    
                                                </div>

                                                <div class="row mt-1">
                                                   
                                                    <p class="col-4 attrb_basicos">Curarte<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                   
                                                    <p class="col attrb_basicos">Con</p>
                                                   
                                                    <p class="col mods ml-2" id="curarunomismocar"></p>
                                                  
                                                    <p class="col mods ml-2" id="curarunomismo_ran"></p>
                                                    
                                                    <p class="col mods ml-2" id="curarunomismodiver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_curarunomismo"></p>
                                                   
                                                </div>

                                                <div class="row mt-1">
                                                   
                                                    <p class="col-4 attrb_basicos">Defensa de Fuerza</p>
                                                  
                                                    <p class="col attrb_basicos">Con</p>
                                                   
                                                    <p class="col mods ml-2" id="defensafuerzacar"></p>
                                                  
                                                    <p class="col mods ml-2" id="defensafuerza_ran"></p>
                                                   
                                                    <p class="col mods ml-2" id="defensafuerzadiver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_defensafuerza"></p>
                                                    
                                                </div>

                                                <div class="row mt-1">
                                                    
                                                    <p class="col-4 attrb_basicos textocontraido">Drenar Energía<img src="assets/img/conversor/simbolo_no_entrenada.png"><img src="assets/img/conversor/vader.png"></p>
                                                   
                                                    <p class="col attrb_basicos">Alt</p>
                                                  
                                                    <p class="col mods ml-2" id="drenarenergiacon"></p>
                                                   
                                                    <p class="col mods ml-2" id="drenarenergia_ran"></p>
                                                 
                                                    <p class="col mods ml-2" id="drenarenergiadiver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_curarunomismo"></p>
                                                   
                                                </div>

                                                <div class="row mt-1">
                                                   
                                                    <p class="col-4 attrb_basicos">Empatía<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                 
                                                    <p class="col attrb_basicos">Fuer</p>
                                                 
                                                    <p class="col mods ml-2" id="empatiasab"></p>
                                                 
                                                    <p class="col mods ml-2" id="empatia_ran"></p>
                                                    
                                                    <p class="col mods ml-2" id="empatiadiver"></p>
                                                  
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_empatia"></p>
                                                   
                                                </div>

                                                <div class="row mt-1">
                                                   
                                                    <p class="col-4 attrb_basicos">Estrangular<img src="assets/img/conversor/simbolo_no_entrenada.png"><img src="assets/img/conversor/vader.png"></p>
                                                
                                                    <p class="col attrb_basicos">Alt</p>
                                                   
                                                    <p class="col mods ml-2" id="estrangularint"></p>
                                                   
                                                    <p class="col mods ml-2" id="estrangulamiento_ran"></p>
                                                   
                                                    <p class="col mods ml-2" id="estrangulamientodiver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_estrangulamiento"></p>
                                                    
                                                </div>

                                                <div class="row mt-1">
                                                    
                                                    <p class="col-4 attrb_basicos">Golpe de Fuerza<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                  
                                                    <p class="col attrb_basicos">Fuer</p>
                                                   
                                                    <p class="col mods ml-2" id="golpefuerzaint"></p>
                                                  
                                                    <p class="col mods ml-2" id="golpefuerza_ran"></p>
                                                   
                                                    <p class="col mods ml-2" id="golpefuerzadiver"></p>
                                                  
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_golpefuerza"></p>
                                                    
                                                </div>

                                                <div class="row mt-1">
                                                    
                                                    <p class="col-4 attrb_basicos">Ilusión</p>
                                                  
                                                    <p class="col attrb_basicos">Alt</p>
                                                    
                                                    <p class="col mods ml-2" id="ilusioncar"></p>
                                                   
                                                    <p class="col mods ml-2" id="ilusion_ran"></p>
                                                  
                                                    <p class="col mods ml-2" id="ilusiondiver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_ilusion"></p>
                                                   
                                                </div>

                                                

                                                <div class="row mt-1">
                                                    
                                                    <p class="attrb_basicos col-12">Las habilidades con <img src="assets/img/conversor/simbolo_no_entrenada.png"> pueden usarse sin ser entrenadas. El uso de esta habilidad <img src="assets/img/conversor/vader.png">
                                                confiere 1 punto del Lado Oscuro.</p>
                                                    
                                              
                                                </div>


                                                
                                </div><!--Aquí terminan las habilidades de la Fuerza-->
                                            
                                            <!--Aquí empiezan las dotes de la Fuerza-->
                                            
                                            <div class="container arbol_habilidades_fuerza mt-5">

                                                <div class="row rangos mt-5">
                                                    
                                                    
                                                 </div>

                                            <div class="row mt-1">
                                                 
                                                                             
                                            <p class="col-4 leyenda">Habilidad</p>
                                                   
                                                 
                                                   <p class="col leyenda">Dote</p>
                                              

                                                   <p class="col leyenda">Mod.Car</p>
                                               
          
                                                   <p class="col leyenda">Rango</p>
                                               

                                                   <p class="col leyenda mr-1">Mod.Diver.</p>
                                              

                                                   <p class="col leyenda">Mod. Hab.</p>
                                             </div>

                                                <div class="row mt-1">
                                                    
                                                    <p class="col-4 attrb_basicos">Mejorar Caract.</p>
                                                   
                                                    <p class="col-2 attrb_basicos">Fuer</p>
                                                    
                                                    <p class="col mods ml-2" id="mejorarcarcon"></p>
                                                   
                                                    <p class="col mods ml-2" id="mejorarcar_ran"></p>
                                                    
                                                    <p class="col mods ml-2" id="mejorarcardiver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_mejoracar"></p>
                                                    
                                                </div>

                                                <div class="row mt-1">
                                                   
                                                    <p class="col-4 attrb_basicos">Mejorar sentidos</p>
                                                   
                                                    <p class="col-2 attrb_basicos">Sen</p>
                                                   
                                                    <p class="col mods ml-2" id="mejorarsentidossab"></p>
                                                    
                                                    <p class="col mods ml-2" id="mejorarsentidos_ran"></p>
                                                    
                                                    <p class="col mods ml-2" id="mejorarsentidosdiver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_mejorarsentidos"></p>
                                                   
                                                </div>

                                                <div class="row mt-1">
                                                    
                                                    <p class="col-4 attrb_basicos">Ment. Combativa</p>

                                                    <p class="col-2 attrb_basicos">Con</p>
                                                    <p class="col mods ml-2" id="mentalidadcombativacon"></p>
                                                   
                                                    <p class="col mods ml-2" id="mentalidadcombativacon_ran"></p>
                                                    
                                                    <p class="col mods ml-2" id="mentalidadcombativacondiver"></p>
                                                    
                                                    <p class="col mods mod_hab ml-2" id="total_mod_mentalidadcombativacon"></p>
                                                   
                                                    
                                                    <p class="col mods ml-2" id="golpefuerzaint"></p>
                                                   
                                                    <p class="col mods ml-2" id="golpefuerza_ran"></p>
                                                    
                                                    <p class="col mods ml-2" id="golpefuerzadiver"></p>
                                                    
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_golpefuerza"></p>
                                                   
                                                </div>

                                                <div class="row mt-1">
                                                    
                                                    <p class="col-4 attrb_basicos">Miedo<img src="assets/img/conversor/simbolo_no_entrenada.png"><img src="assets/img/conversor/vader.png"></p>
                                                  
                                                    <p class="col-2 attrb_basicos">Sen</p>
                                                   
                                                    <p class="col mods ml-2" id="miedosab"></p>
                                                    
                                                    <p class="col mods ml-2" id="miedo_ran"></p>
                                                    
                                                    <p class="col mods ml-2" id="miedodiver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_miedo"></p>
                                                  
                                                </div>

                                                <div class="row mt-1">
                                                    
                                                    <p class="col-4 attrb_basicos">Mover objeto<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                  
                                                    <p class="col-2 attrb_basicos">Alt</p>
                                                   
                                                    <p class="col mods ml-2" id="moverobjetoint"></p>
                                                    
                                                    <p class="col mods ml-2" id="moverobjeto_ran"></p>
                                                    
                                                    <p class="col mods ml-2" id="moverobjetodiver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_moverobjeto"></p>
                                                    
                                                </div>

                                                <div class="row mt-1">
                                                    
                                                    <p class="col-4 attrb_basicos">Rayo<img src="assets/img/conversor/simbolo_no_entrenada.png"><img src="assets/img/conversor/vader.png"></p>
                                                   
                                                    <p class="col-2 attrb_basicos">Alt</p>
                                                   
                                                    <p class="col mods ml-2" id="rayofuerzaint"></p>
                                                    
                                                    <p class="col mods ml-2" id="rayofuerza_ran"></p>
                                                   
                                                    <p class="col mods ml-2" id="rayofuerzadiver"></p>
                                                    
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_rayofuerza></p>
                                                   
                                                </div>

                                                <div class="row mt-1">
                                                   
                                                    <p class="col-4 attrb_basicos">Sigilo de Fuerza<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                   
                                                    <p class="col-2 attrb_basicos">Con</p>
                                                    
                                                    <p class="col mods ml-2" id="sigilofuerzacar"></p>
                                                    
                                                    <p class="col mods ml-2" id="sigilofuerza_ran"></p>
                                                   
                                                    <p class="col mods ml-2" id="sigilofuerzadiver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_sigilofuerza"></p>
                                                    
                                                </div>

                                                <div class="row mt-1">
                                                    
                                                    <p class="col-4 attrb_basicos">Telepatía</p>
                                                    
                                                    <p class="col-2 attrb_basicos">Sen</p>
                                                    
                                                    <p class="col mods ml-2" id="telepatiasab"></p>
                                                  
                                                    <p class="col mods ml-2" id="telepatia_ran"></p>
                                                   
                                                    <p class="col mods ml-2" id="telepatiadiver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_telepatia"></p>
                                                   
                                                </div>

                                                <div class="row mt-1">
                                                   
                                                    <p class="col-4 attrb_basicos">Ver Fuerza<img src="assets/img/conversor/simbolo_no_entrenada.png"></p>
                                                    
                                                    <p class="col-2 attrb_basicos">Sen</p>
                                                   
                                                    <p class="col mods ml-2" id="verfuerzasab"></p>
                                                   
                                                    <p class="col mods ml-2" id="verfuerza_ran"></p>
                                                   
                                                   
                                                    <p class="col mods ml-2" id="verfuerzadiver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_verfuerza"></p>
                                                
                                                </div>

                                                <div class="row mt-1">
                                                   
                                                    <p class="col-4 attrb_basicos">Videncia</p>
                                                    
                                                    <p class="col-2 attrb_basicos">Sen</p>
                                                   
                                                    <p class="col mods ml-2" id="videnciasab"></p>
                                                   
                                                    <p class="col mods ml-2" id="videncia_ran"></p>
                                                   
                                                    <p class="col mods ml-2" id="videnciadiver"></p>
                                                   
                                                    <p class="col mods mod_hab ml-2" id="total_mod_afectar_videncia"></p>
                                                    
                                                </div>
                                                <div class="row mt-1">
                                                   
                                                    <p class="attrb_basicos">Las habilidades con <img src="assets/img/conversor/simbolo_no_entrenada.png"> pueden usarse sin ser entrenadas. El uso de esta habilidad <img src="assets/img/conversor/vader.png">
                                                confiere 1 punto del Lado Oscuro.</p>
                                                   
                                                    
                                                </div>
                                                

                                            </div><!--Aquí terminan las Dotes de la Fuerza-->





                                        </div><!--Aquí termina el contenedor de habilidades y dotes de la Fuerza-->

                                         <!--Aquí empiezan las dotes-->
                            
  <div class="container row seccionDos">
                        <div class="container dotes">
                            <div class="row">
                                <div class="col-12">
                                     <p class="rangos_dotes">Dotes y mejoras</p>
                                </div>
                                <div class="opcionesDotes" id="dotes"></div>
                            </div>            
                                        

                        </div>
  </div>

<!--Aquí empiezan las secciones de los créditos y equipo-->

                                    <div class="container seccionDos">
                                            <div class="row">
                                                <div class="col-3">
                                                    <p class="attrb_basicos mr-1">Créditos:</p>
                                                
                                                
                                                    <p class="mods" id="creditos"></p>
                                                </div>

                                            
                                                <div class="col-3">
                                                    <p class="attrb_basicos mr-1">Idiomas y Rasgos:</p>
                                               
                                                    <p class="mods" id="notas"></p>
                                                </div>

                                                <div class="col-6">
                                                    <p class="attrb_basicos mr-1">Equipo:</p>
                                                
                                                    <p class="caja_creditos mr-1" id="equipoD20"></p>
                                                </div>
                                                <div class="col-6">
                                                    <p class="attrb_basicos mr-1">Armas:</p>
                                               
                                                    <p class="caja_creditos" id="armas_D20"></p>
                                                </div>
                                                <div class="col-3">
                                                    <p class="attrb_basicos mr-1">Armaduras:</p>
                                               
                                                    <p class="caja_creditos" id="armaduras_D20"></p>
                                                </div>
                                                <div class="col-3">
                                                    <p class="attrb_basicos mr-1">Útiles:</p>
                                                
                                                    <p class="caja_creditos" id="utiles_D20"></p>
                                                </div>

                                            </div>
                                        </div>

                                            <!-- Aquí empiezan las dotes de Raza-->
                                        <!-- <div class="container dotes">
                                            <div class="row col-12">
                                                <p class="rangos_dotes">Dotes de Raza</p>
                                            </div>
                                        <div class="row">
                                            <div class="col">
                                                <p clasS="attrb_basicos" id="dotesraza"></p>
                                            </div>
                                        </div>
                                        </div>    -->
                                        <!-- Aquí terminan las dotes de Raza-->

                                        </div><!--Div de cierre de los créditos y equipo-->




<!-- 
                                <div class="container dotes_force seccionDos">

                                   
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

                                         
                                </div> -->

                               

                                </div>
                                     




                                    <!--Aquí terminan las dotes-->
                                    
                                        
                    </div> 
                                
                                    
                                    </div> <!-- Div de cierre del contenedor de la hoja D20-->
                                        

                                        <!--aquí termina la ficha D20-->
                   
                   
                                                
                                         <!--Aquí están los divs de los menús emergentes para añadir habilidades personalizados
                                                        a los atributos-->
                                            <!--NUEVA HABILIDAD PARA DESTREZA-->
                                        <div class="popup_cerrado container content_des_new_hab" id="windowClosedDes">
                                            <div class="content_new_hab">
                                                
                                                <form name="newHabDes" method="POST">
                                                <input class="atributos" name="atributoDes" type="text" id="atributoDes"></input>
                                                <select class="cajas_texto float_right" name="dadoDes">
                                                    <?php
                                                     codigoDadosD6();
                                                     ?>
                                                </select>
                                                
                                                <br><br>
                                                
                                                <button class="d6btn" id="btn_convertir_d" type="button" value="Enviar" onclick="addnewhabdes()">Enviar</button>
                                                <input class="d6btn" value="cancelar" id="btn_cancelar_d" type="button">Cancelar</input>
                                                </form>
                                                    
                                            </div>                  
                                        </div>              
                                         <!--NUEVA HABILIDAD PARA CONOCIMIENTOS-->
                                         <div class="popup_cerrado container content_des_new_hab" id="windowClosedCon">
                                            <div class="content_new_hab">
                                                <form name="newHabCon" method="POST">
                                                <input class="atributos" name="atributoCon" type="text" id="atributoCon">CON
                                                <select class="cajas_texto float_right" name="dadoCon">
                                                    <?php
                                                     codigoDadosD6();
                                                     ?>
                                                </select>
                                                
                                                <br><br>
                                                
                                                <button class="d6btn" id="btn_convertir_c" type="button" value="Enviar" onclick="addnewhabcono()">Enviar</button>
                                                <button class="d6btn" value="cancelar" id="btn_cancelar_c" type="button">Cancelar</button>
                                            </div>                  
                                        </div>
                                         
                                        <!--NUEVA HABILIDAD PARA MECÁNICA-->
                                         <div class="popup_cerrado container content_des_new_hab" id="windowClosedMec">
                                            <div class="content_new_hab">
                                                <form name="newHabMec" method="POST">
                                                <input class="atributos" name="atributoMec" type="text" id="atributoMec">
                                                <select class="cajas_texto float_right" name="dadoMec">
                                                    <?php
                                                     codigoDadosD6();
                                                     ?>
                                                </select>
                                                
                                                <br><br>
                                                
                                                <button class="d6btn" id="btn_convertir_m" type="button" value="Enviar" onclick="addnewhabmec()">Enviar</button>
                                                <button class="d6btn" value="cancelar" id="btn_cancelar_m" type="button">Cancelar</button>
                                            </div>                  
                                        </div>       
                                        
                                        <!--NUEVA HABILIDAD PARA PERCEPCIÓN-->
                                         <div class="popup_cerrado container content_des_new_hab" id="windowClosedPer">
                                            <div class="content_new_hab">
                                                <form name="newHabPer" method="POST">
                                                <input class="atributos" name="atributoPer" type="text" id="atributoPer">
                                                <select class="cajas_texto float_right" name="dadoPer">
                                                    <?php
                                                     codigoDadosD6();
                                                     ?>
                                                </select>
                                                
                                                <br><br>
                                                
                                                <button class="d6btn" id="btn_convertir_p" type="button" value="Enviar" onclick="addnewhabper()">Enviar</button>
                                                <button class="d6btn" value="cancelar" id="btn_cancelar_p" type="button">Cancelar</button>
                                            </div>                  
                                        </div>       
                                         
                                        <!--NUEVA HABILIDAD PARA FORTALEZA-->
                                         <div class="popup_cerrado container content_des_new_hab" id="windowClosedFor">
                                            <div class="content_new_hab">
                                                <form name="newHabFor" method="POST">
                                                <input class="atributos" name="atributoFor" type="text" id="atributoFor">
                                                <select class="cajas_texto float_right" name="dadoFor">
                                                    <?php
                                                     codigoDadosD6();
                                                     ?>
                                                </select>
                                                <a href="#"><img src="assets/img/conversor/gnk.png" alt="eliminar"/></a>
                                                <br><br>
                                                
                                                <button class="d6btn" id="btn_convertir_f" type="button" value="Enviar" onclick="addnewhabfor()">Enviar</button>
                                                <button class="d6btn" value="cancelar" id="btn_cancelar_f" type="button">Cancelar</button>
                                            </div>                  
                                        </div>       
                                        
                                        <!--NUEVA HABILIDAD PARA TÉCNICA-->
                                         <div class="popup_cerrado container content_des_new_hab" id="windowClosedTec">
                                            <div class="content_new_hab">
                                               <form name="newHabTec" method="POST">
                                                <input class="atributos" name="atributoTec" type="text" id="atributoTec">
                                                <select class="cajas_texto float_right" name="dadoTec">
                                                    <?php
                                                     codigoDadosD6();
                                                     ?>
                                                </select>
                                                <a href="#"><img src="assets/img/conversor/gnk.png" alt="eliminar"/></a>
                                                <br><br>
                                                
                                                <button class="d6btn" id="btn_convertir_t" type="button" value="Enviar" onclick="addnewhabtec()">Enviar</button>
                                                <button class="d6btn" value="cancelar" id="btn_cancelar_t" type="button">Cancelar</button>
                                            </div>                  
                                        </div>  <!--aquí termina la sección de las nuevas habilidades-->       

                                       

                
                                                                
                                
                                    </div>
        
                                    
                                           
                                    </div>
                                       
                                        
                                        
                                        
                                        </div>      
                                        

                                     
                                                    
                                            
                                                    
                                                        
                                                
                                

                
                    
         </div>
    </div>
    
    </div> 
     
         
         
         
         
         
     </div>
    </div>
                                                      
<SCRIPT>
                                                            
    function nombrepj(){
    document.getElementById("nombre_del_pj_copia").innerText=document.getElementById("nombre_pj").value;
    }


</SCRIPT>
<script src="js/nueva_habilidad.js"></script>
<script src="js/conversor.js"></script>
<script src="js/new_hab.js"></script>
<script src="js/blindaje.js"></script>
<script src="js/razas.js"></script>
<script src="js/clases.js"></script>
<script src="js/puntos_caracteristica.js"></script>
<script src="js/modificadores_atributo.js"></script>
<script src="js/alturaypeso.js"></script>
<script src="js/caracteristicas_vitales.js"></script>
<script src="js/dotes.js"></script>
<!-- <script src="js/calculo_habilidades.js"></script> -->




 
   </body>
</html>