// 1. Array of quiz questions and answers
const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which keyword is used to declare a variable that cannot be reassigned in JavaScript?",
    answer: "const"
  },
  {
    question: "What symbol is used for single-line comments in JavaScript?",
    answer: "//"
  },
  {
    question: "Which method converts a string to lowercase in JavaScript?",
    answer: "tolowercase"
  },
  {
    question: "What is the output of typeof 42 in JavaScript?",
    answer: "number"
  },
  {
    question: "Which built-in function displays a dialog box asking the user for text input?",
    answer: "prompt"
  }
];

// 2. Function to run the quiz
function runQuiz() {
  let score = 0;
  for (let i = 0; i < quizQuestions.length; i++) {
    let currentQuestion = quizQuestions[i];
    let userAnswer = prompt("Question " + (i + 1) + " of " + quizQuestions.length + ":\n" + currentQuestion.question);
    if (userAnswer === null) {
      userAnswer = "";
    }
    let cleanedAnswer = userAnswer.toLowerCase().trim();
    let correctAnswer = currentQuestion.answer.toLowerCase().trim();
    if (cleanedAnswer === correctAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert("Wrong! The correct answer is: " + currentQuestion.answer);
    }
  }

  alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length + ".");
}

// 3. Start the quiz automatically when pasted into the browser console
runQuiz();