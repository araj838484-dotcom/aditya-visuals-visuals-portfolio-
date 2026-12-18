
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const menuButton = document.querySelector('.menu-toggle');
  const overlay = document.querySelector('.menu-overlay');

  if (menuButton && overlay) {
    const closeMenu = () => {
      menuButton.classList.remove('active');
      overlay.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
    };

    menuButton.addEventListener('click', () => {
      const open = !overlay.classList.contains('open');
      overlay.classList.toggle('open', open);
      menuButton.classList.toggle('active', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    overlay.querySelectorAll('a').forEach(link =>
      link.addEventListener('click', closeMenu)
    );

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    const dot = document.querySelector('.cursor-dot');
    const art = document.querySelector('.hero-art');

    if (dot) {
      window.addEventListener('mousemove', e => {
        dot.style.opacity = '1';
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
      }, { passive: true });

      document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', () => {
          dot.style.width = '17px';
          dot.style.height = '17px';
        });
        el.addEventListener('mouseleave', () => {
          dot.style.width = '9px';
          dot.style.height = '9px';
        });
      });
    }

    if (art) {
      art.addEventListener('mousemove', e => {
        const r = art.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;

        art.querySelector('.art-core').style.transform =
          `translate(${x * 15}px, ${y * 15}px)`;
        art.querySelector('.art-card-one').style.translate =
          `${x * -12}px ${y * -10}px`;
        art.querySelector('.art-card-two').style.translate =
          `${x * 10}px ${y * 12}px`;
      });

      art.addEventListener('mouseleave', () => {
        art.querySelector('.art-core').style.transform = '';
        art.querySelector('.art-card-one').style.translate = '';
        art.querySelector('.art-card-two').style.translate = '';
      });
    }
  }

  window.addEventListener('load', () => {
    if (!reduceMotion && window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);

      gsap.from('.hero-title .title-line', {
        y: 90,
        opacity: 0,
        duration: 1.1,
        stagger: 0.15,
        ease: 'power4.out',
        delay: 0.15
      });

      gsap.to('.art-ring', {
        rotation: 360,
        duration: 35,
        repeat: -1,
        ease: 'none'
      });
    }
  });

  // Portfolio project gallery
  const categoryGrid = document.querySelector('.category-grid');

  if (!categoryGrid || document.getElementById('project-gallery')) return;

  const categoryCards = document.querySelectorAll('.category-card');

  const gallery = document.createElement('div');
  gallery.id = 'project-gallery';
  gallery.innerHTML = `
    <h3 id="gallery-title">All Projects</h3>
    <div id="gallery-grid"></div>
  `;

  categoryGrid.insertAdjacentElement('afterend', gallery);

  async function loadProjects(category = 'All') {
    const grid = document.getElementById('gallery-grid');
    const title = document.getElementById('gallery-title');

    title.textContent = category === 'All' ? 'All Projects' : category;
    grid.innerHTML = '<p>Loading projects...</p>';

    try {
      const response = await fetch('./projects.json');
      if (!response.ok) throw new Error('Projects not found');

      const projects = await response.json();

      const filtered = category === 'All'
        ? projects
        : projects.filter(p => p.category === category);

      grid.innerHTML = '';

      const available = filtered.filter(p =>
        typeof p.media === 'string' && p.media.trim() !== ''
      );

      if (!available.length) {
        grid.innerHTML = '<p>Projects coming soon.</p>';
        return;
      }

      available.forEach(project => {
        const card = document.createElement('article');
        card.className = 'gallery-project';

        let player;

        if (project.type === 'youtube') {
          player = document.createElement('iframe');
          player.src = project.media;
          player.title = project.title;
          player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
          player.allowFullscreen = true;
          player.loading = 'lazy';
        } else {
          player = document.createElement('video');
          player.src = project.media;
          player.controls = true;
          player.preload = 'metadata';
          player.playsInline = true;
        }

        const heading = document.createElement('h4');
        heading.textContent = project.title;

        const description = document.createElement('p');
        description.textContent = project.description || '';

        card.append(player, heading, description);
        grid.appendChild(card);
      });

    } catch (error) {
      grid.innerHTML =
        '<p>Unable to load projects. Please check projects.json.</p>';
    }
  }

  categoryCards.forEach(card => {
    card.style.cursor = 'pointer';

    card.addEventListener('click', () => {
      const heading = card.querySelector('h3, h2');

      if (heading) {
        loadProjects(heading.textContent.trim());
      }

      gallery.scrollIntoView({ behavior: 'smooth' });
    });
  });

  loadProjects();
})();
