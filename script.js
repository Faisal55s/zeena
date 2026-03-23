// ===== Audio Context =====
let audioContext = null;
let isAudioEnabled = false;

function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
    isAudioEnabled = true;
}

// Sound Effects
function playTypingSound() {
    if (!isAudioEnabled || !audioContext) return;
    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.03, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.05);
    } catch (e) {
        console.log('Audio error:', e);
    }
}

function playClickSound() {
    if (!isAudioEnabled || !audioContext) return;
    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = 1200;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
        console.log('Audio error:', e);
    }
}

function playHeartSound() {
    if (!isAudioEnabled || !audioContext) return;
    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = 600;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    } catch (e) {
        console.log('Audio error:', e);
    }
}

// ===== Floating Hearts =====
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const heartCount = 25;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '💖';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 12) + 'px';
        heart.style.opacity = Math.random() * 0.4 + 0.2;
        heart.style.animationDuration = (Math.random() * 15 + 15) + 's, ' + (Math.random() * 4 + 4) + 's';
        heart.style.animationDelay = Math.random() * 10 + 's, 0s';
        container.appendChild(heart);
    }
}

// ===== Cursor Trail =====
function initCursorTrail() {
    const container = document.getElementById('cursorTrail');
    let trail = [];
    let id = 0;
    
    document.addEventListener('mousemove', (e) => {
        const dot = document.createElement('div');
        dot.className = 'trail-dot';
        dot.style.left = e.clientX + 'px';
        dot.style.top = e.clientY + 'px';
        dot.style.width = '12px';
        dot.style.height = '12px';
        container.appendChild(dot);
        
        trail.push(dot);
        
        if (trail.length > 12) {
            const oldDot = trail.shift();
            if (oldDot && oldDot.parentNode) {
                oldDot.parentNode.removeChild(oldDot);
            }
        }
        
        setTimeout(() => {
            if (dot.parentNode) {
                dot.parentNode.removeChild(dot);
            }
            trail = trail.filter(d => d !== dot);
        }, 500);
    });
}

// ===== Particles =====
function createParticles() {
    const container = document.getElementById('particles');
    const colors = ['#ff69b4', '#da70d6', '#9370db', '#87ceeb', '#ffb6c1', '#ff1493'];
    const particleCount = 60;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = (Math.random() * 5 + 1) + 'px';
        particle.style.height = particle.style.width;
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particle.style.boxShadow = `0 0 ${parseInt(particle.style.width) * 3}px ${particle.style.backgroundColor}`;
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 20 + 15) + 's';
        container.appendChild(particle);
    }
}

// ===== Parallax Effect =====
function initParallax() {
    const layer1 = document.querySelector('.layer-1');
    const layer2 = document.querySelector('.layer-2');
    
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX - window.innerWidth / 2) * 0.03;
        const y = (e.clientY - window.innerHeight / 2) * 0.03;
        
        if (layer1) {
            layer1.style.transform = `translate(${x}px, ${y}px)`;
        }
        if (layer2) {
            layer2.style.transform = `translate(${-x}px, ${-y}px)`;
        }
    });
}

// ===== Intro Typing Animation =====
const introLines = ['في رسالة إلك…', 'مش لأي حدا…', 'بس لزينة 💖'];

function typeIntro() {
    let lineIndex = 0;
    let charIndex = 0;
    
    function typeChar() {
        if (lineIndex >= introLines.length) {
            setTimeout(showLightBurst, 800);
            return;
        }
        
        const line = document.getElementById('line' + (lineIndex + 1));
        const currentText = introLines[lineIndex];
        
        if (charIndex < currentText.length) {
            line.textContent += currentText[charIndex];
            playTypingSound();
            charIndex++;
            setTimeout(typeChar, 70);
        } else {
            line.classList.add('typing-done');
            lineIndex++;
            charIndex = 0;
            setTimeout(typeChar, 700);
        }
    }
    
    setTimeout(typeChar, 600);
}

function showLightBurst() {
    const burst = document.getElementById('lightBurst');
    burst.classList.add('active');
    
    setTimeout(() => {
        document.getElementById('introSection').classList.add('hidden');
        document.getElementById('heroSection').classList.remove('hidden');
    }, 1500);
}

// ===== Story Mode =====
const questions = [
    {
        id: 1,
        text: 'جاهزة؟ 😏',
        options: [
            { text: 'اه', emoji: '😍' },
            { text: 'خليني أفكر', emoji: '😂' }
        ]
    },
    {
        id: 2,
        text: 'بتحبيني؟ 🥺',
        options: [
            { text: 'اكيد', emoji: '❤️' },
            { text: 'غصب عني', emoji: '😂' }
        ]
    },
    {
        id: 3,
        text: 'أنا شو بالنسبة الك؟',
        options: [
            { text: 'كل اشي', emoji: '💖' },
            { text: 'حياتي', emoji: '😭❤️' }
        ]
    },
    {
        id: 4,
        text: 'لو اختفيت يوم؟',
        options: [
            { text: 'بجن', emoji: '😭' },
            { text: 'بدور عليك', emoji: '😡❤️' }
        ]
    }
];

let currentQuestion = 0;

function startStory() {
    initAudio();
    playClickSound();
    document.getElementById('heroSection').classList.add('hidden');
    document.getElementById('storySection').classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestion];
    const card = document.getElementById('questionCard');
    
    // Reset animation
    card.classList.remove('exit');
    card.style.animation = 'none';
    card.offsetHeight; // Trigger reflow
    card.style.animation = 'cardEnter 0.5s ease-out';
    
    document.getElementById('questionText').textContent = question.text;
    
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option.text + ' ' + option.emoji;
        btn.onclick = (e) => handleAnswer(e);
        optionsContainer.appendChild(btn);
    });
    
    updateProgressDots();
}

function handleAnswer(e) {
    playHeartSound();
    createHeartExplosion(e.clientX, e.clientY);
    
    const card = document.getElementById('questionCard');
    card.classList.add('exit');
    
    setTimeout(() => {
        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            showQuestion();
        } else {
            showFinalScene();
        }
    }, 400);
}

function updateProgressDots() {
    const container = document.getElementById('progressDots');
    container.innerHTML = '';
    
    for (let i = 0; i < questions.length; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot' + (i <= currentQuestion ? ' active' : '');
        container.appendChild(dot);
    }
}

function createHeartExplosion(x, y) {
    const container = document.getElementById('heartExplosion');
    
    for (let i = 0; i < 16; i++) {
        const heart = document.createElement('div');
        heart.className = 'explosion-heart';
        heart.textContent = '💖';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        
        const angle = (i / 16) * Math.PI * 2;
        const distance = 200;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        heart.style.setProperty('--tx', tx + 'px');
        heart.style.setProperty('--ty', ty + 'px');
        heart.style.animation = 'none';
        heart.offsetHeight;
        heart.animate([
            { transform: 'translate(-50%, -50%) scale(0) rotate(0deg)', opacity: 1 },
            { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(1.8) rotate(180deg)`, opacity: 1 },
            { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0) rotate(360deg)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });
        
        container.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 1000);
    }
}

// ===== Final Scene =====
function showFinalScene() {
    document.getElementById('storySection').classList.add('hidden');
    document.getElementById('finalSection').classList.remove('hidden');
    
    // Start YouTube video
    const player = document.getElementById('youtubePlayer');
    player.src = 'https://www.youtube.com/embed/fGFB29lQ-Vs?autoplay=1&mute=0&loop=1&playlist=fGFB29lQ-Vs';
}

// ===== Restart =====
function restart() {
    playClickSound();
    
    // Reset all sections
    document.getElementById('finalSection').classList.add('hidden');
    document.getElementById('introSection').classList.remove('hidden');
    
    // Reset intro
    document.getElementById('line1').textContent = '';
    document.getElementById('line2').textContent = '';
    document.getElementById('line3').textContent = '';
    document.getElementById('lightBurst').classList.remove('active');
    
    // Reset story
    currentQuestion = 0;
    
    // Stop YouTube
    document.getElementById('youtubePlayer').src = '';
    
    // Restart typing
    typeIntro();
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    initCursorTrail();
    createParticles();
    initParallax();
    typeIntro();
});

// Handle visibility change (pause/resume animations)
document.addEventListener('visibilitychange', () => {
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach(heart => {
        heart.style.animationPlayState = document.hidden ? 'paused' : 'running';
    });
});
