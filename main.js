
// main.js — basic interactivity for static site
document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const menuBtn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if(menuBtn && nav){
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('open');
      menuBtn.classList.toggle('open');
    });
  }

  // Smooth anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el){
          el.scrollIntoView({behavior:'smooth', block:'start'});
        }
      }
    });
  });

  // Contact form submission (fake)
  const contactForm = document.querySelector('#contact-form');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const submit = contactForm.querySelector('button[type=submit]');
      submit.disabled = true;
      submit.textContent = 'Sending...';
      // simulate server delay
      setTimeout(()=>{
        submit.disabled = false;
        submit.textContent = 'Send Message';
        contactForm.reset();
        alert('Спасибо! Ваше сообщение отправлено.');
      }, 800);
    });
  }

  // Course card "Learn more" modal
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = '<div class="modal-inner"><button class="modal-close">&times;</button><div class="modal-body"></div></div>';
  document.body.appendChild(modal);
  modal.querySelector('.modal-close').addEventListener('click', ()=> modal.classList.remove('open'));
  document.addEventListener('click', (e)=>{
    const el = e.target.closest && e.target.closest('.btn-learn');
    if(el){
      const title = el.dataset.title || 'Course';
      const desc = el.dataset-desc || 'Нет описания.';
      modal.querySelector('.modal-body').innerHTML = `<h3>${title}</h3><p>${desc}</p>`;
      modal.classList.add('open');
    }
  });

  // Simple course filter
  const filterSelect = document.querySelector('#filter-level');
  if(filterSelect){
    filterSelect.addEventListener('change', ()=>{
      const val = filterSelect.value;
      document.querySelectorAll('.course-card').forEach(card=>{
        if(val==='all' || card.dataset.level===val) card.style.display = '';
        else card.style.display = 'none';
      });
    });
  }

  // Make demo buttons navigate to pages if data-link
  document.querySelectorAll('button[data-link]').forEach(btn=>{
    btn.addEventListener('click', ()=> window.location.href = btn.dataset.link);
  });

  // Back to top
  const back = document.querySelector('.back-top');
  if(back){
    back.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
    window.addEventListener('scroll', ()=> {
      if(window.scrollY>300) back.classList.add('visible'); else back.classList.remove('visible');
    });
  }
});


// --- Ripple click animation for links and buttons ---
(function () {
  function handleRipple(e) {
    const link = e.currentTarget;
    link.classList.add('ripple-target');
    const rect = link.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const span = document.createElement('span');
    span.className = 'ripple';
    span.style.width = span.style.height = size + 'px';
    const x = (e.clientX - rect.left) - size / 2;
    const y = (e.clientY - rect.top) - size / 2;
    span.style.left = x + 'px';
    span.style.top = y + 'px';
    link.appendChild(span);
    // allow default for mailto/_blank after animation
    e.preventDefault();
    const href = link.getAttribute('href');
    const target = link.getAttribute('target');
    span.addEventListener('animationend', function () {
      span.remove();
      if (!href) return;
      if (target === '_blank') {
        window.open(href, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = href;
      }
    }, { once: true });
    setTimeout(() => { span.remove(); }, 900);
  }
  document.addEventListener('DOMContentLoaded', function () {
    const selectors = 'nav a, .socials a, .btn';
    document.querySelectorAll(selectors).forEach(a => {
      a.addEventListener('click', handleRipple);
    });
  });
})();
