document.addEventListener("DOMContentLoaded", function () {
	gsap.registerPlugin(ScrollTrigger);

	
	/******  POWER TABS ANIM  ******/
	
	
	gsap.from(".anim_tab", {
		scrollTrigger: {
			trigger: "#power-tab-col-desk",
			start: "top 20%",
			toggleActions: "play none none none",
			endTrigger: "#brainrise-cont",
			end: "top 20%",
			toggleActions: "play reverse play reverse",
			markers: false,
		},
		y: 50,
		opacity: 0,
		duration: 1,
		stagger: 0.5,
	});
	gsap.from(".anim_tab_tab", {
		scrollTrigger: {
			trigger: "#power-tab-col-tab",
			start: "top 50%",
			toggleActions: "play none none none",
			endTrigger: "#power-tab-col-tab",
			end: "bottom 0%",
			toggleActions: "play reverse play reverse",
			markers: false,
		},
		y: 50,
		opacity: 0,
		duration: 1,
		stagger: 0.5,
	});

	
	/******  BRAINRISE ANIM  ******/
	
	
	gsap.from(".anim_tab_mob", {
		scrollTrigger: {
			trigger: ".anim_tab_mob",
			start: "top 80%",
			toggleActions: "play none none none",
			endTrigger: "#brainrise-cont",
			end: "top 50%",
			toggleActions: "play reverse play reverse",
			markers: false,
		},
		y: 50,
		opacity: 0,
		duration: 1,
		stagger: 0.5,
	});

	
	/******  HIKER ANIM  ******/
	
	
	gsap.from("#hiker", {
		scrollTrigger: {
			trigger: "#hiker-trig",
			start: "top 80%",
			endTrigger: "#hiker-trig",
			end: "bottom 0%",
			toggleActions: "play reverse play reverse",
		},
		y: 100,
		x: -20,
		opacity: 1,
		scale: 0.85,
		rotation: 0,
		duration: 4,
		ease: "power3.out",
	});

	gsap.from("#brain-img", {
		scrollTrigger: {
			trigger: "#brain-img-cont",
			start: "top 50%",
			end: "bottom 20%",
			toggleActions: "play reverse play reverse",
		},
		y: 100,
		scale: 0.85,
		duration: 4,
		ease: "power3.out",
	});

	
	/******  PRO PICS ANIM  ******/
	
	
	gsap.from(".pro_pic", {
		scrollTrigger: {
			trigger: "#blue-pros",
			start: "top 75%",
			endTrigger: "#course-slider-cont",
			end: "top 50%",
			toggleActions: "play reverse play reverse",
		},
		y: 50,
		opacity: 0,
		duration: 1.5,
		stagger: 0.25,
		ease: "power3.out",
	});
});
