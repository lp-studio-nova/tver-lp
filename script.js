document.addEventListener('DOMContentLoaded', () => {
    // Reveal animations on scroll
    const revealElements = document.querySelectorAll('.fade-in');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Floating CTA visibility in PC
    const heroSection = document.querySelector('.hero');
    const floatingCtaPc = document.querySelector('.floating-cta-pc');
    
    window.addEventListener('scroll', () => {
        if (window.innerWidth > 768) {
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
            if (window.scrollY > heroBottom - 200) {
                floatingCtaPc.style.opacity = '1';
                floatingCtaPc.style.pointerEvents = 'auto';
                floatingCtaPc.style.transform = 'translateY(0)';
            } else {
                floatingCtaPc.style.opacity = '0';
                floatingCtaPc.style.pointerEvents = 'none';
                floatingCtaPc.style.transform = 'translateY(20px)';
            }
        }
    });

    // Mobile Hamburger (Optional for simple demo)
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            // Toggle menu logic if needed
        });
    }
});
