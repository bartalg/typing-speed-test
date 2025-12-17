const words = [
     "mode", "negotiation", "girlfriend", "theory", "employment", "bedroom", "atmosphere", "orange", "meat", "news",
     "significance", "relation", "student", "proposal", "definition", "dad", "percentage", "church", "employer",
     "contribution", "presentation", "town", "technology", "judgement", "penalty", "entertainment", "child", "cabinet",
     "management", "series", "education", "drawing", "engineering", "soup", "communication", "mom", "painting",
     "pollution", "improvement", "tale", "policy", "initiative", "contract", "audience", "satisfaction", "courage",
     "measurement", "ladder", "software", "power", "flight", "oven", "recipe", "outcome", "affair", "map", "examination",
     "lab", "beer", "description", "length", "intention", "fortune", "height", "medicine", "activity", "politics",
     "property", "reaction", "history", "desk", "climate", "shirt", "art", "device", "confusion", "nature", "union",
     "supermarket", "aspect", "transportation", "growth", "month", "tension", "presence", "love", "reputation", "information",
     "reception", "grocery", "hatch", "icicle", "jazz", "latch", "nail", "quiz", "sail", "tide", "vowed", "wool", "zone",
     "awe", "belt", "charm", "dome", "elixir", "fawn", "gala", "hop", "inc", "june", "knot", "lump", "moon", "noon", "opal",
     "quiver", "ride", "stare", "twin", "unit", "vase", "wax", "yolk", "zoom", "arrow", "brick", "cloud", "dune", "eagle",
     "frost", "grip", "haze", "ignite", "jacket", "lure", "mesh", "nest", "ogre", "puff", "quilt", "rave", "swoop", "track",
     "view", "windy", "yell", "zen", "bolt", "clip", "deep", "echo", "flare", "gaze", "heron", "iris", "jolt", "key", "lily",
     "mint", "nook", "olive", "plow", "quill", "rust", "sage", "tick", "uniform", "vibe", "whip", "yarn", "zoomed", "art",
     "blow", "core", "dove", "foam", "gloom", "hand", "ice", "joke", "knee", "loaf", "melt", "note", "open", "pale", "roar",
     "slug", "tear", "urge", "blank", "wait", "yawn", "zinc", "king", "society", "finding", "writing", "departure", "sister",
     "chocolate", "map", "product", "conversation", "importance", "sir", "birthday", "manufacturer", "song", "clothes",
     "expression", "book", "pastor", "bible"
]

const textContainer = document.getElementById('text-container');
const timerElement = document.getElementById('timer');
const tryAgainButton = document.getElementById('try-again');
const finalScoreElement = document.getElementById('final-score');

let totalTyped = '';
let currentCharIndex = 0;
let errors = 0;
let longText = generateLongText();
let timeLeft = 60; // seconds
let timerInterval;
let typingStarted = false;

// Shuffle the words array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Combine shuffled words into one long string with spaces
function generateLongText() {
    const shuffledWords = shuffleArray([...words]);
    return shuffledWords.join(' ');
}

// Start the countdown timer
function startTimer() {
    if (!typingStarted) {
        typingStarted = true;
        timerInterval = setInterval(() => {
            timeLeft--;
            timerElement.textContent = `Time Left: ${timeLeft} seconds`;
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                endTest();
            }
        }, 1000); // Decrease time every second - 1000 milliseconds
    }
}

// End the typing test and display final score
function endTest() {
    timerElement.textContent = 'Time is up!';
    finalScoreElement.textContent = `Final WPM: ${calculateWPM()}`;
    textContainer.style.display = 'none';
    tryAgainButton.style.display = 'block';
}

// Calculate Words Per Minute with error adjustment
function calculateWPM() {
    const wordsTyped = totalTyped.trim().split(/\s+/).length; // Array of words instead of one string
    const baseWPM = Math.round((wordsTyped / 60) * 60); // Since the test is 6 seconds
    const adjustedWPM = Math.max(baseWPM - errors, 0); // Subtract errors from WPM, minimum 0
    return adjustedWPM;
}

// Handle typing over the displayed text and scrolling
document.addEventListener('keydown', (e) => {
    startTimer();

    if (e.key === 'Backspace') {
        if (totalTyped.length > 0) {
            currentCharIndex = Math.max(currentCharIndex - 1, 0);
            totalTyped = totalTyped.slice(0, -1); // Go back one character
        }
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) { // Only process character keys
        totalTyped += e.key;
        currentCharIndex++;
    }

    const textArray = longText.split('');
    textContainer.innerText = ''; // Clear current content

    errors = 0;

    for (let i = 0; i < textArray.length; i++) {
        const span = document.createElement('span');

        if (i < totalTyped.length) {
            if (totalTyped[i] === textArray[i]) {
                span.classList.add('correct');
            } else {
                span.classList.add('error');
                errors++;
            }
        }

        span.textContent = textArray[i];
        textContainer.appendChild(span);
    }

    // Scroll the container only after 20 characters
    if (totalTyped.length > 20) {
        const scrollAmount = (totalTyped.length - 20) * 14; //Average character width is 14px
        textContainer.scrollLeft = scrollAmount;
    }
});

// Reset the test
function resetTest() {
    clearInterval(timerInterval);
    timeLeft = 60;
    timerElement.textContent = `Time Left: ${timeLeft} seconds`;
    finalScoreElement.textContent = '';
    textContainer.style.display = 'block';
    tryAgainButton.style.display = 'none';
    totalTyped = '';
    typingStarted = false;
    currentCharIndex = 0;
    errors = 0;
    textContainer.scrollLeft = 0;
    longText = generateLongText();
    init();
}

// Initialize the test
function init() {
    if (isMobileDevice()) {
        showMobileMessage();
    } else {
        textContainer.innerText = longText; // innerText is the same as textContent
        timerElement.textContent = `Time Left: ${timeLeft} seconds`;
    }
}

// Try Again button event listener
tryAgainButton.addEventListener('click', resetTest);

// Detect if the device is mobile
function isMobileDevice() {
    return /Mobi|Android/i.test(navigator.userAgent) || window.innerWidth <= 800;
}

// Show message for mobile users
function showMobileMessage() {
    textContainer.textContent = 'This typing test is designed for desktop use only';
}

// Startup
init();
