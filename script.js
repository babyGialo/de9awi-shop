// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Parallax effect for hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    const speed = scrolled * 0.5;
    parallax.style.transform = `translateY(${speed}px)`;
});

// Staggered fade-in for products
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('animate');
            }, index * 100);  // Stagger by 100ms
        }
    });
});

document.querySelectorAll('.product-card').forEach(card => {
    observer.observe(card);
});

// Buy button interaction
document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.style.background = '#fff';
        btn.style.color = '#ff6b6b';
        btn.textContent = 'Added to Cart!';
        setTimeout(() => {
            btn.style.background = '#ff6b6b';
            btn.style.color = '#000';
            btn.textContent = 'Buy Now';
        }, 1000);
    });
});

// CTA scroll
document.querySelector('.cta-btn').addEventListener('click', () => {
    document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
});