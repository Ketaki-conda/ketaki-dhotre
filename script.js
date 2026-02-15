document.addEventListener('DOMContentLoaded', () => {

    // 1. STATS COUNTER ANIMATION
    const stats = document.querySelectorAll('.stat-card h3');
    
    const countUp = (el) => {
        const target = +el.getAttribute('data-target');
        const count = +el.innerText;
        const speed = target / 50; 

        if (count < target) {
            el.innerText = Math.ceil(count + speed);
            setTimeout(() => countUp(el), 30);
        } else {
            el.innerText = target + (target === 99 ? '%' : '+');
        }
    };

    // Trigger when section is in view
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) {
            stats.forEach(stat => countUp(stat));
        }
    }, { threshold: 0.5 });

    observer.observe(document.querySelector('#stats'));

    // 2. SMOOTH SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 3. REVEAL ON SCROLL
    const reveal = () => {
        const entries = document.querySelectorAll('.entry, .stat-card, .table-container, .skill-card, .edu-card, .project-card');
        entries.forEach(entry => {
            const windowHeight = window.innerHeight;
            const elementTop = entry.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                entry.style.opacity = "1";
                entry.style.transform = "translateY(0)";
            }
        });
    };

    // Initial state for reveal
    document.querySelectorAll('.entry, .stat-card, .table-container, .skill-card, .edu-card, .project-card').forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "all 0.6s ease-out";
    });

    window.addEventListener('scroll', reveal);

    // 4. SKILLS TABS
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabGroups = document.querySelectorAll('.skill-group');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const target = button.dataset.tab;

            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            tabGroups.forEach(group => {
                group.classList.toggle('active', group.dataset.tabContent === target);
            });
        });
    });

    // 5. MOUSE GLOW FOLLOWER
    const mouseGlow = document.getElementById('mouse-glow');
    if (mouseGlow) {
        document.addEventListener('mousemove', (e) => {
            mouseGlow.style.opacity = '1';
            mouseGlow.style.left = `${e.clientX}px`;
            mouseGlow.style.top = `${e.clientY}px`;
        });
    }
});