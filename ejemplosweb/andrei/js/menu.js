var altura = $('.menu').offset().top;
	
	$(window).on('scroll', function(){
		if ( $(window).scrollTop() > altura ){
			$('.menu').addClass('menu-fixed');
		} else {
			$('.menu').removeClass('menu-fixed');
		}
	});

var menuPrincipal=document.getElementById("hamburguesa");

	function mostrarMP(){
	  var a=document.getElementById("menu");
	  a.classList.toggle("menu_desplegado");
	}
	
	menuPrincipal.addEventListener("click", mostrarMP);
	