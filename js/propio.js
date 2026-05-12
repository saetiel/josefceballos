let botonEnviar = document.getElementById("sendMessageButton");
let chkHumano = document.getElementById("humano");


chkHumano.addEventListener("change", function(){
    if(this.checked){
        botonEnviar.classList.remove("botonEnviar");
        botonEnviar.classList.add("botonEnviarActivado");
    }else{
        botonEnviar.classList.remove("botonEnviarActivado");
        botonEnviar.classList.add("botonEnviar");
    }
});


document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    const nombre = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefono = document.getElementById("phone").value.trim();
    const mensaje = document.getElementById("message").value.trim();
  
    document.getElementById("err1").textContent = "";
    document.getElementById("err2").textContent = "";
    document.getElementById("err3").textContent = "";
    document.getElementById("success").textContent = "";
  
    let valido = true;
  
    // Validar nombre
    if (nombre === "") {
      document.getElementById("err1").textContent = "Introduce tu nombre.";
      valido = false;
    }
  
    // Validar email
    const patronEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!patronEmail.test(email)) {
      document.getElementById("err2").textContent = "Email no válido.";
      valido = false;
    }
  
    // Validar teléfono (solo números y mínimo 9 dígitos)
    const patronTel = /^[0-9]{9,}$/;
    if (!patronTel.test(telefono)) {
      document.getElementById("err3").textContent = "Teléfono no válido.";
      valido = false;
    }
  
    // Validar mensaje (mínimo 5 caracteres y sin < ni >)
    const tieneEtiquetas = /[<>]/.test(mensaje);
    if (mensaje.length < 5) {
      document.getElementById("success").textContent = "El mensaje es demasiado corto.";
      valido = false;
    } else if (tieneEtiquetas) {
      document.getElementById("success").textContent = "El mensaje contiene caracteres no permitidos (< o >).";
      valido = false;
    }
  
    // Si todo es válido, se envía el formulario
    if (valido) {
      this.submit();
    }
  });

