(() => {
  const PHONE = "923364226474";
  const MESSAGE = "Hello, I want to order a wallpaper from Qaiser Paper Mart.";
  const TOTAL = 73;

  const COLLECTIONS = [
    "Floral Heritage",
    "Modern Texture",
    "Pastel Stripes",
    "Vintage Bloom",
    "Classic Damask",
    "Botanical Leaf",
    "Linen Weave",
    "Whimsical Print",
    "Minimal Geometry",
    "Rustic Wood",
    "Velvet Solid",
    "Royal Ornament",
    "Garden Vine",
    "Marble Mist",
    "Abstract Art",
    "Soft Pearl",
    "Country Charm",
    "Metropolitan",
    "Painted Petals",
    "Heritage Stripe",
  ];

  function buildWaUrl(productName) {
    const text = productName
      ? `Hello, I'm interested in "${productName}" from Qaiser Paper Mart.`
      : MESSAGE;
    return `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  }

  function pad(n) {
    return n < 10 ? "0" + n : "" + n;
  }

  function buildProducts() {
    const products = [];
    for (let i = 1; i <= TOTAL; i++) {
      const collection = COLLECTIONS[(i - 1) % COLLECTIONS.length];
      const variant = pad(Math.floor((i - 1) / COLLECTIONS.length) + 1);
      products.push({
        id: i,
        name: `${collection} ${pad(i)}`,
        code: `QPM-${pad(i)}`,
        src: `images/wp-${pad(i)}.png`,
        collection,
        variant,
      });
    }
    return products;
  }

  const PRODUCTS = buildProducts();

  function renderGrid() {
    const grid = document.getElementById("grid");
    if (!grid) return;
    const frag = document.createDocumentFragment();

    PRODUCTS.forEach((p, idx) => {
      const card = document.createElement("article");
      card.className = "card";
      card.dataset.index = idx;

      card.innerHTML = `
        <div class="card-media">
          <img
            src="${p.src}"
            alt="${p.name} — wallpaper design"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div class="card-body">
          <div>
            <h3 class="card-title">${p.name}</h3>
            <span class="card-code">${p.code}</span>
          </div>
          <span class="card-order">Order →</span>
        </div>
      `;

      card.addEventListener("click", () => openLightbox(idx));
      frag.appendChild(card);
    });

    grid.appendChild(frag);

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "60px" }
      );
      grid.querySelectorAll(".card").forEach((c) => io.observe(c));
    } else {
      grid.querySelectorAll(".card").forEach((c) => c.classList.add("in"));
    }
  }

  let currentIndex = 0;
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbOrder = document.getElementById("lightbox-order");

  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add("open"));
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    setTimeout(() => {
      lightbox.hidden = true;
      document.body.style.overflow = "";
    }, 250);
  }

  function updateLightbox() {
    const p = PRODUCTS[currentIndex];
    lbImg.src = p.src;
    lbImg.alt = p.name;
    lbCaption.textContent = `${p.name} — ${p.code}`;
    lbOrder.href = buildWaUrl(p.name);
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + PRODUCTS.length) % PRODUCTS.length;
    updateLightbox();
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % PRODUCTS.length;
    updateLightbox();
  }

  function bindLightbox() {
    if (!lightbox) return;
    lightbox
      .querySelector(".lightbox-close")
      .addEventListener("click", closeLightbox);
    lightbox
      .querySelector(".lightbox-prev")
      .addEventListener("click", showPrev);
    lightbox
      .querySelector(".lightbox-next")
      .addEventListener("click", showNext);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    });
  }

  function initFooterYear() {
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderGrid();
    bindLightbox();
    initFooterYear();
  });
})();
