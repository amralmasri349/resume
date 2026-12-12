/* ========================================
   Amr Almasri - AI Portfolio Website
   JavaScript - Animations & Interactivity
   ======================================== */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    const flavor = new FlavorEngine();
    flavor.apply();
    initNeuralBackground();
    initTypingEffect(flavor.flavor);
    initNavigation();
    initScrollAnimations();
    initCounterAnimation();
    initSmoothScroll();
    initSectionGlow();
    initDownloadButtons();
});

// ========================================
// Flavor Engine — Hidden Route System
// ========================================
class FlavorEngine {
    constructor() {
        const params = new URLSearchParams(window.location.search);
        this.flavor = params.get('ref') || 'default';
        if (!['default', 'm1', 'a2', 'f3', 'u4', 'n5'].includes(this.flavor)) {
            this.flavor = 'default';
        }
    }

    apply() {
        if (this.flavor === 'default') return;

        this.swapTextContent();
        this.swapEmailHref();
        this.swapCodeBlock();
        this.showFlavorBadge();
    }

    swapTextContent() {
        const flavorKey = `data-flavor-${this.flavor}`;
        document.querySelectorAll(`[${flavorKey}]`).forEach(el => {
            const newContent = el.getAttribute(flavorKey);
            if (newContent) {
                if (el.hasAttribute('data-flavor-key')) {
                    el.innerHTML = newContent;
                } else {
                    el.textContent = newContent;
                }
            }
        });
    }

    swapEmailHref() {
        const emailBtn = document.getElementById('contact-email-btn');
        if (!emailBtn) return;
        const href = emailBtn.getAttribute(`data-href-${this.flavor}`);
        if (href) emailBtn.href = href;
    }

    swapCodeBlock() {
        const codeBlock = document.getElementById('code-block');
        if (!codeBlock) return;
        const codeTitle = document.getElementById('code-title');

        const codeBlocks = {
            a2: {
                title: 'about_me.py',
                code: `<code><span class="keyword">class</span> <span class="class-name">AmrAlmasri</span>:
    <span class="keyword">def</span> <span class="function">__init__</span>(<span class="param">self</span>):
        <span class="param">self</span>.name = <span class="string">"Amr Almasri"</span>
        <span class="param">self</span>.role = <span class="string">"AI Team Leader"</span>
        <span class="param">self</span>.experience = <span class="number">8</span>  <span class="comment"># years</span>

    <span class="keyword">def</span> <span class="function">skills</span>(<span class="param">self</span>):
        <span class="keyword">return</span> [
            <span class="string">"RAG Architecture"</span>,
            <span class="string">"LLM Integration"</span>,
            <span class="string">"Python & ML"</span>,
        ]</code>`
            },
            f3: {
                title: 'about_me.go',
                code: `<code><span class="keyword">type</span> <span class="class-name">Developer</span> <span class="keyword">struct</span> {
    Name       <span class="param">string</span>
    Role       <span class="param">string</span>
    Experience <span class="param">int</span>
}

<span class="keyword">func</span> (<span class="param">d</span> *Developer) <span class="function">Skills</span>() []<span class="param">string</span> {
    <span class="keyword">return</span> []<span class="param">string</span>{
        <span class="string">"Flutter & Dart"</span>,
        <span class="string">"Go & Microservices"</span>,
        <span class="string">"React & TypeScript"</span>,
        <span class="string">"REST & gRPC APIs"</span>,
    }
}</code>`
            },
            u4: {
                title: 'AboutMe.cs',
                code: `<code><span class="keyword">public class</span> <span class="class-name">AmrAlmasri</span> : <span class="param">MonoBehaviour</span>
{
    [<span class="function">SerializeField</span>]
    <span class="keyword">private string</span> role = <span class="string">"Game Developer"</span>;
    <span class="keyword">private int</span> experience = <span class="number">8</span>;

    <span class="keyword">string</span>[] <span class="function">GetSkills</span>() => <span class="keyword">new</span>[] {
        <span class="string">"Unity Engine"</span>,
        <span class="string">"C# & .NET"</span>,
        <span class="string">"3D Animation"</span>,
        <span class="string">"Game Architecture"</span>,
    };
}</code>`
            },
            n5: {
                title: 'AboutMe.cs',
                code: `<code><span class="keyword">public class</span> <span class="class-name">AmrAlmasri</span>
{
    <span class="keyword">public string</span> Name => <span class="string">"Amr Almasri"</span>;
    <span class="keyword">public string</span> Role => <span class="string">".NET Developer"</span>;
    <span class="keyword">public int</span> Experience => <span class="number">8</span>;

    <span class="keyword">public</span> List<<span class="param">string</span>> <span class="function">GetSkills</span>() => <span class="keyword">new</span>()
    {
        <span class="string">"C# & .NET"</span>,
        <span class="string">"WPF & XAML"</span>,
        <span class="string">"ASP.NET Core"</span>,
        <span class="string">"Entity Framework"</span>,
    };
}</code>`
            }
        };

        const variant = codeBlocks[this.flavor];
        if (!variant) return;
        codeBlock.innerHTML = variant.code;
        if (codeTitle) codeTitle.textContent = variant.title;
    }

    showFlavorBadge() {
        const badge = document.getElementById('flavor-badge');
        if (!badge) return;
        const labels = {
            'm1': '📱 Mobile Focus',
            'a2': '🧠 AI Focus',
            'f3': '🔧 Fullstack Focus',
            'u4': '🎮 Game Dev Focus',
            'n5': '⚙️ .NET Focus'
        };
        if (labels[this.flavor]) {
            badge.textContent = labels[this.flavor];
            badge.style.display = 'block';
        }
    }
}

// ========================================
// Typing Text Config per Flavor
// ========================================
const typingTexts = {
    default: [
        'Flutter Developer',
        'AI Engineer',
        'AI Filmmaker',
        'Cross-Platform Expert',
        'RAG Architect',
        'Technical Director',
        'Problem Solver'
    ],
    m1: [
        'Flutter Developer',
        'Cross-Platform Expert',
        'Mobile Architect',
        'Dart Specialist',
        'UI/UX Engineer',
        'Performance Optimizer'
    ],
    a2: [
        'AI Team Leader',
        'RAG Engineer',
        'ML Enthusiast',
        'LLM Integrator',
        'Technical Director',
        'Problem Solver'
    ],
    f3: [
        'Fullstack Developer',
        'Flutter & Go Engineer',
        'API Architect',
        'React Developer',
        'Cross-Platform Builder',
        'Technical Lead'
    ],
    u4: [
        'Unity Developer',
        'Game Designer',
        'C# Specialist',
        '3D Artist',
        'Technical Director',
        'Creative Engineer'
    ],
    n5: [
        '.NET Developer',
        'C# Architect',
        'WPF Specialist',
        'Backend Engineer',
        'Desktop App Developer',
        'Technical Lead'
    ]
};

// Section Glow Effect on Scroll
function initSectionGlow() {
    const sections = document.querySelectorAll('.section');

    const observerOptions = {
        threshold: 0.2,
        rootMargin: '-50px 0px -50px 0px'
    };

    const glowObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-glow');
                setTimeout(() => {
                    entry.target.classList.remove('section-glow');
                }, 1500);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        glowObserver.observe(section);
    });
}

// Neural Network Background Animation
function initNeuralBackground() {
    const canvas = document.getElementById('neural-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(59, 130, 246, ${this.opacity})`;
            ctx.fill();
        }
    }

    function init() {
        resize();
        particles = [];
        const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
        for (let i = 0; i < Math.min(particleCount, 100); i++) {
            particles.push(new Particle());
        }
    }

    function connectParticles() {
        const maxDistance = 150;

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDistance) {
                    const opacity = (1 - distance / maxDistance) * 0.3;
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(59, 130, 246, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        connectParticles();
        animationId = requestAnimationFrame(animate);
    }

    init();
    animate();

    window.addEventListener('resize', () => {
        cancelAnimationFrame(animationId);
        init();
        animate();
    });
}

// Typing Effect
function initTypingEffect(flavor = 'default') {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    const texts = typingTexts[flavor] || typingTexts.default;

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentText.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

// Navigation
function initNavigation() {
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        lastScrollY = window.scrollY;
    });

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            if (navLinks) {
                navLinks.classList.toggle('active');
                if (navLinks.classList.contains('active')) {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = '';
                }
            }
        });
    }

    const sections = document.querySelectorAll('section[id]');

    function highlightNavLink() {
        const scrollY = window.scrollY;
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);
}

// Scroll Animations (Intersection Observer)
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                const delay = entry.target.dataset.aosDelay || 0;
                entry.target.style.transitionDelay = `${delay}ms`;
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => {
        el.classList.add('aos-init');
        observer.observe(el);
    });

    const style = document.createElement('style');
    style.textContent = `
        .aos-init {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .aos-init.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        [data-aos="fade-right"].aos-init {
            transform: translateX(-30px);
        }
        
        [data-aos="fade-right"].aos-init.animate-in {
            transform: translateX(0);
        }
        
        [data-aos="zoom-in"].aos-init {
            transform: scale(0.9);
        }
        
        [data-aos="zoom-in"].aos-init.animate-in {
            transform: scale(1);
        }
    `;
    document.head.appendChild(style);
}

// Counter Animation
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    const observerOptions = { threshold: 0.5 };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.target);
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(start + (target - start) * easeOutQuart);

        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// Smooth Scrolling
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                const navLinks = document.querySelector('.nav-links');
                const navToggle = document.getElementById('nav-toggle');
                if (navLinks) navLinks.classList.remove('active');
                if (navToggle) navToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
}

// Parallax Effect on Hero
function initParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const heroVisual = document.querySelector('.hero-visual');

        if (heroVisual && scrollY < window.innerHeight) {
            heroVisual.style.transform = `translateY(${scrollY * 0.3}px)`;
        }
    });
}

// Download Buttons
function initDownloadButtons() {
    var toggle = document.getElementById('download-toggle');
    var dropdown = document.getElementById('download-dropdown');
    var themedBtn = document.getElementById('download-themed');
    var atsBtn = document.getElementById('download-ats');

    if (!toggle || !dropdown) {
        console.warn('Download buttons not found');
        return;
    }

    toggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        dropdown.classList.toggle('active');
    });

    document.addEventListener('click', function(e) {
        if (!dropdown.contains(e.target) && e.target !== toggle) {
            dropdown.classList.remove('active');
        }
    });

    if (themedBtn) {
        themedBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            dropdown.classList.remove('active');
            console.log('Generating themed PDF...');
            try {
                var gen = new CVGenerator();
                gen.generateThemedPDF();
            } catch (err) {
                console.error('Themed PDF error:', err);
            }
        });
    }

    if (atsBtn) {
        atsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            dropdown.classList.remove('active');
            console.log('Generating ATS PDF...');
            try {
                var gen = new CVGenerator();
                gen.generateATSPDF();
            } catch (err) {
                console.error('ATS PDF error:', err);
            }
        });
    }

    console.log('Download buttons initialized');
}

initParallax();

// Add hover effects to cards
document.querySelectorAll('.skill-category, .project-card:not(.featured-full), .achievement-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Console Easter Egg
console.log(`
%c╔════════════════════════════════════════╗
║     👋 Hello! I'm Amr Almasri          ║
║     Flutter & AI Engineer              ║
║                                        ║
║     Looking for a developer?           ║
║     Let's connect!                     ║
║                                        ║
║     📧 ammspagpersonal@gmail.com       ║
╚════════════════════════════════════════╝
`, 'color: #3b82f6; font-weight: bold; font-size: 12px;');
