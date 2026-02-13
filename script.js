const questions = [
    {
        question: "When did I propose to you?",
        options: ["March 13", "March 25", "March 23", "March 21"],
        correct: 2,
        wrongSound: "oops.mp3",
        correctSound: "love_theme.mp3"
    },
    {
        question: "What was the first gift I gave you?",
        options: ["Teddy", "Dairy Milk", "Photo wallet card", "Chain"],
        correct: 2,
        wrongSound: "oops2.mp3",
        correctSound: "love_theme1.mp3"
    },
    {
        question: "What do I like the most?",
        options: ["Biriyani", "Mandi", "Shawarma", "All"],
        correct: 3,
        wrongSound: "oops1.mp3",
        correctSound: "love_theme.mp3"
    },
    {
        question: "The Transportation we traveled the most!",
        options: ["Flight", "Train", "Bike", "Auto"],
        correct: 1,
        wrongSound: "oops1.mp3",
        correctSound: "love_theme2.mp3"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

const liveScoreEl = document.getElementById("liveScore");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const progressText = document.getElementById("progressText");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");

function loadQuestion() {
    selectedAnswer = null;
    optionsEl.innerHTML = "";

    const q = questions[currentQuestionIndex];
    questionEl.textContent = q.question;
    progressText.textContent = `Memory ${currentQuestionIndex + 1} of ${questions.length}`;

    q.options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.classList.add("option-btn");
        btn.textContent = option;
        btn.addEventListener("click", () => selectAnswer(btn, index));
        optionsEl.appendChild(btn);
    });
}
function selectAnswer(button, index) {
    if (selectedAnswer !== null) return;
    selectedAnswer = index;
    
    // but we'll keep the logic clean.

    const q = questions[currentQuestionIndex];
    const optionButtons = document.querySelectorAll(".option-btn");
    optionButtons.forEach(btn => btn.disabled = true);

    const audio = new Audio();
    
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top;

    if (index === q.correct) {
        button.classList.add("correct");
        score++;
        liveScoreEl.textContent = score;
        audio.src = q.correctSound;
        showPopUp("❤️", x, y);
    } else {
        button.classList.add("wrong");
        quizBox.classList.add("shake");
        setTimeout(() => quizBox.classList.remove("shake"), 400);
        
        optionButtons[q.correct].classList.add("correct");
        audio.src = q.wrongSound;
        showPopUp("💔", x, y);
    }
    
    audio.play().catch(e => {
        // If audio fails to play (browser restriction), 
        // we should still advance after a delay.
        setTimeout(goToNextQuestion, 1500);
    });

    // AUTO-ADVANCE LOGIC:
    // This waits for the sound to finish, then moves to the next slide
    audio.onended = () => {
        setTimeout(goToNextQuestion, 500); // 0.5s pause after sound ends for smoothness
    };
}

// Created a helper function to handle the transition
function goToNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// Keep your event listener as a backup/manual option

// Helper function to create the pop-up icon
function showPopUp(icon, x, y) {
    const el = document.createElement("div");
    el.classList.add("feedback-icon");
    el.innerHTML = icon;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    document.body.appendChild(el);
    
    // Remove from DOM after animation finishes
    setTimeout(() => el.remove(), 800);
}

function showResult() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
    
    const resultImg = document.getElementById("resultImage");
    let message = "";
    let voiceNote = new Audio(); // Create the audio object

    if (score >= 3) {
        // High Score Logic
        message = "You remember everything! I love you so much! ❤️";
        resultImg.src = "kiss.jpg";
        
        // Play "Success" voice if they got all 4 right
        if (score > 3) {
            voiceNote.src = "perfect_score.mp3"; 
        }
    } else {
        // Low Score Logic (less than 3)
        message = "Oh no! We need to make more memories together! 🥺";
        resultImg.src = "sad.jpg";
        
        // Play "Try Again" voice
        voiceNote.src = "malayalam-sad-love.mp3"; 
    }
    
    // Play whichever audio was set above
    voiceNote.play().catch(e => console.log("Audio playback delayed or blocked"));

    document.getElementById("scoreText").innerHTML = `<strong>${message}</strong><br>Final Love Points: ${score} / ${questions.length}`;
}


// Create background hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    document.getElementById("heart-container").appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 400);

loadQuestion();