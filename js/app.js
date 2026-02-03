/* ========================================
   TECHNICAL DEMO - JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    initParticleBackground();
    initDemoCanvas();
    init3DCube();
    initInteractiveCards();
    initPerformanceBars();
    initCursorTracker();
    initSmoothScroll();
});

/* ========================================
   PARTICLE BACKGROUND
   ======================================== */
function initParticleBackground() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    let mouse = { x: null, y: null };
    let enabled = true;
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createParticles() {
        particles = [];
        const count = Math.floor((canvas.width * canvas.height) / 15000);
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.5,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2,
                color: Math.random() > 0.5 ? '#6366f1' : '#f43f5e'
            });
        }
    }
    
    function animate() {
        if (!enabled) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            animationId = requestAnimationFrame(animate);
            return;
        }
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;
            
            if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
            
            // Mouse interaction
            if (mouse.x && mouse.y) {
                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 150) {
                    const force = (150 - distance) / 150;
                    p.x -= dx * force * 0.02;
                    p.y -= dy * force * 0.02;
                }
            }
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.opacity;
            ctx.fill();
            ctx.globalAlpha = 1;
        });
        
        // Draw connections
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - distance / 120) * 0.3})`;
                    ctx.stroke();
                }
            });
        });
        
        animationId = requestAnimationFrame(animate);
    }
    
    window.addEventListener('resize', () => {
        resize();
        createParticles();
    });
    
    canvas.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });
    
    canvas.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    // Toggle button
    const toggleBtn = document.getElementById('toggleParticles');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            enabled = !enabled;
            toggleBtn.querySelector('span').textContent = enabled ? 'Disable Particles' : 'Enable Particles';
        });
    }
    
    resize();
    createParticles();
    animate();
}

/* ========================================
   DEMO CANVAS - Particle System
   ======================================== */
function initDemoCanvas() {
    const canvas = document.getElementById('demo-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };
    let animationId;
    
    const particleCountEl = document.getElementById('particleCount');
    const speedValueEl = document.getElementById('speedValue');
    const particleSlider = document.getElementById('particleSlider');
    const speedSlider = document.getElementById('speedSlider');
    const colorMode = document.getElementById('colorMode');
    
    function resize() {
        const container = canvas.parentElement;
        canvas.width = container.offsetWidth;
        canvas.height = 500;
    }
    
    const colorSchemes = {
        rainbow: () => `hsl(${Math.random() * 360}, 80%, 60%)`,
        fire: () => `hsl(${Math.random() * 60}, 100%, ${50 + Math.random() * 30}%)`,
        ocean: () => `hsl(${180 + Math.random() * 120}, 70%, 50%)`,
        matrix: () => `hsl(120, 100%, ${50 + Math.random() * 30}%)`
    };
    
    function createParticles() {
        particles = [];
        const count = parseInt(particleSlider?.value || 500);
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 4 + 2,
                speedX: (Math.random() - 0.5) * 2,
                speedY: (Math.random() - 0.5) * 2,
                color: colorSchemes.rainbow(),
                life: 1
            });
        }
    }
    
    function animate() {
        const speed = parseFloat(speedSlider?.value || 1);
        const colorFn = colorSchemes[colorMode?.value || 'rainbow'];
        
        ctx.fillStyle = 'rgba(10, 10, 15, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((p, i) => {
            p.x += p.speedX * speed;
            p.y += p.speedY * speed;
            
            if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
            
            // Mouse repulsion
            if (mouse.x && mouse.y) {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 100) {
                    const force = (100 - distance) / 100;
                    p.x += (dx / distance) * force * 5;
                    p.y += (dy / distance) * force * 5;
                }
            }
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
        });
        
        animationId = requestAnimationFrame(animate);
    }
    
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    
    canvas.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    if (particleSlider) {
        particleSlider.addEventListener('input', () => {
            particleCountEl.textContent = particleSlider.value;
            createParticles();
        });
    }
    
    if (speedSlider) {
        speedSlider.addEventListener('input', () => {
            speedValueEl.textContent = speedSlider.value;
        });
    }
    
    window.addEventListener('resize', resize);
    resize();
    createParticles();
    animate();
}

/* ========================================
   3D CUBE
   ======================================== */
function init3DCube() {
    const cube = document.getElementById('cube');
    if (!cube) return;
    
    const rotateX = document.getElementById('rotateX');
    const rotateY = document.getElementById('rotateY');
    const rotateZ = document.getElementById('rotateZ');
    const perspective = document.getElementById('perspective');
    const autoRotate = document.getElementById('autoRotate');
    
    let autoRotating = false;
    let autoRotateAngle = { x: 0, y: 0, z: 0 };
    
    function updateTransform() {
        const x = rotateX?.value || 0;
        const y = rotateY?.value || 0;
        const z = rotateZ?.value || 0;
        const persp = perspective?.value || 500;
        
        cube.style.transform = `rotateX(${x}deg) rotateY(${y}deg) rotateZ(${z}deg)`;
        cube.parentElement.style.perspective = `${persp}px`;
    }
    
    function autoAnimate() {
        if (!autoRotating) return;
        
        autoRotateAngle.y += 1;
        autoRotateAngle.x += 0.5;
        
        if (rotateX) rotateX.value = autoRotateAngle.x;
        if (rotateY) rotateY.value = autoRotateAngle.y;
        if (rotateZ) rotateZ.value = autoRotateAngle.z;
        
        updateTransform();
        requestAnimationFrame(autoAnimate);
    }
    
    [rotateX, rotateY, rotateZ, perspective].forEach(el => {
        if (el) el.addEventListener('input', updateTransform);
    });
    
    if (autoRotate) {
        autoRotate.addEventListener('click', () => {
            autoRotating = !autoRotating;
            autoRotate.querySelector('span').textContent = autoRotating ? 'Stop Rotation' : 'Auto Rotate';
            if (autoRotating) autoAnimate();
        });
    }
}

/* ========================================
   INTERACTIVE CARDS
   ======================================== */
function initInteractiveCards() {
    const stack = document.getElementById('cardStack');
    if (!stack) return;
    
    const cards = stack.querySelectorAll('.card');
    
    document.addEventListener('mousemove', (e) => {
        const rect = stack.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        
        cards.forEach((card, i) => {
            const depth = parseFloat(card.dataset.depth) || 0.1;
            const maxRotation = 15;
            const rotateX = (mouseY / rect.height) * -maxRotation * (i + 1) * depth;
            const rotateY = (mouseX / rect.width) * maxRotation * (i + 1) * depth;
            const translateZ = i * -30;
            
            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateZ(${translateZ}px)
            `;
        });
    });
}

/* ========================================
   PERFORMANCE BARS
   ======================================== */
function initPerformanceBars() {
    const bars = document.querySelectorAll('.perf-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.width = entry.target.style.getPropertyValue('--width');
            }
        });
    }, { threshold: 0.5 });
    
    bars.forEach(bar => observer.observe(bar));
}

/* ========================================
   CURSOR TRACKER
   ======================================== */
function initCursorTracker() {
    const dot = document.querySelector('.tracker-dot');
    const ring = document.querySelector('.tracker-ring');
    
    if (!dot || !ring) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let dotX = 0;
    let dotY = 0;
    let ringX = 0;
    let ringY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animate() {
        dotX += (mouseX - dotX) * 0.2;
        dotY += (mouseY - dotY) * 0.2;
        ringX += (mouseX - ringX) * 0.1;
        ringY += (mouseY - ringY) * 0.1;
        
        dot.style.left = dotX + 'px';
        dot.style.top = dotY + 'px';
        ring.style.left = ringX + 'px';
        ring.style.top = ringY + 'px';
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

/* ========================================
   SMOOTH SCROLL
   ======================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
}

/* ========================================
   COUNTER ANIMATION
   ======================================== */
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60;
    const duration = 2000;
    const stepTime = duration / 60;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

// Initialize counters when visible
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const target = parseInt(entry.target.dataset.count);
            animateCounter(entry.target, target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-value[data-count]').forEach(el => {
    counterObserver.observe(el);
});
