    var typed = new Typed(".text", {
        strings: ["Frontend Developer", "Java Developer", "Backend Developer"],
        typeSpeed: 100,
        backSpeed: 100,
        backDelay: 100,  
        loop: true
    });

    
document.addEventListener("scroll", () => {
  const containers = document.querySelectorAll(".container1");
  containers.forEach(container => {
    const rect = container.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      container.classList.add("visible");
    }
  });
});

  document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll('.media-item');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.2 });

    items.forEach(item => observer.observe(item));
  });

