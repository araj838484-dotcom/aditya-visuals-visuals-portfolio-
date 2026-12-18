(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menuButton = document.querySelector('.menu-toggle');
  const overlay = document.querySelector('.menu-overlay');
  const closeMenu = () => {
    menuButton.classList.remove('active'); overlay.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open menu');
  };
  menuButton.addEventListener('click', () => {
    const open = !overlay.classList.contains('open');
    overlay.classList.toggle('open', open); menuButton.classList.toggle('active', open);
    menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  overlay.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  // Small pointer response on desktop; disabled for touch and reduced-motion devices.
  if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    const dot = document.querySelector('.cursor-dot');
    window.addEventListener('mousemove', e => {
      dot.style.opacity = '1'; dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`;
    }, { passive: true });
    document.querySelectorAll('a,button').forEach(el => {
      el.addEventListener('mouseenter', () => { dot.style.width = '17px'; dot.style.height = '17px'; });
      el.addEventListener('mouseleave', () => { dot.style.width = '9px'; dot.style.height = '9px'; });
    });
    const art = document.querySelector('.hero-art');
    art.addEventListener('mousemove', e => {
      const r = art.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      art.querySelector('.art-core').style.transform = `translate(${x * 15}px, ${y * 15}px)`;
      art.querySelector('.art-card-one').style.translate = `${x * -12}px ${y * -10}px`;
      art.querySelector('.art-card-two').style.translate = `${x * 10}px ${y * 12}px`;
    });
    art.addEventListener('mouseleave', () => {
      art.querySelector('.art-core').style.transform = '';
      art.querySelector('.art-card-one').style.translate = '';
      art.querySelector('.art-card-two').style.translate = '';
    });
  }

  // Optional GSAP enhancement. The site still works if the CDN is unavailable.
  window.addEventListener('load', () => {
    if (!reduceMotion && window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.from('.hero-title .title-line', { y: 90, opacity: 0, duration: 1.1, stagger: .15, ease: 'power4.out', delay: .15 });
      gsap.to('.art-ring', { rotation: 360, duration: 35, repeat: -1, ease: 'none' });
      gsap.utils.toArray('.project-visual').forEach(el => gsap.from(el, {
        y: 45, opacity: 0, duration: .8, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      }));
      gsap.utils.toArray('.service-row').forEach((el, i) => gsap.from(el, {
        x: -25, opacity: 0, duration: .6, delay: i * .08,
        scrollTrigger: { trigger: el, start: 'top 90%' }
      }));
    }
  });  // Portfolio project gallery
  const categoryCards = document.querySelectorAll('.category-card');
  const categoryGrid = document.querySelector('.category-grid');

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

      const available = filtered.filter(p => p.media);

      if (!available.length) {
        grid.innerHTML = '<p>Projects coming soon.</p>';
        return;
      }

      available.forEach(project => {
        const card = document.createElement('article');
        card.className = 'gallery-project';
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menuButton = document.querySelector('.menu-toggle');
  const overlay = document.querySelector('.menu-overlay');
  const closeMenu = () => {
    menuButton.classList.remove('active'); overlay.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open menu');
  };
  menuButton.addEventListener('click', () => {
    const open = !overlay.classList.contains('open');
    overlay.classList.toggle('open', open); menuButton.classList.toggle('active', open);
    menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  overlay.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  // Small pointer response on desktop; disabled for touch and reduced-motion devices.
  if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    const dot = document.querySelector('.cursor-dot');
    window.addEventListener('mousemove', e => {
      dot.style.opacity = '1'; dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`;
    }, { passive: true });
    document.querySelectorAll('a,button').forEach(el => {
      el.addEventListener('mouseenter', () => { dot.style.width = '17px'; dot.style.height = '17px'; });
      el.addEventListener('mouseleave', () => { dot.style.width = '9px'; dot.style.height = '9px'; });
    });
    const art = document.querySelector('.hero-art');
    art.addEventListener('mousemove', e => {
      const r = art.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      art.querySelector('.art-core').style.transform = `translate(${x * 15}px, ${y * 15}px)`;
      art.querySelector('.art-card-one').style.translate = `${x * -12}px ${y * -10}px`;
      art.querySelector('.art-card-two').style.translate = `${x * 10}px ${y * 12}px`;
    });
    art.addEventListener('mouseleave', () => {
      art.querySelector('.art-core').style.transform = '';
      art.querySelector('.art-card-one').style.translate = '';
      art.querySelector('.art-card-two').style.translate = '';
    });
  }

  // Optional GSAP enhancement. The site still works if the CDN is unavailable.
  window.addEventListener('load', () => {
    if (!reduceMotion && window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.from('.hero-title .title-line', { y: 90, opacity: 0, duration: 1.1, stagger: .15, ease: 'power4.out', delay: .15 });
      gsap.to('.art-ring', { rotation: 360, duration: 35, repeat: -1, ease: 'none' });
      gsap.utils.toArray('.project-visual').forEach(el => gsap.from(el, {
        y: 45, opacity: 0, duration: .8, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      }));
      gsap.utils.toArray('.service-row').forEach((el, i) => gsap.from(el, {
        x: -25, opacity: 0, duration: .6, delay: i * .08,
        scrollTrigger: { trigger: el, start: 'top 90%' }
      }));
    }
  });  // Portfolio project gallery
  const categoryCards = document.querySelectorAll('.category-card');
  const categoryGrid = document.querySelector('.category-grid');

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

      const available = filtered.filter(p => p.media);

      if (!available.length) {
        grid.innerHTML = '<p>Projects coming soon.</p>';
        return;
      }

      available.forEach(project => {
        const card = document.createElement('article');
        card.className = 'gallery-project';

        const video = document.createElement('video');
        video.src = project.media;
        video.controls = true;
        video.preload = 'metadata';
        video.playsInline = true;

        const heading = document.createElement('h4');
        heading.textContent = project.title;

        const description = document.createElement('p');
        description.textContent = project.description || '';

        card.append(video, heading, description);
        grid.appendChild(card);
      });
    } catch (error) {
      grid.innerHTML = '<p>Unable to load projects. Please check projects.json.</p>';
    }
  }

  categoryCards.forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const heading = card.querySelector('h3, h2');
      if (heading) loadProjects(heading.textContent.trim());
      gallery.scrollIntoView({ behavior: 'smooth' });
    });
  });

  loadProjects();
})();
        const heading = document.createElement('h4');
        heading.textContent = project.title;

        const description = document.createElement('p');
        description.textContent = project.description || '';

        (() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menuButton = document.querySelector('.menu-toggle');
  const overlay = document.querySelector('.menu-overlay');
  const closeMenu = () => {
    menuButton.classList.remove('active'); overlay.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open menu');
  };
  menuButton.addEventListener('click', () => {
    const open = !overlay.classList.contains('open');
    overlay.classList.toggle('open', open); menuButton.classList.toggle('active', open);
    menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  overlay.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  // Small pointer response on desktop; disabled for touch and reduced-motion devices.
  if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    const dot = document.querySelector('.cursor-dot');
    window.addEventListener('mousemove', e => {
      dot.style.opacity = '1'; dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`;
    }, { passive: true });
    document.querySelectorAll('a,button').forEach(el => {
      el.addEventListener('mouseenter', () => { dot.style.width = '17px'; dot.style.height = '17px'; });
      el.addEventListener('mouseleave', () => { dot.style.width = '9px'; dot.style.height = '9px'; });
    });
    const art = document.querySelector('.hero-art');
    art.addEventListener('mousemove', e => {
      const r = art.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      art.querySelector('.art-core').style.transform = `translate(${x * 15}px, ${y * 15}px)`;
      art.querySelector('.art-card-one').style.translate = `${x * -12}px ${y * -10}px`;
      art.querySelector('.art-card-two').style.translate = `${x * 10}px ${y * 12}px`;
    });
    art.addEventListener('mouseleave', () => {
      art.querySelector('.art-core').style.transform = '';
      art.querySelector('.art-card-one').style.translate = '';
      art.querySelector('.art-card-two').style.translate = '';
    });
  }

  // Optional GSAP enhancement. The site still works if the CDN is unavailable.
  window.addEventListener('load', () => {
    if (!reduceMotion && window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.from('.hero-title .title-line', { y: 90, opacity: 0, duration: 1.1, stagger: .15, ease: 'power4.out', delay: .15 });
      gsap.to('.art-ring', { rotation: 360, duration: 35, repeat: -1, ease: 'none' });
      gsap.utils.toArray('.project-visual').forEach(el => gsap.from(el, {
        y: 45, opacity: 0, duration: .8, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      }));
      gsap.utils.toArray('.service-row').forEach((el, i) => gsap.from(el, {
        x: -25, opacity: 0, duration: .6, delay: i * .08,
        scrollTrigger: { trigger: el, start: 'top 90%' }
      }));
    }
  });  // Portfolio project gallery
  const categoryCards = document.querySelectorAll('.category-card');
  const categoryGrid = document.querySelector('.category-grid');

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

      const available = filtered.filter(p => p.media);

      if (!available.length) {
        grid.innerHTML = '<p>Projects coming soon.</p>';
        return;
      }

      available.forEach(project => {
        const card = document.createElement('article');
        card.className = 'gallery-project';

        const video = document.createElement('video');
        video.src = project.media;
        video.controls = true;
        video.preload = 'metadata';
        video.playsInline = true;

        const heading = document.createElement('h4');
        heading.textContent = project.title;

        const description = document.createElement('p');
        description.textContent = project.description || '';

        card.append(video, heading, description);
        grid.appendChild(card);
      });
    } catch (error) {
      grid.innerHTML = '<p>Unable to load projects. Please check projects.json.</p>';
    }
  }

  categoryCards.forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const heading = card.querySelector('h3, h2');
      if (heading) loadProjects(heading.textContent.trim());
      gallery.scrollIntoView({ behavior: 'smooth' });
    });
  });

  loadProjects();
})();
        grid.appendChild(card);
      });
    } catch (error) {
      grid.innerHTML = '<p>Unable to load projects. Please check projects.json.</p>';
    }
  }

  categoryCards.forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const heading = card.querySelector('h3, h2');
      if (heading) loadProjects(heading.textContent.trim());
      gallery.scrollIntoView({ behavior: 'smooth' });
    });
  });

  loadProjects();
})();
