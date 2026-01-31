// Henok Green Energy - Main JS 2026

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');

    const toggleTheme = () => {
        const isDark = body.getAttribute('data-theme') === 'dark';
        body.setAttribute('data-theme', isDark ? 'light' : 'dark');
        themeIcon.setAttribute('data-lucide', isDark ? 'moon' : 'sun');
        lucide.createIcons();
        localStorage.setItem('henok-theme', isDark ? 'light' : 'dark');
    };

    themeToggle.addEventListener('click', toggleTheme);

    // Persist Theme
    const savedTheme = localStorage.getItem('henok-theme');
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
        themeIcon.setAttribute('data-lucide', savedTheme === 'dark' ? 'sun' : 'moon');
        lucide.createIcons();
    }

    // Header Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Chatbot Toggle
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotContainer = document.getElementById('ai-chatbot');
    const closeChat = document.getElementById('close-chat');

    chatbotToggle.addEventListener('click', () => {
        chatbotContainer.classList.toggle('active');
    });

    closeChat.addEventListener('click', () => {
        chatbotContainer.classList.remove('active');
    });

    // Chatbot Interaction (Simulation)
    const chatInput = chatbotContainer.querySelector('input');
    const chatSubmit = chatbotContainer.querySelector('button');
    const chatMessages = document.getElementById('chat-messages');

    const addMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', sender);
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    chatSubmit.addEventListener('click', () => {
        const val = chatInput.value.trim();
        if (val) {
            addMessage(val, 'user');
            chatInput.value = '';

            // Simulating AI response
            setTimeout(() => {
                const responses = [
                    "That's a great question about our RaaS model. We guarantee 99.9% uptime by owning the maintenance cycle.",
                    "Our AI Auditor App can simulate your specific location's Harmattan impact precisely.",
                    "I'll have a reliability consultant reach out to you within the hour. Is that okay?",
                    "Henok's battery-as-a-service ensures you never deal with dead cells again."
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                addMessage(randomResponse, 'bot');
            }, 1000);
        }
    });

    // Scroll Reveal Animation (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.bento-item, .solution-card, .section-header, .timeline-item').forEach(el => {
        el.classList.add('reveal-hidden');
        observer.observe(el);
    });

    // Features Slider Logic
    const slides = document.querySelectorAll('.feature-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    let currentSlide = 0;

    const updateSlider = (index) => {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));

        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    };

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            let next = (currentSlide + 1) % slides.length;
            updateSlider(next);
        });

        prevBtn.addEventListener('click', () => {
            let prev = (currentSlide - 1 + slides.length) % slides.length;
            updateSlider(prev);
        });

        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => updateSlider(i));
        });

        // Auto slide
        setInterval(() => {
            let next = (currentSlide + 1) % slides.length;
            updateSlider(next);
        }, 5000);
    }

    // Modal Logic
    const modalOverlay = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    const modalClose = document.querySelector('.modal-close');
    const clickableBento = document.querySelectorAll('.bento-item.clickable');

    const modalData = {
        dust: {
            title: "The Dust Tax: A Silent Efficiency Killer",
            content: "In Nigeria, Harmattan can settle heavily on panels, reducing output by up to 30% in just weeks. Our RaaS model includes automated scheduling for specialized cleaning, ensuring your panels always operate at peak performance."
        },
        battery: {
            title: "Why Batteries Fail Early in Lagos",
            content: "Heat is the #1 enemy of Li-ion batteries. Our smart monitoring kits keep real-time tabs on thermal cycles, triggering preventative cooling or load balancing to double the lifespan of your storage."
        },
        trust: {
            title: "The Certification Gap",
            content: "We only use Henok-certified engineers. This means every installation follows industrial-grade protocols, backed by performance insurance that guarantees your energy uptime."
        },
        waste: {
            title: "E-Waste Circularity",
            content: "Don't let your old solar panels poison the ground. We take back all spent hardware for specialized recycling, credits for your next upgrade, and a cleaner environment."
        },
        guess: {
            title: "Precision Auditing with AI",
            content: "Most installers guess. We simulate. Using the Henok AI Auditor, we calculate exactly what you need based on decade-long weather patterns, avoiding both waste and brownouts."
        }
    };

    clickableBento.forEach(item => {
        item.addEventListener('click', () => {
            const key = item.getAttribute('data-modal');
            const data = modalData[key];
            if (data) {
                modalContent.innerHTML = `
                    <h2 style="margin-bottom: 20px; font-size: 2rem;">${data.title}</h2>
                    <p style="font-size: 1.1rem; line-height: 1.8; opacity: 0.8;">${data.content}</p>
                    <button class="btn btn-primary" style="margin-top: 30px;" onclick="document.querySelector('.modal-close').click()">Got it</button>
                `;
                modalOverlay.classList.add('active');
            }
        });
    });

    modalClose.addEventListener('click', () => modalOverlay.classList.remove('active'));
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) modalOverlay.classList.remove('active');
    });

    // Form Submission (Simulation)
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.textContent;

        btn.textContent = 'Scheduling...';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = 'Success! Audit Scheduled';
            btn.style.backgroundColor = '#B2FF59';
            btn.style.color = '#1E1E1E';
            contactForm.reset();

            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                btn.style.backgroundColor = '';
                btn.style.color = '';
            }, 3000);
        }, 1500);
    });
});
