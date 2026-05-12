<?php


session_start();

function ataquebase(){
    include ("bbdd_conextion.php");

    $conexion=mysqli_connect($db_host,$db_user,$db_password,$db_nombre);

if (mysqli_connect_errno()){
    echo "Fallo al conectar con la BBDD";
    
    exit();
 }

 $_SESSION["$clasepj"];

    mysqli_set_charset($conexion,"utf8");
  
    $query="SELECT ataque_base FROM $clase WHERE nivel='".$nivelpj."'";


    $respuesta=mysqli_query($conexion,$query);

    $dato= mysqli_fetch_row($respuesta);
    
    echo $dato[0];
    
    mysqli_close($conexion);
}


?>