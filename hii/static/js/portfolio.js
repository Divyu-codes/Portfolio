// ===== Enhanced Portfolio JS (Optimized & Responsive) =====

document.addEventListener('DOMContentLoaded', function () {

    /* ================= CONTACT FORM ================= */
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = new FormData(this);
            const submitBtn = this.querySelector('button');

            // Button loading state
            submitBtn.innerText = "Sending...";
            submitBtn.disabled = true;

            fetch('/', {
                method: 'POST',
                body: formData,
                headers: {
                    'X-CSRFToken': document.querySelector('[name=csrfmiddlewaretoken]').value
                }
            })
                .then(response => response.text())
                .then(data => {
                    alert('✅ Message sent successfully!');
                    this.reset();
                })
                .catch(error => {
                    alert('❌ Error sending message. Try again.');
                })
                .finally(() => {
                    submitBtn.innerText = "Send Message";
                    submitBtn.disabled = false;
                });
        });
    }


    /* ================= DARK MODE ================= */
    const themeToggle = document.querySelector('.theme-toggle');
    const html = document.documentElement;

    function setTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);

        // Add smooth transition
        document.documentElement.style.transition = 'background-color 0.3s ease, color 0.3s ease';

        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        }

        // Log for debugging
        console.log('Theme changed to:', theme);
    }

    function initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        setTheme(savedTheme);
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const currentTheme = html.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            console.log('Toggling theme from', currentTheme, 'to', newTheme);
            setTheme(newTheme);
        });

        // Initialize theme on page load
        initTheme();
    }


    /* ================= MOBILE MENU ================= */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {

        hamburger.addEventListener('click', () => {
            const expanded = hamburger.getAttribute('aria-expanded') === 'true';

            hamburger.setAttribute('aria-expanded', !expanded);
            navLinks.classList.toggle('active');

            // Prevent body scroll when menu open
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : 'auto';
        });

        // Close menu when clicking link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.setAttribute('aria-expanded', 'false');
                navLinks.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });

        // Close menu on outside click
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = 'auto';
            }
        });
    }


    /* ================= SMOOTH SCROLL ================= */
    document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {

            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });


    /* ================= PROGRESS BAR ANIMATION ================= */
    const observerOptions = {
        threshold: 0.6
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const progress = entry.target.querySelector('.progress');

                if (progress) {
                    if (progress.classList.contains('html')) progress.style.width = '90%';
                    if (progress.classList.contains('css')) progress.style.width = '85%';
                    if (progress.classList.contains('js')) progress.style.width = '70%';
                    if (progress.classList.contains('python')) progress.style.width = '65%';
                }

                // Run only once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.skill-card').forEach(card => {
        observer.observe(card);
    });


    /* ================= SCROLL ANIMATION (FADE-IN) ================= */
    const fadeElements = document.querySelectorAll('.skill-card, .project-card, .section-title');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    fadeElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 0.6s ease';
        fadeObserver.observe(el);
    });
    

});
// Certificate Modal Functions
function openCertificateModal() {
    const modal = document.getElementById('certificateModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Background scroll band karein
}

function closeCertificateModal() {
    const modal = document.getElementById('certificateModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Background scroll chalu karein
}

// Modal ke bahar (black area) click karne par band ho jaye
window.onclick = function(event) {
    const modal = document.getElementById('certificateModal');
    if (event.target === modal) {
        closeCertificateModal();
    }
}

// Keyboard se 'Escape' dabane par modal band ho jaye
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeCertificateModal();
    }
});

// ==========================================
// 1. TYPING EFFECT FOR HOME SECTION
// ==========================================
const textElement = document.getElementById('typing-text');
if (textElement) {
    const words = ["Full Stack Web Developer", "Recent MCA Graduate", "Python & React Enthusiast", "Problem Solver", "Tech Explorer", "Continuous Learner"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            textElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            textElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        // Typing speed (fast) aur Deleting speed (thodi slow)
        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Word pura likhne ke baad 2 second rukega
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length; // Next word par jayega
            typeSpeed = 500; // Naya word shuru karne se pehle thoda rukega
        }

        setTimeout(typeEffect, typeSpeed);
    }

    // Page load hone ke baad effect shuru karein
    document.addEventListener('DOMContentLoaded', typeEffect);
}


// ==========================================
// 2. SCROLL REVEAL ANIMATION FOR ABOUT SECTION
// ==========================================
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal-text');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 100; // Kitna scroll hone par dikhe

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

// Scroll event listener
window.addEventListener('scroll', revealOnScroll);
// Page load hone par bhi ek baar check karein
document.addEventListener('DOMContentLoaded', revealOnScroll);
