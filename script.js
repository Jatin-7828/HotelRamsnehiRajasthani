document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1500); // Simulate loading time

    // 2. Sticky Navbar
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // 3. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.remove('fa-times');
            hamburger.querySelector('i').classList.add('fa-bars');
        });
    });

    // 4. Active Nav Link on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a:not(.btn)');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') && item.getAttribute('href').includes(current) && current !== '') {
                item.classList.add('active');
            }
        });
    });

    // 5. Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // 6. Theme Toggle (Dark/Light Mode)
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggleBtn.querySelector('i');

    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.remove('theme-light');
        body.classList.add('theme-dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('theme-light')) {
            body.classList.replace('theme-light', 'theme-dark');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.replace('theme-dark', 'theme-light');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });

    // 7. Lightbox for Gallery
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightboxBtn = document.querySelector('.close-lightbox');

    window.openLightbox = function(element) {
        const imgSrc = element.querySelector('img').src;
        lightboxImg.src = imgSrc;
        lightbox.classList.add('active');
    };

    closeLightboxBtn.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });
    
    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            lightbox.classList.remove('active');
        }
    });

    // 8. Booking Modal
    const bookingModal = document.getElementById('bookingModal');
    const closeBookingBtn = document.querySelector('.close-modal');
    const roomTypeSelect = document.getElementById('roomType');

    window.openBookingModal = function(roomName) {
        bookingModal.classList.add('active');
        // Pre-select room if specified
        if(roomName) {
            Array.from(roomTypeSelect.options).forEach(option => {
                if(option.value === roomName) {
                    option.selected = true;
                }
            });
        }
    };

    closeBookingBtn.addEventListener('click', () => {
        bookingModal.classList.remove('active');
    });

    bookingModal.addEventListener('click', (e) => {
        if(e.target === bookingModal) {
            bookingModal.classList.remove('active');
        }
    });

    // 9. Forms Handling
    const contactForm = document.getElementById('contactForm');
    const msgSuccess = document.getElementById('formSuccessMessage');

    const validatePhone = (phone) => {
        const re = /^\d{10}$/;
        return re.test(String(phone).trim());
    };

    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            
            const nameInput = document.getElementById('name');
            const phoneInput = document.getElementById('phone');
            const messageInput = document.getElementById('message');

            // Quick validation UI
            if(nameInput.value.trim() === '') {
                nameInput.parentElement.classList.add('has-error');
                isValid = false;
            } else {
                nameInput.parentElement.classList.remove('has-error');
            }

            if(!validatePhone(phoneInput.value)) {
                phoneInput.parentElement.classList.add('has-error');
                isValid = false;
            } else {
                phoneInput.parentElement.classList.remove('has-error');
            }

            if(messageInput.value.trim() === '') {
                messageInput.parentElement.classList.add('has-error');
                isValid = false;
            } else {
                messageInput.parentElement.classList.remove('has-error');
            }

            if(isValid) {
                // Simulate sending
                const btn = contactForm.querySelector('button[type="submit"]');
                const originalText = btn.innerText;
                btn.innerText = 'Sending...';
                btn.disabled = true;

                setTimeout(() => {
                    contactForm.reset();
                    btn.innerText = originalText;
                    btn.disabled = false;
                    msgSuccess.style.display = 'block';
                    setTimeout(() => {
                        msgSuccess.style.display = 'none';
                    }, 5000);
                }, 1500);
            }
        });
    }

    const bookingForm = document.getElementById('bookingForm');
    if(bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const phoneInput = document.getElementById('bookerPhone');
            if(!validatePhone(phoneInput.value)) {
                alert("Please enter a valid 10-digit phone number.");
                return;
            }

            const btn = bookingForm.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = 'Processing...';
            btn.disabled = true;

            setTimeout(() => {
                bookingForm.reset();
                btn.innerText = originalText;
                btn.disabled = false;
                bookingModal.classList.remove('active');
                alert("Booking Request Submitted Successfully! We will contact you soon.");
            }, 1500);
        });
    }
});
// 9. Send Booking to WhatsApp
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent normal form submission

    const roomType = document.getElementById('roomType').value;
    const checkin = document.getElementById('checkin').value;
    const name = document.getElementById('bookerName').value;
    const phone = document.getElementById('bookerPhone').value;

    // 👉 Replace with your WhatsApp Business number (with country code, no + or spaces)
    const whatsappNumber = "917987928779"; 

    const message = `Hello, I would like to book a room.

Room Type: ${roomType}
Check-in Date: ${checkin}
Name: ${name}
Phone: ${phone}`;

    const whatsappURL = `https://wa.me/${917987928779}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank');
});