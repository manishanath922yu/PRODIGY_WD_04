// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Fade-in animation when scrolling
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Dynamic greeting
const greeting = document.createElement('p');
greeting.style.fontSize = "22px";
greeting.style.color = "var(--primary)";
greeting.style.marginTop = "10px";

const hour = new Date().getHours();
if (hour < 12) {
    greeting.textContent = "Good Morning 🌞";
} else if (hour < 18) {
    greeting.textContent = "Good Afternoon ☀️";
} else {
    greeting.textContent = "Good Evening 🌙";
}

document.getElementById('welcome-section').appendChild(greeting);
