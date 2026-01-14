// State Management
const state = {
    currentScene: 1,
    score: 0,
    targetName: "Selin",
    compensationChoice: null,
    note: "",
};

// DOM Elements
const elements = {
    scenes: document.querySelectorAll('.scene'),
    dots: document.querySelectorAll('.dot'),
    scoreDisplay: document.getElementById('score-display'),
    progressContainer: document.querySelector('.progress-container'),
    targetNames: document.querySelectorAll('.target-name'),
};

/**
 * Initialization
 */
function init() {
    // 1. Get Name from URL Params
    const params = new URLSearchParams(window.location.search);
    if (params.has('name')) {
        state.targetName = params.get('name');
    }

    // 2. Update all name placeholders
    elements.targetNames.forEach(el => el.textContent = state.targetName);

    // 3. Initialize Listeners
    initScene1();
    initScene2();
    initScene3();
    initScene4();
    initScene5();

    // 4. Initial Render
    renderScene(1);
    updateScore(0);
}

/**
 * Core Logic: Render Scene
 */
function renderScene(sceneId) {
    // Hide all scenes
    elements.scenes.forEach(scene => {
        scene.classList.add('hidden');
        scene.classList.remove('active', 'fade-in');
    });

    // Show current scene
    const currentSceneEl = document.getElementById(`scene-${sceneId}`);
    if (currentSceneEl) {
        currentSceneEl.classList.remove('hidden');
        currentSceneEl.classList.add('active', 'fade-in');
    }

    // Update Dots
    elements.dots.forEach(dot => {
        const step = parseInt(dot.dataset.step);
        dot.classList.toggle('active', step <= sceneId);
    });

    state.currentScene = sceneId;
}

function updateScore(points) {
    state.score = points;

    // Animate counter
    const display = elements.scoreDisplay;
    const start = parseInt(display.textContent);
    const end = state.score;

    if (start === end) return;

    const duration = 500;
    const startTime = performance.now();

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const current = Math.floor(start + (end - start) * progress);
        display.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
}

function nextScene(pointsToAdd) {
    const newScore = state.score + pointsToAdd;
    updateScore(newScore);

    setTimeout(() => {
        renderScene(state.currentScene + 1);
    }, 600);
}

/**
 * Scene 1: Kaza Raporu
 */
function initScene1() {
    const btn = document.getElementById('btn-approve-report');
    const stamp = document.getElementById('stamp');

    btn.addEventListener('click', () => {
        btn.disabled = true;
        stamp.classList.remove('hidden');
        stamp.classList.add('stamped');

        setTimeout(() => {
            nextScene(20);
        }, 1200);
    });
}

/**
 * Scene 2: Kasıt Testi
 */
function initScene2() {
    const slider = document.getElementById('intent-slider');
    const label = document.getElementById('intent-value');
    const msg = document.getElementById('intent-msg');
    const btn = document.getElementById('btn-scene-2-continue');

    let hasInteracted = false;

    slider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        label.textContent = `%${val}`;

        if (val > 0) {
            msg.textContent = "⚠️ Kasıt tespit ediliyor...";
            msg.style.color = "#ffa502";
        } else {
            msg.textContent = "✅ Sonuç: Kasıt bulunamadı (0%)";
            msg.style.color = "#2ed573";
        }
    });

    slider.addEventListener('change', (e) => {
        const val = parseInt(e.target.value);
        if (val > 0) {
            // Snap back animation
            let current = val;
            function snapBack() {
                current *= 0.8; // Decay
                if (current < 0.5) current = 0;

                slider.value = current;
                label.textContent = `%${Math.round(current)}`;

                if (current > 0) {
                    requestAnimationFrame(snapBack);
                } else {
                    msg.textContent = "✅ Sonuç: Kasıt bulunamadı (0%)";
                    msg.style.color = "#2ed573";
                }
            }
            requestAnimationFrame(snapBack);
        }

        if (!hasInteracted) {
            hasInteracted = true;
            btn.classList.remove('hidden');
            btn.classList.add('fade-in');
        }
    });

    btn.addEventListener('click', () => {
        nextScene(20);
    });
}

/**
 * Scene 3: Cümle Tamamlama
 */
function initScene3() {
    const blanks = [document.getElementById('blank-1'), document.getElementById('blank-2')];
    const chips = document.querySelectorAll('.chip');
    const feedback = document.getElementById('puzzle-feedback');

    let filledCount = 0;
    const correctAnswers = ["seviyorum", "lütfen"];

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            if (filledCount >= 2) return; // Reset needed if want to retry? Actually let's just reset logic if wrong.

            const word = chip.dataset.word;
            chip.classList.add('selected');
            chip.style.pointerEvents = 'none'; // Disable click

            blanks[filledCount].textContent = word;
            blanks[filledCount].dataset.word = word; // Store for validation
            filledCount++;

            if (filledCount === 2) {
                checkAnswers();
            }
        });
    });

    function checkAnswers() {
        const ans1 = blanks[0].dataset.word;
        const ans2 = blanks[1].dataset.word;

        // Simple check: Check if they contain the correct words in any order, OR specific order?
        // Proposal said: "seviyorum" + "lütfen". Let's assume order matters for grammar?
        // "Seni çok seviyorum ve lütfen barışalım" sounds best. 
        // "Seni çok lütfen ve seviyorum barışalım" is weird.
        // Let's accept specific order: 1=seviyorum, 2=lütfen

        if (ans1 === "seviyorum" && ans2 === "lütfen") {
            feedback.textContent = "Tam oldu 🥹";
            feedback.style.color = "#2ed573";
            setTimeout(() => nextScene(20), 1000);
        } else {
            feedback.textContent = "Hmm… olmadı gibi 🙈";
            feedback.style.color = "#ff4757";

            // Shake effect
            const card = document.querySelector('#scene-3 .card');
            card.classList.add('shake');
            setTimeout(() => card.classList.remove('shake'), 500);

            // Reset
            setTimeout(() => {
                filledCount = 0;
                blanks.forEach(b => {
                    b.textContent = "___";
                    delete b.dataset.word;
                });
                chips.forEach(c => {
                    c.classList.remove('selected');
                    c.style.pointerEvents = 'auto';
                });
                feedback.textContent = "";
            }, 1500);
        }
    }
}

/**
 * Scene 4: Telafi Menüsü
 */
function initScene4() {
    const items = document.querySelectorAll('.menu-item');
    const noteArea = document.getElementById('note-area');
    const noteInput = document.getElementById('compensation-note');
    const btn = document.getElementById('btn-scene-4-continue');

    items.forEach(item => {
        item.addEventListener('click', () => {
            // Deselect others
            items.forEach(i => i.classList.remove('active'));
            // Select current
            item.classList.add('active');

            // Show note area
            noteArea.classList.remove('hidden');
            noteArea.classList.add('fade-in');

            // Set state
            state.compensationChoice = item.querySelector('.text').textContent;

            // Enable button
            btn.disabled = false;
        });
    });

    noteInput.addEventListener('input', (e) => {
        state.note = e.target.value;
    });

    btn.addEventListener('click', () => {
        // Fill final card data
        document.getElementById('final-choice').textContent = state.compensationChoice;
        if (state.note) {
            document.getElementById('final-note').textContent = `Not: "${state.note}"`;
        } else {
            document.getElementById('final-note').style.display = 'none';
        }

        nextScene(20);
    });
}

/**
 * Scene 5: Final
 */
function initScene5() {
    const btnPeace = document.getElementById('btn-peace');
    const prePeaceDiv = document.getElementById('pre-peace');
    const finalCard = document.getElementById('final-card');

    const btnAccept = document.getElementById('btn-accept');
    const btnNaz = document.getElementById('btn-naz');
    const thankYouScreen = document.getElementById('thank-you-screen');

    btnPeace.addEventListener('click', () => {
        // Confetti!
        if (typeof Confetti !== 'undefined') Confetti.start();

        prePeaceDiv.classList.add('hidden');
        finalCard.classList.remove('hidden');
        finalCard.classList.add('fade-in');
    });

    btnAccept.addEventListener('click', () => {
        thankYouScreen.classList.remove('hidden');
        updateScore(100);
    });

    btnNaz.addEventListener('click', () => {
        alert("Naz kontenjanı: sınırsız ✅ (Ama yine de basabilirsin)");
        // No logic change, just playful interaction
    });
}

// Start App
document.addEventListener('DOMContentLoaded', init);
