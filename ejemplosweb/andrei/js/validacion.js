
let validar=document.getElementById("enviarbtn");



function enviar(){
  
  borrar_error();//borra mensajes de error previos
   if(document.getElementById('nombre').value.length < 3 || document.getElementById('nombre').value.length > 30) {
     document.getElementById('err0').innerHTML=err[0];
     document.getElementById('nombre').focus();
     return false;
   }

   if(document.getElementById('apellidos').value.length < 3 || document.getElementById('apellidos').value.length > 30) {
    document.getElementById('err1').innerHTML=err[1];
    document.getElementById('apellidos').focus();
    return false;
  }
  
   var email=document.getElementById('email').value;
   var patron=/^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/;
   
   if(!patron.test(email)){
     document.getElementById('err2').innerHTML=err[2];
     document.getElementById('email').focus();
     return false;
   }

   var telefono=documment.getElementById("telefono").value;
   
   if(telefono.length==0 || /^\s+$/.test(telefono)){
    document.getElementById("err3").innerHTML=err[3];
   }

   var patron=/^[67]{1}[0-9]{8}$/;
   if(patron.test(telefono)==true){
    null;
    return false;
   }else{
    document.getElementById("err3").innerHTML=err[3];
   }
   let mensaje=document.getElementById("exampleFormControlTextarea1").value;

  if(mensaje === ""){
    alert("Escribe un mensaje");
    return false;
  }else {
  }
     alert("Formulario correcto: se procede al envío");
     return true;
   }
 
 var err=new Array();
 err[0]="La longitud del nombre entre 3 y 30 caracteres";
 err[1]="La longitud del apellido entre 3 y 30 caracteres";
 err[2]="Email no válido";
 err[3]="El teléfono no es válido";
 err[4]="El teléfono no es válido";

 function borrar_error(){
   document.getElementById('err1').innerHTML="";
   document.getElementById('err2').innerHTML="";
   document.getElementById('err3').innerHTML="";
   
  
 }
 



validar.addEventListener("click", enviar);