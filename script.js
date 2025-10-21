
/* script.js - typing effect, reveal on scroll, nav toggle */

document.addEventListener('DOMContentLoaded', ()=>{
  // Typing effect for role text
  const typedEl = document.getElementById('typed');
  const fullText = typedEl.textContent.trim();
  typedEl.textContent = '';
  let pos = 0;
  const tick = ()=>{
    pos++;
    typedEl.textContent = fullText.slice(0,pos);
    if(pos >= fullText.length){ 
      // pause then restart
      setTimeout(()=>{ pos=0; typedEl.textContent=''; }, 1600);
    } else {
      setTimeout(tick, 35);
    }
  };
  setTimeout(tick, 600);

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const reveal = ()=>{
    const top = window.innerHeight * 0.85;
    revealEls.forEach(el=>{
      const r = el.getBoundingClientRect();
      if(r.top < top){
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      }
    });
  };
  reveal();
  window.addEventListener('scroll', reveal);
  window.addEventListener('resize', reveal);

  // Nav toggle (mobile)
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  navToggle && navToggle.addEventListener('click', ()=>{
    if(navLinks.style.display === 'flex') navLinks.style.display = 'none';
    else navLinks.style.display = 'flex';
  });

  // Smooth anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click', function(e){
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
});
