
<?php 	
$nombre = $_POST['nombre']; 
$apellidos = $_POST["apellidos"];	
$email = $_POST['mail']; 
$tlf=$_POST["telefono"]; 
$mensaje=htmlspecialchars($_POST["mensaje"]);
$asunto = 'Formulario Rellenado'; 	
$mensaje = "Nombre: ". $nombre. " " . $apellidos . "\n" . "Email:". $email . "\n" . "Teléfono: " . $tlf  . "\n" . "Mensaje:". " " . $mensaje; 	

if (!empty($mensaje)) {
    if (mail('josefceballoscastillo@gmail.com', $asunto, $mensaje)) {
        echo "Formulario enviado";
       
    } else {
        echo "Hubo un problema al enviar el formulario.";
    }
} else {
    echo "El campo de mensaje está vacío. Por favor, completa este campo.";
}




?>