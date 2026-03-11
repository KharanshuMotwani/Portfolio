// Initialize the custom cursor
const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', (e) => {
  cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
});

// Add hover effect to interactive elements
const hoverables = document.querySelectorAll('.hoverable, a, button');

hoverables.forEach((el) => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

// Update the live time footer
const timeElement = document.getElementById('live-time');

function updateTime() {
  const now = new Date();
  const timeString = now.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short'
  });
  if (timeElement) timeElement.textContent = timeString;
}

setInterval(updateTime, 1000);
updateTime();

// ----------------------------------------------------
// Contact Section Logic
// ----------------------------------------------------

// 1. GSAP Scroll Animations
gsap.registerPlugin(ScrollTrigger);

const contactTl = gsap.timeline({
  scrollTrigger: {
    trigger: '#contact',
    start: 'top 60%', // Trigger when the top of the contact section hits 60% down the viewport
  }
});

contactTl.to('.contact-headline', {
  opacity: 1,
  visibility: 'visible',
  y: 0,
  duration: 1,
  ease: 'power4.out'
})
  .to('.contact-link', {
    opacity: 1,
    visibility: 'visible',
    y: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out'
  }, "-=0.6");

// 2. Magnetic Cursor Effect and Mesh Swirl
const contactLinks = document.querySelectorAll('.contact-link');
const contactSection = document.querySelector('.contact-section');

contactLinks.forEach(link => {
  const magneticContainer = link.querySelector('.magnetic-container');

  link.addEventListener('mousemove', (e) => {
    // Magnetic Pull
    const rect = link.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Adjust the multiplier (0.3) for stronger/weaker magnetic pull
    magneticContainer.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  });

  link.addEventListener('mouseenter', () => {
    // Aggressive swirl mesh background
    contactSection.classList.add('hover-active');
  });

  link.addEventListener('mouseleave', () => {
    // Reset magnetic pull
    magneticContainer.style.transform = 'translate(0px, 0px)';

    // Restore mesh gradient
    contactSection.classList.remove('hover-active');
  });
});
