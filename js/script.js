$('.counter').counterUp({
    delay: 10,
    time: 1000
});
AOS.init();

$('.slider-for').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: true,
  asNavFor: '.slider-nav'
});
$('.slider-nav').slick({
  slidesToShow: 4,
  slidesToScroll: 1,
  asNavFor: '.slider-for',
  arrows:false,
  centerMode: true,
  focusOnSelect: true
});
				
// card



$('.cardSlider').slick({
  infinite: true,
  slidesToShow: 3,
  slidesToScroll: 3,
  
  
prevArrow:'<button class="mybutton"><i class="fa-solid fa-arrow-left"></i></button>', 
nextArrow:'<button class="mybutton myarro"><i class="fa-solid fa-arrow-right"></button></i>' 
 });

			
