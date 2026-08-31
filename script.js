const BRAND_CONFIG = {
  name: "Nathy Bressan",
  whatsappNumber: "5548999681707",
  instagramHandle: "nathybressanunhas",
  instagramUrl: "https://www.instagram.com/nathybressanunhas/",
  messages: {
    default: "Oi, Nathy! Vi seu trabalho no site e gostaria de agendar um horário.",
    portfolio: "Oi, Nathy! Vi seu trabalho no site e gostaria de fazer minhas unhas.",
    fibra: "Oi, Nathy! Vi o alongamento em fibra de vidro no site e gostaria de agendar.",
    banho: "Oi, Nathy! Vi o banho de gel no site e gostaria de agendar.",
    gel: "Oi, Nathy! Vi a esmaltação em gel no site e gostaria de agendar.",
    blindagem: "Oi, Nathy! Vi a blindagem no site e gostaria de agendar.",
    manicure: "Oi, Nathy! Vi a manicure tradicional no site e gostaria de agendar.",
    pedicure: "Oi, Nathy! Vi a pedicure tradicional no site e gostaria de agendar.",
    plastica: "Oi, Nathy! Vi a plástica dos pés no site e gostaria de agendar.",
    remocao: "Oi, Nathy! Vi a remoção de alongamento no site e gostaria de agendar.",
    massagem: "Oi, Nathy! Vi a massagem relaxante no site e gostaria de incluir no horário."
  }
};

const SERVICES_DATA = [
  {
    id: "fibra",
    name: "Fibra de vidro",
    category: "alongamento",
    categoryLabel: "Alongamento",
    badge: "Mais pedido",
    price: "R$ 250",
    maintenance: "R$ 145",
    image: "assets/svc-fibra.webp",
    wa: "fibra",
    description: "Alongamento em fibra de vidro, resistente e leve, no formato e tamanho que você escolher, sempre depois da avaliação do leito natural, para durar sem quebrar nem lascar.",
    specs: ["Aplicação R$ 250", "Manutenção R$ 145", "Cerca de duas horas para um resultado completo", "Manutenção ideal a cada 15 a 20 dias"]
  },
  {
    id: "banho",
    name: "Banho de gel",
    category: "gel",
    categoryLabel: "Cobertura",
    price: "R$ 150",
    maintenance: "R$ 120",
    image: "assets/svc-banho.webp",
    wa: "banho",
    description: "Camada de gel sobre a unha natural: resistência e brilho, com o comprimento que você já tem.",
    specs: ["Aplicação R$ 150", "Manutenção R$ 120"]
  },
  {
    id: "gel",
    name: "Esmaltação em gel",
    category: "gel",
    categoryLabel: "Cobertura",
    price: "R$ 100",
    maintenance: "Não tem manutenção",
    image: "assets/svc-gel.webp",
    wa: "gel",
    description: "Cor e brilho em gel, para quem quer um acabamento duradouro sem alongar.",
    specs: ["Aplicação R$ 100", "Não tem manutenção"]
  },
  {
    id: "blindagem",
    name: "Blindagem",
    category: "gel",
    categoryLabel: "Proteção",
    price: "R$ 100",
    image: "assets/svc-blindagem.webp",
    wa: "blindagem",
    description: "Proteção da unha natural, com acabamento liso e brilho, ideal para quem quer fortalecer sem alongar.",
    specs: ["Aplicação R$ 100"]
  },
  {
    id: "manicure",
    name: "Manicure tradicional",
    category: "tradicionais",
    categoryLabel: "Mãos",
    price: "R$ 50",
    image: "assets/svc-manicure.webp",
    wa: "manicure",
    description: "Cutilagem e esmaltação das mãos.",
    specs: ["Cutilagem e esmaltação", "R$ 50"]
  },
  {
    id: "pedicure",
    name: "Pedicure tradicional",
    category: "pes",
    categoryLabel: "Pés",
    price: "R$ 55",
    image: "assets/svc-pedicure.webp?v=2",
    wa: "pedicure",
    description: "Cutilagem e esmaltação dos pés.",
    specs: ["Cutilagem e esmaltação", "R$ 55"]
  },
  {
    id: "plastica",
    name: "Plástica dos pés",
    category: "pes",
    categoryLabel: "Pés",
    price: "R$ 70",
    image: "assets/svc-plastica.webp",
    wa: "plastica",
    description: "Remoção das células mortas para um resultado mais liso e cuidado.",
    specs: ["Remoção das células mortas", "R$ 70"]
  },
  {
    id: "remocao",
    name: "Remoção de alongamento",
    category: "alongamento",
    categoryLabel: "Alongamento",
    price: "R$ 50",
    image: "assets/svc-remocao.webp",
    wa: "remocao",
    description: "Remoção feita do jeito certo, para a unha natural continuar saudável.",
    specs: ["Remoção R$ 50", "Quando feito e removido corretamente, as unhas continuam saudáveis"]
  },
  {
    id: "massagem",
    name: "Massagem relaxante",
    category: "pes",
    categoryLabel: "Cortesia",
    price: "Cortesia",
    image: "assets/svc-massagem.webp",
    wa: "massagem",
    description: "Cortesia no atendimento, para o momento na cadeira ser também de descanso.",
    specs: ["Cortesia"]
  }
];

const TESTIMONIALS_DATA = [
  {
    name: "Ângela Cardoso",
    quote: "Nathy deixou as minhas unhas lindas e impecáveis. Ela é muito simpática e excelente no que faz. Sou cliente há 3 anos. A delicadeza e o trabalho dela são demais. Ambiente acolhedor. Sempre tomo meu cafezinho expresso quando estou lá. Minhas unhas duram de 20 a 30 dias."
  },
  {
    name: "Cynara Araujo",
    quote: "Trabalho da Nathy é perfeito. Sou cliente dela há anos, tentei fazer o alongamento das unhas em outros lugares e não duram, quebrava e lascava no primeiro dia. Os produtos que ela usa são os melhores, porque como ela mesma fala: é para durar."
  },
  {
    name: "Adriana Araújo",
    quote: "Profissional excelente. Para mim, que sou chata com as minhas unhas, achei a pessoa certa. 3 anos e meio cuidando das minhas unhas."
  },
  {
    name: "Helen Cardoso",
    quote: "Excelente atendimento, sempre atenciosa e cuidadosa. Ambiente aconchegante. O resultado é sempre incrível. Possui uma diversidade de cores para esmaltação das unhas, e técnicas de acordo com a necessidade."
  },
  {
    name: "Thaís Grossmann",
    quote: "Excelente profissional, além de um studio super limpo e organizado. Tudo feito com carinho. Super recomendo."
  },
  {
    name: "Íris Ferrera",
    quote: "Eu amo o trabalho da Nathy. Ela faz tudo com muito cuidado e carinho e deixa as unhas da gente uma loucura de lindas. Super recomendo."
  },
  {
    name: "Angélica Castro",
    quote: "Excelente profissional. Unhas perfeitas. Entrega seu melhor sempre."
  },
  {
    name: "Luciane Bittencourt",
    quote: "Muito atenciosa com cada cliente. Fui muito bem atendida e as unhas são perfeitas. Super indico."
  },
  {
    name: "Thaís Noronha",
    quote: "A Nathy é a melhor. Muito querida, faz um trabalho impecável e nos atende com todo carinho. Indico muito."
  },
  {
    name: "Gizeli Gonçalves",
    quote: "Bom atendimento, trabalho de qualidade e ágil. A melhor de Tubarão."
  }
];

const GALLERY_DATA = [
  { src: "assets/svc-fibra.webp", alt: "Alongamento em fibra de vidro, formato amêndoa em rosa brilhante", caption: "Fibra de vidro", pos: "50% 50%" },
  { src: "assets/svc-banho.webp", alt: "Banho de gel com francesa clássica", caption: "Banho de gel", pos: "50% 50%" },
  { src: "assets/svc-gel.webp", alt: "Esmaltação em gel vermelho brilhante", caption: "Esmaltação em gel", pos: "50% 50%" },
  { src: "assets/svc-manicure.webp", alt: "Manicure tradicional em verde-oliva fosco", caption: "Manicure tradicional", pos: "50% 50%" }
];

function waUrl(key) {
  const text = BRAND_CONFIG.messages[key] || BRAND_CONFIG.messages.default;
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function priceNote(service) {
  if (service.price === "Cortesia") return "No horário";
  if (!service.maintenance) return "Aplicação";
  if (service.maintenance.toLowerCase().includes("não")) return "Sem manutenção";
  return `Manutenção ${service.maintenance}`;
}

document.addEventListener("DOMContentLoaded", () => {
  wireWhatsApp();
  initHeader();
  initMobileMenu();
  initServicesCatalog();
  initHeroVideo();
  initTestimonialsCarousel();
  initSpaceCarousel();
  initFaqAccordion();
  initGalleryLightbox();
  initServiceModal();
  initScrollEffects();
});

function wireWhatsApp() {
  document.querySelectorAll("[data-wa]").forEach((el) => {
    const key = el.getAttribute("data-wa");
    el.setAttribute("href", waUrl(key));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
}

function initHeroVideo() {
  const video = document.getElementById("heroVideo");
  if (!video) return;

  video.muted = true;
  video.playsInline = true;
  video.setAttribute("playsinline", "");

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const play = () => { video.play().catch(() => {}); };

  const applyMotion = () => {
    if (reduce.matches) {
      video.pause();
      video.removeAttribute("autoplay");
      return;
    }
    play();
  };

  applyMotion();
  if (typeof reduce.addEventListener === "function") {
    reduce.addEventListener("change", applyMotion);
  }

  const stage = video.closest(".hero-section") || video;
  const io = new IntersectionObserver(([entry]) => {
    if (reduce.matches) return;
    if (entry.isIntersecting) play();
    else video.pause();
  }, { threshold: 0.2 });
  io.observe(stage);
}

function initHeader() {
  const backToTopBtn = document.getElementById("backToTopBtn");
  const links = document.querySelectorAll(".nav-link");

  const onScroll = () => {
    backToTopBtn.classList.toggle("visible", window.scrollY > 350);

    const fromTop = window.scrollY + 80;
    document.querySelectorAll("main section[id]").forEach((section) => {
      if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${section.id}`);
        });
      }
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initMobileMenu() {
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const overlay = document.getElementById("mobileNavOverlay");

  function toggleMenu(isOpen) {
    hamburgerBtn.classList.toggle("active", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.classList.toggle("active", isOpen);
    overlay.classList.toggle("active", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  hamburgerBtn.addEventListener("click", () => toggleMenu(!mobileDrawer.classList.contains("active")));
  overlay.addEventListener("click", () => toggleMenu(false));
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false));
  });
}

function initServicesCatalog() {
  const grid = document.getElementById("servicesGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  if (!grid) return;

  function render(category = "all") {
    const list = category === "all"
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === category);

    grid.innerHTML = list.map((s) => `
      <article class="product-card reveal-on-scroll revealed" data-id="${s.id}">
        <div class="product-visual">
          ${s.badge ? `<span class="product-badge">${s.badge}</span>` : ""}
          <img src="${s.image}" alt="${s.name}" width="1440" height="1440" />
        </div>
        <div class="product-info">
          <span class="product-category">${s.categoryLabel}</span>
          <h3 class="product-name">${s.name}</h3>
          <p class="product-desc">${s.description}</p>
          <div class="product-footer">
            <div class="product-price">
              <span class="price-value">${s.price}</span>
              <span class="price-label">${priceNote(s)}</span>
            </div>
            <button class="btn btn-primary btn-order-product" type="button" data-open-service="${s.id}">Ver detalhes</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((other) => {
        other.classList.remove("active");
        other.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      render(btn.getAttribute("data-filter"));
    });
  });

  render("all");
}

function initServiceModal() {
  const modal = document.getElementById("serviceModal");
  if (!modal) return;

  const image = document.getElementById("modalServiceImage");
  const tag = document.getElementById("modalServiceTag");
  const title = document.getElementById("modalServiceTitle");
  const mainPrice = document.getElementById("modalServiceMainPrice");
  const desc = document.getElementById("modalServiceDesc");
  const specs = document.getElementById("modalServiceSpecs");
  const waBtn = document.getElementById("modalServiceWhatsappBtn");
  let lastFocus = null;

  function open(id) {
    const service = SERVICES_DATA.find((s) => s.id === id);
    if (!service) return;
    lastFocus = document.activeElement;
    tag.textContent = service.categoryLabel;
    title.textContent = service.name;
    if (mainPrice) mainPrice.textContent = service.price;
    desc.textContent = service.description;
    image.src = service.image;
    image.alt = service.name;
    image.style.objectPosition = "50% 50%";
    const price = document.getElementById("modalServicePrice");
    if (price) {
      const hasPaidMaintenance = Boolean(service.maintenance) && !service.maintenance.toLowerCase().includes("não");
      if (hasPaidMaintenance) {
        price.innerHTML = `<span class="modal-price-note"><span class="modal-price-label">Manutenção</span> <span class="modal-price-sep">-</span> ${service.maintenance}</span>`;
      } else {
        price.innerHTML = `<span class="modal-price-note">${priceNote(service)}</span>`;
      }
    }
    specs.innerHTML = service.specs.map((item) => `
      <li>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3l1.4 6.1L20 9.2l-5.2 3.7 1.6 6.1L12 15.8 7.6 19l1.6-6.1L4 9.2l6.6-.1L12 3z"/></svg>
        <span>${item}</span>
      </li>
    `).join("");
    waBtn.href = waUrl(service.wa);
    waBtn.setAttribute("target", "_blank");
    waBtn.setAttribute("rel", "noopener noreferrer");
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close-btn").focus();
  }

  function close() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-service]");
    if (trigger) {
      open(trigger.getAttribute("data-open-service"));
      return;
    }
    if (e.target === modal || e.target.closest(".modal-close-btn")) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) close();
  });
}

function initTestimonialsCarousel() {
  const track = document.getElementById("testimonialsTrack");
  const viewport = document.getElementById("testimonialsViewport");
  if (!track || !viewport) return;

  const starSvg = '<svg class="star-icon" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3l1.4 6.1L20 9.2l-5.2 3.7 1.6 6.1L12 15.8 7.6 19l1.6-6.1L4 9.2l6.6-.1L12 3z"/></svg>';
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const card = (t) => `
    <article class="testimonial-slide">
      <div class="testimonial-bubble">
        <p class="testimonial-quote">${t.quote}</p>
        <footer class="testimonial-meta">
          <span class="testimonial-avatar" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="3.2"/><path d="M5.2 19c1.3-3.1 3.5-4.7 6.8-4.7s5.5 1.6 6.8 4.7"/></svg>
          </span>
          <div class="testimonial-byline">
            <p class="testimonial-name">${t.name}</p>
            <div class="stars-rating" aria-label="5 estrelas">${starSvg.repeat(5)}</div>
          </div>
        </footer>
      </div>
    </article>
  `;

  const row = TESTIMONIALS_DATA.map(card).join("");
  track.innerHTML = `<div class="testimonials-set">${row}</div><div class="testimonials-set" aria-hidden="true">${row}</div>`;

  if (reduceMotion) {
    track.classList.add("is-static");
    return;
  }

  track.classList.add("is-marquee");
  viewport.addEventListener("mouseenter", () => { track.style.animationPlayState = "paused"; });
  viewport.addEventListener("mouseleave", () => { track.style.animationPlayState = "running"; });
  viewport.addEventListener("focusin", () => { track.style.animationPlayState = "paused"; });
  viewport.addEventListener("focusout", () => { track.style.animationPlayState = "running"; });
}

function initSpaceCarousel() {
  const track = document.getElementById("spaceCarouselTrack");
  const viewport = document.getElementById("spaceCarouselViewport");
  const set = track && track.querySelector(".space-carousel-set");
  if (!track || !viewport || !set || !set.children.length) return;

  const clone = set.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  clone.querySelectorAll("img").forEach((img) => { img.alt = ""; });
  track.appendChild(clone);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    track.classList.add("is-static");
    return;
  }

  track.classList.add("is-marquee");
  viewport.addEventListener("mouseenter", () => { track.style.animationPlayState = "paused"; });
  viewport.addEventListener("mouseleave", () => { track.style.animationPlayState = "running"; });
  viewport.addEventListener("focusin", () => { track.style.animationPlayState = "paused"; });
  viewport.addEventListener("focusout", () => { track.style.animationPlayState = "running"; });
}

function initFaqAccordion() {
  document.querySelectorAll(".faq-header").forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const isOpen = item.classList.contains("active");

      document.querySelectorAll(".faq-item").forEach((other) => {
        other.classList.remove("active");
        other.querySelector(".faq-header").setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("active");
        header.setAttribute("aria-expanded", "true");
      }
    });
  });
}

function initGalleryLightbox() {
  const lightbox = document.getElementById("lightbox");
  const image = document.getElementById("lightboxImage");
  const caption = document.getElementById("lightboxCaption");
  let index = 0;

  function open(i) {
    index = (i + GALLERY_DATA.length) % GALLERY_DATA.length;
    const item = GALLERY_DATA[index];
    image.src = item.src;
    image.alt = item.alt;
    image.style.objectPosition = item.pos;
    caption.textContent = item.caption;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function close() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-gallery]").forEach((btn) => {
    btn.addEventListener("click", () => open(Number(btn.dataset.gallery)));
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", close);
  lightbox.querySelector(".lightbox-nav.prev").addEventListener("click", () => open(index - 1));
  lightbox.querySelector(".lightbox-nav.next").addEventListener("click", () => open(index + 1));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") open(index - 1);
    if (e.key === "ArrowRight") open(index + 1);
  });
}

function triggerScrollReveal() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".reveal-on-scroll:not(.revealed)").forEach((el) => {
    if (reduce || el.getBoundingClientRect().top < window.innerHeight - 90) {
      el.classList.add("revealed");
    }
  });
}

function initScrollEffects() {
  window.addEventListener("scroll", triggerScrollReveal, { passive: true });
  triggerScrollReveal();
}
