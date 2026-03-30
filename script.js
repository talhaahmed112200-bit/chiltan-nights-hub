document.addEventListener('DOMContentLoaded', () => {
    // Opacity reveal
    document.body.classList.remove('opacity-0');

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-black', 'shadow-2xl');
            navbar.classList.remove('bg-[#1a1a1a]');
        } else {
            navbar.classList.add('bg-[#1a1a1a]');
            navbar.classList.remove('bg-black', 'shadow-2xl');
        }
    });

    // Hero parallax
    const heroImg = document.getElementById('hero-img');
    window.addEventListener('scroll', () => {
        const speed = 0.5;
        const yPos = -(window.scrollY * speed);
        heroImg.style.transform = `translateY(${yPos}px) scale(1.1)`;
    });

    // Menu Tab switching
    const tabBtns = document.querySelectorAll('.menu-tab-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-category');
            
            // Toggle active state
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter items
            menuItems.forEach(item => {
                if (item.getAttribute('data-category') === category || category === 'all') {
                    item.style.display = 'block';
                    item.style.opacity = '1';
                } else {
                    item.style.display = 'none';
                    item.style.opacity = '0';
                }
            });
        });
    });

    // Intersection Observer for fade-in animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('section > div').forEach(el => {
        observer.observe(el);
    });
});
