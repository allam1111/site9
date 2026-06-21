/* ============================================
   RETRO REVIVAL - Vintage Retro - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // === Typewriter Effect ===
    const typewriterEl = document.getElementById('typewriter');
    const phrases = ['Retro Revival', 'Timeless Style', 'Classic Fashion'];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeWrite() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 120;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 400;
        }

        setTimeout(typeWrite, typeSpeed);
    }

    typeWrite();

    // === Cart Counter ===
    let cartCount = 0;
    const cartCountEl = document.getElementById('cartCount');

    function updateCart() {
        cartCount++;
        cartCountEl.textContent = cartCount;
        cartCountEl.style.transform = 'scale(1.3) rotate(10deg)';
        setTimeout(() => {
            cartCountEl.style.transition = 'transform 0.3s';
            cartCountEl.style.transform = 'scale(1) rotate(0)';
        }, 200);
    }

    // === Add to Cart ===
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            updateCart();
            btn.textContent = '✦ Added ✦';
            btn.style.background = 'var(--burgundy)';
            btn.style.pointerEvents = 'none';
            setTimeout(() => {
                btn.textContent = 'Add to Cart';
                btn.style.background = '';
                btn.style.pointerEvents = 'auto';
            }, 1500);
        });
    });

    // === Color Selector ===
    document.querySelectorAll('.product-card').forEach(card => {
        const circles = card.querySelectorAll('.color-circle');
        circles.forEach(circle => {
            circle.addEventListener('click', () => {
                circles.forEach(c => c.classList.remove('active'));
                circle.classList.add('active');
                const color = circle.dataset.color;
                const img = card.querySelector('.product-image');
                if (img) {
                    img.style.background = `linear-gradient(135deg, ${color} 0%, var(--tan) 50%, ${color} 100%)`;
                    img.style.transition = 'background 0.6s ease';
                }
            });
        });
    });

    // === Size Selector ===
    document.querySelectorAll('.product-card').forEach(card => {
        const tags = card.querySelectorAll('.size-tag');
        tags.forEach(tag => {
            tag.addEventListener('click', () => {
                tags.forEach(t => t.classList.remove('active'));
                tag.classList.add('active');
            });
        });
    });

    // === Scroll Animations ===
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, i * 180);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });

    // === Navbar Scroll ===
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    // === Mobile Menu ===
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const spans = mobileToggle.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans.forEach(s => { s.style.transform = 'none'; s.style.opacity = '1'; });
        }
    });

    // === Smooth Scroll ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                navLinks.classList.remove('active');
            }
        });
    });
});
