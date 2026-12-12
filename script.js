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
    initFilmFacade();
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
        document.documentElement.dataset.flavor = this.flavor;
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

// Night-sky background behind the whole page: static stars, redrawn only when the width changes
function initNeuralBackground() {
    const canvas = document.getElementById('neural-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let lastW = 0;
        const draw = () => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            if (w === lastW) return;
            lastW = w;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, w, h);
            let seed = 11;
            const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
            const count = Math.round((w * h) / 9000);
            for (let i = 0; i < count; i++) {
                const a = rand() * 0.45 + 0.06;
                ctx.fillStyle = rand() < 0.15 ? `rgba(232,197,138,${a})` : `rgba(244,239,230,${a})`;
                ctx.beginPath();
                ctx.arc(rand() * w, rand() * h, rand() * 0.9 + 0.2, 0, Math.PI * 2);
                ctx.fill();
            }
        };
        draw();
        window.addEventListener('resize', draw);
    }
    initHeroScene();
}

// Hero scene: a drone swarm over desert dunes at night, moving between formations
function initHeroScene() {
    const canvas = document.getElementById('hero-scene');
    const hero = document.querySelector('.hero');
    if (!canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, scale = 1, linkDist = 100;
    let stars = [], drones = [], formations = [];
    let current = 0, lastSwitch = 0, visible = true, rafId = 0, lastW = 0;
    const pointer = { x: 0.5, y: 0.5, sx: 0.5, sy: 0.5 };

    // Soft glow sprite, drawn once
    const glow = document.createElement('canvas');
    glow.width = glow.height = 64;
    const g = glow.getContext('2d');
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(190,248,255,0.95)');
    grad.addColorStop(0.22, 'rgba(103,232,249,0.4)');
    grad.addColorStop(1, 'rgba(103,232,249,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);

    const lattice = (n, cx, cy, s) => {
        const cols = Math.ceil(Math.sqrt(n * 1.8));
        const rows = Math.ceil(n / cols);
        const pts = [];
        for (let i = 0; i < n; i++) {
            const r = Math.floor(i / cols), c = i % cols;
            const x = (c - (cols - 1) / 2 + (r % 2 ? 0.5 : 0)) * (2.2 * s / cols);
            const y = (r - (rows - 1) / 2) * (1.2 * s / rows);
            pts.push({ x: cx + x, y: cy + y });
        }
        return pts;
    };
    const ring = (n, cx, cy, s) => Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        return { x: cx + Math.cos(a) * s * 0.95, y: cy + Math.sin(a) * s * 0.62 };
    });
    const chevron = (n, cx, cy, s) => Array.from({ length: n }, (_, i) => {
        const k = Math.ceil(i / 2) * (i % 2 ? 1 : -1);
        const step = (2 * s) / n;
        return { x: cx + Math.abs(k) * -step * 1.15 + s * 0.45, y: cy + k * step * 0.95 };
    });
    const wave = (n, cx, cy, s) => Array.from({ length: n }, (_, i) => {
        const u = i / (n - 1);
        return { x: cx + (u - 0.5) * s * 2.2, y: cy + Math.sin(u * Math.PI * 2) * s * 0.28 + (i % 2 ? s * 0.12 : 0) };
    });

    function layout() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = hero.clientWidth;
        H = hero.clientHeight;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const mobile = W < 769;
        const n = mobile ? 18 : 30;
        const cx = mobile ? W * 0.5 : W * 0.76;
        const cy = mobile ? H * 0.16 : H * 0.29;
        scale = mobile ? Math.min(W * 0.36, H * 0.12) : Math.min(W * 0.14, H * 0.19);
        linkDist = scale * (mobile ? 0.75 : 0.55);
        formations = [lattice(n, cx, cy, scale), ring(n, cx, cy, scale), chevron(n, cx, cy, scale), wave(n, cx, cy, scale)];
        if (drones.length !== n) {
            drones = formations[0].map(p => ({
                x: p.x + (Math.random() - 0.5) * scale * 3,
                y: p.y + (Math.random() - 0.5) * scale * 1.5,
                ph: Math.random() * Math.PI * 2
            }));
        }
        stars = [];
        const count = Math.round((W * H) / 5200);
        for (let i = 0; i < count; i++) {
            stars.push({ x: Math.random() * W, y: Math.random() * H * 0.72, r: Math.random() * 1 + 0.2, a: Math.random() * 0.6 + 0.1, tw: Math.random() * Math.PI * 2 });
        }
    }

    function drawSky(t) {
        for (const s of stars) {
            const a = s.a * (0.65 + 0.35 * Math.sin(t * 1.3 + s.tw));
            ctx.fillStyle = `rgba(244,239,230,${a.toFixed(3)})`;
            ctx.fillRect(s.x, s.y, s.r, s.r);
        }
        // Low warm glow on the horizon, like the last light behind the dunes
        const hx = W * (W < 769 ? 0.5 : 0.74), hy = H * 0.86;
        const hg = ctx.createRadialGradient(hx, hy, 0, hx, hy, Math.max(W, H) * 0.55);
        hg.addColorStop(0, 'rgba(232,197,138,0.30)');
        hg.addColorStop(0.35, 'rgba(201,151,79,0.10)');
        hg.addColorStop(1, 'rgba(201,151,79,0)');
        ctx.fillStyle = hg;
        ctx.fillRect(0, 0, W, H);
    }

    function drawSwarm(t, step) {
        const target = formations[current];
        const ox = (pointer.sx - 0.5) * 24, oy = (pointer.sy - 0.5) * 14;
        const k = 1 - Math.pow(1 - 0.035, step);
        for (let i = 0; i < drones.length; i++) {
            const d = drones[i], p = target[i];
            const tx = p.x + ox + Math.sin(t * 0.9 + d.ph) * 4;
            const ty = p.y + oy + Math.cos(t * 0.7 + d.ph) * 3;
            d.x += (tx - d.x) * k;
            d.y += (ty - d.y) * k;
        }
        ctx.lineWidth = 1;
        const max2 = linkDist * linkDist;
        for (let i = 0; i < drones.length; i++) {
            for (let j = i + 1; j < drones.length; j++) {
                const dx = drones[i].x - drones[j].x, dy = drones[i].y - drones[j].y;
                const d2 = dx * dx + dy * dy;
                if (d2 < max2) {
                    const a = (1 - Math.sqrt(d2) / linkDist) * 0.38;
                    ctx.strokeStyle = `rgba(103,232,249,${a.toFixed(3)})`;
                    ctx.beginPath();
                    ctx.moveTo(drones[i].x, drones[i].y);
                    ctx.lineTo(drones[j].x, drones[j].y);
                    ctx.stroke();
                }
            }
        }
        ctx.globalCompositeOperation = 'lighter';
        for (const d of drones) ctx.drawImage(glow, d.x - 15, d.y - 15, 30, 30);
        ctx.globalCompositeOperation = 'source-over';
        for (const d of drones) {
            ctx.fillStyle = '#effdff';
            ctx.beginPath();
            ctx.arc(d.x, d.y, 1.7, 0, Math.PI * 2);
            ctx.fill();
            if (Math.sin(t * 2.4 + d.ph * 3) > 0.93) {
                ctx.fillStyle = 'rgba(232,197,138,0.95)';
                ctx.beginPath();
                ctx.arc(d.x + 4, d.y + 1, 1.2, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function drawDunes(t) {
        const mobile = W < 769;
        const layers = [
            { base: 0.81, amp: 0.045, f: 1.6, sp: 0.010, top: '#1d2944', bottom: '#0d1527', rim: 0.30 },
            { base: 0.875, amp: 0.04, f: 2.3, sp: 0.016, top: '#131d33', bottom: '#090e1b', rim: 0.22 },
            { base: 0.94, amp: 0.035, f: 3.1, sp: 0.024, top: '#0b1120', bottom: '#05070d', rim: 0.15 }
        ];
        layers.forEach((L, idx) => {
            const base = H * (mobile ? L.base + 0.03 : L.base);
            const amp = H * L.amp;
            const yAt = x => {
                const u = x / W;
                return base
                    - Math.sin(u * Math.PI * L.f + t * L.sp + idx * 1.7) * amp
                    - Math.sin(u * Math.PI * L.f * 2.7 + t * L.sp * 1.6 + idx) * amp * 0.35;
            };
            ctx.beginPath();
            ctx.moveTo(0, H);
            for (let x = 0; x <= W + 8; x += 8) ctx.lineTo(x, yAt(x));
            ctx.lineTo(W, H);
            ctx.closePath();
            const fill = ctx.createLinearGradient(0, base - amp * 1.4, 0, H);
            fill.addColorStop(0, L.top);
            fill.addColorStop(1, L.bottom);
            ctx.fillStyle = fill;
            ctx.fill();
            ctx.beginPath();
            for (let x = 0; x <= W + 8; x += 8) {
                const y = yAt(x);
                if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = `rgba(232,197,138,${L.rim})`;
            ctx.lineWidth = 1;
            ctx.stroke();
        });
    }

    let lastT = 0;
    function frame(now) {
        rafId = 0;
        const t = now / 1000;
        const step = lastT ? Math.min((now - lastT) / 16.67, 4) : 1;
        lastT = now;
        if (!lastSwitch) lastSwitch = now;
        if (now - lastSwitch > 5200) {
            current = (current + 1) % formations.length;
            lastSwitch = now;
        }
        pointer.sx += (pointer.x - pointer.sx) * 0.05;
        pointer.sy += (pointer.y - pointer.sy) * 0.05;
        ctx.clearRect(0, 0, W, H);
        drawSky(t);
        drawSwarm(t, step);
        drawDunes(t);
        if (visible && !reduceMotion) rafId = requestAnimationFrame(frame);
    }

    function start() {
        if (!rafId && visible && !document.hidden) {
            lastT = 0;
            rafId = requestAnimationFrame(frame);
        }
    }

    layout();
    if (reduceMotion) {
        drones.forEach((d, i) => { d.x = formations[0][i].x; d.y = formations[0][i].y; });
        frame(0);
    } else {
        start();
    }

    window.addEventListener('resize', () => {
        if (hero.clientWidth === lastW && Math.abs(hero.clientHeight - H) < 120) return;
        lastW = hero.clientWidth;
        layout();
        if (reduceMotion) frame(0);
    });
    lastW = hero.clientWidth;

    hero.addEventListener('pointermove', e => {
        const r = hero.getBoundingClientRect();
        pointer.x = (e.clientX - r.left) / r.width;
        pointer.y = (e.clientY - r.top) / r.height;
    });

    new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        if (visible && !reduceMotion) start();
    }).observe(hero);

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !reduceMotion) start();
    });
}

// Film poster: load the YouTube player only when someone presses play
function initFilmFacade() {
    const facade = document.getElementById('film-facade');
    if (!facade) return;
    const img = facade.querySelector('img');
    if (img) {
        const useHq = () => {
            if (img.src.includes('maxresdefault')) img.src = img.src.replace('maxresdefault', 'hqdefault');
        };
        img.addEventListener('load', () => { if (img.naturalWidth && img.naturalWidth < 400) useHq(); });
        img.addEventListener('error', useHq);
        if (img.complete && img.naturalWidth && img.naturalWidth < 400) useHq();
    }
    facade.addEventListener('click', () => {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${facade.dataset.video}?autoplay=1&rel=0`;
        iframe.title = "Desert's Secret, an AI film by Amr Almasri";
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.allowFullscreen = true;
        iframe.setAttribute('frameborder', '0');
        facade.replaceChildren(iframe);
        facade.classList.remove('video-facade');
    }, { once: true });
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
            transform: translateY(18px);
            transition: opacity 0.9s cubic-bezier(0.2, 0.7, 0.2, 1), transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        
        .aos-init.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        [data-aos="fade-right"].aos-init {
            transform: translateX(-18px);
        }
        
        [data-aos="fade-right"].aos-init.animate-in {
            transform: translateX(0);
        }
        
        [data-aos="zoom-in"].aos-init {
            transform: scale(0.97);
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
