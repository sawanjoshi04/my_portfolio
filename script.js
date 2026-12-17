(function() {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const experienceData = [
        {
            role: 'Junior Software Developer',
            company: 'Skywarden',
            date: 'Dec 2026 – Present',
            current: true,
            summary: 'Working on full-stack web development, building scalable applications, and contributing to innovative software solutions.',
            tags: ['MERN Stack', 'REST APIs', 'Microservices', 'System Design', 'Problem Solving']
        },
        {
            role: 'Full Stack Developer',
            company: 'Maaktek Solutions',
            date: 'Dec 2025 – Nov 2026',
            current: false,
            summary: 'Delivered end-to-end projects spanning the MERN stack, Docker, MariaDB/MySQL, and MQTT-based IoT pipelines. Built Factory 4.0 Management System with real-time OEE analytics.',
            tags: ['MERN', 'Docker', 'MariaDB', 'MQTT', 'IoT', 'CI/CD', 'Chart.js', 'OpenCV']
        },
        {
            role: 'Full Stack Developer Intern',
            company: 'Maaktek Solutions',
            date: 'Sep 2025 – Dec 2025',
            current: false,
            summary: 'Mastered core full-stack methodologies and modern development workflows. Contributed to client-centric projects, transforming wireframes into responsive interfaces.',
            tags: ['React', 'Node.js', 'HTML/CSS', 'JavaScript', 'Git', 'UI/UX', 'Bug Fixing']
        }
    ];

    const projectsData = [
        {
            id: 'factory4',
            title: 'Factory 4.0 Factory Management System',
            desc: 'Industrial IoT platform with real-time OEE analytics, camera-based machine monitoring (OpenCV), MQTT pipeline, and ISA-95 compliant architecture.',
            image: 'ietm-screenshot-1.jpg',
            category: 'company',
            badges: ['company', 'progress'],
            highlights: [
                { icon: 'fa-video', label: 'Monitoring', desc: 'Camera-based stack light detection using Python + OpenCV HSV analysis' },
                { icon: 'fa-chart-line', label: 'Visualization', desc: 'Real-time dashboard with ISA-95 hierarchy, OEE calculation, MQTT WebSocket live updates' },
                { icon: 'fa-server', label: 'Remote Access', desc: 'Industrial C HTTP server with pthreads for machine serial communication' },
                { icon: 'fa-database', label: 'Persistence', desc: 'High-performance historical data logging in MariaDB' }
            ],
            tech: 'C | Python | PHP | MariaDB | MQTT (Mosquitto) | Raspberry Pi | OpenCV | Apache | systemd | Paho MQTT | FPDF | IndexedDB',
            link: null
        },
        {
            id: 'ietm',
            title: 'IETM Level 4/5 Platform – Indian Navy Radar Systems',
            desc: 'JSG 0852:2019 compliant technical manual with 3D fault diagnosis expert system, offline AI assistant (Ollama RAG), and 200+ language support.',
            image: 'ietm-screenshot-2.jpg',
            category: 'defense',
            badges: ['defense', 'progress'],
            highlights: [
                { icon: 'fa-book', label: 'IETM Engine', desc: 'PHP 8 + MySQL + Three.js (~13.7k LOC), air-gapped/shipboard deployment' },
                { icon: 'fa-diagram-project', label: 'Expert System', desc: 'DB-driven motor fault diagnosis: 8 root faults / 56 nodes / 159 procedural steps' },
                { icon: 'fa-cube', label: '3D Viewer', desc: 'Three.js with part hotspots, exploded views, deep-linking, GLB/model-viewer' },
                { icon: 'fa-robot', label: 'Offline AI', desc: 'Ollama (qwen2.5 + nomic-embed) RAG pipeline with chat + streaming APIs' }
            ],
            tech: 'PHP 8 | MySQL | JavaScript | Three.js | model-viewer | REST API | Ollama (LLM + RAG) | M2M100/CT2 | Apache | Puppeteer',
            link: null
        },
        {
            id: 'ai-defect',
            title: 'Industrial AI: Automated Metal Plate Defect Inspector',
            desc: 'State-of-the-art Computer Vision system for automated quality assurance using unsupervised anomaly detection.',
            image: 'guarddef-1.jpg',
            category: 'company',
            badges: ['company', 'progress'],
            highlights: [
                { icon: 'fa-brain', label: 'Unsupervised Learning', desc: 'Trained on "normal" samples, eliminating expensive defect labeling' },
                { icon: 'fa-crosshairs', label: 'Precision Detection', desc: 'PatchCore with ResNet-18 for local flaw localization' },
                { icon: 'fa-sliders', label: 'Auto-Calibration', desc: 'Dynamic runtime baseline learning for robust performance' },
                { icon: 'fa-fire', label: 'Real-time Heatmaps', desc: 'Automated defect masks and visual evidence for QA' }
            ],
            tech: 'PyTorch | OpenCV | PatchCore | ResNet-18 | Gradio | NumPy | Scikit-learn',
            link: null
        },
        {
            id: 'vio',
            title: 'GPS-Denied VIO Navigation Stack',
            desc: 'Real-time Visual-Inertial Odometry on SL1680 interfacing ArduPilot over MAVLink — enabling waypoint hold, takeoff and landing without GPS.',
            image: 'guarddef-2.jpg',
            category: 'embedded',
            badges: ['embedded', 'progress'],
            highlights: [
                { icon: 'fa-eye', label: 'VIO Pipeline', desc: 'Monocular optical flow (Lucas–Kanade) + IMU fusion at 30 Hz on embedded ARM' },
                { icon: 'fa-link', label: 'MAVLink Bridge', desc: 'Stream VISION_POSITION_ESTIMATE; configure ArduPilot EK3 ExternalNav params' },
                { icon: 'fa-usb', label: 'USB-CDC Bridge', desc: 'Userspace pyusb serial bridge exposing FC as stable PTY with auto hot-reconnect' },
                { icon: 'fa-shield', label: 'EKF Recovery', desc: 'Watchdog toggles EK3_SRC1_YAW to clear latched EKF position-timeout' }
            ],
            tech: 'Python | OpenCV | MAVLink/pymavlink | ArduPilot | pyusb | GStreamer | Linux/PTY | PID control | EKF/VIO | Gazebo SITL',
            link: null
        },
        {
            id: 'guarddef',
            title: 'GuardDef – Full-Stack Web Platform',
            desc: 'Professional enterprise solution with secure RESTful APIs, pixel-perfect responsive UI, and optimized full-stack lifecycle.',
            image: 'guarddef-1.jpg',
            category: 'company',
            badges: ['company', 'completed'],
            highlights: [
                { icon: 'fa-architecture', label: 'Architecture', desc: 'End-to-end platform from database schema to high-performance client interface' },
                { icon: 'fa-paint-brush', label: 'Frontend', desc: 'Pixel-perfect, responsive UI using modern CSS for multi-device usage' },
                { icon: 'fa-server', label: 'Backend API', desc: 'Secure RESTful APIs for complex data management and user interactions' },
                { icon: 'fa-tachometer-alt', label: 'Optimization', desc: 'Significantly improved server response and rendering performance' }
            ],
            tech: 'React | Node.js | MariaDB | Docker | Chart.js | Tailwind CSS | Vite',
            link: null
        },
        {
            id: 'sanstudio',
            title: 'SanStudio – Photography & Photoshoots',
            desc: 'Full-stack photography booking platform with real-time calendar, Cloudinary image upload, and responsive Tailwind UI.',
            image: 'ietm-screenshot-3.jpg',
            category: 'demo',
            badges: ['demo', 'completed'],
            highlights: [
                { icon: 'fa-calendar-alt', label: 'Booking System', desc: 'Real-time booking calendar with availability management' },
                { icon: 'fa-cloud', label: 'Image Upload', desc: 'Cloudinary integration for optimized image delivery' },
                { icon: 'fa-mobile-alt', label: 'Responsive UI', desc: 'Tailwind CSS for seamless mobile and desktop experience' },
                { icon: 'fa-docker', label: 'DevOps', desc: 'Dockerized local development with automated Netlify deployment' }
            ],
            tech: 'React | Node.js | MariaDB | Cloudinary | Tailwind | Docker | Netlify',
            link: 'https://ui-design-alfajores-ac09a8.netlify.app'
        }
    ];

    const skillsData = [
        {
            category: 'Frontend & Languages',
            icon: 'fa-code',
            tags: ['JavaScript', 'TypeScript', 'React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'Chart.js', 'Three.js']
        },
        {
            category: 'Backend & Databases',
            icon: 'fa-server',
            tags: ['Node.js', 'Express', 'PHP', 'MariaDB', 'MySQL', 'REST APIs', 'Microservices', 'Authentication', 'RBAC']
        },
        {
            category: 'IoT & Embedded',
            icon: 'fa-microchip',
            tags: ['Raspberry Pi', 'MQTT (Mosquitto)', 'OpenCV', 'MAVLink', 'ArduPilot', 'Serial Protocols', 'Linux/PTY', 'systemd', 'GPIO/I2C']
        },
        {
            category: 'AI & Computer Vision',
            icon: 'fa-brain',
            tags: ['PyTorch', 'PatchCore', 'ResNet-18', 'OpenCV', 'Anomaly Detection', 'Gradio', 'Ollama (LLM)', 'RAG', 'M2M100']
        },
        {
            category: 'DevOps & Tools',
            icon: 'fa-gears',
            tags: ['Docker', 'Git/GitHub', 'CI/CD', 'Apache', 'Nginx', 'Vercel', 'Netlify', 'VS Code', 'Postman']
        },
        {
            category: 'Systems & Languages',
            icon: 'fa-terminal',
            tags: ['C', 'Python', 'Linux', 'Bash', 'Pthreads', 'Multithreading', 'PID Control', 'EKF', 'Gazebo SITL']
        }
    ];

    const corePills = [
        'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'C', 'PHP',
        'MariaDB', 'MySQL', 'Docker', 'MQTT', 'OpenCV', 'PyTorch', 'Tailwind',
        'Git', 'Linux', 'ArduPilot', 'Three.js', 'REST APIs', 'CI/CD'
    ];

    function initCorePills() {
        const container = document.getElementById('corePills');
        if (!container) return;
        corePills.forEach((pill, i) => {
            const el = document.createElement('span');
            el.className = 'pill animate-in';
            el.style.animationDelay = `${i * 30}ms`;
            el.textContent = pill;
            container.appendChild(el);
        });
    }

    function initTimeline() {
        const container = document.getElementById('timeline');
        if (!container) return;
        experienceData.forEach((exp, i) => {
            const item = document.createElement('div');
            item.className = `timeline-item${exp.current ? ' current' : ''} animate-in stagger-${i + 1}`;
            item.innerHTML = `
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                    <div class="timeline-header">
                        <h3 class="timeline-role">${exp.role}</h3>
                        <span class="timeline-company">${exp.company}</span>
                        <time class="timeline-date" datetime="${exp.date}"><i class="fa-solid fa-calendar"></i> ${exp.date}</time>
                    </div>
                    <p class="timeline-summary">${exp.summary}</p>
                    <div class="timeline-tags">
                        ${exp.tags.map(tag => `<span class="timeline-tag">${tag}</span>`).join('')}
                    </div>
                </div>
            `;
            container.appendChild(item);
        });
    }

    function initProjects() {
        const filtersContainer = document.getElementById('projectFilters');
        const gridContainer = document.getElementById('projectsGrid');
        if (!filtersContainer || !gridContainer) return;

        const categories = [...new Set(projectsData.map(p => p.category))];
        const filterOrder = ['all', 'company', 'defense', 'embedded', 'demo'];
        const sortedCategories = filterOrder.filter(c => c === 'all' || categories.includes(c));

        sortedCategories.forEach((cat, i) => {
            const btn = document.createElement('button');
            btn.className = `filter-btn${cat === 'all' ? ' active' : ''} animate-in`;
            btn.style.animationDelay = `${i * 50}ms`;
            btn.dataset.filter = cat;
            btn.textContent = cat === 'all' ? 'All Projects' : cat.charAt(0).toUpperCase() + cat.slice(1);
            btn.addEventListener('click', () => filterProjects(cat, btn));
            filtersContainer.appendChild(btn);
        });

        projectsData.forEach((project, i) => {
            const card = document.createElement('article');
            card.className = `project-card animate-in stagger-${(i % 6) + 1}`;
            card.dataset.category = project.category;
            card.innerHTML = `
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}" loading="lazy">
                </div>
                <div class="project-content">
                    <div class="project-header">
                        ${project.badges.map(b => `<span class="project-badge badge-${b}">${b === 'progress' ? 'In Progress' : b === 'completed' ? 'Completed' : b === 'demo' ? 'Demo Project' : b === 'company' ? 'Company Project' : b === 'defense' ? 'Defense Project' : b === 'embedded' ? 'Embedded Project' : b}</span>`).join('')}
                    </div>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-desc">${project.desc}</p>
                    <div class="project-highlights">
                        ${project.highlights.map(h => `
                            <div class="project-highlight">
                                <i class="fa-solid ${h.icon}"></i>
                                <div>
                                    <strong>${h.label}:</strong>
                                    <span> ${h.desc}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="project-tech">
                        <strong>Stack:</strong>
                        <span>${project.tech}</span>
                    </div>
                    ${project.link ? `<a href="${project.link}" target="_blank" class="btn btn-secondary" style="margin-top: 16px; width: fit-content;"><i class="fa-solid fa-external-link-alt"></i> Live Demo</a>` : ''}
                </div>
            `;
            gridContainer.appendChild(card);
        });
    }

    function filterProjects(category, activeBtn) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');

        document.querySelectorAll('.project-card').forEach((card, i) => {
            const match = category === 'all' || card.dataset.category === category;
            if (match) {
                card.classList.remove('hidden');
                card.style.animation = 'none';
                card.offsetHeight;
                card.style.animation = `fadeInUp 0.4s ease forwards ${i * 50}ms`;
            } else {
                card.classList.add('hidden');
            }
        });
    }

    function initSkills() {
        const container = document.getElementById('skillsGrid');
        if (!container) return;
        skillsData.forEach((skill, i) => {
            const card = document.createElement('div');
            card.className = `skill-category animate-in stagger-${(i % 6) + 1}`;
            card.innerHTML = `
                <div class="skill-category-header">
                    <div class="skill-icon"><i class="fa-solid ${skill.icon}"></i></div>
                    <h3>${skill.category}</h3>
                </div>
                <div class="skill-tags">
                    ${skill.tags.map((tag, j) => `<span class="skill-tag animate-in" style="animation-delay: ${j * 30}ms">${tag}</span>`).join('')}
                </div>
            `;
            container.appendChild(card);
        });
    }

    function initNavbar() {
        const header = document.getElementById('header');
        const toggle = document.getElementById('navToggle');
        const menu = document.getElementById('navMenu');
        const links = menu.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, { passive: true });

        toggle.addEventListener('click', () => {
            const expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', !expanded);
            menu.classList.toggle('active');
            document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });

        window.addEventListener('scroll', () => {
            let current = '';
            const sections = document.querySelectorAll('section[id]');
            sections.forEach(section => {
                const top = section.offsetTop - 100;
                if (window.scrollY >= top) current = section.id;
            });
            links.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
            });
        }, { passive: true });
    }

    function initBackground() {
        if (prefersReducedMotion) return;
        const canvas = document.getElementById('bgCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let particles = [];
        const particleCount = 40;
        const connectionDistance = 150;

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function createParticles() {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.3,
                    vy: (Math.random() - 0.5) * 0.3,
                    radius: Math.random() * 1.5 + 0.5,
                    opacity: Math.random() * 0.5 + 0.1
                });
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(74, 222, 128, ${p.opacity})`;
                ctx.fill();
            });

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < connectionDistance) {
                        const opacity = (1 - dist / connectionDistance) * 0.1;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(74, 222, 128, ${opacity})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(animate);
        }

        window.addEventListener('resize', resize);
        resize();
        createParticles();
        animate();
    }

    function initScrollAnimations() {
        if (prefersReducedMotion) {
            document.body.classList.add('reduced-motion');
            document.querySelectorAll('.animate-in').forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'none';
            });
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.animate-in').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    function initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<span>Sending...</span><i class="fa-solid fa-spinner fa-spin"></i>';
            btn.disabled = true;

            await new Promise(resolve => setTimeout(resolve, 1500));

            btn.innerHTML = '<span>Sent!</span><i class="fa-solid fa-check"></i>';
            btn.style.background = 'var(--accent)';

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.disabled = false;
                form.reset();
            }, 3000);
        });
    }

    function initParallax() {
        if (prefersReducedMotion) return;
        const orbs = document.querySelectorAll('.hero-orb, .float-card');
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            orbs.forEach((orb, i) => {
                const speed = 0.1 + i * 0.02;
                orb.style.transform = `translateY(${scrolled * speed}px)`;
            });
        }, { passive: true });
    }

    function init() {
        initCorePills();
        initTimeline();
        initProjects();
        initSkills();
        initNavbar();
        initBackground();
        initScrollAnimations();
        initContactForm();
        initParallax();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();