document.addEventListener("DOMContentLoaded", function() {
  const overlay = document.getElementById("overlay");
  const youtubeVideo = document.getElementById('youtubeVideo');

  
  if (!window.youtubeLinks) {
    window.youtubeLinks = [
      "https://www.youtube.com/embed/zIwaiK1IXTc?autoplay=1&mute=1",
      "https://www.youtube.com/embed/DBhfYWOWR_k?autoplay=1&mute=1",
      "https://www.youtube.com/embed/BQPSDWKURuE?autoplay=1&mute=1",
      "https://www.youtube.com/embed/05ZLIDR4sz8?autoplay=1&mute=1",
      "https://www.youtube.com/embed/gzYGiPuCBqk?autoplay=1&mute=1",
      "https://www.youtube.com/embed/tJJiIn-JBVI?autoplay=1&mute=1",
      "https://www.youtube.com/embed/ZEfTNcM-HY0?autoplay=1&mute=1"
    ];
  }

  
  const randomLink = window.youtubeLinks[Math.floor(Math.random() * window.youtubeLinks.length)];
  youtubeVideo.src = randomLink;

  
  if (overlay) {
    overlay.addEventListener('click', function() {
      
      overlay.style.opacity = '0';
      
      
      setTimeout(function() {
        overlay.style.display = 'none';
        
        
        if (youtubeVideo) {
          const videoSrc = youtubeVideo.src;
          const unmuteSrc = videoSrc.replace('mute=1', 'mute=0');
          youtubeVideo.src = unmuteSrc;
        }
        
        
        initAudioVisualizer();
      }, 500);
    });
  }
});


document.addEventListener("DOMContentLoaded", function() {
  const titleText = "LAG - About Me";
  let currentTitle = "";
  let currentIndex = 0;

  function updateTitle() {
    if (currentIndex < titleText.length) {
      currentTitle += titleText[currentIndex];
      document.title = currentTitle;
      currentIndex++;
      setTimeout(updateTitle, 100);
    }
  }

  updateTitle();
});


window.addEventListener('load', function() {
  
  window.scrollTo(0, 0);
});


window.addEventListener('DOMContentLoaded', function() {
  document.body.style.position = 'relative';
});


function initAudioVisualizer() {
  
  const canvas = document.getElementById('visualizer');
  const ctx = canvas.getContext('2d');
  
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  
  ctx.fillStyle = '#00aaff';
  
  
  function drawVisualizer() {
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    
    const barCount = 64;
    const barWidth = canvas.width / barCount;
    
    for (let i = 0; i < barCount; i++) {
      
      const barHeight = Math.abs(Math.sin(Date.now() / 1000 + i * 0.3)) * canvas.height;
      
      
      ctx.fillRect(i * barWidth, canvas.height - barHeight, barWidth - 1, barHeight);
    }
    
    
    requestAnimationFrame(drawVisualizer);
  }
  
  
  drawVisualizer();
}