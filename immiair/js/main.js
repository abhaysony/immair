// ============================================================
// IMMIAIR Europe — Immigration & Global Mobility — shared site behaviour
// ============================================================

// ---- Site contact config (EDIT THESE with your real details) ----
const SITE = {
  whatsappNumber: "919041033723", // country code + number, no + or spaces
  email: "info@immiair.com",
  phone: "+91 90410 33723",
  facebook: "https://facebook.com/immiair",              // replace with your real page
  instagram: "https://instagram.com/immiair.pathways",
  youtube: "https://youtube.com/@immiair"                 // replace with your real channel
};

// ---- Video testimonials config ----
// Add your real videos here: set youtubeId (the id from youtube.com/watch?v=ID)
// OR videoSrc (a direct .mp4 URL). Leave both blank and the modal shows a
// friendly "add your video" placeholder instead of a broken player.
//
// NOTE: the two clips below (PLACEHOLDER_VIDEO_A/B) are neutral, freely
// licensed sample clips (MDN's public cc0-videos set) wired in ONLY so the
// play button + modal can be demoed working end-to-end. Swap every
// `videoSrc` (or `youtubeId`) below with your students' real testimonial
// recordings before this goes live — these are not real student videos.
const PLACEHOLDER_VIDEO_A = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
const PLACEHOLDER_VIDEO_B = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/coffee.mp4";
const VIDEO_TESTIMONIALS = [
  { name: "Prableen Kaur", course: "Study Visa · Canada", thumbSeed: "video-testimonial-1", youtubeId: "", videoSrc: PLACEHOLDER_VIDEO_A },
  { name: "Saif Khan", course: "Work Visa · UK", thumbSeed: "video-testimonial-2", youtubeId: "", videoSrc: PLACEHOLDER_VIDEO_B },
  { name: "Ritu Sharma", course: "Study Visa · Australia", thumbSeed: "video-testimonial-3", youtubeId: "", videoSrc: PLACEHOLDER_VIDEO_A },
  { name: "Aman Negi", course: "PR Pathway · Canada", thumbSeed: "video-testimonial-4", youtubeId: "", videoSrc: PLACEHOLDER_VIDEO_B },
  { name: "Meher Kaur", course: "Visitor Visa · UAE", thumbSeed: "video-testimonial-5", youtubeId: "", videoSrc: PLACEHOLDER_VIDEO_A },
  { name: "Divya Verma", course: "Study Visa · Europe", thumbSeed: "video-testimonial-6", youtubeId: "", videoSrc: PLACEHOLDER_VIDEO_B }
];

const initSite = () => {
  // Footer year
  document.querySelectorAll(".js-year").forEach(el => el.textContent = new Date().getFullYear());

  // ---- Image fallback: if any photo fails to load (slow connection, a
  // blocked/rate-limited image host, offline preview, etc.) swap the empty
  // box for a branded icon tile instead of leaving a blank rectangle. ----
  document.querySelectorAll(".photo img").forEach(img => {
    const markFallback = () => {
      const wrap = img.closest(".photo");
      if (wrap) wrap.classList.add("img-fallback");
    };
    if (img.complete && img.naturalWidth === 0) {
      markFallback();
    } else {
      img.addEventListener("error", markFallback, { once: true });
    }
  });

  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  const scrim = document.querySelector(".nav-scrim");
  if (toggle && nav && scrim) {
    const closeNav = () => { nav.classList.remove("open"); scrim.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); };
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      scrim.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    scrim.addEventListener("click", closeNav);
  }

  // Mobile dropdown expand (tap to open submenu instead of hover)
  document.querySelectorAll("li.has-drop > a.nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
      if (window.innerWidth <= 980) {
        e.preventDefault();
        link.parentElement.classList.toggle("open");
      }
    });
  });

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(item => {
    const q = item.querySelector(".faq-q");
    const a = item.querySelector(".faq-a");
    if (!q || !a) return;
    q.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      item.closest(".faq-list")?.querySelectorAll(".faq-item.open").forEach(other => {
        if (other !== item) { other.classList.remove("open"); other.querySelector(".faq-a").style.maxHeight = null; }
      });
      item.classList.toggle("open", !isOpen);
      a.style.maxHeight = !isOpen ? a.scrollHeight + "px" : null;
    });
  });

  // FAQ search filter (if present on page)
  const faqSearch = document.querySelector(".js-faq-search");
  if (faqSearch) {
    faqSearch.addEventListener("input", () => {
      const term = faqSearch.value.trim().toLowerCase();
      document.querySelectorAll(".faq-item").forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(term) ? "" : "none";
      });
    });
  }

  // Populate WhatsApp / email / phone links site-wide
  document.querySelectorAll(".js-wa-link").forEach(a => {
    const msg = a.getAttribute("data-msg") || "Hi IMMIAIR, I'd like free guidance for my study/visa plans.";
    a.href = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll(".js-email-link").forEach(a => {
    a.href = `mailto:${SITE.email}`;
  });
  document.querySelectorAll(".js-phone-link").forEach(a => {
    a.href = `tel:${SITE.phone.replace(/\s+/g,"")}`;
  });
  document.querySelectorAll(".js-phone-text").forEach(el => el.textContent = SITE.phone);
  document.querySelectorAll(".js-email-text").forEach(el => el.textContent = SITE.email);

  // Enquiry form handling -> opens email client (mailto) and offers WhatsApp send
  document.querySelectorAll(".js-enquiry-form").forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const lines = Object.entries(data)
        .filter(([k,v]) => v && k !== "consent")
        .map(([k,v]) => `${k.replace(/_/g," ")}: ${v}`);
      const body = lines.join("\n");
      const subject = `Free Counselling Enquiry — ${data.first_name || ""} ${data.last_name || ""}`.trim();

      // Primary: open the visitor's email client, pre-filled
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      // Secondary: also open WhatsApp with the same details pre-filled
      const waMsg = `New Enquiry\n${body}`;
      const waWindow = window.open(`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(waMsg)}`, "_blank");

      const status = form.querySelector(".js-form-status");
      if (status) status.textContent = "Opening your email app to send this enquiry — you can also continue on WhatsApp in the new tab.";
    });
  });

  // Floating social stack: always visible with direct platform links
  const stack = document.querySelector(".float-stack");
  if (stack) {
    document.querySelectorAll(".social-float.fb").forEach(a => a.href = SITE.facebook);
    document.querySelectorAll(".social-float.ig").forEach(a => a.href = SITE.instagram);
    document.querySelectorAll(".social-float.yt").forEach(a => a.href = SITE.youtube);
  }
  // Footer social icons
  document.querySelectorAll(".js-social-fb").forEach(a => { a.href = SITE.facebook; a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll(".js-social-ig").forEach(a => { a.href = SITE.instagram; a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll(".js-social-yt").forEach(a => { a.href = SITE.youtube; a.target = "_blank"; a.rel = "noopener"; });

  // Reveal sections as they enter the viewport so the page feels lighter and more intentional.
  const revealItems = document.querySelectorAll(".reveal, .reveal-stagger");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px" });
    revealItems.forEach(el => revealObserver.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add("in-view"));
  }

  const animateCounters = () => {
    document.querySelectorAll("[data-count]").forEach(el => {
      if (el.dataset.countStarted === "true") return;
      const raw = el.getAttribute("data-count");
      if (!raw) return;

      el.dataset.countStarted = "true";
      const target = Number(raw);
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 5000;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased).toLocaleString("en-IN") + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    });
  };

  const impactStrip = document.querySelector(".impact-strip");
  if (impactStrip && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      animateCounters();
      observer.disconnect();
    }, { threshold: 0.25 });
    counterObserver.observe(impactStrip);
  } else if (!impactStrip) {
    animateCounters();
  }

  // Video testimonial modal
  const modal = document.querySelector(".video-modal");
  if (modal) {
    const box = modal.querySelector(".video-modal-box");
    const closeModal = () => { modal.classList.remove("open"); box.innerHTML = ""; };
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    document.querySelectorAll(".video-card").forEach(card => {
      card.addEventListener("click", () => {
        const idx = parseInt(card.getAttribute("data-video-index"), 10);
        const v = VIDEO_TESTIMONIALS[idx];
        box.innerHTML = `<button class="video-modal-close">&times;</button>`;
        if (v && v.youtubeId) {
          box.insertAdjacentHTML("beforeend", `<iframe src="https://www.youtube.com/embed/${v.youtubeId}?autoplay=1" title="${v.name}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`);
        } else if (v && v.videoSrc) {
          box.insertAdjacentHTML("beforeend", `<video src="${v.videoSrc}" controls autoplay></video>`);
        } else {
          box.insertAdjacentHTML("beforeend", `<div class="video-modal-note">Video unavailable — add ${v ? v.name + "'s" : "your student's"} real video here by setting <b>youtubeId</b> or <b>videoSrc</b> in <code>js/main.js</code> (VIDEO_TESTIMONIALS).</div>`);
        }
        modal.classList.add("open");
        modal.querySelector(".video-modal-close").addEventListener("click", closeModal);
      });
    });
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSite, { once: true });
} else {
  initSite();
}
