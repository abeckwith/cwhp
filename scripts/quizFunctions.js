function getDailyQuestionIndex(numberOfQuestions) {

    const startDate = new Date(2026, 0, 1);
    const today = new Date();

    startDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const daysElapsed = Math.floor(
        (today - startDate) / (1000 * 60 * 60 * 24)
    );

    return ((daysElapsed % numberOfQuestions) + numberOfQuestions) % numberOfQuestions;
}

function shuff() {
    shuffleQuestions(questions);
}
function startQuiz(shuffle) {
    //             if(shuffle) shuffleQuestions(questions);
    // console.log(shuffle)
    document.getElementById("quiz-content").style.display = "block";
    document.getElementById("quiz-intro").style.display = "none";
    showQuestion(false);
}
// ==========================================
// QUESTIONS
// ==========================================

function shuffleQuestions(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
// ==========================================
// QUIZ VARIABLES
// ==========================================
let currentQuestion = 0;
let score = 0;
let attempts = 0;

// ==========================================
// DISPLAY QUESTION
// ==========================================
var single;

function showQuestion(single) {
    if(single) currentQuestion = getDailyQuestionIndex(questions.length);
    this.single = single;
    attempts = 0;

    const q = questions[currentQuestion];

    if (!single) {
        document.getElementById("question-number").textContent =
            "Question " + (currentQuestion + 1) + " of " + questions.length;

        document.getElementById("score").textContent = "Score: " + score;

        document.getElementById("progress").style.width =
            (currentQuestion / questions.length) * 100 + "%";
    }
    document.getElementById("question").innerHTML = q.question;
    document.getElementById("answers").innerHTML = "";
    document.getElementById("feedback").innerHTML = "";
    document.getElementById("next").style.display = "none";
    const submitButton = document.getElementById("submit");
    if (submitButton) {
        submitButton.style.display = "none";
    }

    // CHECK QUESTION TYPE

    if (q.type === "multiple-select") {
        // CREATE CHECKBOXES

        q.answers.forEach((answer, index) => {
            const label = document.createElement("label");
            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";
            checkbox.value = index;

            label.appendChild(checkbox);
            label.appendChild(document.createTextNode(" " + answer));

            document.getElementById("answers").appendChild(label);
        });

        // CREATE SUBMIT BUTTON

        const submitButton = document.createElement("button");

        submitButton.id = "submit";
        submitButton.textContent = "Submit Answers";
        submitButton.style.display = "inline-block";

        submitButton.onclick = checkMultipleAnswers;

        document.getElementById("answers").appendChild(submitButton);
    }

    // SINGLE-ANSWER MULTIPLE CHOICE
    else {
        q.answers.forEach((answer, index) => {
            const button = document.createElement("button");
            button.className = "answer";
            button.textContent = answer;
            button.onclick = () => checkAnswer(index);
            document.getElementById("answers").appendChild(button);
        });
    }
}

// ==========================================
// CHECK SINGLE ANSWER
// ==========================================

function checkAnswer(selected) {
    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll("#answers button.answer");

    // FIRST WRONG ANSWER
    if (selected !== q.correct && attempts === 0) {
        attempts++;
        if (q.hint !== "") h = "<Br><b>Here's a hint: </b>" + q.hint;
        else h = "";
        document.getElementById("feedback").innerHTML =
            "Not quite! You have one more chance." + h;

        return;
    }
    let message = "";

    // CORRECT ANSWER
    if (selected === q.correct) {
        showAns = false;
        if (attempts === 0) {
            score += 5;
            message = "&nbsp;&nbsp;<span style='color:green'>+5pts</span><br>";
        } else {
            score += 1;
            message = "&nbsp;&nbsp;<span style='color:#66cc66'>+1pt</span><Br>";
        }
    }

    // SECOND WRONG ANSWER
    else {
        showAns = true;
        message = "Sorry, that's not correct.";
    }
    finishQuestion(showAns, message, q.answers[q.correct]);
}

// ==========================================
// CHECK MULTIPLE ANSWERS (CHECKBOXES)
// ==========================================

function checkMultipleAnswers() {
    const q = questions[currentQuestion];

    // COLLECT ALL CHECKED BOXES
    const selected = Array.from(
        document.querySelectorAll('#answers input[type="checkbox"]:checked'),
    ).map((input) => Number(input.value));

    const correct = q.correct;
    // COMPARE ENTIRE SELECTION

    const isCorrect =
        selected.length === correct.length &&
        correct.every((answer) => selected.includes(answer));

    // FIRST INCORRECT SUBMISSION

    if (!isCorrect && attempts === 0) {
        if (q.hint !== "") h = "<Br><b>Here's a hint: </b>" + q.hint;
        else h = "";
        attempts++;
        document.getElementById("feedback").innerHTML =
            "Incorrect - try again. " + h;
        return;
    }

    let message = "";

    // CALCULATE POINTS
    if (isCorrect) {
        showAns = false;
        if (attempts === 0) {
            score += 5;
            message = "&nbsp;&nbsp;<span style='color:green'>+5pts</span><br>";
        } else {
            score += 1;
            message = "&nbsp;&nbsp;<span style='color:#66cc66'>+1pt</span><Br>";
        }
    } else {
        showAns = true;
        message = "Sorry, that's not correct. ";
    }

    // SHOW CORRECT ANSWERS
    const correctNames = correct.map((i) => q.answers[i]);
    finishQuestion(showAns, message, correctNames.join(", "));
}

// ==========================================
// FINISH QUESTION
// ==========================================

function finishQuestion(showAns, message, correctAnswer) {
    const q = questions[currentQuestion];

    // UPDATE SCORE
    if(!single) document.getElementById("score").textContent = "Score: " + score;

    // SHOW ANSWER AND EXPLANATION
    if (showAns)
        msg = "<strong>Correct answer:</strong> " + correctAnswer + "<br><br>";
    else msg = "<i>" + correctAnswer + " </i><b>is correct!</b> ";

    if (showAns)
        document.getElementById("feedback").innerHTML =
            "<strong>" +
            message +
            "</strong><br><br>" +
            msg +
            "<b>MORE INFORMATION:</b><br>" +
            q.explanation+ "<Br><Br><b>Visit again tomorrow for a different question!</b>"+
            "<Br>(or try the <a href='quiz.html'> whole quiz</a>)";
    else
        document.getElementById("feedback").innerHTML =
            msg +
            "<strong>" +
            message +
            "</strong> <br>" +
            "<b>MORE INFORMATION:</b><br>" +
            q.explanation + "<Br><Br><b>Visit again tomorrow for a different question!</b>"+
            "<Br>(or try the <a href='quiz.html'>full CWHP quiz</a> now)";

    // DISABLE ALL ANSWERS

    document
        .querySelectorAll("#answers button, #answers input")
        .forEach((element) => (element.disabled = true));

    // HIDE SUBMIT BUTTON
    const submitButton = document.getElementById("submit");
    if (submitButton) {
        submitButton.style.display = "none";
    }
    // SHOW NEXT BUTTON
    if(!single) document.getElementById("next").style.display = "inline-block";
}

// ==========================================
// NEXT QUESTION
// ==========================================

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion(false);
    } else {
        showResults();
    }
}

// ==========================================
// FINAL RESULTS
// ==========================================

function showResults() {
    document.getElementById("question-number").textContent = "Quiz Complete!";
    document.getElementById("progress").style.width = "100%";
    document.getElementById("question").textContent = "";
    document.getElementById("answers").innerHTML = "";
    document.getElementById("feedback").innerHTML = "";
    document.getElementById("next").style.display = "none";

    const maxScore = questions.length * 5;
    const percentage = Math.round((score / maxScore) * 100);

    let message = "";

    if (percentage === 100) {
        message = "Perfect score! Outstanding!";
    } else if (percentage >= 75) {
        message =
            "Excellent work! You know a lot about Cambridge women's history!";
    } else if (percentage >= 50) {
        message = "Not bad - these are difficult questions!";
    } else if (percentage >= 25) {
        message = "Not bad - there's still more to discover.";
    } else {
        message =
            "Thanks for playing! Hopefully, you've learned something new and Cambridge women's history";
    }

    document.getElementById("final-results").innerHTML =
        "<h2>Your Final Results</h2>" +
        "<h3>" +
        score +
        " out of " +
        maxScore +
        " points</h3>" +
        "<h3>" +
        percentage +
        "%</h3>" +
        "<p>" +
        message +
        "</p>";

    document.getElementById("restart").style.display = "inline-block";
}

// ==========================================
// RESTART QUIZ
// ==========================================
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    attempts = 0;
    document.getElementById("final-results").innerHTML = "";
    document.getElementById("restart").style.display = "none";
    // shuffleQuestions(questions);
    showQuestion(false);
}

// ==========================================
// START QUIZ
// ==========================================
// shuffleQuestions(questions);
