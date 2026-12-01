class Carrusel {
  constructor(carruselContainerNode, timePerSlide = 6000) {
    if (!carruselContainerNode) return;

    this.carrusel = carruselContainerNode;
    this.cinta = this.carrusel.querySelector(".cinta");
    if (!this.cinta) return;

    this.slides = [...this.cinta.querySelectorAll(".slide")];
    this.slideCount = this.slides.length;
    this.currentSlideIndex = 0;
    this.slideDirection = 1;
    this.interval = timePerSlide;
    this.timeOutId = null;
    this.indexBtns = [];
    this.createNavigation();
    this.tick();
  }

  tick() {
    if (this.slideCount > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.timeOutId = setTimeout(this.move.bind(this), this.interval);
    }
  }

  move() {
    this.moveToIndex(this.currentSlideIndex + this.slideDirection);
  }

  moveToIndex(toIndex) {
    clearTimeout(this.timeOutId);
    this.currentSlideIndex = toIndex;
    if (this.currentSlideIndex >= this.slideCount) {
      this.currentSlideIndex = 0;
    }
    if (this.currentSlideIndex < 0) {
      this.currentSlideIndex = this.slideCount - 1;
    }

    this.cinta.style.transform = `translateX(-${this.currentSlideIndex * 100}%)`;

    for (let i = 0; i < this.indexBtns.length; i++) {
      if (i === this.currentSlideIndex) {
        this.indexBtns[i].classList.add("active");
        this.indexBtns[i].setAttribute("aria-pressed", "true");
      } else {
        this.indexBtns[i].classList.remove("active");
        this.indexBtns[i].setAttribute("aria-pressed", "false");
      }
    }
    this.tick();
  }

  createNavigation() {
    if (this.slideCount < 2) return;

    const btnNavLeft = document.createElement("BUTTON");
    const btnNavRight = document.createElement("BUTTON");
    btnNavLeft.type = "button";
    btnNavRight.type = "button";
    btnNavLeft.innerHTML = "&#10094;";
    btnNavRight.innerHTML = "&#10095;";
    btnNavLeft.setAttribute("aria-label", "Certificado anterior");
    btnNavRight.setAttribute("aria-label", "Certificado siguiente");
    btnNavLeft.classList.add("carrusel-btn", "carrusel-btn-left");
    btnNavRight.classList.add("carrusel-btn", "carrusel-btn-right");

    btnNavLeft.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.moveToIndex(this.currentSlideIndex - 1);
    });
    btnNavRight.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.moveToIndex(this.currentSlideIndex + 1);
    });

    this.carrusel.appendChild(btnNavLeft);
    this.carrusel.appendChild(btnNavRight);

    const NavIndexBtns = document.createElement("DIV");
    NavIndexBtns.classList.add("carrusel-index");
    NavIndexBtns.setAttribute("aria-label", "Seleccionar certificado");
    for (let i = 0; i < this.slideCount; i++) {
      const btnIndex = document.createElement("BUTTON");
      btnIndex.type = "button";
      btnIndex.classList.add("index-btn");
      btnIndex.setAttribute("aria-label", `Mostrar certificado ${i + 1}`);
      btnIndex.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      if (i === 0) btnIndex.classList.add("active");
      btnIndex.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.moveToIndex(i);
      });
      this.indexBtns.push(btnIndex);
      NavIndexBtns.appendChild(btnIndex);
    }
    this.carrusel.appendChild(NavIndexBtns);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const carruselNode = document.querySelector(".course-diploma__gallery.carrusel");
  if (carruselNode) new Carrusel(carruselNode);
});
