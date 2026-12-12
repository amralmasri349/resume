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

// Night-sky backdrop behind the whole page (fixed): deep blue gradient, soft glows, stars.
// Redrawn only when the width changes, so scrolling costs nothing.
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
            const sky = ctx.createLinearGradient(0, 0, 0, h);
            sky.addColorStop(0, '#0e1a40');
            sky.addColorStop(0.55, '#0b1534');
            sky.addColorStop(1, '#0a122d');
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, w, h);
            const glow = (x, y, r, color) => {
                const g = ctx.createRadialGradient(x, y, 0, x, y, r);
                g.addColorStop(0, color);
                g.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, w, h);
            };
            glow(w * 0.85, h * -0.05, Math.max(w, h) * 0.7, 'rgba(88,116,240,0.22)');
            glow(w * 0.05, h * 0.35, Math.max(w, h) * 0.5, 'rgba(103,232,249,0.07)');
            glow(w * 0.5, h * 1.1, Math.max(w, h) * 0.6, 'rgba(232,197,138,0.08)');
            let seed = 11;
            const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
            const count = Math.round((w * h) / 7000);
            for (let i = 0; i < count; i++) {
                const a = rand() * 0.5 + 0.08;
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

// Hero scene: a large 3D drone swarm that turns in space and flies between
// formations (sphere, ring, double helix, flowing grid) above desert dunes.
function initHeroScene() {
    const canvas = document.getElementById('hero-scene');
    const hero = document.querySelector('.hero');
    if (!canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, cx = 0, cy = 0, R = 0, N = 0;
    let shapes = [], parts = [], stars = [];
    let current = 0, lastSwitch = 0, visible = true, rafId = 0, lastT = 0, lastW = 0;
    const pointer = { x: 0.5, y: 0.5, sx: 0.5, sy: 0.5 };
    const SWITCH_MS = 6500;
    const LINK = 0.36;

    const sprite = (inner, mid) => {
        const c = document.createElement('canvas');
        c.width = c.height = 64;
        const g = c.getContext('2d');
        const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        gr.addColorStop(0, inner);
        gr.addColorStop(0.18, mid);
        gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, 64, 64);
        return c;
    };
    const cyanGlow = sprite('rgba(215,251,255,1)', 'rgba(103,232,249,0.5)');
    const goldGlow = sprite('rgba(255,242,214,1)', 'rgba(232,197,138,0.55)');

    // Formations in unit space
    const sphere = n => Array.from({ length: n }, (_, i) => {
        const y = 1 - ((i + 0.5) / n) * 2, r = Math.sqrt(1 - y * y), a = i * 2.399963;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    const torus = n => Array.from({ length: n }, (_, i) => {
        const u = (i / n) * Math.PI * 2, v = ((i * 0.618034) % 1) * Math.PI * 2;
        const big = 0.8, small = 0.28;
        return [(big + small * Math.cos(v)) * Math.cos(u), small * Math.sin(v), (big + small * Math.cos(v)) * Math.sin(u)];
    });
    const helix = n => Array.from({ length: n }, (_, i) => {
        const strand = i % 2, k = Math.floor(i / 2) / (n / 2);
        const a = k * Math.PI * 4 + strand * Math.PI;
        return [Math.cos(a) * 0.55, k * 2.2 - 1.1, Math.sin(a) * 0.55];
    });
    const grid = n => {
        const side = Math.ceil(Math.sqrt(n));
        return Array.from({ length: n }, (_, i) => [((i % side) / (side - 1)) * 2.5 - 1.25, 0, (Math.floor(i / side) / (side - 1)) * 2.5 - 1.25]);
    };

    function layout() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = hero.clientWidth;
        H = hero.clientHeight;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const vh = window.innerHeight;
        if (W < 1025) {
            // Stacked layout: the swarm floats above the name
            N = W < 769 ? 90 : 120;
            cx = W * 0.5;
            cy = vh * 0.22;
            R = Math.min(W * 0.3, vh * 0.14);
        } else {
            N = 150;
            cx = W * 0.73;
            cy = Math.min(vh, H) * 0.44;
            R = Math.min(W * 0.21, vh * 0.33);
        }
        shapes = [sphere(N), torus(N), helix(N), grid(N)];
        if (parts.length !== N) {
            parts = shapes[0].map((p, i) => ({
                x: p[0] * 2.4, y: p[1] * 2.4, z: p[2] * 2.4,
                gold: i % 7 === 0, ph: Math.random() * Math.PI * 2
            }));
        }
        stars = [];
        const count = Math.round((W * H) / 6000);
        for (let i = 0; i < count; i++) {
            stars.push({ x: Math.random() * W, y: Math.random() * H * 0.75, r: Math.random() * 1.1 + 0.2, a: Math.random() * 0.6 + 0.1, tw: Math.random() * Math.PI * 2 });
        }
    }

    function drawSky(t) {
        for (const s of stars) {
            const a = s.a * (0.6 + 0.4 * Math.sin(t * 1.2 + s.tw));
            ctx.fillStyle = `rgba(244,239,230,${a.toFixed(3)})`;
            ctx.fillRect(s.x, s.y, s.r, s.r);
        }
        // Halo behind the swarm and a warm glow on the horizon
        const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.9);
        halo.addColorStop(0, 'rgba(88,116,240,0.20)');
        halo.addColorStop(0.5, 'rgba(103,232,249,0.06)');
        halo.addColorStop(1, 'rgba(103,232,249,0)');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, W, H);
        const hx = W < 769 ? W * 0.5 : W * 0.72, hy = H * 0.9;
        const warm = ctx.createRadialGradient(hx, hy, 0, hx, hy, Math.max(W, H) * 0.55);
        warm.addColorStop(0, 'rgba(232,197,138,0.30)');
        warm.addColorStop(0.35, 'rgba(201,151,79,0.10)');
        warm.addColorStop(1, 'rgba(201,151,79,0)');
        ctx.fillStyle = warm;
        ctx.fillRect(0, 0, W, H);
    }

    const projected = [];
    function drawSwarm(t, step) {
        const target = shapes[current];
        const k = 1 - Math.pow(1 - 0.03, step);
        const isGrid = current === 3;
        for (let i = 0; i < N; i++) {
            const p = parts[i], q = target[i];
            let ty = q[1];
            if (isGrid) ty = Math.sin(q[0] * 2.4 + t * 1.3) * 0.2 + Math.cos(q[2] * 2.1 + t) * 0.14;
            const wob = 0.012;
            p.x += (q[0] + Math.sin(t * 0.8 + p.ph) * wob - p.x) * k;
            p.y += (ty + Math.cos(t * 0.7 + p.ph) * wob - p.y) * k;
            p.z += (q[2] - p.z) * k;
        }

        const ay = t * 0.16 + (pointer.sx - 0.5) * 0.8;
        const ax = -0.42 + (pointer.sy - 0.5) * 0.3;
        const cyA = Math.cos(ay), syA = Math.sin(ay), cxA = Math.cos(ax), sxA = Math.sin(ax);
        const D = 3.4;
        for (let i = 0; i < N; i++) {
            const p = parts[i];
            const x1 = p.x * cyA + p.z * syA;
            const z1 = -p.x * syA + p.z * cyA;
            const y2 = p.y * cxA - z1 * sxA;
            const z2 = p.y * sxA + z1 * cxA;
            const s = D / (D + z2);
            const pr = projected[i] || (projected[i] = {});
            pr.x = cx + x1 * R * s;
            pr.y = cy + y2 * R * s;
            pr.s = s;
            pr.z = z2;
            pr.gold = p.gold;
            pr.wx = p.x; pr.wy = p.y; pr.wz = p.z;
        }

        // Links between neighbours, fading with distance and depth
        ctx.lineWidth = 1;
        const L2 = LINK * LINK;
        for (let i = 0; i < N; i++) {
            const a = projected[i];
            for (let j = i + 1; j < N; j++) {
                const b = projected[j];
                const dx = a.wx - b.wx, dy = a.wy - b.wy, dz = a.wz - b.wz;
                const d2 = dx * dx + dy * dy + dz * dz;
                if (d2 < L2) {
                    const depth = Math.min(a.s, b.s);
                    const alpha = (1 - Math.sqrt(d2) / LINK) * 0.32 * (depth - 0.55) * 2;
                    if (alpha <= 0.01) continue;
                    ctx.strokeStyle = `rgba(120,220,255,${alpha.toFixed(3)})`;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
        }

        // Drones, far to near
        const order = projected.slice(0, N).sort((a, b) => b.z - a.z);
        ctx.globalCompositeOperation = 'lighter';
        for (const p of order) {
            const near = Math.max(0, Math.min(1, (p.s - 0.75) / 0.55));
            const size = 10 + near * 26;
            ctx.globalAlpha = 0.35 + near * 0.65;
            ctx.drawImage(p.gold ? goldGlow : cyanGlow, p.x - size / 2, p.y - size / 2, size, size);
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
        for (const p of order) {
            const near = Math.max(0, Math.min(1, (p.s - 0.75) / 0.55));
            ctx.fillStyle = p.gold ? `rgba(255,236,200,${0.5 + near * 0.5})` : `rgba(236,253,255,${0.45 + near * 0.55})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 0.9 + near * 1.9, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function drawDunes(t) {
        const mobile = W < 769;
        const layers = [
            { base: 0.82, amp: 0.045, f: 1.6, sp: 0.010, top: '#1f2d55', bottom: '#121c3d', rim: 0.34 },
            { base: 0.885, amp: 0.04, f: 2.3, sp: 0.016, top: '#16224a', bottom: '#0e1736', rim: 0.24 },
            { base: 0.945, amp: 0.035, f: 3.1, sp: 0.024, top: '#101a3c', bottom: '#0b1431', rim: 0.16 }
        ];
        layers.forEach((Ly, idx) => {
            const base = H * (mobile ? Math.min(Ly.base + 0.02, 0.97) : Ly.base);
            const amp = Math.min(H * Ly.amp, 60);
            const yAt = x => {
                const u = x / W;
                return base
                    - Math.sin(u * Math.PI * Ly.f + t * Ly.sp + idx * 1.7) * amp
                    - Math.sin(u * Math.PI * Ly.f * 2.7 + t * Ly.sp * 1.6 + idx) * amp * 0.35;
            };
            ctx.beginPath();
            ctx.moveTo(0, H);
            for (let x = 0; x <= W + 8; x += 8) ctx.lineTo(x, yAt(x));
            ctx.lineTo(W, H);
            ctx.closePath();
            const fill = ctx.createLinearGradient(0, base - amp * 1.4, 0, H);
            fill.addColorStop(0, Ly.top);
            fill.addColorStop(1, Ly.bottom);
            ctx.fillStyle = fill;
            ctx.fill();
            ctx.beginPath();
            for (let x = 0; x <= W + 8; x += 8) {
                const y = yAt(x);
                if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = `rgba(232,197,138,${Ly.rim})`;
            ctx.lineWidth = 1;
            ctx.stroke();
        });
    }

    function frame(now) {
        rafId = 0;
        const t = now / 1000;
        const step = lastT ? Math.min((now - lastT) / 16.67, 4) : 1;
        lastT = now;
        if (!lastSwitch) lastSwitch = now;
        if (now - lastSwitch > SWITCH_MS) {
            current = (current + 1) % shapes.length;
            lastSwitch = now;
        }
        pointer.sx += (pointer.x - pointer.sx) * 0.04;
        pointer.sy += (pointer.y - pointer.sy) * 0.04;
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
        parts.forEach((p, i) => { [p.x, p.y, p.z] = shapes[0][i]; });
        frame(0);
    } else {
        start();
    }
    lastW = hero.clientWidth;

    window.addEventListener('resize', () => {
        if (hero.clientWidth === lastW && Math.abs(hero.clientHeight - H) < 120) return;
        lastW = hero.clientWidth;
        layout();
        if (reduceMotion) frame(0);
    });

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
