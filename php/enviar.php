<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = $_POST['nombre'];
    $email = $_POST['email'];
    $telefono = $_POST['phone'];
    $mensaje = $_POST['mensaje'];

    $para = "josefceballoscastillo@gmail.com"; // ← Pon aquí tu correo
    $asunto = "Nuevo mensaje desde el formulario";
    $contenido = "Nombre: $nombre\nEmail: $email\nTeléfono: $telefono\nMensaje:\n$mensaje";
    $cabeceras = "From: $email";

    if (mail($para, $asunto, $contenido, $cabeceras)) {
        echo "Mensaje enviado correctamente";
    } else {
        echo "Error al enviar el mensaje";
    }
}
?>
