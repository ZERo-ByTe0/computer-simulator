// ===================================
// QUESTION BANK
// [image, kind of part, correct answer, [3 wrong answers], explanation]
// ===================================
const questionBanks = {
  Easy: [
    ["cpu","component","CPU",["RAM","GPU","SSD"],"The CPU processes instructions and performs calculations. It is often called the brain of the computer."],
    ["ram","component","RAM",["Hard Disk","SSD","ROM"],"RAM temporarily stores data that the computer is currently using."],
    ["keyboard","device","Keyboard",["Mouse","Scanner","Printer"],"A keyboard is an input device used to enter text, numbers and commands."],
    ["monitor","device","Monitor",["Television","Projector","Scanner"],"A monitor is an output device that displays visual information."],
    ["mouse","device","Mouse",["Keyboard","Speaker","Webcam"],"A mouse is an input device used to control the pointer on a screen."],
    ["printer","device","Printer",["Scanner","Monitor","Speaker"],"A printer produces physical copies of digital documents and images."],
    ["speaker","device","Speaker",["Microphone","Webcam","Router"],"Speakers are output devices that produce sound."],
    ["webcam","device","Webcam",["Scanner","Mouse","Printer"],"A webcam captures video and images, commonly for video calls."],
    ["motherboard","component","Motherboard",["Graphics Card","Power Supply","Hard Disk"],"The motherboard is the main circuit board that connects the computer's components."],
    ["microphone","device","Microphone",["Speaker","Monitor","Printer"],"A microphone is an input device that captures sound."]
  ],
  Medium: [
    ["gpu","component","Graphics Card",["CPU Cooler","RAM","Power Supply"],"A graphics card contains a GPU that processes graphics and visual information."],
    ["ssd","component","SSD",["RAM","CPU","Motherboard"],"An SSD is a storage device that uses flash memory to store data."],
    ["hdd","component","Hard Disk Drive",["SSD","RAM","GPU"],"An HDD stores data using magnetic disks and mechanical moving parts."],
    ["psu","component","Power Supply Unit",["CPU Cooler","Graphics Card","RAM"],"The PSU supplies electrical power to the computer's components."],
    ["cpu-cooler","component","CPU Cooler",["Power Supply","Hard Disk","Sound Card"],"A CPU cooler removes heat from the processor to prevent overheating."],
    ["case-fan","component","Case Fan",["Speaker","GPU","Hard Disk"],"A case fan moves air through the computer case to help cool its components."],
    ["hdmi","port","HDMI",["USB","Ethernet","Audio Jack"],"HDMI carries digital video and audio signals to a compatible display."],
    ["usb","port","USB",["HDMI","Ethernet","VGA"],"USB ports connect devices such as keyboards, mice and storage drives."],
    ["ethernet","port","Ethernet",["Audio Jack","HDMI","USB"],"An Ethernet port connects a computer to a wired network."],
    ["sata","connector","SATA Connector",["HDMI Port","USB Port","Audio Jack"],"SATA connectors are commonly used to connect storage drives to a motherboard."]
  ],
  Hard: [
    ["pcie","motherboard slot","PCIe Slot",["RAM Slot","M.2 Slot","SATA Port"],"PCIe slots connect expansion cards such as graphics cards and network cards."],
    ["m2","motherboard slot","M.2 Slot",["PCIe Slot","RAM Slot","CPU Socket"],"An M.2 slot supports compact devices such as compatible NVMe SSDs."],
    ["cmos-battery","motherboard component","CMOS Battery",["CPU","Chipset","Capacitor"],"The CMOS battery helps maintain the motherboard's real-time clock and certain firmware settings when power is disconnected."],
    ["cpu-socket","motherboard component","CPU Socket",["RAM Slot","PCIe Slot","Chipset"],"The CPU socket is where a compatible processor is installed on the motherboard."],
    ["dimm","motherboard component","DIMM Slot",["PCIe Slot","M.2 Slot","SATA Port"],"DIMM slots hold desktop RAM modules."],
    ["chipset","motherboard component","Chipset",["CPU Socket","CMOS Battery","RAM"],"The chipset helps manage communication between the processor and other hardware."],
    ["vrm","motherboard component","VRM",["RAM","SATA Port","Audio Chip"],"The Voltage Regulator Module helps deliver stable voltage to components such as the CPU."],
    ["24pin","motherboard connector","24-pin ATX Connector",["SATA Connector","USB Header","Audio Header"],"The 24-pin ATX connector supplies main power from the PSU to the motherboard."],
    ["cpu-power","motherboard connector","CPU Power Connector",["SATA Connector","USB Header","Fan Header"],"This connector supplies additional power to the CPU through the motherboard."],
    ["usb-header","motherboard connector","USB Header",["CPU Socket","PCIe Slot","DIMM Slot"],"A USB header connects the motherboard to USB ports located on the front or top of a computer case."]
  ]
};

// ===================================
// GAME VARIABLES
// ===================================
let questions = [];      // the 10 questions of this round
let options = [];        // the 4 shuffled answers of the current question
let currentQuestion = 0;
let score = 0;
let answered = false;
let difficulty = "";     // "easy", "medium" or "hard" (used for colours)
let levelName = "";      // "Easy", "Medium" or "Hard" (used for the question bank)
let missed = [];         // answers the player got wrong
let hints = 3;           // hints left in this round
let hintUsed = false;    // has a hint been used on this question?

const el = id => document.getElementById(id);
const shuffle = list => [...list].sort(() => Math.random() - 0.5);

// show one screen and hide the others
function showScreen(name) {
  document.querySelector(".main-menu").style.display = name === "menu" ? "block" : "none";
  el("quiz-screen").style.display = name === "quiz" ? "block" : "none";
  el("results-screen").style.display = name === "results" ? "block" : "none";
}

// ===================================
// START GAME
// ===================================
function startGame(level) {
  levelName = level;
  difficulty = level.toLowerCase();
  // turn each row into an object and shuffle the order
  questions = shuffle(questionBanks[level]).map(r => ({
    image: "images/" + r[0] + ".jpg", question: "Identify this " + r[1] + ".",
    answer: r[2], wrong: r[3], explanation: r[4]
  }));
  currentQuestion = 0;
  score = 0;
  missed = [];
  hints = 3;
  showScreen("quiz");
  showQuestion();
}

// ===================================
// SHOW QUESTION
// ===================================
function showQuestion() {
  const q = questions[currentQuestion];
  answered = false;
  options = shuffle([q.answer, ...q.wrong]);

  const title = el("level-title");
  title.textContent = levelName + " Level";
  title.classList.remove("easy", "medium", "hard");
  title.classList.add(difficulty);

  // restart the fade-in animation
  const quiz = el("quiz-screen");
  quiz.classList.remove("question-transition");
  void quiz.offsetWidth;
  quiz.classList.add("question-transition");

  el("question").textContent = q.question;

  // picture, with a clear message if the file is missing
  const img = el("hardware-image");
  el("missing").style.display = "none";
  img.style.display = "block";
  img.onerror = function () {
    img.style.display = "none";
    el("missing").style.display = "block";
    el("missing").textContent = "Picture not found: " + q.image;
  };
  img.src = q.image;

  el("question-number").textContent = "Question " + (currentQuestion + 1) + " of " + questions.length;
  el("progress-bar").style.width = ((currentQuestion + 1) / questions.length * 100) + "%";
  el("score").textContent = "Score: " + score;
  el("feedback").textContent = "";
  hintUsed = false;
  el("hint-button").textContent = "Hint (" + hints + " left)";
  el("hint-button").disabled = hints === 0;
  el("next-button").style.display = "none";
  el("next-button").textContent = currentQuestion === questions.length - 1 ? "See Results" : "Next Question";

  for (let i = 0; i < 4; i++) {
    const button = el("option" + i);
    button.textContent = options[i];
    button.disabled = false;
    button.style.display = "";
    button.classList.remove("correct", "incorrect");
  }
}

// ===================================
// CHECK ANSWER
// ===================================
function checkAnswer(selectedIndex) {
  if (answered) return;
  answered = true;
  el("hint-button").disabled = true;

  const q = questions[currentQuestion];
  const correct = options[selectedIndex] === q.answer;

  for (let i = 0; i < 4; i++) {
    const button = el("option" + i);
    button.disabled = true;
    if (options[i] === q.answer) button.classList.add("correct");
  }

  if (correct) {
    score++;
    el("feedback").textContent = "Correct! " + q.explanation;
  } else {
    missed.push(q.answer);
    el("option" + selectedIndex).classList.add("incorrect");
    el("feedback").textContent = "Incorrect! Correct answer: " + q.answer + ". " + q.explanation;
  }

  el("score").textContent = "Score: " + score;
  el("next-button").style.display = "block";
}

// ===================================
// NEXT QUESTION
// ===================================
function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) showQuestion();
  else showResult();
}

// ===================================
// FINAL RESULT
// ===================================
function showResult() {
  const percent = Math.round(score / questions.length * 100);
  el("result-ring").style.setProperty("--p", percent);
  el("result-percent").textContent = percent + "%";
  el("result-score").textContent = score + " / " + questions.length + " correct";
  el("result-message").textContent =
    percent === 100 ? "Perfect score! You know your hardware." :
    percent >= 80 ? "Excellent work! You can identify almost everything." :
    percent >= 60 ? "Good job! A little more practice and you will master it." :
    percent >= 40 ? "Getting there. Play again and read each explanation." :
    "Keep practising. The explanations will help you learn.";
  el("result-missed").style.display = missed.length ? "block" : "none";
  el("result-missed").textContent = "Review these: " + [...new Set(missed)].join(", ");
  showScreen("results");
}

function playAgain() { startGame(levelName); }
function goMenu() { showScreen("menu"); }

// ===================================
// HINT: hides two wrong answers
// ===================================
function useHint() {
  if (answered || hintUsed || hints === 0) return;
  hintUsed = true;
  hints--;
  const q = questions[currentQuestion];
  // find the wrong answers, shuffle them, hide the first two
  const wrongIndexes = [0, 1, 2, 3].filter(i => options[i] !== q.answer);
  shuffle(wrongIndexes).slice(0, 2).forEach(i => {
    el("option" + i).style.display = "none";
  });
  el("hint-button").textContent = "Hint (" + hints + " left)";
  el("hint-button").disabled = true;
}