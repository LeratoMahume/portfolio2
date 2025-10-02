// Navigation functionality
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Typing animation
const typingText = document.getElementById('typing-text');
const phrases = [
    'IT Support Specialist',
    'AI Software Dev Learner',
    'Certified Cloud Administrator',
    'Microsoft Certified Professional',
    'Problem Solver',
    'Tech Enthusiast'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }

    setTimeout(typeWriter, typeSpeed);
}

// Start typing animation
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeWriter, 1000);
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Skill bars animation
// const skillBars = document.querySelectorAll('.skill-progress');
// const animateSkillBars = () => {
//     skillBars.forEach(bar => {
//         const rect = bar.getBoundingClientRect();
//         if (rect.top < window.innerHeight && rect.bottom > 0) {
//             const width = bar.getAttribute('data-width');
//             bar.style.width = width;
//         }
//     });
// };


// // Trigger animation on scroll and load
// window.addEventListener('scroll', animateSkillBars);
// window.addEventListener('load', animateSkillBars);


// Animate skill progress on hover
document.querySelectorAll('.skill-item').forEach(item => {
  const progressBar = item.querySelector('.skill-progress');
  const targetWidth = progressBar.getAttribute('data-width');

  item.addEventListener('mouseenter', () => {
    progressBar.style.width = targetWidth;
  });

  item.addEventListener('mouseleave', () => {
    progressBar.style.width = '0';
  });
});



// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            if (entry.target.id === 'skills') {
                setTimeout(animateSkillBars, 300);
            }
        }
    });
}, observerOptions);

// Testimonials slider
const testimonialCards = document.querySelectorAll('.testimonial-card');
const navDots = document.querySelectorAll('.nav-dot');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    navDots.forEach(dot => dot.classList.remove('active'));

    testimonialCards[index].classList.add('active');
    navDots[index].classList.add('active');
}

navDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
    });
});

// Auto-rotate testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');

        if (!name || !email || !subject || !message) {
            e.preventDefault();
            alert('Please fill in all fields.');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            e.preventDefault();
            alert('Please enter a valid email address.');
            return;
        }
    });
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroVisual = document.querySelector('.hero-visual');

    if (heroVisual && scrolled < window.innerHeight) {
        const rate = scrolled * -0.3;
        heroVisual.style.transform = `translateY(${rate}px)`;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Duplicate gallery items for infinite scroll effect
document.addEventListener('DOMContentLoaded', () => {
    const galleryTrack = document.getElementById('gallery-track');
    if (galleryTrack) {
        const images = Array.from(galleryTrack.children);
        images.forEach(img => {
            const clone = img.cloneNode(true);
            galleryTrack.appendChild(clone);
        });
    }
});

// Video section


  let player;
  let clicked = false;

  function onYouTubeIframeAPIReady() {
    player = new YT.Player('portfolio-video', {
      events: {
        'onReady': onPlayerReady
      }
    });
  }

  function onPlayerReady(event) {
    event.target.playVideo();
    event.target.mute();

    const wrapper = document.getElementById('video-wrapper');
    wrapper.addEventListener('click', () => {
      if (!clicked) {
        const iframe = document.getElementById('portfolio-video');
        const newSrc = "https://www.youtube.com/embed/5uqOlygAQjM?enablejsapi=1&autoplay=1&mute=0&controls=1&loop=1&playlist=5uqOlygAQjM&modestbranding=1&rel=0&cc_load_policy=1";
        iframe.src = newSrc;
        clicked = true;
      }
    });
  }

  //Smooth pictures , scrolling smoothly

  const track = document.getElementById('gallery-track');
  let scrollAmount = 0;

  function scrollGallery() {
    const trackWidth = track.scrollWidth;
    const wrapperWidth = track.parentElement.offsetWidth;

    scrollAmount += 1;

    if (scrollAmount >= trackWidth - wrapperWidth) {
      scrollAmount = 0; // Reset to start
    }

    track.style.transform = `translateX(-${scrollAmount}px)`;
  }

  setInterval(scrollGallery, 20); // Adjust speed here




