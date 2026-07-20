// Global Theme & Magic Cursor Service
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize custom Snitch Cursor
    initSnitchCursor();

    // 2. Load House Dynamic Themes
    applyHouseTheme();
});

// Setup dynamic golden snitch cursor with wing-flapping SMIL animation
function initSnitchCursor() {
    // If on mystery page, disable the Snitch cursor drawing and keep cursor hidden
    if (window.location.pathname.includes('mystery.html')) {
        const cursorStyle = document.createElement('style');
        cursorStyle.innerHTML = `
            body, html, a, button, input, select, textarea {
                cursor: none !important;
            }
        `;
        document.head.appendChild(cursorStyle);
        return;
    }

    // Add global style to hide browser default cursor
    const cursorStyle = document.createElement('style');
    cursorStyle.innerHTML = `
        body, html, a, button, input, select, textarea {
            cursor: none !important;
        }
        #magic-snitch-cursor {
            position: fixed;
            top: 0;
            left: 0;
            width: 64px;
            height: 64px;
            pointer-events: none;
            z-index: 999999;
            will-change: transform;
            transform: translate3d(-32px, -32px, 0);
        }
        .wing {
            transform-origin: center;
        }
    `;
    document.head.appendChild(cursorStyle);

    // Create cursor container
    const snitch = document.createElement('div');
    snitch.id = 'magic-snitch-cursor';
    snitch.innerHTML = `
        <svg width="64" height="64" viewBox="0 0 64 64">
            <defs>
                <radialGradient id="snitchGold" cx="40%" cy="40%" r="60%">
                    <stop offset="0%" stop-color="#fff9bd" />
                    <stop offset="60%" stop-color="#ffd700" />
                    <stop offset="100%" stop-color="#9a7600" />
                </radialGradient>
            </defs>
            <!-- Left Wing -->
            <path class="wing left" d="M 28 28 C 10 10, 5 30, 26 30" fill="#f0f3f5" fill-opacity="0.85" stroke="#ffffff" stroke-width="0.5">
                <animateTransform 
                    attributeName="transform" 
                    type="rotate" 
                    values="0 28 30; -50 28 30; 0 28 30" 
                    dur="0.12s" 
                    repeatCount="indefinite" />
            </path>
            <!-- Right Wing -->
            <path class="wing right" d="M 36 28 C 54 10, 59 30, 38 30" fill="#f0f3f5" fill-opacity="0.85" stroke="#ffffff" stroke-width="0.5">
                <animateTransform 
                    attributeName="transform" 
                    type="rotate" 
                    values="0 36 30; 50 36 30; 0 36 30" 
                    dur="0.12s" 
                    repeatCount="indefinite" />
            </path>
            <!-- Golden Core -->
            <circle cx="32" cy="30" r="7" fill="url(#snitchGold)" filter="drop-shadow(0 0 6px rgba(255, 215, 0, 0.9))" stroke="#b8860b" stroke-width="0.5" />
        </svg>
    `;
    document.body.appendChild(snitch);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let snitchX = mouseX;
    let snitchY = mouseY;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animate with requestAnimationFrame for smooth physical wing-drift
    function renderSnitch() {
        const ease = 0.16; // soft trailing physics
        snitchX += (mouseX - snitchX) * ease;
        snitchY += (mouseY - snitchY) * ease;
        
        snitch.style.transform = `translate3d(${snitchX - 32}px, ${snitchY - 32}px, 0)`;
        requestAnimationFrame(renderSnitch);
    }
    renderSnitch();
}

// Inject custom properties matching Hogwarts houses
function applyHouseTheme() {
    // Read user from session
    const userStr = localStorage.getItem('currentUser');
    if (!userStr) return; // fallback to index.html variables if guest

    try {
        const user = JSON.parse(userStr);
        const house = (user.house || 'gryffindor').toLowerCase();
        let cssVars = '';

        switch (house) {
            case 'gryffindor':
                cssVars = `
                    :root {
                        --gold: #FFD700;
                        --purple: #8A1C14;
                        --deep-blue: #1c0505;
                        --twilight: #4A1212;
                        --house-glow: rgba(255, 215, 0, 0.5);
                    }
                `;
                break;
            case 'slytherin':
                cssVars = `
                    :root {
                        --gold: #C0C0C0;
                        --purple: #1A472A;
                        --deep-blue: #021207;
                        --twilight: #0d2e17;
                        --house-glow: rgba(192, 192, 192, 0.5);
                    }
                `;
                break;
            case 'ravenclaw':
                cssVars = `
                    :root {
                        --gold: #CD7F32;
                        --purple: #0E1A40;
                        --deep-blue: #020714;
                        --twilight: #0d1e3f;
                        --house-glow: rgba(205, 127, 50, 0.5);
                    }
                `;
                break;
            case 'hufflepuff':
                cssVars = `
                    :root {
                        --gold: #ECB939;
                        --purple: #372E29;
                        --deep-blue: #0f0d0b;
                        --twilight: #2d2621;
                        --house-glow: rgba(236, 185, 57, 0.5);
                    }
                `;
                break;
        }

        const styleElement = document.createElement('style');
        styleElement.id = 'hogwarts-house-stylesheet';
        styleElement.innerHTML = cssVars;
        document.head.appendChild(styleElement);

        // Also dynamically apply house colors to body if needed
        document.body.classList.add(`house-${house}`);
    } catch(e) {
        console.error("Failed to parse house details for theme:", e);
    }
}
