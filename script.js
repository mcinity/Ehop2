function showSection(id) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => section.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}

// YouTube API Configuration
const API_KEY = 'AIzaSyBcY_k0rfYW_GZoV6sYz8PaBbtpi883NcI';
const CHANNEL_HANDLE = '@EmmanuelChurchUSA';
const CACHE_KEY = 'lastLiveCheck';
const CACHE_TIME = 5 * 60 * 1000; // 5 minutes in ms

async function checkLiveStream() {
  // Check cache
  const lastCheck = localStorage.getItem(CACHE_KEY);
  if (lastCheck && (Date.now() - parseInt(lastCheck)) < CACHE_TIME) {
    console.log('Live stream check cached, skipping.');
    return;
  }

  try {
    // Step 1: Get channel ID
    const channelResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${CHANNEL_HANDLE}&channelType=any&key=${API_KEY}&maxResults=1&type=channel`
    );
    const channelData = await channelResponse.json();

    if (channelData.items.length === 0) {
      console.error('Channel not found');
      return;
    }

    const channelId = channelData.items[0].id.channelId;

    // Step 2: Search for live videos
    const liveResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&eventType=live&type=video&key=${API_KEY}&maxResults=1`
    );
    const liveData = await liveResponse.json();

    if (liveData.items.length > 0) {
      const videoId = liveData.items[0].id.videoId;
      const liveLink = document.getElementById('liveLink');
      const modal = document.getElementById('liveStreamModal');

      if (liveLink && modal) {
        liveLink.href = `https://www.youtube.com/watch?v=${videoId}`;
        modal.classList.add('show'); // Use class to show modal
      }
    } else {
      console.log('No live stream currently active.');
    }

    // Update cache
    localStorage.setItem(CACHE_KEY, Date.now().toString());
  } catch (error) {
    console.error('Error checking live stream:', error);
  }
}

// Slideshow logic
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");

function showSlides() {
  if (!slides.length) return;
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000); // Change image every 3 seconds
}

// Verse of the Day logic
const dailyVerses = [
  '"Let everything that has breath praise the Lord." : Psalm 150:6',
  '"Trust in the Lord with all your heart and lean not on your own understanding." : Proverbs 3:5',
  '"I can do all things through Christ who strengthens me." : Philippians 4:13',
  '"For I know the plans I have for you, declares the Lord..." : Jeremiah 29:11',
  '"The Lord is my shepherd; I shall not want." : Psalm 23:1',
  '"Be strong and courageous. Do not be afraid..." : Joshua 1:9',
  '"Cast all your anxiety on Him because He cares for you." : 1 Peter 5:7'
];

function showDailyVerse() {
  const verseElement = document.getElementById("dailyVerse");
  if (verseElement) {
    const index = new Date().getDay(); // Sunday = 0, Monday = 1, etc.
    verseElement.textContent = dailyVerses[index];
  }
}

// Search logic
function setupSearch() {
  const searchBtn = document.getElementById("searchBtn");
  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      const query = document.getElementById("tabInput").value.toLowerCase();
      const sections = document.querySelectorAll(".section");

      let found = false;

      sections.forEach(section => {
        const text = section.textContent.toLowerCase();
        if (text.includes(query)) {
          showSection(section.id);
          found = true;
        }
      });

      if (!found) {
        alert("No matching content found.");
      }
    });
  }
}

// Lightbox functionality for photo library
document.addEventListener("DOMContentLoaded", function() {
  const images = document.querySelectorAll('.photo-library img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  images.forEach(img => {
    img.addEventListener('click', function() {
      lightboxImg.src = this.src;
      lightbox.style.display = 'flex';
    });
  });

  lightboxClose.addEventListener('click', function() {
    lightbox.style.display = 'none';
    lightboxImg.src = '';
  });

  // Optional: close lightbox when clicking outside the image
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
      lightboxImg.src = '';
    }
  });
});

// Live Stream Modal Close Functionality
document.addEventListener("DOMContentLoaded", function() {
  const modal = document.getElementById('liveStreamModal');
  const modalClose = document.getElementById('modalClose');

  if (modal && modalClose) {
    modalClose.addEventListener('click', function() {
      modal.classList.remove('show');
    });

    // Close on outside click
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        modal.classList.remove('show');
      }
    });
  }
});

// Initialize everything once DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  showSection('home');
  showSlides();
  showDailyVerse(); // <-- This ensures the verse appears
  setupSearch();
  checkLiveStream(); // Check for live stream on page load
});

// Enhanced button click effects
document.addEventListener('DOMContentLoaded', function() {
  // Add ripple effect to buttons
  const buttons = document.querySelectorAll('.nav-button, .search-box button');

  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Add CSS for ripple effect
  const style = document.createElement('style');
  style.textContent = `
    .ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.6);
      transform: scale(0);
      animation: ripple-animation 0.6s linear;
      pointer-events: none;
    }

    @keyframes ripple-animation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
    }
  });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('.section').forEach(section => {
  observer.observe(section);
});

// Add animation styles
const animationStyles = document.createElement('style');
animationStyles.textContent = `
  .animate-in {
    animation: slideInUp 0.8s ease-out forwards;
  }

  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(50px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(animationStyles);
