(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  const left = document.querySelector('[data-name-left]');
  const right = document.querySelector('[data-name-right]');
  const objects = document.querySelector('[data-objects]');
  const head = document.querySelector('[data-head]');
  const footer = document.querySelector('footer');
  const footerHead = document.querySelector('[data-footer-peek]');
  const fill = document.querySelector('[data-fill]');
  let words = [];
  if (fill) {
    const text = fill.textContent.trim();
    fill.setAttribute('aria-label', text);
    const fragment = document.createDocumentFragment();
    text.split(/\s+/).forEach((word, index) => {
      if (index) fragment.append(document.createTextNode(' '));
      const span = document.createElement('span');
      span.textContent = word; span.setAttribute('aria-hidden', 'true');
      fragment.append(span); words.push(span);
    });
    fill.replaceChildren(fragment);
  }
  let observer;
  const animate = element => {
    if (reduced.matches || !element.animate) return;
    const peek = element.querySelector('[data-peek]');
    element.animate([{opacity:0,translate:'0 36px'},{opacity:1,translate:'0 0'}],{duration:1000,easing:'cubic-bezier(.22,1,.36,1)'});
    if (peek) peek.animate([{opacity:0,transform:'translateY(70%) rotate(-24deg) scale(.4)'},{opacity:1,transform:'translateY(0) rotate(-10deg) scale(1)'}],{duration:1500,delay:300,fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'});
  };
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) {animate(entry.target);observer.unobserve(entry.target);} });
    },{threshold:.08,rootMargin:'0px 0px -7% 0px'});
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
  }
  const clamp = n => Math.max(0,Math.min(1,n));
  const styles = new WeakMap();
  const setStyle = (element, property, value) => {
    if (!element) return;
    let previous = styles.get(element);
    if (!previous) { previous = {}; styles.set(element, previous); }
    if (previous[property] === value) return;
    element.style[property] = value;
    previous[property] = value;
  };
  let frame = null;
  function cancelUpdate() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
  }
  function update() {
    frame = null;
    if (reduced.matches || document.hidden) return;
    // Measure everything before changing styles, including at the breakpoint.
    const viewportHeight = innerHeight;
    const heroBox = innerWidth >= 768 && hero ? hero.getBoundingClientRect() : null;
    const heroHeight = heroBox ? hero.offsetHeight : 0;
    const fillBox = fill ? fill.getBoundingClientRect() : null;
    const footerBox = footer && footerHead ? footer.getBoundingClientRect() : null;
    if (heroBox) {
      const progress = heroHeight > 0 ? clamp(-heroBox.top / heroHeight) : 0;
      setStyle(left, 'transform', `translateX(${-progress*28}%)`);
      setStyle(right, 'transform', `translateX(${progress*22}%)`);
      setStyle(objects, 'transform', `translateY(${-progress*14}%) scale(${1+progress*.08})`);
      setStyle(head, 'transform', `translateY(${progress*12}%)`);
    } else [left,right,objects,head].forEach(el => setStyle(el, 'transform', ''));
    if (fillBox) {
      const distance = fillBox.height + viewportHeight*.35;
      const progress = distance > 0 ? clamp((viewportHeight*.87-fillBox.top)/distance) : 0;
      words.forEach((word,i) => setStyle(word, 'opacity', String(.22+.78*clamp(progress*words.length-i))));
    }
    if (footerBox) {
      const distance = Math.min(footerBox.height, viewportHeight);
      const progress = distance > 0 ? clamp((viewportHeight-footerBox.top)/distance) : 0;
      setStyle(footerHead, 'transform', `translateY(${(1-progress)*70}%) rotate(${12+(1-progress)*16}deg)`);
    }
  }
  function requestUpdate() {
    if (frame === null && !reduced.matches && !document.hidden) frame = requestAnimationFrame(update);
  }
  addEventListener('scroll',requestUpdate,{passive:true});addEventListener('resize',requestUpdate,{passive:true});
  document.fonts?.ready?.then(requestUpdate);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelUpdate();
    else requestUpdate();
  });
  const skipEntrance=()=>{
    if (!hero?.getAnimations || !window.CSSAnimation) return;
    hero.getAnimations({subtree:true}).forEach(animation=>{if(animation instanceof window.CSSAnimation)animation.finish();});
  };
  ['wheel','touchstart','keydown'].forEach(event=>addEventListener(event,skipEntrance,{passive:true,once:true}));
  reduced.addEventListener('change',()=>{
    if(reduced.matches){cancelUpdate();document.getAnimations?.().forEach(a=>a.finish());[left,right,objects,head,footerHead].forEach(el=>setStyle(el,'transform',''));words.forEach(word=>setStyle(word,'opacity','1'));}
    else requestUpdate();
  });
  requestUpdate();
  // Load the performance only when requested; restore focus to its opener.
  const dialog = document.getElementById('performance-dialog');
  const player = document.getElementById('performance-player');
  let opener;
  document.querySelectorAll('[data-play-video]').forEach(button=>button.addEventListener('click',()=>{
    if(!dialog || !player || typeof dialog.showModal!=='function'){window.open('https://fast.wistia.net/embed/iframe/to40tf54hb','_blank','noopener');return;}
    if(dialog.open)return;
    opener=button;const iframe=document.createElement('iframe');
    iframe.src='https://fast.wistia.net/embed/iframe/to40tf54hb?seo=false&videoFoam=true&autoplay=true';
    iframe.title=document.documentElement.lang==='da'?'Flow & Green spiller No Diggity':'Flow & Green performing No Diggity';
    iframe.allow='autoplay; fullscreen';iframe.allowFullscreen=true;player.replaceChildren(iframe);dialog.showModal();
  }));
  document.querySelector('[data-close-video]')?.addEventListener('click',()=>dialog?.close());
  dialog?.addEventListener('click',event=>{if(event.target!==dialog)return;const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();});
  dialog?.addEventListener('close',()=>{player?.replaceChildren();opener?.focus();});
})();
