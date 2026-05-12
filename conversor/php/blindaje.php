<?php

function blindaje() {
    
       echo '<option value="" selected="selected"></option>';

       echo '<option class="blindaje_opts" disabled>Blindaje ligero</option>';

         echo '<option  class="cajas_texto" value="cascoychalecoprotectores">Casco y chaleco protectores</option>';
         echo '<option class="cajas_texto" value="monodecombate">Mono de Combate</option>';
          echo '<option class="cajas_texto" value="trajedevueloacolchado">Traje de vuelo acolchado</option>';

       echo '<option class="blindaje_opts" disabled>Blindaje intermedio</option>';

          echo '<option class="cajas_texto" value="blindajeacolchadodecombate">Blindaje acolchado de combate</option>';
          echo '<option class="cajas_texto" value="blindajeintermediodecombate">Blindaje intermedio de combate</option>';
          echo '<option class="cajas_texto" value="trajedevueloblindado">Traje de vuelo blindado</option>';

       echo '<option class="blindaje_opts" disabled>Blindaje pesado</option>';

          echo '<option class="cajas_texto" value="blindajepesadodecombate">Blindaje Pesado de Combate</option>';
           echo '<option class="cajas_texto" value="trajeespacialblindado">Traje espacial blindado</option>';

        echo '<option class="blindaje_opts" disabled>Blindaje potenciado</option>';

        echo '<option class="cajas_texto" value="armazondecombate">Armazón de combate</option>';
        echo '<option class="cajas_texto" value="blindajedesoldadodeasalto">Blindaje de soldado de asalto</option>';
           echo '<option class="cajas_texto" value="trajepotenciadocorelliano">Traje potenciado corelliano</option>';
     
        
    }

    blindaje();



?>