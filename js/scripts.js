// JavaScript Document
$(document).ready(function () {
	$("#course-slider").slick({
		dots: true,
		infinite: true,
		speed: 500,
		slidesToShow: 3,
		slidesToScroll: 1, // Scroll one slide at a time
		autoplay: true, // Enable autoplay
		autoplaySpeed: 3000,
		responsive: [
			{
				breakpoint: 1024, // Breakpoint for screens <= 1024px
				settings: {
					slidesToShow: 2,
					slidesToScroll: 1,
				},
			},
			{
				breakpoint: 720, // Breakpoint for screens <= 600px
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				},
			},
		],
	});

	$("#client-slider").slick({
		dots: true,
		infinite: true,
		speed: 1000,
		slidesToShow: 1,
		slidesToScroll: 1, // Scroll one slide at a time
		autoplay: true, // Enable autoplay
		autoplaySpeed: 10000,
		responsive: [
			{
				breakpoint: 1024, // Breakpoint for screens <= 1024px
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				},
			},
			{
				breakpoint: 720, // Breakpoint for screens <= 600px
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				},
			},
		],
	});

	$("#header-slider").slick({
		vertical: true,
		verticalSwiping: true,
		speed: 500,
		slidesToShow: 3,
		slidesToScroll: 1,
		dots: false,
		arrows: false,
		autoplay: true,
		autoplaySpeed: 4000,
		infinite: true,
		responsive: [
			{
				breakpoint: 1024, // Breakpoint for screens <= 1024px
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				},
			},
			{
				breakpoint: 720, // Breakpoint for screens <= 600px
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				},
			},
		],
	});
});

$(document).ready(function () {
	$(".contact_open").click(function () {
		//alert("Button clicked!");
		$("#contact-modal").removeClass("hidden");
	});

	$("#close-contact").click(function () {
		//alert("Button clicked!");
		$("#contact-modal").addClass("hidden");
	});
});
