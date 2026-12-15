/**
 * MERKARA — Interactive Concierge Logic
 */

document.addEventListener("DOMContentLoaded", () => {
  const data = window.MERKARA_DATA;
  if (!data) return;

  syncBrandContactLinks(data);
  initHeaderAndMobileNav();
  initSmoothScrollingAndReveal();
  initHeroSwitcher(data);
  initTripQuiz(data);
  initLimoEstimator(data);
  initTestimonialsFilter(data);
  initBlogGridAndModal(data);
  initSmartContactForm(data);
});

/* 0. Sync Editable Email, Phone & WhatsApp Links Across All Pages */
function syncBrandContactLinks(data) {
  const { email, phoneDisplay, phoneHref, whatsappNumber } = data.brand || {};
  if (email) {
    document.querySelectorAll("[data-brand-email]").forEach((el) => {
      el.href = `mailto:${email}`;
      if (el.dataset.brandEmail === "text") el.textContent = email;
    });
    document.querySelectorAll("[data-brand-email-text]").forEach((el) => {
      el.textContent = email;
    });
  }
  if (phoneHref) {
    document.querySelectorAll("[data-brand-phone]").forEach((el) => {
      el.href = `tel:${phoneHref}`;
    });
    document.querySelectorAll("[data-brand-phone-text]").forEach((el) => {
      el.textContent = phoneDisplay || phoneHref;
    });
  }
  if (whatsappNumber) {
    document.querySelectorAll("[data-brand-whatsapp]").forEach((el) => {
      el.href = `https://wa.me/${whatsappNumber}`;
    });
    document.querySelectorAll("[data-brand-whatsapp-text]").forEach((el) => {
      el.textContent = phoneDisplay || `+${whatsappNumber}`;
    });
  }
}

/* 1. Header Scroll State & Mobile Drawer */
function initHeaderAndMobileNav() {
  const header = document.querySelector(".site-header");
  const toggleBtn = document.querySelector(".mobile-toggle");
  const drawer = document.querySelector(".mobile-drawer");

  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (toggleBtn && drawer) {
    const closeDrawer = () => {
      drawer.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    toggleBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }
}

/* 2. Smooth Scrolling for In-Page Anchors + Scroll Reveal */
function initSmoothScrollingAndReveal() {
  // Smooth anchor scrolling with sticky header offset
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Active anchor pill tracking on Services page
  const anchorPills = document.querySelectorAll(".anchor-pill");
  if (anchorPills.length) {
    const sections = Array.from(anchorPills)
      .map((pill) => document.querySelector(pill.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anchorPills.forEach((p) => {
              const active = p.getAttribute("href") === `#${entry.target.id}`;
              p.classList.toggle("is-active", active);
              if (active && window.innerWidth <= 768) {
                p.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
              }
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // Gentle staggered scroll-reveal on cards & sections
  const revealTargets = document.querySelectorAll(
    ".section-header, .card, .corridor-card, .testimonial-card, .quiz-shell, .estimator-box, .form-card, .info-panel"
  );
  if ("IntersectionObserver" in window && revealTargets.length) {
    revealTargets.forEach((el, idx) => {
      el.classList.add("reveal");
      el.style.setProperty("--reveal-delay", `${(idx % 4) * 70}ms`);
    });
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealTargets.forEach((el) => revealObs.observe(el));
  }
}

/* 3. Home Hero 4-Vertical Quick Switcher */
function initHeroSwitcher(data) {
  const tabs = document.querySelectorAll("[data-hero-tab]");
  const panel = document.getElementById("hero-switcher-panel");
  const backdropImg = document.getElementById("hero-backdrop-img");
  if (!tabs.length || !panel) return;

  function renderPanel(key) {
    const item = data.heroServices[key];
    if (!item) return;

    tabs.forEach((t) => {
      const active = t.dataset.heroTab === key;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    if (backdropImg && item.image) {
      backdropImg.style.opacity = "0.25";
      setTimeout(() => {
        backdropImg.src = item.image;
        backdropImg.alt = item.title;
        backdropImg.style.opacity = "0.56";
      }, 150);
    }

    panel.classList.remove("panel-animate");
    void panel.offsetWidth;
    panel.classList.add("panel-animate");

    panel.innerHTML = `
      <span class="category-chip">${item.badge}</span>
      <h3 style="margin-top:0.75rem;">${item.title}</h3>
      <p>${item.description}</p>
      <ul class="switcher-highlights">
        ${item.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
      <div class="switcher-footer">
        <div class="switcher-meta">
          <span>${item.metaLabel}</span>
          <strong>${item.metaValue}</strong>
        </div>
        <a href="${item.ctaHref}" class="btn btn-primary btn-sm">${item.ctaText} &rarr;</a>
      </div>
    `;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => renderPanel(tab.dataset.heroTab));
  });

  renderPanel("weddings");
}

/* 4. Interactive Style & Trip Finder Quiz */
function initTripQuiz(data) {
  const root = document.getElementById("trip-quiz-app");
  if (!root) return;

  const state = {
    step: 0,
    occasion: null,
    destination: null,
    style: null
  };

  const steps = [
    {
      key: "occasion",
      prompt: "Step 1 of 3 — What are we orchestrating?",
      options: [
        { value: "weddings", title: "Destination Wedding", sub: "Thailand or Vietnam venues & group blocks" },
        { value: "limousine", title: "Airport Limousine", sub: "VIP arrival & chauffeur in TH, VN, HK, UAE" },
        { value: "corporate", title: "Corporate / MICE Tour", sub: "Retreats, incentives & galas in TH & VN" },
        { value: "personalised", title: "Family or Honeymoon", sub: "Tailored private villas & curated routes" }
      ]
    },
    {
      key: "destination",
      prompt: "Step 2 of 3 — Preferred destination corridor?",
      options: [
        { value: "Thailand", title: "Thailand", sub: "Phuket, Koh Samui, Bangkok, Chiang Mai" },
        { value: "Vietnam", title: "Vietnam", sub: "Da Nang, Hoi An, Phu Quoc, Ha Long Bay" },
        { value: "Hong Kong", title: "Hong Kong", sub: "HKG VIP arrivals & city chauffeur" },
        { value: "UAE", title: "UAE (Dubai / Abu Dhabi)", sub: "Maybach airport pickups & luxury stopovers" }
      ]
    },
    {
      key: "style",
      prompt: "Step 3 of 3 — Preferred hospitality pace?",
      options: [
        { value: "Intimate & Secluded", title: "Intimate & Secluded", sub: "Private pool villas, quiet coves, 2–20 guests" },
        { value: "Grand & Iconic", title: "Grand & Iconic", sub: "Cliffside resort buyouts, 50–200+ guests" },
        { value: "Zero-Friction Executive", title: "Zero-Friction Executive", sub: "Precision schedules, VIP fast-track & S-Class" },
        { value: "Multi-Generational", title: "Multi-Generational", sub: "Effortless pacing for kids, parents & elders" }
      ]
    }
  ];

  function render() {
    const dots = [0, 1, 2]
      .map((idx) => `<div class="quiz-dot ${state.step >= idx ? "is-active" : ""}"></div>`)
      .join("");

    if (state.step < steps.length) {
      const current = steps[state.step];
      root.innerHTML = `
        <div>
          <span class="eyebrow">Concierge Matcher</span>
          <h2>Find your ideal journey blueprint</h2>
          <p class="lead" style="margin-top:0.65rem;">Answer three quick prompts to preview a curated recommendation and connect directly with the right regional specialist.</p>
          <div style="margin-top:1.5rem; display:flex; gap:0.65rem; flex-wrap:wrap;">
            <span class="tag-pill" style="background:var(--bg-seafoam); color:var(--bg-emerald); border-color:var(--border-subtle);">24h Custom Proposal</span>
            <span class="tag-pill" style="background:var(--bg-seafoam); color:var(--bg-emerald); border-color:var(--border-subtle);">Dedicated Specialist</span>
          </div>
        </div>
        <div>
          <div class="quiz-progress">${dots}</div>
          <h4>${current.prompt}</h4>
          <div class="quiz-options">
            ${current.options
              .map(
                (opt) => `
              <button type="button" class="quiz-option ${state[current.key] === opt.value ? "is-selected" : ""}" data-quiz-val="${opt.value}">
                <strong>${opt.title}</strong>
                <span>${opt.sub}</span>
              </button>
            `
              )
              .join("")}
          </div>
          ${
            state.step > 0
              ? `<button type="button" class="btn btn-outline btn-sm" id="quiz-back">&larr; Previous</button>`
              : ""
          }
        </div>
      `;

      root.querySelectorAll("[data-quiz-val]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state[current.key] = btn.dataset.quizVal;
          state.step += 1;
          render();
        });
      });

      const backBtn = root.querySelector("#quiz-back");
      if (backBtn) {
        backBtn.addEventListener("click", () => {
          state.step = Math.max(0, state.step - 1);
          render();
        });
      }
    } else {
      const occLabel =
        data.heroServices[state.occasion]?.tabLabel || "Bespoke Concierge";
      const note = encodeURIComponent(
        `Concierge Matcher Selection: ${occLabel} in ${state.destination} (${state.style})`
      );
      const contactUrl = `contact.html?service=${encodeURIComponent(
        state.occasion
      )}&destination=${encodeURIComponent(state.destination)}&note=${note}`;

      root.innerHTML = `
        <div>
          <span class="eyebrow">Your Blueprint Is Ready</span>
          <h2>${occLabel} in ${state.destination}</h2>
          <p class="lead" style="margin-top:0.65rem;">Tailored around a <strong>${state.style}</strong> rhythm with full airport-to-resort orchestration.</p>
          <div style="margin-top:1.5rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
            <a href="${contactUrl}" class="btn btn-primary">Send Blueprint to Specialist &rarr;</a>
            <button type="button" class="btn btn-outline" id="quiz-reset">Start Over</button>
          </div>
        </div>
        <div class="quiz-result-box">
          <h4>Recommended Concierge Track</h4>
          <p style="color:var(--text-on-dark-muted); margin-bottom:1.2rem;">
            We pair you with our ${state.destination} lead desk for venue/fleet shortlisting, flight-tracked airport arrivals, and transparent line-by-line pricing.
          </p>
          <ul class="switcher-highlights" style="margin-bottom:0;">
            <li style="color:var(--text-on-dark);">Priority specialist response within 2–12 hours</li>
            <li style="color:var(--text-on-dark);">Complimentary airport VIP transfer quote included</li>
            <li style="color:var(--text-on-dark);">No-obligation initial consultation</li>
          </ul>
        </div>
      `;

      root.querySelector("#quiz-reset").addEventListener("click", () => {
        state.step = 0;
        render();
      });
    }
  }

  render();
}

/* 5. Services Page — Limousine & Airport Transfer Instant Estimator */
function initLimoEstimator(data) {
  const countrySelect = document.getElementById("limo-country");
  const airportSelect = document.getElementById("limo-airport");
  const vehicleSelect = document.getElementById("limo-vehicle");
  const typeSelect = document.getElementById("limo-type");
  const priceEl = document.getElementById("limo-estimate-price");
  const summaryEl = document.getElementById("limo-estimate-summary");
  const bookBtn = document.getElementById("limo-book-btn");

  if (!countrySelect || !airportSelect || !vehicleSelect || !typeSelect) return;

  function populateAirports() {
    const country = countrySelect.value;
    const info = data.limoRates[country];
    if (!info) return;
    airportSelect.innerHTML = info.airports
      .map((a) => `<option value="${a}">${a}</option>`)
      .join("");
    updateEstimate();
  }

  function updateEstimate() {
    const country = countrySelect.value;
    const airport = airportSelect.value;
    const vehicleKey = vehicleSelect.value;
    const transferType = typeSelect.value;

    const rates = data.limoRates[country]?.baseUSD || { sedan: 100 };
    let base = rates[vehicleKey] || 100;
    let multiplier = 1;
    let label = "One-Way Airport VIP Pickup";

    if (transferType === "roundtrip") {
      multiplier = 1.9;
      label = "Round-Trip Airport VIP";
    } else if (transferType === "hourly4") {
      multiplier = 2.2;
      label = "4-Hour Executive Chauffeur Standby";
    } else if (transferType === "fullday") {
      multiplier = 3.8;
      label = "Full-Day (10h) Chauffeur Disposal";
    }

    const low = Math.round(base * multiplier);
    const high = Math.round(low * 1.18);

    const vehicleLabel = vehicleSelect.options[vehicleSelect.selectedIndex].text;

    if (priceEl) priceEl.textContent = `$${low} – $${high} USD`;
    if (summaryEl) {
      summaryEl.textContent = `${vehicleLabel} · ${airport} · ${label} (includes flight tracking & 90-min wait)`;
    }
    if (bookBtn) {
      const note = encodeURIComponent(
        `Limousine Estimate: ${vehicleLabel} at ${airport} (${country}) — ${label}. Est. $${low}–$${high} USD.`
      );
      bookBtn.href = `contact.html?service=limousine&destination=${encodeURIComponent(
        country
      )}&note=${note}`;
    }
  }

  countrySelect.addEventListener("change", populateAirports);
  airportSelect.addEventListener("change", updateEstimate);
  vehicleSelect.addEventListener("change", updateEstimate);
  typeSelect.addEventListener("change", updateEstimate);

  populateAirports();
}

/* 6. Testimonials Page — Category Filter */
function initTestimonialsFilter(data) {
  const grid = document.getElementById("testimonials-grid");
  const filterBtns = document.querySelectorAll("[data-testimonial-filter]");
  if (!grid || !filterBtns.length) return;

  function renderCards(category) {
    const list =
      category === "All"
        ? data.testimonials
        : data.testimonials.filter((t) => t.category === category);

    grid.innerHTML = list
      .map(
        (t) => `
      <article class="testimonial-card">
        <div class="stars" aria-label="${t.rating} out of 5 stars">${"★".repeat(t.rating)}</div>
        <p class="quote-text">“${t.quote}”</p>
        <div class="client-meta">
          <div>
            <strong>${t.client}</strong>
            <span>${t.location}</span>
          </div>
          <span class="category-chip">${t.category}</span>
        </div>
      </article>
    `
      )
      .join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderCards(btn.dataset.testimonialFilter);
    });
  });

  renderCards("All");
}

/* 7. Blog Page — Category Filter & Full Article Reader Modal */
function initBlogGridAndModal(data) {
  const grid = document.getElementById("blog-grid");
  const filterBtns = document.querySelectorAll("[data-blog-filter]");
  const modal = document.getElementById("blog-modal");
  const modalBody = document.getElementById("blog-modal-content");
  const closeBtn = document.getElementById("blog-modal-close");

  if (!grid) return;

  function renderPosts(category) {
    const posts =
      category === "All"
        ? data.blogPosts
        : data.blogPosts.filter((p) => p.category === category);

    grid.innerHTML = posts
      .map(
        (post) => `
      <article class="card">
        <div class="card-media">
          <img src="${post.image}" alt="${post.title}" loading="lazy" />
          <span class="card-badge">${post.category}</span>
        </div>
        <div class="card-body">
          <span style="font-size:0.78rem; color:var(--text-muted); margin-bottom:0.4rem;">${post.date} · ${post.readTime}</span>
          <h3>${post.title}</h3>
          <p>${post.excerpt}</p>
          <div class="card-footer">
            <button type="button" class="btn btn-outline btn-sm" data-read-post="${post.id}">Read Article &rarr;</button>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll("[data-read-post]").forEach((btn) => {
      btn.addEventListener("click", () => openPost(btn.dataset.readPost));
    });
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function openPost(id) {
    const post = data.blogPosts.find((p) => p.id === id);
    if (!post || !modal || !modalBody) return;

    modalBody.innerHTML = `
      <span class="eyebrow">${post.category}</span>
      <h2>${post.title}</h2>
      <p style="font-size:0.85rem; color:var(--text-muted); margin-block:0.5rem 1.25rem;">${post.date} · ${post.readTime}</p>
      <img src="${post.image}" alt="${post.title}" style="border-radius:12px; width:100%; max-height:320px; object-fit:cover; margin-bottom:1.5rem;" />
      <div class="modal-article-body">
        <p style="font-size:1.05rem; color:var(--text-primary); font-weight:500;">${post.excerpt}</p>
        ${post.sections
          .map(
            (sec) => `
          <h4>${sec.heading}</h4>
          <p>${sec.body}</p>
        `
          )
          .join("")}
      </div>
      <div style="margin-top:2rem; padding-top:1.25rem; border-top:1px solid var(--border-subtle); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
        <span style="font-size:0.9rem; color:var(--text-secondary);">Planning a similar trip? Speak with our regional desk.</span>
        <a href="contact.html" class="btn btn-primary btn-sm">Consult a Specialist &rarr;</a>
      </div>
    `;

    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    const dialog = modal.querySelector(".modal-dialog");
    if (dialog) dialog.scrollTop = 0;
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderPosts(btn.dataset.blogFilter);
    });
  });

  renderPosts("All");
}

/* 8. Contact Page — Smart Dynamic Form + Web3Forms + WhatsApp Fallback */
function initSmartContactForm(data) {
  const form = document.getElementById("concierge-contact-form");
  const serviceSelect = document.getElementById("inquiry-service");
  const destSelect = document.getElementById("inquiry-destination");
  const dynamicBox = document.getElementById("dynamic-service-fields");
  const notesField = document.getElementById("inquiry-notes");
  const submitBtn = document.getElementById("inquiry-submit-btn");
  const whatsappBtn = document.getElementById("whatsapp-brief-btn");
  const toast = document.getElementById("contact-toast");

  if (!form || !serviceSelect || !dynamicBox) return;

  const fieldTemplates = {
    weddings: `
      <div class="form-group">
        <label for="dyn-guests">Estimated Guest Count</label>
        <select id="dyn-guests" name="guest_count" class="form-control">
          <option>Intimate (2 – 25 guests)</option>
          <option selected>Signature (26 – 80 guests)</option>
          <option>Grand Celebration (80 – 200+ guests)</option>
        </select>
      </div>
      <div class="form-group">
        <label for="dyn-vibe">Preferred Setting</label>
        <select id="dyn-vibe" name="wedding_setting" class="form-control">
          <option>Cliffside Oceanfront Villa</option>
          <option>Private Beachfront Resort</option>
          <option>Lantern Heritage Estate</option>
        </select>
      </div>
    `,
    limousine: `
      <div class="form-group">
        <label for="dyn-airport">Pickup Airport / Terminal</label>
        <input id="dyn-airport" name="pickup_airport" type="text" class="form-control" placeholder="e.g., DXB Terminal 3 / BKK / HKG / SGN" />
      </div>
      <div class="form-group">
        <label for="dyn-flight">Flight Number &amp; Vehicle Class</label>
        <input id="dyn-flight" name="flight_and_vehicle" type="text" class="form-control" placeholder="e.g., EK384 · Mercedes S-Class or Alphard" />
      </div>
    `,
    corporate: `
      <div class="form-group">
        <label for="dyn-company">Company / Organization Name</label>
        <input id="dyn-company" name="company_name" type="text" class="form-control" placeholder="e.g., Horizon Capital Partners" />
      </div>
      <div class="form-group">
        <label for="dyn-delegates">Number of Delegates</label>
        <input id="dyn-delegates" name="delegate_count" type="number" min="5" class="form-control" placeholder="e.g., 45" />
      </div>
    `,
    personalised: `
      <div class="form-group">
        <label for="dyn-trip-type">Journey Type</label>
        <select id="dyn-trip-type" name="journey_type" class="form-control">
          <option>Honeymoon Escape</option>
          <option>Multi-Generational Family Tour</option>
          <option>Private Couple / Friends Retreat</option>
        </select>
      </div>
      <div class="form-group">
        <label for="dyn-travellers">Number of Travellers &amp; Ages</label>
        <input id="dyn-travellers" name="travellers" type="text" class="form-control" placeholder="e.g., 2 adults + 2 children (ages 6 & 9)" />
      </div>
    `
  };

  function renderDynamicFields() {
    const val = serviceSelect.value;
    dynamicBox.innerHTML = fieldTemplates[val] || fieldTemplates.weddings;
  }

  function buildWhatsappHref(refId = "") {
    const num = (data.brand && data.brand.whatsappNumber) || "919163583538";
    const name = document.getElementById("inquiry-name")?.value.trim() || "Guest";
    const email = document.getElementById("inquiry-email")?.value.trim() || "";
    const phone = document.getElementById("inquiry-phone")?.value.trim() || "";
    const date = document.getElementById("inquiry-date")?.value || "Flexible";
    const serviceLabel = serviceSelect.options[serviceSelect.selectedIndex]?.text || "";
    const destLabel = destSelect ? destSelect.value : "";
    const notes = notesField?.value.trim() || "";

    const lines = [
      `Hello Merkara Concierge${refId ? ` (${refId})` : ""},`,
      `Name: ${name}`,
      email ? `Email: ${email}` : null,
      phone ? `Phone: ${phone}` : null,
      `Service: ${serviceLabel}`,
      `Destination: ${destLabel}`,
      `Preferred Date: ${date}`,
      notes ? `Details: ${notes}` : null
    ].filter(Boolean);

    return `https://wa.me/${num}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  const params = new URLSearchParams(window.location.search);
  const pService = params.get("service");
  const pDest = params.get("destination");
  const pNote = params.get("note");

  if (pService && fieldTemplates[pService]) {
    serviceSelect.value = pService;
  }
  if (pDest && destSelect) {
    Array.from(destSelect.options).forEach((opt) => {
      if (opt.value.toLowerCase() === pDest.toLowerCase()) {
        destSelect.value = opt.value;
      }
    });
  }
  if (pNote && notesField) {
    notesField.value = pNote;
  }

  renderDynamicFields();
  serviceSelect.addEventListener("change", renderDynamicFields);

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.open(buildWhatsappHref(), "_blank", "noopener");
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("inquiry-name").value.trim() || "Guest";
    const guestEmail = document.getElementById("inquiry-email").value.trim();
    const serviceLabel = serviceSelect.options[serviceSelect.selectedIndex].text;
    const destLabel = destSelect ? destSelect.value : "Selected Corridor";
    const refId = "MRK-" + Math.floor(100000 + Math.random() * 900000);
    const accessKey = data.brand?.web3formsAccessKey?.trim() || "";
    const ownerEmail = data.brand?.email || "aditya2002sjv@gmail.com";
    const waLink = buildWhatsappHref(refId);

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    payload.access_key = accessKey;
    payload.subject = `New Merkara Concierge Brief (${refId}) — ${serviceLabel}`;
    payload.from_name = "Merkara Concierge";
    if (guestEmail) payload.replyto = guestEmail;
    payload.reference_id = refId;

    // If placeholder key hasn't been replaced yet, show helpful fallback options
    if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      if (toast) {
        toast.innerHTML = `
          <strong>Web3Forms API Key Placeholder Active (${refId})</strong><br />
          Add your free Web3Forms key in <code>assets/js/data.js</code> (<code>web3formsAccessKey</code>) so submissions email <strong>${ownerEmail}</strong> automatically.<br />
          <div style="margin-top:0.85rem; display:flex; flex-wrap:wrap; gap:0.65rem;">
            <a href="${waLink}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Send via WhatsApp Now &rarr;</a>
            <a href="mailto:${ownerEmail}?subject=${encodeURIComponent(payload.subject)}" class="btn btn-outline btn-sm">Open Email Draft</a>
          </div>
        `;
        toast.classList.add("is-visible");
        toast.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      return;
    }

    const originalText = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending Concierge Brief...";
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if (response.ok && result.success) {
        if (toast) {
          toast.innerHTML = `
            <strong>Concierge Request Sent (${refId})</strong><br />
            Thank you, ${name}. Your <em>${serviceLabel}</em> brief for <strong>${destLabel}</strong> has been emailed to our desk.
            <div style="margin-top:0.75rem;">
              <a href="${waLink}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Also Message on WhatsApp &rarr;</a>
            </div>
          `;
          toast.classList.add("is-visible");
          toast.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        form.reset();
        renderDynamicFields();
      } else {
        throw new Error(result.message || "Unable to send form via Web3Forms.");
      }
    } catch (err) {
      if (toast) {
        toast.innerHTML = `
          <strong>Could not reach email relay (${refId})</strong><br />
          ${err.message || "Network error."} Please send your brief directly via WhatsApp or email:
          <div style="margin-top:0.85rem; display:flex; flex-wrap:wrap; gap:0.65rem;">
            <a href="${waLink}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Send via WhatsApp &rarr;</a>
            <a href="mailto:${ownerEmail}?subject=${encodeURIComponent(payload.subject)}" class="btn btn-outline btn-sm">Email ${ownerEmail}</a>
          </div>
        `;
        toast.classList.add("is-visible");
        toast.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText || "Submit Concierge Brief →";
      }
    }
  });
}
