// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const service = this.querySelector('select').value;
        const message = this.querySelector('textarea').value;
        
        // Basic validation
        if (!name || !email || !service || !message) {
            alert('Mohon lengkapi semua field yang diperlukan.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Mohon masukkan email yang valid.');
            return;
        }
        
        // Simulate form submission (in real implementation, this would send to server)
        alert(`Terima kasih ${name}! Pesan Anda telah diterima.\n\nKami akan segera menghubungi Anda melalui email: ${email}\n\nLayanan yang dipilih: ${service === 'logistik' ? 'Logistik/Pengiriman' : 'Maintenance'}`);
        
        // Reset form
        this.reset();
    });
}

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .info-section, .advantage-item, .pricing-section, .contact-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// WhatsApp contact functionality
function openWhatsApp() {
    const phoneNumber = '6281234567890';
    const message = 'Halo, saya tertarik dengan layanan CV WM TRANS. Mohon informasi lebih lanjut.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Add click event to WhatsApp buttons
document.addEventListener('DOMContentLoaded', () => {
    const whatsappButtons = document.querySelectorAll('.btn-whatsapp');
    whatsappButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            openWhatsApp();
        });
    });
});

// Service type selection in contact form
document.addEventListener('DOMContentLoaded', () => {
    const serviceSelect = document.querySelector('select');
    if (serviceSelect) {
        serviceSelect.addEventListener('change', function() {
            const selectedService = this.value;
            const messageArea = this.parentElement.querySelector('textarea');
            
            if (selectedService === 'logistik') {
                messageArea.placeholder = 'Jelaskan kebutuhan pengiriman Anda (jenis barang, lokasi pengiriman, dll)';
            } else if (selectedService === 'maintenance') {
                messageArea.placeholder = 'Jelaskan kebutuhan maintenance Anda (jenis peralatan, masalah yang dialami, dll)';
            } else {
                messageArea.placeholder = 'Pesan Anda';
            }
        });
    }
});

// Price calculator placeholder (for future implementation)
function calculatePrice(service, distance, weight) {
    // This is a placeholder function for future price calculation implementation
    let basePrice = 0;
    
    if (service === 'logistik') {
        if (distance === 'dalam_kota') {
            basePrice = 50000;
        } else if (distance === 'antar_kota') {
            basePrice = 150000;
        } else if (distance === 'antar_provinsi') {
            basePrice = 300000;
        }
        
        // Add weight factor
        basePrice += (weight * 1000);
    } else if (service === 'maintenance') {
        basePrice = 200000; // Base maintenance price
    }
    
    return basePrice;
}

// Export functions for potential external use
window.CVWMTRANS = {
    openWhatsApp,
    calculatePrice,
    contactForm: contactForm
};
