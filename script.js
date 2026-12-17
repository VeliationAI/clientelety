(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const menuBtn = document.querySelector(".menu-btn");
  const mobileNav = document.getElementById("mobile-nav");

  if (menuBtn && mobileNav) {
    const closeMenu = () => {
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Open menu");
    };

    menuBtn.addEventListener("click", () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  const pixelField = document.getElementById("hero-pixels");
  if (pixelField) {
    const count = window.innerWidth < 720 ? 42 : 88;
    const colors = [
      ["rgba(96, 165, 250, 0.7)", "rgba(96, 165, 250, 0.35)"],
      ["rgba(124, 92, 255, 0.7)", "rgba(124, 92, 255, 0.3)"],
      ["rgba(76, 201, 240, 0.7)", "rgba(76, 201, 240, 0.28)"],
      ["rgba(165, 180, 252, 0.55)", "rgba(165, 180, 252, 0.22)"],
    ];

    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const pixel = document.createElement("span");
      pixel.className = "pixel";
      const [color, glow] = colors[i % colors.length];
      const size = 4 + Math.random() * 10;
      pixel.style.setProperty("--size", `${size.toFixed(1)}px`);
      pixel.style.setProperty("--color", color);
      pixel.style.setProperty("--glow", glow);
      pixel.style.setProperty("--op", (0.15 + Math.random() * 0.45).toFixed(2));
      pixel.style.setProperty("--dur", `${(2.8 + Math.random() * 4.5).toFixed(2)}s`);
      pixel.style.setProperty("--delay", `${(Math.random() * 4).toFixed(2)}s`);
      pixel.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      pixel.style.top = `${(Math.random() * 100).toFixed(2)}%`;
      frag.appendChild(pixel);
    }
    pixelField.appendChild(frag);

    if (!reduceMotion) {
      const hero = document.querySelector(".hero");
      hero?.addEventListener("pointermove", (event) => {
        const rect = hero.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
        pixelField.style.setProperty("--px", `${x.toFixed(1)}px`);
        pixelField.style.setProperty("--py", `${y.toFixed(1)}px`);
      });
    }
  }

  document.querySelectorAll(".service-grid, .product-grid, .industry-grid").forEach((grid) => {
    [...grid.children].forEach((child, i) => {
      child.style.setProperty("--reveal-delay", `${Math.min(i * 0.06, 0.36)}s`);
    });
  });

  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const slides = [...carousel.querySelectorAll("[data-carousel-slide]")];
    const dots = [...carousel.querySelectorAll("[data-carousel-dot]")];
    if (!slides.length) return;

    let index = 0;
    let timer;

    const show = (next) => {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
      dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
    };

    const start = () => {
      if (reduceMotion || slides.length < 2) return;
      timer = window.setInterval(() => show(index + 1), 4500);
    };

    const stop = () => {
      if (timer) window.clearInterval(timer);
    };

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        stop();
        show(i);
        start();
      });
    });

    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", start);
    show(0);
    start();
  });

  const nodes = document.querySelectorAll("[data-reveal]");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  nodes.forEach((node) => observer.observe(node));
})();
