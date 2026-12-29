/* =========================================
   PROJECTS DATA
   Optional fields per project (buttons only appear when provided):
     live:  'https://…'                       -> Live Demo button
     repo:  'https://github.com/…'            -> GitHub button
     doc:   { href: 'docs/file.pdf', label }  -> open-in-new-tab + download buttons
     image: 'images/thumb.png'                -> picture shown instead of the icon
   Keep paths relative (no leading "/") so they work on GitHub Pages.
   ========================================= */
const GH = 'https://github.com/shashank-legend/';
const projects = [
    {
        title: 'Drishti', meta: 'Monocular 3D Scene Understanding', cat: 'ai', icon: 'fa-road',
        points: ['Live 3D Digital Twin From One Camera', 'YOLO11n + ByteTrack Perception Pipeline', 'No Lidar, Radar or Dedicated GPU'],
        about: 'Drishti turns a single **dashcam video** into a live 3D digital twin with a **predictive risk field**. I owned the perception pipeline: **detection and tracking**, monocular 3D geometry, **Kalman filtering** and lane detection.',
        desc: 'Turns a single dashcam video into a live 3D digital twin with a predictive risk field, with no lidar, radar or dedicated GPU.',
        highlight: 'Owned the perception pipeline: YOLO11n + ByteTrack, monocular 3D geometry, Kalman filtering and lane detection.',
        tags: ['Python', 'YOLO11', 'OpenCV', 'FastAPI', 'Three.js'],
        repo: GH + 'drishti'
    },
    {
        title: 'PhoenixC', meta: 'Self-Healing C Compiler', cat: 'systems', icon: 'fa-fire',
        points: ['Compiler Built From Scratch', 'LALR(1) Parsing with Flex & Bison', 'LLM-Powered Self-Healing Recompiles'],
        about: 'PhoenixC is a **compiler for a subset of C**, covering lexing, parsing, **semantic analysis**, three-address code and optimisation. When a build fails, a **local LLM** reads the JSON diagnostics, patches the code and **recompiles**.',
        desc: 'A from-scratch compiler for a subset of C: lexing, LALR(1) parsing, semantic analysis, three-address code and optimisation.',
        highlight: 'On failure, a local LLM (Ollama) reads the JSON diagnostics, patches the code and recompiles.',
        tags: ['C', 'Flex', 'Bison', 'Python', 'Ollama'],
        repo: GH + 'phoenixc'
    },
    {
        title: 'WardFlow', meta: 'Hospital Bed Management', cat: 'ai', icon: 'fa-hospital',
        points: ['Live Bed Map for 200 Beds', '5 Length-of-Stay Models Compared', '7-Day Discharge Forecast'],
        about: 'WardFlow is a **hospital bed management** system that follows a patient from **admission to discharge**. It predicts **length of stay** with ML and uses it to run a live bed map across **20 departments**, with discharge forecasts and **occupancy analytics**.',
        desc: 'Hospital bed management from admission to discharge, with ML length-of-stay prediction and a live bed map across 20 departments / 200 beds.',
        highlight: '5 ML models compared on a held-out set; 7-day discharge forecast and occupancy analytics.',
        tags: ['Python', 'scikit-learn', 'Flask', 'Pandas'],
        repo: GH + 'wardflow'
    },
    {
        title: 'StocX', meta: 'Virtual Trading Platform', cat: 'web', icon: 'fa-chart-line',
        points: ['Risk-Free Virtual Trading', 'Leaderboards to Compete with Friends', 'Built on Next.js App Router'],
        about: 'StocX is a **virtual trading platform** for practising investing with **virtual money**, competing with friends on **leaderboards** and learning the market without the risk, in an **animated, responsive UI**.',
        desc: 'Practice investing with virtual money, compete with friends on leaderboards and learn the market without the risk.',
        highlight: 'Animated, responsive UI built on the latest Next.js App Router with shadcn components.',
        tags: ['Next.js', 'TypeScript', 'Tailwind', 'Framer Motion'],
        repo: GH + 'StocX'
    },
    {
        title: 'LANverse', meta: 'LAN Collaboration Suite', cat: 'systems', icon: 'fa-network-wired',
        points: ['Works Fully Offline on a LAN', 'Low-Latency Media over Raw UDP', 'Video, Screen Share, Chat & Files'],
        about: 'LANverse is a **LAN collaboration suite** with video calls, audio conferencing, **screen sharing**, group chat and file sharing, using **SFU-style forwarding** with no internet connection needed.',
        desc: 'Video calls, audio conferencing, screen sharing, group chat and file sharing that run entirely on a local network.',
        highlight: 'Low-latency media over raw UDP with SFU-style forwarding; works fully offline.',
        tags: ['Python', 'PySide6', 'asyncio', 'TCP/UDP', 'OpenCV'],
        repo: 'https://github.com/umesherra7763/cn'
    },
    {
        title: 'SeatSure', meta: 'Event Booking Platform', cat: 'web', icon: 'fa-ticket',
        points: ['Movies, Concerts, Comedy & Meetups', 'Live Seat Maps & 10-Minute Holds', 'Organizer & Admin Dashboards'],
        about: 'SeatSure lets you **discover and book** movies, concerts, stand-up and meetups with **live seat availability**, timed holds and **QR tickets**, plus dashboards for **organizers** and admins.',
        desc: 'Discover and book movies, live concerts, stand-up comedy and meetups with live seat maps, timed holds, QR tickets and organizer and admin dashboards.',
        highlight: 'Live availability over Server-Sent Events, with payments confirmed only after the server verifies them.',
        tags: ['Node.js', 'Express', 'PostgreSQL', 'React', 'Docker'],
        repo: GH + 'seatsure'
    }
];



function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Brand icons available in Font Awesome; anything else gets a generic one
const techIcons = {
    'Python': 'fab fa-python', 'Node.js': 'fab fa-node-js', 'React': 'fab fa-react', 'JavaScript': 'fab fa-js',
    'Docker': 'fab fa-docker', 'C': 'fas fa-code', 'TypeScript': 'fas fa-code', 'PostgreSQL': 'fas fa-database',
    'MongoDB': 'fas fa-leaf', 'Pandas': 'fas fa-table', 'TCP/UDP': 'fas fa-network-wired',
    'OpenCV': 'fas fa-eye', 'FastAPI': 'fas fa-bolt', 'Flask': 'fas fa-flask', 'Ollama': 'fas fa-robot',
    'scikit-learn': 'fas fa-brain', 'Jupyter': 'fas fa-book', 'Jest': 'fas fa-vial', 'Express': 'fas fa-server'
};

function projectSlideHTML(p, n) {
    const actions = [];
    if (p.live) actions.push(`<a href="${escapeHtml(p.live)}" class="proj-action" target="_blank" rel="noopener"><i class="fas fa-arrow-up-right-from-square"></i> Live Demo</a>`);
    if (p.repo) actions.push(`<a href="${escapeHtml(p.repo)}" class="proj-action" target="_blank" rel="noopener"><i class="fab fa-github"></i> GitHub</a>`);
    const num = String(n).padStart(2, '0');
    const about = escapeHtml(p.about || p.desc).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    // Drop an image path into the project's `image` field to replace the icon
    const visual = p.image
        ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} screenshot">`
        : `<i class="fas ${p.icon}" aria-hidden="true"></i>`;
    return `
        <article class="hs-slide" aria-label="${escapeHtml(p.title)}: ${escapeHtml(p.meta)}">
            <div class="slide-visual${p.image ? ' has-image' : ''}">${visual}</div>
            <div class="slide-info">
                <h3 class="slide-title"><span>${num}</span> ${escapeHtml(p.title)}.</h3>
                <ul class="slide-tech">${p.tags.map(t => `<li><i class="${techIcons[t] || 'fas fa-cube'}" aria-hidden="true"></i><span>${escapeHtml(t)}</span></li>`).join('')}</ul>
                <ul class="slide-points">${(p.points || []).map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
            </div>
            <div class="slide-about">
                <p>${about}</p>
                ${actions.length ? `<div class="project-actions">${actions.join('')}</div>` : ''}
            </div>
        </article>`;
}

/* =========================================
   PINNED HORIZONTAL SCROLL
   The section pins while you scroll down and the slides move left. Small or
   short screens (and reduced motion) get a plain vertical stack instead.
   ========================================= */
(() => {
    const hs = document.getElementById('hs');
    const track = document.getElementById('hs-track');
    if (!hs || !track) return;
    const count = document.getElementById('hs-count');
    const fill = document.getElementById('hs-fill');
    const header = document.querySelector('header');
    const pinned = window.matchMedia('(min-width: 901px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)');
    const total = projects.length;
    let travel = 0;
    let dist = 0;                      // page scroll needed to cover `travel`
    const SPEED = 2.4;                 // 1px of scrolling moves the slides 2.4px

    track.innerHTML = projects.map((p, i) => projectSlideHTML(p, i + 1)).join('');

    function update() {
        if (!pinned.matches) return;
        const navH = header ? header.offsetHeight : 0;
        const progress = travel ? Math.min(1, Math.max(0, (navH - hs.getBoundingClientRect().top) / dist)) : 0;
        track.style.transform = `translate3d(${-progress * travel}px, 0, 0)`;
        fill.style.width = `${progress * 100}%`;
        count.textContent = `${String(Math.round(progress * (total - 1)) + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }

    function measure() {
        hs.classList.toggle('is-pinned', pinned.matches);
        track.style.transform = '';
        hs.style.height = '';
        if (!pinned.matches) return;
        const navH = header ? header.offsetHeight : 0;
        hs.style.setProperty('--nav-h', `${navH}px`);
        travel = track.scrollWidth - track.clientWidth;
        dist = travel / SPEED;
        hs.style.height = `${window.innerHeight - navH + dist}px`;
        update();
    }

    // Tabbing to a link on an off-screen slide scrolls the page to that slide
    track.addEventListener('focusin', e => {
        const slide = e.target.closest('.hs-slide');
        if (!slide || !pinned.matches || !e.target.matches(':focus-visible')) return;
        const navH = header ? header.offsetHeight : 0;
        const top = hs.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: top + Math.min(slide.offsetLeft, travel) / SPEED, behavior: 'instant' });
    });

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', measure);
    pinned.addEventListener('change', measure);
    window.addEventListener('load', measure);
    measure();
})();

function accentColor() {
    return getComputedStyle(document.body).getPropertyValue('--accent-color').trim() || '#ffba00';
}

/* Contact form: opens the visitor's mail app with the note pre-filled */
function sendNote(e) {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const status = document.getElementById('form-status');
    if (!name || !email || !message) { status.classList.remove('is-ok'); status.textContent = 'Please fill in your name, email and message.'; return; }
    const subject = `Portfolio note from ${name}`;
    const body = `${message}\n\n— ${name} · ${email}`;
    window.location.href = `mailto:harshashank.2005@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.classList.add('is-ok');
    status.textContent = 'Opening your mail app… if nothing happens, email me at harshashank.2005@gmail.com.';
}

// Contact: copy-email button
(() => {
    const btn = document.getElementById('copy-email');
    if (!btn) return;
    const label = btn.querySelector('span');
    const icon = btn.querySelector('i');
    btn.addEventListener('click', async () => {
        const email = 'harshashank.2005@gmail.com';
        try {
            await navigator.clipboard.writeText(email);
        } catch (err) {
            const t = document.createElement('textarea');
            t.value = email; document.body.appendChild(t); t.select();
            try { document.execCommand('copy'); } catch (e2) { /* ignore */ }
            t.remove();
        }
        btn.classList.add('copied'); label.textContent = 'Copied'; icon.className = 'fas fa-check';
        setTimeout(() => { btn.classList.remove('copied'); label.textContent = 'Copy'; icon.className = 'far fa-copy'; }, 1800);
    });
})();

document.getElementById('year').textContent = new Date().getFullYear();

/* --- THEME TOGGLE --- */
        function toggleTheme() {
            const body = document.body;
            const icon = document.getElementById('theme-icon');
            body.classList.toggle('light-mode');
            if (body.classList.contains('light-mode')) {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            } else {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            }
        }

        /* --- NAV MARKER & SCROLL SPY --- */
        const marker = document.querySelector('#marker');
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section');
        const nav = document.querySelector('.navbar');

        function moveMarker(element) {
            const navRect = nav.getBoundingClientRect();
            const itemRect = element.getBoundingClientRect();
            marker.style.left = (itemRect.left - navRect.left) + 'px';
            marker.style.width = itemRect.width + 'px';
            marker.style.opacity = '1';
        }

        navLinks.forEach(link => {
            link.addEventListener('mouseenter', (e) => { moveMarker(e.target); });
        });

        nav.addEventListener('mouseleave', () => {
            const activeLink = document.querySelector('.nav-link.active-link');
            if (activeLink) moveMarker(activeLink);
            else marker.style.opacity = '0';
        });

        // A section is active while it crosses the middle of the screen (works for very tall ones too)
        const observerOptions = { rootMargin: '-45% 0px -54% 0px', threshold: 0 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link => link.classList.remove('active-link'));
                    const id = entry.target.getAttribute('id');
                    const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active-link');
                        if (!nav.matches(':hover')) moveMarker(activeLink);
                    }
                }
            });
        }, observerOptions);

        sections.forEach(section => { observer.observe(section); });
        
        window.addEventListener('load', () => {
             const activeLink = document.querySelector('.nav-link.active-link');
             if(activeLink) moveMarker(activeLink);
             else {
                 const firstLink = document.querySelector('.nav-link[href="#about"]');
                 if(firstLink) { firstLink.classList.add('active-link'); moveMarker(firstLink); }
             }
        });

        /* --- TYPEWRITER --- */
        const words = ["Web Solutions.", "Backend Systems.", "ML-Powered Tools.", "Clean UI/UX."];
        let i = 0;
        let timer;
        function typeWriter() {
            const element = document.getElementById("typewriter");
            const word = words[i];
            const currentText = element.textContent;
            if (element.classList.contains("deleting")) {
                element.textContent = word.substring(0, currentText.length - 1);
                if (element.textContent === "") {
                    element.classList.remove("deleting");
                    i = (i + 1) % words.length; 
                    timer = setTimeout(typeWriter, 500); 
                } else {
                    timer = setTimeout(typeWriter, 50); 
                }
            } else {
                element.textContent = word.substring(0, currentText.length + 1);
                if (element.textContent === word) {
                    element.classList.add("deleting");
                    timer = setTimeout(typeWriter, 2000); 
                } else {
                    timer = setTimeout(typeWriter, 100); 
                }
            }
        }
        document.addEventListener('DOMContentLoaded', typeWriter);

        /* --- CLOCK LOGIC --- */
        function updateClock() {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            document.getElementById('clock-time').textContent = `${hours}:${minutes}:${seconds}`;
        }
        setInterval(updateClock, 1000);
        updateClock(); 

        /* --- MUSIC LOGIC --- */
        const music = document.getElementById('bg-music');
        const musicToggle = document.querySelector('.music-toggle');
        const musicIcon = document.getElementById('music-icon');
        
        function toggleMusic() {
            if (music.paused) {
                music.play();
                musicToggle.classList.add('playing');
                musicIcon.classList.add('spin-disc'); 
            } else {
                music.pause();
                musicToggle.classList.remove('playing');
                musicIcon.classList.remove('spin-disc'); 
            }
        }

        /* --- SCROLL REVEAL --- */
        const revealElements = document.querySelectorAll('.reveal');
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) entry.target.classList.add('active');
            });
        }, { threshold: 0.1 });
        revealElements.forEach(el => revealObserver.observe(el));


        /* =========================================
           GAME SYSTEM ENGINE
           ========================================= */
        let activeGame = null;
        let gameInterval = null;
        let animationFrameId = null;
        let score = 0;
        
        // DOM Elements
        const modal = document.getElementById('game-modal');
        const canvas = document.getElementById('game-canvas');
        const ctx = canvas.getContext('2d');
        const scoreDisplay = document.getElementById('game-score');
        const titleDisplay = document.getElementById('game-title');
        const memoryGrid = document.getElementById('memory-grid');
        const genericUI = document.getElementById('generic-game-ui');
        const msgOverlay = document.getElementById('game-message');
        const msgTitle = document.getElementById('msg-title');
        const msgText = document.getElementById('msg-text');

        // Global Event Listener for Keys (cleaned up on close)
        let keyHandler = null;

        function openGame(gameType) {
            activeGame = gameType;
            modal.classList.add('open');
            restartCurrentGame();
        }

        function closeGame() {
            modal.classList.remove('open');
            stopGameLoop();
            if(keyHandler) {
                document.removeEventListener('keydown', keyHandler);
                keyHandler = null;
            }
            activeGame = null;
        }

        function stopGameLoop() {
            if (gameInterval) clearInterval(gameInterval);
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
        }

        function restartCurrentGame() {
            resetGameUI();
            if (activeGame === 'snake') initSnake();
            else if (activeGame === 'memory') initMemory();
            else if (activeGame === 'typing') initTyping();
            else if (activeGame === 'maze') initMaze();
            else if (activeGame === 'catch') initCatch();
            else initGeneric(activeGame);
        }

        function resetGameUI() {
            stopGameLoop();
            score = 0;
            scoreDisplay.textContent = '0';
            canvas.style.display = 'none';
            memoryGrid.style.display = 'none';
            genericUI.style.display = 'none';
            msgOverlay.style.display = 'none';
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            if(keyHandler) {
                document.removeEventListener('keydown', keyHandler);
                keyHandler = null;
            }
        }

        function showGameOver(title, text) {
            stopGameLoop();
            msgTitle.textContent = title;
            msgText.textContent = text;
            msgOverlay.style.display = 'flex';
        }

        /* --- GAME 1: SNAKE --- */
        function initSnake() {
            titleDisplay.textContent = "Snake";
            canvas.style.display = 'block';
            
            const gridSize = 20;
            let snake = [{x: 10, y: 10}];
            let food = {x: 15, y: 15};
            let dx = 0; let dy = 0;
            
            keyHandler = function(event) {
                const keyPressed = event.keyCode;
                if (keyPressed === 37 && dx !== 1) { dx = -1; dy = 0; }
                if (keyPressed === 38 && dy !== 1) { dx = 0; dy = -1; }
                if (keyPressed === 39 && dx !== -1) { dx = 1; dy = 0; }
                if (keyPressed === 40 && dy !== -1) { dx = 0; dy = 1; }
            };
            document.addEventListener('keydown', keyHandler);

            function draw() {
                ctx.fillStyle = '#111'; // Card BG
                ctx.fillRect(0,0, canvas.width, canvas.height);
                
                // Draw Food
                ctx.fillStyle = '#fff';
                ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);

                // Draw Snake
                ctx.fillStyle = accentColor();
                snake.forEach(part => {
                    ctx.fillRect(part.x * gridSize, part.y * gridSize, gridSize - 2, gridSize - 2);
                });

                // Move
                const head = {x: snake[0].x + dx, y: snake[0].y + dy};
                snake.unshift(head);
                
                if (head.x === food.x && head.y === food.y) {
                    score += 10;
                    scoreDisplay.textContent = score;
                    food.x = Math.floor(Math.random() * (canvas.width / gridSize));
                    food.y = Math.floor(Math.random() * (canvas.height / gridSize));
                } else {
                    snake.pop();
                }

                // Collision Check
                if (head.x < 0 || head.x >= canvas.width/gridSize || head.y < 0 || head.y >= canvas.height/gridSize) {
                    showGameOver("Game Over", "Score: " + score);
                    return;
                }
                for (let i = 1; i < snake.length; i++) {
                    if (snake[i].x === head.x && snake[i].y === head.y) {
                        showGameOver("Game Over", "Score: " + score);
                        return;
                    }
                }
            }
            gameInterval = setInterval(draw, 100);
        }

        /* --- GAME 2: MEMORY FLIP --- */
        function initMemory() {
            titleDisplay.textContent = "Memory Flip";
            memoryGrid.style.display = 'grid';
            memoryGrid.innerHTML = ''; 
            
            const icons = ['fa-bolt', 'fa-code', 'fa-heart', 'fa-star', 'fa-moon', 'fa-cloud', 'fa-ghost', 'fa-bomb'];
            const cards = [...icons, ...icons].sort(() => 0.5 - Math.random());
            
            let flippedCards = [];
            let matchedPairs = 0;
            
            cards.forEach(icon => {
                const card = document.createElement('div');
                card.classList.add('memory-card');
                card.dataset.icon = icon;
                card.innerHTML = `<i class="fas ${icon}"></i>`;
                
                card.addEventListener('click', () => {
                    if (flippedCards.length < 2 && !card.classList.contains('flipped')) {
                        card.classList.add('flipped');
                        flippedCards.push(card);
                        if (flippedCards.length === 2) checkMatch();
                    }
                });
                memoryGrid.appendChild(card);
            });

            function checkMatch() {
                const [card1, card2] = flippedCards;
                if (card1.dataset.icon === card2.dataset.icon) {
                    card1.classList.add('matched');
                    card2.classList.add('matched');
                    score += 20;
                    scoreDisplay.textContent = score;
                    matchedPairs++;
                    flippedCards = [];
                    if (matchedPairs === icons.length) {
                        setTimeout(() => showGameOver("You Won!", "Score: " + score), 500);
                    }
                } else {
                    setTimeout(() => {
                        card1.classList.remove('flipped');
                        card2.classList.remove('flipped');
                        flippedCards = [];
                    }, 1000);
                }
            }
        }

        /* --- GAME 3: TYPING --- */
        function initTyping() {
            titleDisplay.textContent = "Typing Speed";
            genericUI.style.display = 'block';
            
            const sentences = [
                "Code is poetry written in logic.",
                "The quick brown fox jumps over the lazy dog.",
                "React and Node make a great stack."
            ];
            const sentence = sentences[Math.floor(Math.random() * sentences.length)];
            
            genericUI.innerHTML = `
                <p style="margin-bottom:20px; font-size:1.2rem;">Type this:</p>
                <blockquote style="background:#222; padding:10px; margin-bottom:20px; font-family:monospace; color:#fff; border-left:3px solid var(--accent-color);">${sentence}</blockquote>
                <input type="text" id="type-input" placeholder="Start typing..." style="width:100%; padding:10px; border-radius:5px; border:1px solid #555;">
                <p id="timer" style="margin-top:10px;">Time: 0s</p>
            `;
            
            const input = document.getElementById('type-input');
            const timerDisplay = document.getElementById('timer');
            let startTime = null;
            let completed = false;
            
            input.addEventListener('input', () => {
                if (!startTime) {
                    startTime = new Date();
                    gameInterval = setInterval(() => {
                        const elapsed = Math.floor((new Date() - startTime) / 1000);
                        timerDisplay.textContent = `Time: ${elapsed}s`;
                    }, 1000);
                }
                
                if (input.value === sentence && !completed) {
                    completed = true;
                    clearInterval(gameInterval);
                    const timeTaken = (new Date() - startTime) / 1000;
                    score = Math.floor(100 / (timeTaken || 1) * sentence.length); 
                    scoreDisplay.textContent = score;
                    showGameOver("Completed!", `Time: ${timeTaken}s | Score: ${score}`);
                }
            });
        }

        /* --- GAME 4: MAZE ESCAPE --- */
        function initMaze() {
            titleDisplay.textContent = "Maze Escape";
            canvas.style.display = 'block';
            
            // Maze Settings
            const cols = 20;
            const rows = 20;
            const size = canvas.width / cols;
            let grid = [];
            let stack = [];
            let current;
            let player = {c: 0, r: 0};
            let goal = {c: cols-1, r: rows-1};

            // Maze Generator (Depth-First Search)
            class Cell {
                constructor(c, r) {
                    this.c = c;
                    this.r = r;
                    this.walls = [true, true, true, true]; // Top, Right, Bottom, Left
                    this.visited = false;
                }
                
                show() {
                    const x = this.c * size;
                    const y = this.r * size;
                    
                    ctx.strokeStyle = "#444";
                    ctx.lineWidth = 2;

                    if (this.walls[0]) { ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+size,y); ctx.stroke(); } // Top
                    if (this.walls[1]) { ctx.beginPath(); ctx.moveTo(x+size,y); ctx.lineTo(x+size,y+size); ctx.stroke(); } // Right
                    if (this.walls[2]) { ctx.beginPath(); ctx.moveTo(x+size,y+size); ctx.lineTo(x,y+size); ctx.stroke(); } // Bottom
                    if (this.walls[3]) { ctx.beginPath(); ctx.moveTo(x,y+size); ctx.lineTo(x,y); ctx.stroke(); } // Left
                }

                checkNeighbors() {
                    let neighbors = [];
                    const top = grid[index(this.c, this.r-1)];
                    const right = grid[index(this.c+1, this.r)];
                    const bottom = grid[index(this.c, this.r+1)];
                    const left = grid[index(this.c-1, this.r)];

                    if(top && !top.visited) neighbors.push(top);
                    if(right && !right.visited) neighbors.push(right);
                    if(bottom && !bottom.visited) neighbors.push(bottom);
                    if(left && !left.visited) neighbors.push(left);

                    if(neighbors.length > 0) return neighbors[Math.floor(Math.random() * neighbors.length)];
                    return undefined;
                }
            }

            function index(c, r) {
                if(c < 0 || r < 0 || c >= cols || r >= rows) return -1;
                return c + r * cols;
            }

            // Setup Grid
            for(let r=0; r<rows; r++) {
                for(let c=0; c<cols; c++) {
                    grid.push(new Cell(c, r));
                }
            }
            current = grid[0];

            // Generate
            function generateMaze() {
                while(true) {
                    current.visited = true;
                    let next = current.checkNeighbors();
                    if(next) {
                        next.visited = true;
                        stack.push(current);
                        removeWalls(current, next);
                        current = next;
                    } else if (stack.length > 0) {
                        current = stack.pop();
                    } else {
                        break; // Done
                    }
                }
            }
            generateMaze();

            function removeWalls(a, b) {
                let x = a.c - b.c;
                if(x === 1) { a.walls[3] = false; b.walls[1] = false; }
                if(x === -1) { a.walls[1] = false; b.walls[3] = false; }
                let y = a.r - b.r;
                if(y === 1) { a.walls[0] = false; b.walls[2] = false; }
                if(y === -1) { a.walls[2] = false; b.walls[0] = false; }
            }

            // Draw Initial State
            function drawMaze() {
                ctx.fillStyle = "#111"; 
                ctx.fillRect(0,0,canvas.width, canvas.height);
                for(let i=0; i<grid.length; i++) grid[i].show();
                
                // Draw Goal
                ctx.fillStyle = "#fff";
                ctx.fillRect(goal.c*size+5, goal.r*size+5, size-10, size-10);

                // Draw Player
                ctx.fillStyle = accentColor();
                ctx.fillRect(player.c*size+5, player.r*size+5, size-10, size-10);
            }

            keyHandler = function(e) {
                const idx = index(player.c, player.r);
                const cell = grid[idx];
                
                if (e.key === "ArrowUp" && !cell.walls[0]) player.r--;
                if (e.key === "ArrowRight" && !cell.walls[1]) player.c++;
                if (e.key === "ArrowDown" && !cell.walls[2]) player.r++;
                if (e.key === "ArrowLeft" && !cell.walls[3]) player.c--;

                drawMaze();

                if(player.c === goal.c && player.r === goal.r) {
                    showGameOver("You Escaped!", "Great job!");
                }
            };
            document.addEventListener('keydown', keyHandler);
            drawMaze();
        }

        /* --- GAME 5: CATCH FALLING ICONS --- */
        function initCatch() {
            titleDisplay.textContent = "Catch Icons";
            canvas.style.display = 'block';
            
            let basket = { x: canvas.width/2 - 25, y: canvas.height - 30, w: 50, h: 20 };
            let items = [];
            let lives = 3;
            let spawnRate = 60;
            let frameCount = 0;
            let speedMultiplier = 1;
            let movingLeft = false;
            let movingRight = false;

            keyHandler = function(e) {
                if(e.key === "ArrowLeft") movingLeft = (e.type === 'keydown');
                if(e.key === "ArrowRight") movingRight = (e.type === 'keydown');
            };
            document.addEventListener('keydown', keyHandler);
            document.addEventListener('keyup', keyHandler);

            function update() {
                // Move Basket
                if(movingLeft && basket.x > 0) basket.x -= 7;
                if(movingRight && basket.x < canvas.width - basket.w) basket.x += 7;

                // Spawn Items
                if(frameCount % spawnRate === 0) {
                    items.push({
                        x: Math.random() * (canvas.width - 20),
                        y: -20,
                        speed: (2 + Math.random() * 2) * speedMultiplier,
                        icon: Math.random() > 0.5 ? "★" : "❤"
                    });
                }
                
                // Increase difficulty
                if(frameCount % 500 === 0) {
                    speedMultiplier += 0.2;
                    spawnRate = Math.max(20, spawnRate - 5);
                }

                // Update Items
                for(let i=0; i<items.length; i++) {
                    items[i].y += items[i].speed;

                    // Caught?
                    if(items[i].y + 20 > basket.y && 
                       items[i].x > basket.x && 
                       items[i].x < basket.x + basket.w) {
                        score += 10;
                        scoreDisplay.textContent = score;
                        items.splice(i, 1);
                        i--;
                        continue;
                    }

                    // Missed?
                    if(items[i].y > canvas.height) {
                        lives--;
                        items.splice(i, 1);
                        i--;
                        if(lives <= 0) {
                            showGameOver("Game Over", "Final Score: " + score);
                            return; // Stop loop
                        }
                    }
                }

                frameCount++;
            }

            function draw() {
                ctx.fillStyle = "#111";
                ctx.fillRect(0,0, canvas.width, canvas.height);
                
                // Draw Basket
                ctx.fillStyle = accentColor();
                ctx.fillRect(basket.x, basket.y, basket.w, basket.h);

                // Draw Items
                ctx.fillStyle = "#fff";
                ctx.font = "20px Arial";
                items.forEach(item => {
                    ctx.fillText(item.icon, item.x, item.y);
                });

                // Draw Lives
                ctx.fillStyle = "red";
                ctx.font = "16px Space Grotesk";
                ctx.fillText("Lives: " + "❤".repeat(lives), 10, 20);

                update();
                if(lives > 0) animationFrameId = requestAnimationFrame(draw);
            }
            draw();
        }

        /* --- GENERIC PLACEHOLDER --- */
        function initGeneric(name) {
            titleDisplay.textContent = name.toUpperCase();
            genericUI.style.display = 'block';
            genericUI.innerHTML = `<p style="padding:20px;">The game <strong>${name}</strong> is coming soon!</p>`;
        }

        /* --- TECH SPEEDOMETER LOGIC --- */
        function updateMeter(name, score, btn) {
            // Update Active Button
            document.querySelectorAll('.tech-grid .tech-btn').forEach(b => b.classList.remove('active'));
            if(btn) btn.classList.add('active');

            // Update Text
            document.getElementById('tech-name').textContent = name;
            
            let levelText = "Rookie";
            let color = "#888"; // Rookie Color

            if (score >= 30 && score < 70) {
                levelText = "Skilled";
                color = accentColor(); // Skilled Color (Theme Yellow)
            } else if (score >= 70) {
                levelText = "Expert";
                color = "#4CAF50"; // Expert Color (Green)
            }
            
            const levelEl = document.getElementById('tech-level');
            levelEl.textContent = levelText;
            levelEl.style.color = color;

            // Animate Number
            document.getElementById('score-num').textContent = score + "%";
            document.getElementById('score-num').style.color = color;

            // Animate Gauge Path (Stroke Dashoffset)
            // Path length for half circle (r=80) is approx ~251px in this viewBox scale
            // But strict SVG math: Circumference C = 2 * pi * r. Arc is half. 
            // In CSS I set dasharray to 471 (which is full circle roughly for visual hack).
            // Let's use simple percentage mapping.
            
            const maxOffset = 471; // Matches CSS stroke-dasharray
            // Since it is a half circle gauge visually, we map 0-100 to the visible arc.
            // But we are using a full dasharray hack to control fill direction.
            // 0% score = 471 offset (Empty)
            // 100% score = 235 offset (Half filled - covers the arc)
            
            const range = 471 - 220; // The visible range length
            const offset = 471 - (score / 100 * range);
            
            const path = document.getElementById('gauge-path');
            path.style.strokeDashoffset = offset;
            path.style.stroke = color;

            // Animate Needle Rotation
            // 0% = -90deg, 100% = 90deg. Total 180deg range.
            const deg = (score / 100 * 180) - 90;
            document.getElementById('gauge-needle').style.transform = `rotate(${deg}deg)`;
        }

        // Initialize with React
        window.addEventListener('load', () => {
           updateMeter('React.js', 85, document.querySelector('.tech-grid .tech-btn')); 
        });

        /* --- AUTO-CYCLE TECH STACK --- */
        let techIndex = 0;
        let techInterval = null;
        const techButtons = document.querySelectorAll('.tech-grid .tech-btn');
        const techGrid = document.querySelector('.tech-grid');

        function startTechCycle() {
            // Clear any existing interval to prevent duplicates
            if (techInterval) clearInterval(techInterval);
            
            techInterval = setInterval(() => {
                // Move to next index, loop back to 0 if at the end
                techIndex = (techIndex + 1) % techButtons.length;
                
                // Simulate a click on the next button
                // This triggers the existing updateMeter() function
                techButtons[techIndex].click(); 
            }, 1200); // Change speed here (2500ms = 2.5 seconds)
        }

        function stopTechCycle() {
            clearInterval(techInterval);
        }

        // Initialize on Load
        window.addEventListener('load', () => {
            // Start with the first one active
            if(techButtons.length > 0) {
                updateMeter('React.js', 85, techButtons[0]);
                startTechCycle();
            }
        });

        // Interaction Logic: Pause on hover, Resume on leave
        if (techGrid) {
            techGrid.addEventListener('mouseenter', stopTechCycle);

            // Hovering a tech shows its level on the meter (previously only the
            // auto-cycled tech was shown, so the hovered one never appeared)
            techButtons.forEach(btn => {
                btn.addEventListener('mouseenter', () => {
                    if (!btn.classList.contains('active')) btn.click();
                });
            });
            
            techGrid.addEventListener('mouseleave', () => {
                // When resuming, ensure we pick up from the currently active button
                // (in case the user clicked something else while paused)
                const currentActive = document.querySelector('.tech-grid .tech-btn.active');
                if (currentActive) {
                    // Convert NodeList to Array to find index
                    techIndex = Array.from(techButtons).indexOf(currentActive);
                }
                startTechCycle();
            });
        }
/* =========================================
   EXPERIENCE: CURVED TIMELINE
   Draws a smooth S-curve sized to the container, pins each entry to a
   point along it (data-at = fraction of the path length) and grows the
   glowing line as the section scrolls into view.
   ========================================= */
(() => {
    const el = document.getElementById('exp-curve');
    if (!el) return;
    const svg = el.querySelector('.exp-svg');
    const track = el.querySelector('.exp-track');
    const line = el.querySelector('.exp-line');
    const nodes = Array.from(el.querySelectorAll('.exp-node'));
    const mobile = window.matchMedia('(max-width: 900px)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let length = 0;
    let ticking = false;

    function layout() {
        if (mobile.matches) {
            el.classList.remove('exp-animate');
            nodes.forEach(n => n.classList.add('is-active'));
            return;
        }
        const W = el.clientWidth, H = el.clientHeight;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        const d = [
            `M ${W * 0.04} ${H * 0.36}`,
            `C ${W * 0.35} ${H * 0.37}, ${W * 0.66} ${H * 0.39}, ${W * 0.85} ${H * 0.47}`,
            `C ${W * 1.0} ${H * 0.53}, ${W * 1.0} ${H * 0.75}, ${W * 0.87} ${H * 0.81}`,
            `C ${W * 0.73} ${H * 0.88}, ${W * 0.55} ${H * 0.93}, ${W * 0.34} ${H * 0.98}`
        ].join(' ');
        track.setAttribute('d', d);
        line.setAttribute('d', d);
        length = line.getTotalLength();
        line.style.strokeDasharray = `${length}`;
        el.style.setProperty('--cw', `${Math.min(380, W * 0.42)}px`);
        nodes.forEach(n => {
            const p = line.getPointAtLength(length * parseFloat(n.dataset.at));
            n.style.left = `${p.x}px`;
            n.style.top = `${p.y}px`;
        });
        el.classList.toggle('exp-animate', !reduceMotion.matches);
        update();
    }

    function update() {
        ticking = false;
        if (mobile.matches) return;
        let progress = 1;
        if (!reduceMotion.matches) {
            const r = el.getBoundingClientRect();
            // starts drawing when the top of the curve passes 80% of the viewport
            progress = Math.min(1, Math.max(0, (window.innerHeight * 0.8 - r.top) / (r.height * 0.85)));
        }
        line.style.strokeDashoffset = `${length * (1 - progress)}`;
        nodes.forEach(n => n.classList.toggle('is-active', progress >= parseFloat(n.dataset.at)));
    }

    window.addEventListener('scroll', () => {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });

    let resizeTimer = null;
    window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(layout, 150); });
    mobile.addEventListener?.('change', layout);
    reduceMotion.addEventListener?.('change', layout);
    layout();
})();

/* Experience: status badges (Ongoing / Completed / Upcoming) from each entry's dates */
(() => {
    const now = new Date();
    document.querySelectorAll('.exp-node[data-start]').forEach(node => {
        const start = new Date(node.dataset.start), end = new Date(node.dataset.end);
        const badge = node.querySelector('.xp-status');
        if (!badge) return;
        const resume = node.dataset.resume ? new Date(node.dataset.resume) : null;
        if (now >= start && now <= end) { badge.textContent = 'Ongoing'; badge.classList.add('is-live'); }
        else if (resume && now > end && now < resume) {
            badge.textContent = 'Resuming ' + resume.toLocaleString('en-US', { month: 'short', year: 'numeric' });
        } else if (resume && now >= resume) { badge.textContent = 'Ongoing'; badge.classList.add('is-live'); }
        else badge.textContent = now > end ? 'Completed' : 'Upcoming';
    });
})();

/* =========================================
   EDUCATION: INTERACTIVE CONSOLE
   Types a short "boot" log the first time the section is seen, then
   accepts commands (help, btech, mtech, progress, courses, ...).
   ========================================= */
(() => {
    const root = document.getElementById('edu-term');
    const log = document.getElementById('edu-console-log');
    const form = document.getElementById('edu-console-form');
    const input = document.getElementById('edu-console-cmd');
    const status = document.getElementById('edu-console-status');
    if (!root || !log || !form || !input) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = Array.from(root.querySelectorAll('.edu-card'));
    // Degree cards: state label + progress bar from each card's own dates
    cards.forEach(card => {
        const st = new Date(card.dataset.start), en = new Date(card.dataset.end), now = new Date();
        const pct = Math.max(0, Math.min(1, (now - st) / (en - st)));
        const label = card.querySelector('.edu-state');
        card.querySelector('.edu-bar-fill').style.width = `${Math.round(pct * 100)}%`;
        if (now < st) { label.textContent = 'Upcoming'; }
        else if (now > en) { label.textContent = card.dataset.done || 'Completed'; label.classList.add('is-done'); }
        else { label.textContent = 'In progress'; label.classList.add('is-live'); }
    });
    const START = new Date(2023, 7, 1);      // Aug 2023
    const END = new Date(2028, 5, 30);       // Jun 2028
    const history = [];
    let histIdx = -1;
    let busy = false;
    let queue = Promise.resolve();          // commands run one after another, never interleaved
    const enqueue = task => (queue = queue.then(task).catch(() => {}));

    const sleep = ms => new Promise(r => setTimeout(r, reduceMotion ? 0 : ms));

    function setStatus(text, kind) {
        status.textContent = text;
        status.className = 'edu-console-status' + (kind ? ' is-' + kind : '');
    }

    function line(text, cls = '') {
        const el = document.createElement('div');
        el.className = 'ln' + (cls ? ' ' + cls : '');
        el.textContent = text;
        log.appendChild(el);
        log.scrollTop = log.scrollHeight;
        return el;
    }

    async function typeLine(text, cls = '', speed = 22) {
        if (reduceMotion) return line(text, cls);
        const el = line('', cls);
        for (let i = 1; i <= text.length; i++) {
            el.textContent = text.slice(0, i);
            await sleep(speed);
        }
        log.scrollTop = log.scrollHeight;
        return el;
    }

    function progress() {
        const now = new Date();
        const pct = Math.max(0, Math.min(1, (now - START) / (END - START)));
        const year = Math.min(5, Math.max(1, Math.floor((now - START) / (365.25 * 864e5)) + 1));
        const filled = Math.round(pct * 20);
        const bar = '█'.repeat(filled) + '░'.repeat(20 - filled);
        return { pct, year, text: `[${bar}] ${Math.round(pct * 100)}% · Year ${year} of 5` };
    }

    function select(key, scroll = true) {
        const card = cards.find(c => c.dataset.key === key);
        cards.forEach(c => c.classList.toggle('is-selected', c === card));
        if (card && scroll) card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        return card;
    }

    const COURSES = [
        'Compiler Design', 'Computer Networks', 'Pattern Recognition & Machine Learning',
        'Computer Security', 'Object-Oriented Programming', 'Computer Graphics'
    ];

    const commands = {
        help: () => [
            ['Available commands:', 'ln-dim'],
            ['  whoami      who is this'],
            ['  btech       open [01] Bachelor of Technology'],
            ['  mtech       open [02] Master of Technology'],
            ['  progress    how far along the dual degree is'],
            ['  courses     core coursework'],
            ['  projects    jump to my projects'],
            ['  contact     how to reach me'],
            ['  clear       clear the console'],
            ['Tip: ↑ / ↓ cycles through previous commands.', 'ln-dim']
        ],
        whoami: () => [['K Shashank Reddy · CSE Dual Degree student · IIITDM Kancheepuram']],
        btech: () => {
            select('btech');
            return [
                ['[01] B.Tech in Computer Science & Engineering'],
                ['     Years 1-3 coursework · 2023 - 2026 · CGPA 7.52', 'ln-dim'],
                ['✓ record opened', 'ln-ok']
            ];
        },
        mtech: () => {
            select('mtech');
            return [
                ['[02] M.Tech in Computer Science & Engineering'],
                ['     Years 4-5 coursework · 2026 - 2028 · awarded with the B.Tech', 'ln-dim'],
                ['✓ record opened', 'ln-ok']
            ];
        },
        progress: () => {
            const p = progress();
            return [[p.text], [`Expected completion: June 2028`, 'ln-dim']];
        },
        courses: () => COURSES.map((c, i) => [`  ${String(i + 1).padStart(2, '0')}  ${c}`]),
        projects: () => {
            document.getElementById('projects')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
            return [['→ navigating to #projects', 'ln-dim']];
        },
        contact: () => [['mail: harshashank.2005@gmail.com'], ['github: github.com/shashank-legend', 'ln-dim']],
        clear: () => { log.innerHTML = ''; return []; },
        sudo: () => [['Nice try. Permission denied: degree cannot be fast-forwarded.', 'ln-err']],
        ls: () => [['btech.record  mtech.record  courses.txt  progress.log']]
    };
    commands['?'] = commands.help;
    commands.cls = commands.clear;

    async function run(raw) {
        const cmd = raw.trim().toLowerCase();
        if (!cmd) return;
        history.unshift(raw.trim());
        histIdx = -1;
        line(raw.trim(), 'ln-cmd');
        const fn = commands[cmd] || commands[cmd.split(/\s+/)[0]];
        if (!fn) {
            line(`command not found: ${cmd.split(/\s+/)[0]}. Type 'help'.`, 'ln-err');
            return;
        }
        setStatus('running', 'busy');
        for (const [text, cls] of fn()) {
            line(text, cls);
            await sleep(35);
        }
        setStatus('ready', 'ok');
    }

    async function boot() {
        busy = true;
        setStatus('running', 'busy');
        await typeLine('fetch --education shashank', 'ln-cmd', 28);
        await sleep(350);
        line('Progress: ' + progress().text);
        await sleep(250);
        line('✓ Education data rendered successfully. Dual Degree program verified.', 'ln-ok');
        setStatus('ready', 'ok');
        busy = false;
    }

    // Boot once, the first time the console comes into view
    const io = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) { io.disconnect(); enqueue(boot); }
    }, { threshold: 0.4 });
    io.observe(root.querySelector('.edu-console'));

    form.addEventListener('submit', e => {
        e.preventDefault();
        const value = input.value;
        input.value = '';
        enqueue(() => run(value));
    });

    input.addEventListener('keydown', e => {
        if (e.key === 'ArrowUp' && history.length) {
            e.preventDefault();
            histIdx = Math.min(history.length - 1, histIdx + 1);
            input.value = history[histIdx];
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            histIdx = Math.max(-1, histIdx - 1);
            input.value = histIdx === -1 ? '' : history[histIdx];
        }
    });

    // Clicking anywhere in the console focuses the prompt (without jumping the page)
    document.getElementById('edu-console-body').addEventListener('click', () => input.focus({ preventScroll: true }));

    // Selecting a card logs it to the console
    cards.forEach(card => {
        const open = () => {
            select(card.dataset.key, false);
            enqueue(async () => {
                line(`open ${card.dataset.key}`, 'ln-cmd');
                line(`→ ${card.querySelector('.edu-foot').textContent.trim()} · ${card.dataset.label}`, 'ln-dim');
            });
        };
        card.addEventListener('click', open);
        card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
})();


/* =========================================
   MOBILE MENU + KEYBOARD ACCESS FOR HEADER BUTTONS
   ========================================= */
(() => {
    const btn = document.getElementById('menu-toggle');
    const nav = document.getElementById('site-nav');
    if (btn && nav) {
        const setOpen = open => {
            nav.classList.toggle('open', open);
            btn.setAttribute('aria-expanded', open);
            btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            btn.firstElementChild.className = open ? 'fas fa-xmark' : 'fas fa-bars';
        };
        btn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
        nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
        document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
        document.addEventListener('click', e => { if (!nav.contains(e.target) && !btn.contains(e.target)) setOpen(false); });
        window.matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
    }
    // The music and theme toggles are divs: make Enter / Space work like a click
    document.querySelectorAll('.music-toggle, .theme-toggle').forEach(el => {
        el.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
        });
    });
})();


/* Experience flip cards: hover / focus flips on desktop; tap or Enter / Space toggles on touch */
document.querySelectorAll('.exp-card').forEach(card => {
    card.addEventListener('click', e => { if (!e.target.closest('a')) card.classList.toggle('is-flipped'); });
    card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.classList.toggle('is-flipped'); }
        if (e.key === 'Escape') card.classList.remove('is-flipped');
    });
});
