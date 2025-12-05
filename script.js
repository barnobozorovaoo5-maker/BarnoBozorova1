// ============================================
// Hamburger Menu Toggle
// ============================================

const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
    }
});

// ============================================
// Smooth Scroll for Navigation Links
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Active Navigation Link on Scroll
// ============================================

const sections = document.querySelectorAll('section[id]');

function setActiveNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', setActiveNavLink);

// ============================================
// Blog Post Filter
// ============================================

const filterButtons = document.querySelectorAll('.filter-btn');
const blogCards = document.querySelectorAll('.blog-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        blogCards.forEach(card => {
            if (filterValue === 'all') {
                card.classList.remove('hidden');
                card.style.animation = 'fadeIn 0.6s ease';
            } else {
                const cardCategory = card.getAttribute('data-category');
                if (cardCategory === filterValue) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeIn 0.6s ease';
                } else {
                    card.classList.add('hidden');
                }
            }
        });
    });
});

// ============================================
// Lightbox Gallery
// ============================================

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const blogCardImages = document.querySelectorAll('.blog-card-image img');

let currentImageIndex = 0;
const images = Array.from(blogCardImages).map(img => img.src);

// Open lightbox when clicking on blog card images
blogCardImages.forEach((img, index) => {
    img.addEventListener('click', () => {
        currentImageIndex = index;
        openLightbox();
    });
});

function openLightbox() {
    lightbox.classList.add('active');
    lightboxImage.src = images[currentImageIndex];
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    lightboxImage.src = images[currentImageIndex];
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    lightboxImage.src = images[currentImageIndex];
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxNext.addEventListener('click', showNextImage);
lightboxPrev.addEventListener('click', showPrevImage);

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        }
    }
});

// ============================================
// Contact Form Validation
// ============================================

const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formSuccess = document.getElementById('formSuccess');

// Validation functions
function validateName(name) {
    if (name.trim().length < 2) {
        return 'Ism kamida 2 ta belgidan iborat bo\'lishi kerak';
    }
    if (!/^[a-zA-Zа-яА-ЯёЁ\s]+$/.test(name)) {
        return 'Ism faqat harflardan iborat bo\'lishi kerak';
    }
    return '';
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return 'To\'g\'ri email manzilini kiriting';
    }
    return '';
}

function validateMessage(message) {
    if (message.trim().length < 10) {
        return 'Xabar kamida 10 ta belgidan iborat bo\'lishi kerak';
    }
    return '';
}

// Real-time validation
nameInput.addEventListener('blur', () => {
    const error = validateName(nameInput.value);
    if (error) {
        nameError.textContent = error;
        nameInput.classList.add('error');
    } else {
        nameError.textContent = '';
        nameInput.classList.remove('error');
    }
});

nameInput.addEventListener('input', () => {
    if (nameInput.classList.contains('error')) {
        const error = validateName(nameInput.value);
        if (!error) {
            nameError.textContent = '';
            nameInput.classList.remove('error');
        }
    }
});

emailInput.addEventListener('blur', () => {
    const error = validateEmail(emailInput.value);
    if (error) {
        emailError.textContent = error;
        emailInput.classList.add('error');
    } else {
        emailError.textContent = '';
        emailInput.classList.remove('error');
    }
});

emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('error')) {
        const error = validateEmail(emailInput.value);
        if (!error) {
            emailError.textContent = '';
            emailInput.classList.remove('error');
        }
    }
});

messageInput.addEventListener('blur', () => {
    const error = validateMessage(messageInput.value);
    if (error) {
        messageError.textContent = error;
        messageInput.classList.add('error');
    } else {
        messageError.textContent = '';
        messageInput.classList.remove('error');
    }
});

messageInput.addEventListener('input', () => {
    if (messageInput.classList.contains('error')) {
        const error = validateMessage(messageInput.value);
        if (!error) {
            messageError.textContent = '';
            messageInput.classList.remove('error');
        }
    }
});

// ============================================
// Telegram Bot Integration
// ============================================

// Telegram Bot Configuration
// ============================================
// @B1rno_bot ga xabar yuborish uchun quyidagi sozlamalarni to'ldiring:
//
// 1. BOT TOKEN olish:
//    - Telegram'da @BotFather ga yozing
//    - /newbot buyrug'ini yuboring va bot nomini kiriting
//    - Yoki mavjud bot uchun /token buyrug'ini yuboring
//    - Bot token ko'rinadi (masalan: 123456789:ABCdefGHIjklMNOpqrsTUVwxyz)
//
// 2. CHAT ID olish (xabar qabul qiluvchi):
//    - Telegram'da @userinfobot ga yozing - sizning Chat ID ni yuboradi
//    - Yoki @B1rno_bot ga xabar yuborib, keyin quyidagi linkdan chat ID ni toping:
//      https://api.telegram.org/bot<BOT_TOKEN>/getUpdates
//    - Chat ID raqam ko'rinadi (masalan: 123456789)
//
// 3. Sozlamalarni kiriting:
// ============================================
const TELEGRAM_BOT_TOKEN = '8519586493:AAHR_60SIABqJWNupwk_SqIZQD2kPWPW4Uc'; // @BotFather dan olingan bot token
const TELEGRAM_CHAT_ID = '7443858429'; // Xabar yuboriladigan chat ID (shaxsiy chat yoki guruh)

// Telegram botga xabar yuborish funksiyasi
async function sendToTelegram(name, email, message) {

    const telegramMessage = `📧 Yangi xabar keldi!

👤 Ism: ${name}
📧 Email: ${email}
💬 Xabar:
${message}
`;

    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: TELEGRAM_CHAT_ID,
                text: telegramMessage
            })
        });

        const data = await response.json();
        return data.ok
            ? { success: true, message: 'Xabar yuborildi!' }
            : { success: false, message: data.description };

    } catch (error) {
        return { success: false, message: error };
    }
}

// Form submission
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Clear previous errors
    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    nameInput.classList.remove('error');
    emailInput.classList.remove('error');
    messageInput.classList.remove('error');

    // Validate all fields
    const nameErrorMsg = validateName(nameInput.value);
    const emailErrorMsg = validateEmail(emailInput.value);
    const messageErrorMsg = validateMessage(messageInput.value);

    let hasError = false;

    if (nameErrorMsg) {
        nameError.textContent = nameErrorMsg;
        nameInput.classList.add('error');
        hasError = true;
    }

    if (emailErrorMsg) {
        emailError.textContent = emailErrorMsg;
        emailInput.classList.add('error');
        hasError = true;
    }

    if (messageErrorMsg) {
        messageError.textContent = messageErrorMsg;
        messageInput.classList.add('error');
        hasError = true;
    }

    if (!hasError) {
        // Show loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Yuborilmoqda...';

        // Send to Telegram
        const telegramResult = await sendToTelegram(
            nameInput.value.trim(),
            emailInput.value.trim(),
            messageInput.value.trim()
        );

        // Reset button state
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;

        // Show success message
        if (telegramResult.success) {
            formSuccess.textContent = telegramResult.message;
        } else {
            formSuccess.textContent = 'Xabar yuborishda xatolik yuz berdi. Iltimos, qayta urinib ko\'ring.';
        }
        formSuccess.classList.add('show');

        // Reset form
        contactForm.reset();

        // Hide success message after 5 seconds
        setTimeout(() => {
            formSuccess.classList.remove('show');
        }, 5000);

        // Scroll to success message
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
});

// ============================================
// Fade-in Animation on Scroll
// ============================================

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

// Observe blog cards and about section
document.querySelectorAll('.blog-card, .about-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// Header Scroll Effect
// ============================================

let lastScroll = 0;
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// ============================================
// Initialize
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Set initial active nav link
    setActiveNavLink();

    // Add loading="lazy" to all images if not already present
    document.querySelectorAll('img').forEach(img => {
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
    });
});



