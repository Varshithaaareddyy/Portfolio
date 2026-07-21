// Task-01 lo laaga scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 15, 30, 1)';
    } else {
        navbar.style.background = 'rgba(15, 15, 30, 0.9)';
    }
});
