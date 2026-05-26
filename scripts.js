// script.js
// Toggle mobile menu
document.querySelector('.menu-toggle').addEventListener('click', function() {
    document.querySelector('.nav_links').classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav_links a').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelector('.nav_links').classList.remove('active');
    });
});

// Form submission handling (prevent default for demo)
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! This is a demo form.');
    
    // Reset form
    this.reset();
});

// Add active class to current section in navigation
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 300)) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav_links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});