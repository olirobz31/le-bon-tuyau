/* ═══════════════════════════════════════════════
   AQUAFIX — main.js
   Interactions & animations
═══════════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {

  // ──────────────────────────────────────────
  // 1. MENU BURGER (mobile)
  // ──────────────────────────────────────────
  const burger     = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");

  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      mobileMenu.classList.toggle("open");

      // Anime les 3 barres en croix
      const spans = burger.querySelectorAll("span");
      const isOpen = mobileMenu.classList.contains("open");
      if (isOpen) {
        spans[0].style.transform = "translateY(7px) rotate(45deg)";
        spans[1].style.opacity   = "0";
        spans[2].style.transform = "translateY(-7px) rotate(-45deg)";
      } else {
        spans[0].style.transform = "";
        spans[1].style.opacity   = "";
        spans[2].style.transform = "";
      }
    });

    // Ferme le menu si on clique sur un lien
    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        burger.querySelectorAll("span").forEach(s => {
          s.style.transform = "";
          s.style.opacity   = "";
        });
      });
    });
  }

  // ──────────────────────────────────────────
  // 2. NAVBAR — fond au scroll
  // ──────────────────────────────────────────
  const navHeader = document.querySelector(".nav-header");

  if (navHeader) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        navHeader.style.background = "rgba(6,26,46,0.97)";
        navHeader.style.boxShadow  = "0 4px 24px rgba(0,0,0,0.3)";
      } else {
        navHeader.style.background = "rgba(6,26,46,0.85)";
        navHeader.style.boxShadow  = "none";
      }
    });
  }

  // ──────────────────────────────────────────
  // 3. ANIMATION AU SCROLL (apparition des éléments)
  // ──────────────────────────────────────────
  const fadeEls = document.querySelectorAll(
    ".service-card, .step, .pricing-card, .form-section, .visio-col"
  );

  // On ajoute le style de départ (invisible, décalé vers le bas)
  fadeEls.forEach(el => {
    el.style.opacity   = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  });

  // L'Intersection Observer surveille quand les éléments entrent dans l'écran
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Petit délai en cascade pour un effet "vague"
        setTimeout(() => {
          entry.target.style.opacity   = "1";
          entry.target.style.transform = "translateY(0)";
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeEls.forEach(el => observer.observe(el));

  // ──────────────────────────────────────────
  // 4. BOUTONS TYPE DE PROBLÈME (sélection active)
  // ──────────────────────────────────────────
  const problemBtns = document.querySelectorAll(".problem-btn");

  problemBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Retire la classe active de tous
      problemBtns.forEach(b => b.classList.remove("active"));
      // Ajoute sur celui cliqué
      btn.classList.add("active");
    });
  });

  // ──────────────────────────────────────────
  // 5. FORMULES — mise à jour visuelle au clic
  // ──────────────────────────────────────────
  const formuleCards = document.querySelectorAll(".formule-card");

  formuleCards.forEach(card => {
    card.addEventListener("click", () => {
      formuleCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
    });
  });

  // ──────────────────────────────────────────
  // 6. COMPTEURS ANIMÉS (stats du hero)
  // ──────────────────────────────────────────
  const statNums = document.querySelectorAll(".stat-num");

  const animateCounter = (el, target, suffix) => {
    let current = 0;
    const step  = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current + suffix;
    }, 20);
  };

  // On lance les compteurs quand le hero est visible
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statNums.forEach(el => {
          const text = el.textContent;
          if (text.includes("+")) animateCounter(el, 500, "+");
          if (text.includes("%")) animateCounter(el, 98,  "%");
        });
        heroObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector(".hero-stats");
  if (heroStats) heroObserver.observe(heroStats);

  // ──────────────────────────────────────────
  // 7. SMOOTH SCROLL sur les ancres (#services etc.)
  // ──────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = 80; // Hauteur de la navbar
        const top    = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });

  // ──────────────────────────────────────────
  // 8. VALIDATION FORMULAIRE (réservation)
  // ──────────────────────────────────────────
  const submitBtn = document.getElementById("submitBtn");

  if (submitBtn) {
    submitBtn.addEventListener("click", (e) => {
      e.preventDefault();

      const prenom = document.getElementById("prenom")?.value.trim();
      const nom    = document.getElementById("nom")?.value.trim();
      const email  = document.getElementById("email")?.value.trim();

      // Vérifie les champs obligatoires
      if (!prenom || !nom || !email) {
        shakeForm();
        showToast("Merci de remplir au moins votre prénom, nom et e-mail.", "error");
        return;
      }

      // Vérifie format e-mail
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showToast("L'adresse e-mail ne semble pas valide.", "error");
        return;
      }

      // Vérifie qu'un problème est sélectionné
      const activeProblem = document.querySelector(".problem-btn.active");
      if (!activeProblem) {
        showToast("Veuillez sélectionner un type de problème.", "error");
        return;
      }

      // Tout est OK → lance la visio
      showToast("Réservation confirmée ! La salle vidéo s'ouvre...", "success");
      showVisio();
    });
  }

  // ──────────────────────────────────────────
  // UTILITAIRES
  // ──────────────────────────────────────────

  // Toast notification (message flottant)
  function showToast(message, type = "success") {
    // Supprime un éventuel toast existant
    const old = document.getElementById("toast");
    if (old) old.remove();

    const toast = document.createElement("div");
    toast.id = "toast";
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: ${type === "success" ? "#00d4ff" : "#ff3b30"};
      color: ${type === "success" ? "#061a2e" : "#fff"};
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      font-size: .9rem;
      padding: .9rem 2rem;
      border-radius: 50px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.3);
      z-index: 9999;
      opacity: 0;
      transition: opacity .3s, transform .3s;
      white-space: nowrap;
    `;
    document.body.appendChild(toast);

    // Animation entrée
    requestAnimationFrame(() => {
      toast.style.opacity   = "1";
      toast.style.transform = "translateX(-50%) translateY(0)";
    });

    // Disparaît après 3 secondes
    setTimeout(() => {
      toast.style.opacity   = "0";
      toast.style.transform = "translateX(-50%) translateY(20px)";
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Secoue le formulaire si champs manquants
  function shakeForm() {
    const form = document.getElementById("step1");
    if (!form) return;
    form.style.animation = "shake 0.4s ease";
    form.addEventListener("animationend", () => {
      form.style.animation = "";
    }, { once: true });
  }

  // Injection CSS de l'animation shake
  const shakeStyle = document.createElement("style");
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-8px); }
      40%       { transform: translateX(8px); }
      60%       { transform: translateX(-5px); }
      80%       { transform: translateX(5px); }
    }
  `;
  document.head.appendChild(shakeStyle);

});