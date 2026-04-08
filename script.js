gsap.registerPlugin(ScrollTrigger);

/* ── PETALS ── */
(function () {
  var c = document.getElementById('petals');
  var cols = ['#FF8C00','#FFB300','#FFC107','#FF6B35','#C9A84C','#FF6600','#FFCC44','#FF9900'];
  for (var i = 0; i < 35; i++) {
    var el = document.createElement('div');
    el.className = 'petal';
    var sz = 7 + Math.random() * 13;
    el.style.cssText = 'left:' + (Math.random()*100) + '%;'
      + 'width:' + sz + 'px;height:' + sz + 'px;'
      + 'background:' + cols[Math.floor(Math.random()*cols.length)] + ';'
      + 'animation-duration:' + (7 + Math.random()*14) + 's;'
      + 'animation-delay:' + (Math.random()*10) + 's;';
    c.appendChild(el);
  }
})();

/* ── HERO ENTRANCE ── */
(function () {
  gsap.set(['#heroOm','#heroBless','#heroMantra','#heroRule1','#heroNames','#heroRule2','#heroDate','#diyas'], { opacity:0, y:25 });
  var tl = gsap.timeline({ delay:.3 });
  tl.to('#heroOm',    { opacity:1, y:0, duration:1.1, ease:'power3.out' })
    .to('#heroBless',  { opacity:1, y:0, duration:.8,  ease:'power2.out' }, '-=.5')
    .to('#heroMantra', { opacity:1, y:0, duration:.9,  ease:'power2.out' }, '-=.5')
    .to('#heroRule1',  { opacity:1, y:0, duration:.6 }, '-=.3')
    .to('#diyas',      { opacity:1, y:0, duration:.8,  ease:'back.out(1.4)' }, '-=.3')
    .to('#heroNames',  { opacity:1, y:0, duration:1.0, ease:'power3.out' }, '-=.4')
    .to('#heroRule2',  { opacity:1, y:0, duration:.6 }, '-=.4')
    .to('#heroDate',   { opacity:1, y:0, duration:.7 }, '-=.3');
})();

/* ── SCROLL REVEALS ── */
document.querySelectorAll('.rv').forEach(function (el) {
  gsap.to(el, {
    opacity:1, y:0, duration:1, ease:'power3.out',
    scrollTrigger: { trigger:el, start:'top 86%' }
  });
});

/* Invitation card */
gsap.to('#scrollCard', {
  opacity:1, y:0, duration:1.2, ease:'back.out(1.3)',
  scrollTrigger: { trigger:'#scrollCard', start:'top 80%' }
});

/* Couple cards stagger */
document.querySelectorAll('#coupleGrid .cer-card').forEach(function (c, i) {
  gsap.to(c, {
    opacity:1, y:0, duration:.85, delay:i*0.13, ease:'power3.out',
    scrollTrigger: { trigger:'#coupleGrid', start:'top 82%' }
  });
});

/* Ceremony cards stagger */
document.querySelectorAll('#cerGrid .cer-card').forEach(function (c, i) {
  gsap.to(c, {
    opacity:1, y:0, duration:.85, delay:i*0.13, ease:'power3.out',
    scrollTrigger: { trigger:'#cerGrid', start:'top 82%' }
  });
});

/* Family cards */
document.querySelectorAll('.family-details-card').forEach(function (c, i) {
  gsap.to(c, {
    opacity:1, y:0, duration:.9, delay:i*0.15, ease:'power3.out',
    scrollTrigger: { trigger:'#familyDetails', start:'top 80%' }
  });
});

/* Gift note */
gsap.to('.gift-note', {
  opacity:1, y:0, duration:.8, ease:'power2.out',
  scrollTrigger: { trigger:'.gift-note', start:'top 88%' }
});

/* Closing */
gsap.to('#closingInner', {
  opacity:1, y:0, duration:1.2, ease:'power3.out',
  scrollTrigger: { trigger:'#closing', start:'top 76%' }
});

/* ══ SCRATCH THE DATE ══ */
(function () {
  var canvas = document.getElementById('scratchCanvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var wrap = canvas.parentElement;
  var isScratching = false;
  var revealed = false;

  function initCanvas() {
    canvas.width = wrap.offsetWidth;
    canvas.height = wrap.offsetHeight;
    // Gold scratch surface
    var grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#A07828');
    grad.addColorStop(0.5, '#C9A84C');
    grad.addColorStop(1, '#8B6914');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Text on scratch surface
    ctx.fillStyle = '#FDF5E0';
    ctx.font = 'bold ' + Math.max(16, canvas.width * 0.05) + 'px Cinzel, serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ Scratch Here ✨', canvas.width/2, canvas.height/2 - 10);
    ctx.font = Math.max(12, canvas.width*0.038) + 'px "Cormorant Garamond", serif';
    ctx.fillText('Reveal the wedding date', canvas.width/2, canvas.height/2 + 20);
  }

  function getPos(e) {
    var rect = canvas.getBoundingClientRect();
    var touch = e.touches ? e.touches[0] : e;
    return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
  }

  function scratch(pos) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  function checkReveal() {
    if (revealed) return;
    var imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    var total = imgData.data.length / 4;
    var cleared = 0;
    for (var i = 3; i < imgData.data.length; i += 4) {
      if (imgData.data[i] === 0) cleared++;
    }
    if (cleared / total > 0.45) {
      revealed = true;
      canvas.style.transition = 'opacity 0.8s';
      canvas.style.opacity = '0';
      wrap.classList.add('scratch-revealed');
      setTimeout(function(){ canvas.style.display = 'none'; }, 800);
    }
  }

  canvas.addEventListener('mousedown', function(e) { isScratching = true; scratch(getPos(e)); });
  canvas.addEventListener('mousemove', function(e) { if (isScratching) scratch(getPos(e)); });
  canvas.addEventListener('mouseup',   function()  { isScratching = false; checkReveal(); });
  canvas.addEventListener('mouseleave',function()  { isScratching = false; });
  canvas.addEventListener('touchstart', function(e) { e.preventDefault(); isScratching = true; scratch(getPos(e)); }, {passive:false});
  canvas.addEventListener('touchmove',  function(e) { e.preventDefault(); if (isScratching) scratch(getPos(e)); }, {passive:false});
  canvas.addEventListener('touchend',   function()  { isScratching = false; checkReveal(); });

  initCanvas();
  window.addEventListener('resize', function() { if (!revealed) initCanvas(); });
})();

/* ══ COUPLE CAROUSEL AUTO-SLIDE ══ */
(function () {
  var track = document.querySelector('#coupleGrid .carousel-track');
  if (!track) return;

  var cards = track.querySelectorAll('.cer-card');
  if (!cards.length) return;

  var currentIndex = 0;
  var totalCards = cards.length;

  function autoSlide() {
    currentIndex = (currentIndex + 1) % totalCards;
    var cardWidth = cards[0].offsetWidth + 20; 
    track.scrollTo({ left: currentIndex * cardWidth, behavior: 'smooth' });
  }

  // Auto slide every 3 seconds
  setInterval(autoSlide, 2000);
})();

/* ── MUSIC & WELCOME SCREEN ── */
var bgMusic = document.getElementById('bgMusic');
var welcomeOverlay = document.getElementById('welcomeOverlay');
var openInvBtn = document.getElementById('openInvBtn');
var curtain = document.getElementById('CURTAIN');
var prompt = document.getElementById('curtPrompt');

bgMusic.volume = 0.5;
document.body.style.overflow = 'hidden'; // Prevent scrolling until opened

function showCurtainAfterWelcome() {
  if (!curtain || !prompt) return;

  curtain.style.display = 'block';
  prompt.style.display = 'block';
  curtain.classList.remove('open');
  prompt.classList.remove('hide');
}

function revealWelcomeAndShowCurtain() {
  document.body.style.overflow = 'hidden';

  showCurtainAfterWelcome(); // show instantly underneath the fading overlay

  if (welcomeOverlay) {
    welcomeOverlay.style.opacity = '0';
    welcomeOverlay.style.visibility = 'hidden';

    setTimeout(function() {
      welcomeOverlay.style.display = 'none';
    }, 1000);
  }
}

function openCurtain() {
  if (curtain) {
    curtain.classList.add('open');
    curtain.style.pointerEvents = 'none';
  }
  if (prompt) {
    prompt.classList.add('hide');
  }

  bgMusic.play().catch(function(e) {
    console.log('Audio error:', e);
  });

  document.body.style.overflow = 'auto';

  setTimeout(function () {
    if (curtain) {
      curtain.style.display = 'none';
    }
    if (prompt) {
      prompt.style.display = 'none';
    }
    ScrollTrigger.refresh(); // recalculate animations now that everything is visible
  }, 1800);
}

window.openCurtain = openCurtain;

if (openInvBtn) {
  openInvBtn.addEventListener('click', revealWelcomeAndShowCurtain);
}

if (curtain) {
  curtain.addEventListener('click', openCurtain);
}

(function tick() { ScrollTrigger.update(); requestAnimationFrame(tick); })();
