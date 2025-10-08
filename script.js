document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

document.querySelectorAll('.color-card').forEach(card => {
    card.addEventListener('click', function () {
        const hex = this.querySelector('.color-hex').textContent;
        navigator.clipboard.writeText(hex).then(() => {
            const originalText = this.querySelector('.color-hex').textContent;
            this.querySelector('.color-hex').textContent = '✓ Copied!';
            this.style.background = 'rgba(255, 255, 255, 0.8)';
            setTimeout(() => {
                this.querySelector('.color-hex').textContent = originalText;
                this.style.background = 'rgba(255, 255, 255, 0.5)';
            }, 1500);
        });
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .stat-item, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.7s ease';
    observer.observe(el);
});