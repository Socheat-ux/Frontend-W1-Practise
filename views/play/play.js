// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#scoreContainer");
const dom_start = document.querySelector("#start");

dom_start.addEventListener("click", onStart);

// DATA  ---------------------------------------------------------
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets ",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  // TODO
  element.style.display = 'none';
}

function show(element) {
  // TODO
  element.style.display = 'block';
}

function onStart() {
  // Render the current question
  // Display the quiz view,
  runningQuestionIndex = 0;
  score = 0;
  
  hide(dom_start);
  show(dom_quiz);
  hide(dom_score);
  renderQuestion();
}

function renderQuestion() {
  // Render the current question on the quiz view
  let q = questions[runningQuestionIndex];
  
  dom_question.textContent = q.title;
  dom_choiceA.textContent = q.choiceA;
  dom_choiceB.textContent = q.choiceB;
  dom_choiceC.textContent = q.choiceC;
  dom_choiceD.textContent = q.choiceD;

}

function checkAnswer(answer) {
  // Update the score, display the next question or the score view
  let correctAnswer = questions[runningQuestionIndex].correct;
  if(answer === correctAnswer){
    score++;
  }
  runningQuestionIndex++;

  if(runningQuestionIndex < questions.length){
    renderQuestion();
  }
  else {
    hide(dom_quiz);
    show(dom_score);
    renderSCore();
  }

}

function renderSCore() {
  // calculate the amount of question percent answered by the user
  // choose the image based on the scorePerCent
  hide(dom_quiz);
  show(dom_score);

  let percentage = (score / questions.length) * 100;
  if (percentage < 20){
    emoji = "😞";
    console.log("Do your best later!");
  }
  else if (percentage < 40) {
    emoji = "😐";
    console.log("A bit better!");
  }
  else if (percentage < 60) {
    emoji = "😊";
    console.log("Good!")
  }
  else if (percentage < 80) {
    emoji = "☺️";
    console.log("Wow! Great!");
  }
  else {
    emoji = "🤩";
    console.log("Woow! You're amazing!");
  }

  dom_score.innerHTML = `<h1>Your score is ${score}</h1> <center><h2>${emoji}</h2> <h3>${percentage}%</h3><center>`;
}

// FUNCTIONS ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);
