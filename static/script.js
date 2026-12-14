
let start_button = document.getElementById("btn");
let question = document.getElementById("question");
let tag = document.getElementById("tag2");
let screen1 = document.getElementById("welcome-screen")
let screen2 = document.getElementById("quiz-screen")
let options = document.querySelectorAll(".option-btn");
let questionItems = document.querySelectorAll(".question-item");
let currentQuestion = 0;
let nextButton = document.getElementById("next-btn");
let questionNum = document.getElementById("question-num");
let progressBar = document.getElementById("progress-bar");
let userAnswers = [];

start_button.addEventListener("click",function() {
    question.textContent = "Your Quiz Begins!";
    tag.textContent = "Get Ready to Test Your Knowledge"
    start_button.textContent = "Let's Begin";
    screen1.style.display = "none";
    screen2.style.display = "block";
    
});

options.forEach(function(option) {
    option.addEventListener("click", function() {

        let currentOptions = option.parentElement.querySelectorAll(".option-btn");

        currentOptions.forEach(function(btn) {
            btn.classList.remove("selected");
        });

        option.classList.add("selected");
        userAnswers[currentQuestion] = option.textContent.trim();

    });
});


nextButton.addEventListener("click", function() {
    if (!userAnswers[currentQuestion]) {
    alert("Please select an answer first!");
    return;
}

    if (currentQuestion < questionItems.length - 1) {

        questionItems[currentQuestion].style.display = "none";

        currentQuestion++;

        questionItems[currentQuestion].style.display = "block";

        let progress = currentQuestion / questionItems.length * 100;
        progressBar.style.width = progress + "%";

        if (currentQuestion === questionItems.length - 1) {
            nextButton.textContent = "Finish Quiz";
        }

    } else {

        progressBar.style.width = "100%";
        submitQuiz();

        

    }

});

function submitQuiz() {

    fetch("/submit", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            answers: userAnswers
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Could not submit quiz");
        }
        return response.json();
    })
    .then(data => {
        screen2.style.display = "none";

        let resultScreen = document.getElementById("result-screen");
        resultScreen.style.display = "block";

        document.getElementById("final-score").textContent =
            `Your Score: ${data.score} / ${data.total}`;

        document.getElementById("final-percentage").textContent =
            `Percentage: ${data.percentage}%`;
    })
    .catch(error => {
        alert(error.message);
    });

}
