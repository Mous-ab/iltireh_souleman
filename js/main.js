document.addEventListener('DOMContentLoaded', () => {
  // 1. Gestion du Thème Sombre / Clair
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('cv-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  themeToggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('cv-theme', next);
  });

  // 2. Bouton Exporter en PDF
  const printBtn = document.getElementById('print-btn');
  printBtn?.addEventListener('click', () => {
    window.print();
  });

  // 3. Copie rapide de l'adresse email
  const copyEmailBtn = document.getElementById('copy-email-btn');
  copyEmailBtn?.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      const originalText = copyEmailBtn.textContent;
      copyEmailBtn.textContent = 'Email copié ✓';
      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
      }, 2000);
    } catch {
      alert(`Email : ${email}`);
    }
  });

  // 4. Filtrage des projets par catégorie
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      projectCards.forEach((project) => {
        const match = filter === 'all' || project.dataset.category === filter;
        project.style.display = match ? 'flex' : 'none';
      });
    });
  });

  // 5. Formulaire de contact & année dynamique
  const contactForm = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    feedback.textContent = 'Message prêt à être envoyé ! Merci pour votre prise de contact.';
    contactForm.reset();
  });

  const yearSpan = document.getElementById('current-year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
});