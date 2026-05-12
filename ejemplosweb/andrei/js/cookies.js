var cookies=document.querySelector("#cookies_btn");
$(".avisoSobreCookies").hide();
cookies.addEventListener("click",ocultar,false);
document.cookie="cookie=1";
function ocultar(){
$(".cookies").addClass("cookies_ocultar");
$(".cookies").removeClass("cookies");
$(".avisoSobreCookies").show();
}

var cookies=document.querySelector("#cookies_btn2");
cookies.addEventListener("click",ocultar,false);
document.cookie="cookie=1";

var cerrarDiv=document.querySelector("#cerrarDiv");

cerrarDiv.addEventListener("click",cerrar,false);

function cerrar(){
    $(".avisoSobreCookies").hide();
}
