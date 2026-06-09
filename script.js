// Minimal interactions: placeholder fill, tilt effect, and scroll reveal behavior
document.addEventListener('DOMContentLoaded',()=>{
  const avatar = document.querySelector('.avatar');
  if(avatar && !avatar.src) avatar.src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=60&auto=format&fit=crop';

  const card = document.querySelector('.hero-card');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if(card && !prefersReduced){
    card.addEventListener('pointermove',(e)=>{
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-10px) rotateX(${y*6}deg) rotateY(${x*-10}deg)`;
    });
    card.addEventListener('pointerleave',()=>{card.style.transform='translateY(0)'});
  }

  const revealTargets = document.querySelectorAll('.motion-card, .motion-panel, .motion-item');
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.dataset.revealed = 'true';
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.15});

  revealTargets.forEach(target=>observer.observe(target));
});
