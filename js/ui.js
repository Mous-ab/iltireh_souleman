document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.bento-card');
  const panels = document.querySelectorAll('.cv-panel');
  const navLinks = document.querySelectorAll('.nav-links a');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-links');

  // Fonction centrale pour ouvrir une section par son ID
  function showSection(targetId, shouldScroll = true) {
    // 1. Masquer tous les panneaux et afficher celui ciblé
    panels.forEach((panel) => {
      panel.classList.toggle('is-visible', panel.id === targetId);
    });

    // 2. Mettre à jour l'état actif des cartes
    cards.forEach((card) => {
      card.classList.toggle('active', card.dataset.target === targetId);
    });

    // 3. Synchroniser les liens de la navbar
    navLinks.forEach((link) => {
      const hrefId = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active-link', hrefId === targetId);
    });

    // 4. Défilement fluide vers le panneau affiché
    const activePanel = document.getElementById(targetId);
    if (activePanel && shouldScroll) {
      activePanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  // Clic sur une carte Bento
  cards.forEach((card) => {
    card.addEventListener('click', () => {
      showSection(card.dataset.target, true);
    });
  });

  // Clic sur un lien de la barre de navigation en haut
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').replace('#', '');
      if (document.getElementById(targetId)?.classList.contains('cv-panel')) {
        e.preventDefault();
        showSection(targetId, true);
        navMenu?.classList.remove('open');
      }
    });
  });

  // Menu burger sur mobile
  menuToggle?.addEventListener('click', () => {
    navMenu?.classList.toggle('open');
  });

  // Afficher "À propos" par défaut au chargement sans scroller
  showSection('apropos', false);
});