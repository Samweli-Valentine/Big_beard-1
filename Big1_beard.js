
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

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// How-to-use carousel
let currentCarouselIndex = 0;
const carouselCards = document.querySelectorAll('.carousel-card');
const totalCards = carouselCards.length;

function moveCarousel(direction) {
    currentCarouselIndex += direction;
    
    if (currentCarouselIndex >= totalCards) {
        currentCarouselIndex = 0;
    } else if (currentCarouselIndex < 0) {
        currentCarouselIndex = totalCards - 1;
    }
    
    const carousel = document.getElementById('howToCarousel');
    const cardWidth = carouselCards[0].offsetWidth + 32; // including margin
    carousel.style.transform = `translateX(-${currentCarouselIndex * cardWidth}px)`;
}

// Auto-advance carousel
setInterval(() => {
    moveCarousel(1);
}, 5000);

// Gallery tabs
function showGallery(type) {
    // Remove active class from all tabs
    document.querySelectorAll('.gallery-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Add active class to clicked tab
    event.target.classList.add('active');
    
    // Hide all galleries
    document.querySelectorAll('.gallery-grid').forEach(gallery => {
        gallery.style.display = 'none';
    });
    
    // Show selected gallery
    const targetGallery = type + 'Gallery';
    document.getElementById(targetGallery).style.display = 'grid';
}

// Testimonials carousel
let currentTestimonialIndex = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const totalTestimonials = testimonialCards.length;

function moveTestimonials(direction) {
    currentTestimonialIndex += direction;
    
    if (currentTestimonialIndex >= totalTestimonials) {
        currentTestimonialIndex = 0;
    } else if (currentTestimonialIndex < 0) {
        currentTestimonialIndex = totalTestimonials - 1;
    }
    
    updateTestimonialCarousel();
}

function currentTestimonial(index) {
    currentTestimonialIndex = index - 1;
    updateTestimonialCarousel();
}

function updateTestimonialCarousel() {
    const carousel = document.getElementById('testimonialsCarousel');
    carousel.style.transform = `translateX(-${currentTestimonialIndex * 100}%)`;
    
    // Update dots
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentTestimonialIndex);
    });
}

// Auto-advance testimonials
setInterval(() => {
    moveTestimonials(1);
}, 7000);

// FAQ toggle
function toggleFAQ(element) {
    const answer = element.nextElementSibling;
    const icon = element.querySelector('i');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-answer').forEach(item => {
        if (item !== answer) {
            item.classList.remove('active');
        }
    });
    
    document.querySelectorAll('.faq-question i').forEach(item => {
        if (item !== icon) {
            item.classList.remove('fa-chevron-up');
            item.classList.add('fa-chevron-down');
        }
    });
    
    // Toggle current FAQ
    answer.classList.toggle('active');
    icon.classList.toggle('fa-chevron-down');
    icon.classList.toggle('fa-chevron-up');
}

// Mobile menu toggle
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Form submission
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Create WhatsApp message
    const message = `🧔 *BIG BEARD Order Request*
    
*Customer Details:*
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}

*Order Details:*
Quantity: ${data.quantity}
Address: ${data.address}
${data.notes ? `Special Instructions: ${data.notes}` : ''}

Thank you for choosing BIG BEARD! 💪`;

    // Open WhatsApp
    const whatsappURL = `https://wa.me/255788567900?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
    
    // Reset form
    this.reset();
    alert('Thank you! Your order request has been sent via WhatsApp. We will contact you shortly.');
});

// Newsletter form
document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input').value;
    
    if (email) {
        alert('Thank you for subscribing to our newsletter!');
        this.querySelector('input').value = '';
    }
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Gallery item click effects
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        if (this.classList.contains('video')) {
            // Handle video play (placeholder)
            alert('Video player would open here');
        } else {
            // Handle image lightbox (placeholder)
            alert('Image lightbox would open here');
        }
    });
});
