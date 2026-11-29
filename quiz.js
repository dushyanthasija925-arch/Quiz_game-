let quizQuestions = [
    {
        question : "What does AI stand for?",
        answer : "artificial intelligence "
    },
    {
        question : "Which programming language is commonly used in AI and ML?",
        answer : "python"
    },
    {
        question : "What does ML stand for?",
        answer : "machine learning"
    },
    {
        question : "Which company developed Javascript?",
        answer : "netspace" 
    },
    {
        question : "Which keyword is used to declare a variable in Javascript?",
        answer : "let"
    }
];

function runQuiz() {

    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer == null) {
            userAnswer = "";
        } else{
            userAnswer = userAnswer.toLowerCase().trim();
        }

        if (userAnswer === quizQuestions[i].answer) {
            alert("Correct Answer! Well Done.");

            score++;

        } else {

            alert("Wrong Answer!\nCorrect Answer: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Completed!\nYour Final Score is: " + score + " out of " + quizQuestions.length);

    console.log("Your Final Score is: " + score + "/" + quizQuestions.length);
}

runQuiz();