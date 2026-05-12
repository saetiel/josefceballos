const menuResponsive=document.querySelector("#burguer");

menuResponsive.addEventListener("click",function(){

    let menu=document.querySelector(".ulCerrada");
    menu.classList.toggle("ulAbierta");

});