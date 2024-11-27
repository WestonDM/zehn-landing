document.addEventListener("DOMContentLoaded", function () {
	gsap.registerPlugin(ScrollTrigger);

	gsap.from(".power_tabs img", {
		scrollTrigger: {
			trigger: ".tab_cols", // Watches this container
			start: "top 80%", // Trigger animation when .power_tabs reaches 80% of the viewport
			toggleActions: "play none none none", // Play animation when triggered
			end: "bottom 20%", // End the animation when 20% is still visible
			toggleActions: "play reverse play reverse", // Replay on every scroll
			markers: false,
		},
		y: 50, // Move up by 50px
		opacity: 0, // Start fully transparent
		duration: 1, // Animation duration
		stagger: 0.5, // Add delay between each element for a cascading effect
	});

	gsap.from("#hiker", {
		scrollTrigger: {
			trigger: "#hiker-trig",
			start: "top 80%",
			end: "bottom 20%",
			toggleActions: "play reverse play reverse",
		},
		y: 100,
		x: -20,
		opacity: 1,
		scale: 0.85, // Start slightly smaller
		rotation: 0, // Slight rotation
		duration: 4,
		ease: "power3.out",
	});
});
