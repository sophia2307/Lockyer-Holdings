// Toggle mobile menu
const toggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
if (toggle && navMenu) {
	toggle.addEventListener("click", () => {
		navMenu.classList.toggle("active");
	});
}

// Smooth scroll
document.querySelectorAll("a[href^='#']").forEach(anchor => {
	anchor.addEventListener("click", function(e) {
		const target = document.querySelector(this.getAttribute("href"));
		if (target) {
			e.preventDefault();
			target.scrollIntoView({
				behavior: "smooth"
			});
		}
	});
});
