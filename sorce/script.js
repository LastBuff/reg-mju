document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.getElementById("carousel");
  if (!carousel) return;

  const images = carousel.children;
  const total = images.length;
  if (total === 0) return;

  let index = 0;
  const dots = document.querySelectorAll("[data-carousel-dot]");

  const updateSlide = () => {
    carousel.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle("bg-[#087A43]", i === index);
      dot.classList.toggle("bg-gray-300", i !== index);
    });
  };

  const nextBtn = document.getElementById("next");
  const prevBtn = document.getElementById("prev");

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      index = (index + 1) % total;
      updateSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      index = (index - 1 + total) % total;
      updateSlide();
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      index = i;
      updateSlide();
    });
  });

  updateSlide();
});
