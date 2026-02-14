var canvas, stage, container;

onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);

  // Initialize hearts canvas
  initHearts();

  // Add click handlers to flowers
  const flowers = document.querySelectorAll('.flower');
  
  flowers.forEach((flower, index) => {
    flower.style.cursor = 'pointer';
    flower.addEventListener('click', (e) => {
      e.stopPropagation();
      generateHearts();
      showLoveLetter();
    });
  });
};

function initHearts() {
  canvas = document.getElementById("heartsCanvas");
  stage = new createjs.Stage(canvas);
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  container = new createjs.Container();
  stage.addChild(container);
  createjs.Ticker.timingMode = createjs.Ticker.RAF;
  createjs.Ticker.on("tick", tickHearts);
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function generateHearts() {
  for (var i = 0; i < 100; i++) {
    var heart = new createjs.Shape();
    heart.graphics.beginFill(createjs.Graphics.getHSL(Math.random() * 60 + 200, 100, 50 + Math.random() * 30));
    heart.graphics.moveTo(0, -12).curveTo(1, -20, 8, -20).curveTo(16, -20, 16, -10).curveTo(16, 0, 0, 12);
    heart.graphics.curveTo(-16, 0, -16, -10).curveTo(-16, -20, -8, -20).curveTo(-1, -20, 0, -12);
    heart.y = -100;
    container.addChild(heart);
  }
}

function tickHearts(event) {
  var w = canvas.width;
  var h = canvas.height;
  for (var i = 0; i < container.numChildren; i++) {
    var heart = container.getChildAt(i);
    if (heart.y < -50) {
      heart._x = Math.random() * w;
      heart.y = h * (1 + Math.random()) + 50;
      heart.velY = -Math.random() * 2 - 1;
      heart.scale = Math.random() * 2 + 1;
      heart.alpha = Math.random() * 0.75 + 0.05;
    }
    heart.y += heart.velY;
    heart.x = heart._x + Math.cos(heart.y / h * Math.PI * 2) * 30;
  }
  stage.update(event);
}

function showLoveLetter() {
  // Check if modal already exists
  let modal = document.getElementById('love-letter-modal');
  
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'love-letter-modal';
    modal.className = 'love-letter-modal';
    modal.innerHTML = `
      <div class="love-letter-content">
        <div class="love-letter-note">
          <p>Heyyyyy quinn, j moet probably echt wonderen vn waar ik zoveel ovr j kan schrijven ma, i like u so much dat t basically impossible is om weinig t zeggen.
Ik bn echt echt blij dat ik j hb ontmoet, wat 6 maanden geleden zou ik t nooit denken dat w zo close zoudn worden, you really have made my life so much better, die vrijdag avond toen jij m eerst appte was ik zo suprised, en nervous geworden ma sinds die dag spraken w zoveel en ik kreeg steeds een grotere en grotere crush op j, je betekent zoveel vr me.., ik appreciate alles dat j vr m doet,  maybe denk j dat j bijna niets doet ma sinds de dag dat j in m leven bn gekomen hb j zoveel gedaan, J maakt me altijd blij, j geef m t gevoel dat ik een beter persoon moet worden nd im thankful for that, and for you, j smile en j dolphin acthige lach zijn echt m favorite dingens vnj, 
J bn altijd de laatse persoon in me hoofd voordat ik slaap en de eerste persoon aan wie ik denk, wnr iemand vraag wie m favoriete persoon is denk ik direkt aan je, soms at the most randomest times denk ik gwn aan je and vraag ik m af wat quinn doet, you mean everything to me quinn
-dillan</p>
          <button class="close-letter-btn" onclick="closeLoveLetter()">Close</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }
  
  modal.style.display = 'flex';
}

function closeLoveLetter() {
  const modal = document.getElementById('love-letter-modal');
  if (modal) {
    modal.style.display = 'none';
  }
  
  // Fade out hearts slowly
  let fadeTime = 0;
  const fadeDuration = 1500; // 1.5 seconds
  const fadeInterval = setInterval(() => {
    fadeTime += 50;
    const fadeProgress = fadeTime / fadeDuration;
    
    if (fadeProgress >= 1) {
      clearInterval(fadeInterval);
      while (container.numChildren > 0) {
        container.removeChildAt(0);
      }
    } else {
      // Gradually reduce alpha for all hearts
      for (var i = 0; i < container.numChildren; i++) {
        var heart = container.getChildAt(i);
        heart.alpha *= 0.95; // Reduce opacity gradually
      }
    }
  }, 50);

}
