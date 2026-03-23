<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>زينة 💖</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- Floating Hearts Background -->
    <div class="floating-hearts" id="floatingHearts"></div>

    <!-- Cursor Trail -->
    <div class="cursor-trail" id="cursorTrail"></div>

    <!-- Section 1: Intro -->
    <section class="intro-section" id="introSection">
        <div class="intro-content">
            <p class="type-line" id="line1"></p>
            <p class="type-line" id="line2"></p>
            <p class="type-line pink" id="line3"></p>
        </div>
        <div class="light-burst" id="lightBurst"></div>
    </section>

    <!-- Section 2: Hero -->
    <section class="hero-section hidden" id="heroSection">
        <div class="particles" id="particles"></div>
        <div class="parallax-layer layer-1"></div>
        <div class="parallax-layer layer-2"></div>
        
        <div class="hero-content">
            <h1 class="hero-title">زينة 💖</h1>
            <p class="hero-text">
                زينة…<br>
                انتي مش صدفة بحياتي،<br>
                انتي الاشي الوحيد يلي حسيت معه إنو كل اشي صار أوضح 💖<br>
                يمكن ما بعرف أحكي دايماً…<br>
                بس بحس فيكي أكتر من كل الحكي 🥺❤️
            </p>
            <button class="start-btn" onclick="startStory()">
                <span>ابدئي التجربة 😏</span>
                <div class="btn-shimmer"></div>
            </button>
        </div>
    </section>

    <!-- Section 3: Story Mode -->
    <section class="story-section hidden" id="storySection">
        <div class="question-card" id="questionCard">
            <h2 class="question-text" id="questionText"></h2>
            <div class="options" id="options"></div>
        </div>
        <div class="progress-dots" id="progressDots"></div>
    </section>

    <!-- Section 4: Final Scene -->
    <section class="final-section hidden" id="finalSection">
        <div class="final-glow"></div>
        
        <div class="final-content">
            <p class="final-line" id="finalLine1">زينة…</p>
            <p class="final-line" id="finalLine2">يمكن ما أكون مثالي…</p>
            <p class="final-line" id="finalLine3">بس بحبك بطريقة</p>
            <p class="final-line gradient" id="finalLine4">تخلي كل اشي فيكي يضحك 💖</p>
        </div>

        <!-- YouTube Player -->
        <div class="youtube-container" id="youtubeContainer">
            <iframe 
                id="youtubePlayer"
                width="300" 
                height="170" 
                src="" 
                title="Romantic Song"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
            </iframe>
            <p class="song-title">🎵 عمرو دياب - أماكن السهر 🎵</p>
        </div>

        <button class="restart-btn" id="restartBtn" onclick="restart()">
            ارجعي عيديها كح 😂
        </button>
    </section>

    <!-- Heart Explosion Container -->
    <div class="heart-explosion" id="heartExplosion"></div>

    <script src="script.js"></script>
</body>
</html>
