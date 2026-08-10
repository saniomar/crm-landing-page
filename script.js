// ================= FEATURE DATA =================
const features = [
  {
    icon: "bi-person-lines-fill",
    title: "Student Management",
    desc: "Manage every student from first inquiry to university admission.",
    tags: ["Student Profiles","Academic Records","Passport Info","IELTS/PTE Scores","Document Storage","Application Timeline","Communication History","Student Notes"]
  },
  {
    icon: "bi-funnel-fill",
    title: "Lead Management",
    desc: "Never lose a potential student again.",
    tags: ["Lead Capture","Lead Scoring","Source Tracking","Email Tracking","Lead Assignment","Automatic Follow-up","Conversion Pipeline","WhatsApp Integration"]
  },
  {
    icon: "bi-speedometer2",
    title: "Counselor Dashboard",
    desc: "Empower every counselor with a complete student view.",
    tags: ["Student Profiles","Academic Records","Passport Info","IELTS/PTE Scores","Document Storage","Application Timeline","Communication History","Student Notes"]
  },
  {
    icon: "bi-mortarboard-fill",
    title: "University Application Management",
    desc: "Manage every student from first inquiry to university admission.",
    tags: ["Student Profiles","Academic Records","Passport Info","IELTS/PTE Scores","Document Storage","Application Timeline","Communication History","Student Notes"]
  },
  {
    icon: "bi-airplane-fill",
    title: "Visa Processing",
    desc: "Never lose a potential student again.",
    tags: ["Lead Capture","Lead Scoring","Source Tracking","Email Tracking","Lead Assignment","Automatic Follow-up","Conversion Pipeline","WhatsApp Integration"]
  },
  {
    icon: "bi-folder2-open",
    title: "Document Management",
    desc: "Empower every counselor with a complete student view.",
    tags: ["Student Profiles","Academic Records","Passport Info","IELTS/PTE Scores","Document Storage","Application Timeline","Communication History","Student Notes"]
  },
  {
    icon: "bi-bell-fill",
    title: "Task & Reminder System",
    desc: "Manage every student from first inquiry to university admission.",
    tags: ["Student Profiles","Academic Records","Passport Info","IELTS/PTE Scores","Document Storage","Application Timeline","Communication History","Student Notes"]
  },
  {
    icon: "bi-people-fill",
    title: "Team Management",
    desc: "Never lose a potential student again.",
    tags: ["Lead Capture","Lead Scoring","Source Tracking","Email Tracking","Lead Assignment","Automatic Follow-up","Conversion Pipeline","WhatsApp Integration"]
  }
];

function renderFeatures() {
  const grid = document.getElementById('featureGrid');
  if (!grid) return;
  grid.innerHTML = features.map(f => `
    <div class="col-md-6 col-lg-4">
      <div class="dms-feature-card">
        <div class="dms-feature-icon"><i class="bi ${f.icon}"></i></div>
        <h5>${f.title}</h5>
        <p>${f.desc}</p>
        <div class="dms-feature-tags">
          ${f.tags.map(t => `<span class="dms-tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}
renderFeatures();

// ================= STAR RATING =================
(function starRating() {
  const wrap = document.getElementById('starRating');
  if (!wrap) return;
  const stars = wrap.querySelectorAll('i[data-value]');
  let selected = 0;

  function paint(value) {
    stars.forEach(s => {
      const v = parseInt(s.getAttribute('data-value'), 10);
      s.classList.toggle('bi-star-fill', v <= value);
      s.classList.toggle('bi-star', v > value);
    });
  }

  stars.forEach(star => {
    star.addEventListener('click', () => {
      selected = parseInt(star.getAttribute('data-value'), 10);
      paint(selected);
    });
    star.addEventListener('mouseenter', () => paint(parseInt(star.getAttribute('data-value'), 10)));
    star.addEventListener('mouseleave', () => paint(selected));
  });
})();

// ================= ANIMATED COUNTERS =================
(function animateCounters() {
  const counters = document.querySelectorAll('.dms-stat-num[data-count]');
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString() + suffix;
    }
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(c => observer.observe(c));
})();

// ================= MEETING FORM SUBMIT =================
(function meetingForm() {
  const form = document.getElementById('meetingForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Submitted ✓';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
      form.reset();
      document.querySelectorAll('#starRating i').forEach(s => {
        s.classList.remove('bi-star-fill');
        s.classList.add('bi-star');
      });
    }, 2200);
  });
})();

// ================= TESTIMONIAL DOTS (simple cycle demo) =================
(function testimonialDots() {
  const dots = document.querySelectorAll('.dms-dots span');
  if (!dots.length) return;
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      dots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });
})();

// ================= SMOOTH SCROLL FOR NAV LINKS =================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const navCollapse = document.getElementById('navMenu');
        if (navCollapse && navCollapse.classList.contains('show')) {
          bootstrap.Collapse.getInstance(navCollapse)?.hide();
        }
      }
    }
  });
});
