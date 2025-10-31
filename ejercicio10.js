document.addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('.ejercicio10');
  if (!root) return; 

  const menu = root.querySelector('.menu');
  const botones = root.querySelectorAll('.menu-btn');

  botones.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const item = btn.closest('.menu-item');
      const submenu = item.querySelector('.submenu');
      const isActive = item.classList.contains('active');

      root.querySelectorAll('.menu-item').forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          const otherBtn = other.querySelector('.menu-btn');
          const otherSub = other.querySelector('.submenu');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherSub) otherSub.setAttribute('aria-hidden', 'true');
        }
      });

      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        if (submenu) submenu.setAttribute('aria-hidden', 'false');
      } else {
        item.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
        if (submenu) submenu.setAttribute('aria-hidden', 'true');
      }

      e.stopPropagation();
    });
  });

  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) {
      root.querySelectorAll('.menu-item.active').forEach(active => {
        active.classList.remove('active');
        const ab = active.querySelector('.menu-btn');
        const as = active.querySelector('.submenu');
        if (ab) ab.setAttribute('aria-expanded', 'false');
        if (as) as.setAttribute('aria-hidden', 'true');
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      root.querySelectorAll('.menu-item.active').forEach(active => {
        active.classList.remove('active');
        const ab = active.querySelector('.menu-btn');
        const as = active.querySelector('.submenu');
        if (ab) ab.setAttribute('aria-expanded', 'false');
        if (as) as.setAttribute('aria-hidden', 'true');
      });
    }
  });
});