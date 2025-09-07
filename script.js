(function(){
  const cfg = window.SITE_CONFIG || {};
  const $ = (s) => document.querySelector(s);

  // Brand & hero
  const brand = $("#brandTitle"); if (brand && cfg.companyName) brand.textContent = cfg.companyName;
  const headline = $("#headline"); if (headline) headline.textContent = `Own Your Toyota Sienna WAV — ${cfg.vehicleWeekly}/week · ${cfg.vehicleTermMonths} months`;
  const heroImg = $("#heroImg"); if (heroImg && cfg.vehicleImg) heroImg.src = cfg.vehicleImg;
  const year = $("#year"); if (year) year.textContent = new Date().getFullYear();
  const legal = $("#legalName"); if (legal && cfg.legalName) legal.textContent = cfg.legalName;
  const contact = $("#contact");
  if (contact) {
    const phone = cfg.contactPhone ? ` · <a href='tel:${cfg.contactPhone.replace(/[^\d+]/g,'')}'>${cfg.contactPhone}</a>` : "";
    const email = cfg.contactEmail ? ` · <a href='mailto:${cfg.contactEmail}'>${cfg.contactEmail}</a>` : "";
    const addr  = cfg.contactAddress ? ` · ${cfg.contactAddress}` : "";
    contact.innerHTML = (phone + email + addr).replace(/^ · /, "");
  }

  // Vehicles (Sienna + Transit Connect)
  const grid = document.getElementById("vehicleGrid");
  if (grid) {
    const vehicles = [
      {
        title: cfg.vehicleTitle || "Toyota Sienna WAV",
        img: cfg.vehicleImg || "https://placehold.co/960x540/png?text=Toyota+Sienna+WAV",
        weekly: Number(cfg.vehicleWeekly || 750),
        term: Number(cfg.vehicleTermMonths || 42),
        tags: ["WAV", "Hybrid", "Manual ramp", "TLC-Ready"]
      },
      {
        title: "Ford Transit Connect",
        img: "https://placehold.co/960x540/png?text=Ford+Transit+Connect",
        weekly: 600,
        term: 42,
        tags: ["Compact Van", "TLC-Ready"]
      }
    ];
    grid.innerHTML = vehicles.map(v => `
      <article class="vehicle">
        <img src="${v.img}" alt="${v.title}"/>
        <div class="meta">
          <strong>${v.title}</strong>
          <div class="subtle">$${v.weekly}/wk · ${v.term} mo term</div>
          <div>${v.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
          <div><a href="#apply" class="btn" style="margin-top:8px;">Apply for this</a></div>
        </div>
      </article>
    `).join("");
  }

  // Form handling
  const form = document.getElementById("applicationForm");
  const msg = document.getElementById("formMsg");
  const mailto = document.getElementById("mailtoFallback");
  if (mailto && cfg.contactEmail) mailto.href = `mailto:${cfg.contactEmail}?subject=Application — ${encodeURIComponent(cfg.companyName || "Drive2Own NYC")}`;
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const key = "d2o_apps";
      const existing = JSON.parse(localStorage.getItem(key) || "[]");
      data.timestamp = new Date().toISOString();
      existing.push(data);
      localStorage.setItem(key, JSON.stringify(existing));
      msg.textContent = "Thanks! Your application was saved. We’ll contact you shortly.";
      form.reset();
    });
  }
})();