
/* ===================================
   COMPUTER HARDWARE IDENTIFICATION SIMULATOR
   Complete JavaScript
=================================== */


/* ===================================
   QUESTION BANK
   [image, type, answer, wrong answers, explanation]
=================================== */

const questionBanks = {

    Easy: [
        ["cpu", "component", "CPU", ["RAM", "GPU", "SSD"], "The CPU processes instructions and performs calculations. It is often called the brain of the computer."],
        ["ram", "component", "RAM", ["Hard Disk", "SSD", "ROM"], "RAM temporarily stores data that the computer is currently using."],
        ["keyboard", "device", "Keyboard", ["Mouse", "Scanner", "Printer"], "A keyboard is an input device used to enter text, numbers and commands."],
        ["monitor", "device", "Monitor", ["Television", "Projector", "Scanner"], "A monitor is an output device that displays visual information."],
        ["mouse", "device", "Mouse", ["Keyboard", "Speaker", "Webcam"], "A mouse is an input device used to control the pointer on a screen."],
        ["printer", "device", "Printer", ["Scanner", "Monitor", "Speaker"], "A printer produces physical copies of digital documents and images."],
        ["speaker", "device", "Speaker", ["Microphone", "Webcam", "Router"], "Speakers are output devices that produce sound."],
        ["webcam", "device", "Webcam", ["Scanner", "Mouse", "Printer"], "A webcam captures video and images, commonly for video calls."],
        ["motherboard", "component", "Motherboard", ["Graphics Card", "Power Supply", "Hard Disk"], "The motherboard is the main circuit board that connects the computer's components."],
        ["microphone", "device", "Microphone", ["Speaker", "Monitor", "Printer"], "A microphone is an input device that captures sound."]
    ],

    Medium: [
        ["gpu", "component", "Graphics Card", ["CPU Cooler", "RAM", "Power Supply"], "A graphics card contains a GPU that processes graphics and visual information."],
        ["ssd", "component", "SSD", ["RAM", "CPU", "Motherboard"], "An SSD is a storage device that uses flash memory to store data."],
        ["hdd", "component", "Hard Disk Drive", ["SSD", "RAM", "GPU"], "An HDD stores data using magnetic disks and mechanical moving parts."],
        ["psu", "component", "Power Supply Unit", ["CPU Cooler", "Graphics Card", "RAM"], "The PSU supplies electrical power to the computer's components."],
        ["cpu-cooler", "component", "CPU Cooler", ["Power Supply", "Hard Disk", "Sound Card"], "A CPU cooler removes heat from the processor to prevent overheating."],
        ["case-fan", "component", "Case Fan", ["Speaker", "GPU", "Hard Disk"], "A case fan moves air through the computer case to help cool its components."],
        ["hdmi", "port", "HDMI", ["USB", "Ethernet", "Audio Jack"], "HDMI carries digital video and audio signals to a compatible display."],
        ["usb", "port", "USB", ["HDMI", "Ethernet", "VGA"], "USB ports connect devices such as keyboards, mice and storage drives."],
        ["ethernet", "port", "Ethernet", ["Audio Jack", "HDMI", "USB"], "An Ethernet port connects a computer to a wired network."],
        ["sata", "connector", "SATA Connector", ["HDMI Port", "USB Port", "Audio Jack"], "SATA connectors are commonly used to connect storage drives to a motherboard."]
    ],

    Hard: [
        ["pcie", "motherboard slot", "PCIe Slot", ["RAM Slot", "M.2 Slot", "SATA Port"], "PCIe slots connect expansion cards such as graphics cards and network cards."],
        ["m2", "motherboard slot", "M.2 Slot", ["PCIe Slot", "RAM Slot", "CPU Socket"], "An M.2 slot supports compact devices such as compatible NVMe SSDs."],
        ["cmos-battery", "motherboard component", "CMOS Battery", ["CPU", "Chipset", "Capacitor"], "The CMOS battery helps maintain the motherboard's real-time clock and certain firmware settings when power is disconnected."],
        ["cpu-socket", "motherboard component", "CPU Socket", ["RAM Slot", "PCIe Slot", "Chipset"], "The CPU socket is where a compatible processor is installed on the motherboard."],
        ["dimm", "motherboard component", "DIMM Slot", ["PCIe Slot", "M.2 Slot", "SATA Port"], "DIMM slots hold desktop RAM modules."],
        ["chipset", "motherboard component", "Chipset", ["CPU Socket", "CMOS Battery", "RAM"], "The chipset helps manage communication between the processor and other hardware."],
        ["vrm", "motherboard component", "VRM", ["RAM", "SATA Port", "Audio Chip"], "The Voltage Regulator Module helps deliver stable voltage to components such as the CPU."],
        ["24pin", "motherboard connector", "24-pin ATX Connector", ["SATA Connector", "USB Header", "Audio Header"], "The 24-pin ATX connector supplies main power from the PSU to the motherboard."],
        ["cpu-power", "motherboard connector", "CPU Power Connector", ["SATA Connector", "USB Header", "Fan Header"], "This connector supplies additional power to the CPU through the motherboard."],
        ["usb-header", "motherboard connector", "USB Header", ["CPU Socket", "PCIe Slot", "DIMM Slot"], "A USB header connects the motherboard to USB ports located on the front or top of a computer case."]
    ]
};


/* ===================================
   DETAILED HARDWARE INFORMATION
=================================== */

const hardwareDetails = {

    cpu: {
        function: "The Central Processing Unit (CPU) executes instructions, performs calculations and processes data. It coordinates many operations performed by a computer.",
        location: "Installed in the CPU socket on the motherboard, usually beneath a CPU cooler.",
        use: "Handles tasks such as running applications, processing calculations, managing instructions and controlling system operations."
    },

    ram: {
        function: "Random Access Memory (RAM) temporarily stores data and instructions that the CPU needs quick access to while programs are running.",
        location: "Installed in DIMM slots on the motherboard.",
        use: "Helps applications run smoothly and allows the computer to switch between multiple active tasks. Its contents are normally lost when power is turned off."
    },

    keyboard: {
        function: "A keyboard is an input device that sends text, numbers and commands to a computer.",
        location: "Usually placed outside the computer and connected through USB or Bluetooth.",
        use: "Used for typing documents, entering passwords, writing code and controlling applications."
    },

    monitor: {
        function: "A monitor is an output device that displays visual information generated by the computer.",
        location: "Usually placed on a desk and connected to the computer through HDMI, DisplayPort or another display connection.",
        use: "Used to view documents, websites, videos, games and other information."
    },

    mouse: {
        function: "A mouse is a pointing input device that detects movement and allows users to control an on-screen pointer.",
        location: "Usually placed beside the keyboard and connected through USB or Bluetooth.",
        use: "Used for selecting objects, clicking buttons, dragging files, scrolling and navigating software."
    },

    printer: {
        function: "A printer is an output device that produces physical copies of digital documents, images and other information.",
        location: "Usually an external device connected through USB, Wi-Fi or a network.",
        use: "Used to print school assignments, office documents, photographs and other materials."
    },

    speaker: {
        function: "Speakers are output devices that convert electrical audio signals into sound.",
        location: "Can be built into a monitor or connected externally through an audio connection or USB.",
        use: "Used to listen to music, videos, games, notifications and other computer audio."
    },

    webcam: {
        function: "A webcam captures video and sometimes still images, sending visual information to the computer.",
        location: "Often built into the top of a laptop screen or attached externally to a monitor.",
        use: "Used for video calls, online classes, meetings, recording and live streaming."
    },

    motherboard: {
        function: "The motherboard is the main circuit board of a computer. It provides connections that allow components to communicate and receive power.",
        location: "Mounted inside the computer case.",
        use: "Connects the CPU, RAM, storage devices, graphics cards and other hardware into one working system."
    },

    microphone: {
        function: "A microphone is an input device that converts sound waves into electrical signals that a computer can process.",
        location: "Can be built into a laptop, headset or webcam, or connected externally.",
        use: "Used for voice calls, voice recording, online meetings, gaming communication and speech recognition."
    },

    gpu: {
        function: "A Graphics Processing Unit (GPU) performs calculations needed to generate images, videos and other visual output.",
        location: "Can be integrated into the CPU or installed as a separate graphics card in a motherboard PCIe slot.",
        use: "Used for gaming, video editing, 3D rendering, graphics applications and other demanding visual tasks."
    },

    ssd: {
        function: "A Solid State Drive (SSD) stores data using flash memory and has no mechanical moving parts.",
        location: "Can be installed in a 2.5-inch drive bay or an M.2 slot, depending on its type.",
        use: "Stores the operating system, applications, games and personal files. It generally provides faster access to data than a traditional HDD."
    },

    hdd: {
        function: "A Hard Disk Drive (HDD) stores data magnetically on rotating disks called platters.",
        location: "Usually installed inside a computer case in a drive bay and connected using SATA cables.",
        use: "Used to store operating systems, applications, videos, photographs and large collections of files."
    },

    psu: {
        function: "The Power Supply Unit (PSU) converts electricity from a wall outlet into regulated DC power required by computer components.",
        location: "Installed inside the computer case, usually at the bottom or top.",
        use: "Provides electrical power to the motherboard, CPU, graphics card, storage drives and other components."
    },

    "cpu-cooler": {
        function: "A CPU cooler removes heat produced by the processor during operation.",
        location: "Mounted directly on top of the CPU, usually with thermal paste between the cooler and processor.",
        use: "Helps prevent overheating and allows the processor to operate within its intended temperature limits."
    },

    "case-fan": {
        function: "A case fan moves air through the computer case to help remove heat.",
        location: "Mounted at positions such as the front, rear, top or bottom of the computer case.",
        use: "Improves airflow by bringing cooler air in and moving warmer air out of the case."
    },

    hdmi: {
        function: "HDMI is a digital interface that carries video and audio signals through one connection.",
        location: "Commonly found on graphics cards, motherboards, laptops, monitors and televisions.",
        use: "Used to connect a computer to a monitor, television or projector."
    },

    usb: {
        function: "Universal Serial Bus (USB) is a standard connection used to transfer data and, where supported, supply electrical power.",
        location: "USB ports are found on the front and back of desktop cases, laptops and other devices.",
        use: "Used to connect keyboards, mice, flash drives, phones, printers and many other peripherals."
    },

    ethernet: {
        function: "An Ethernet port provides a wired network connection using an Ethernet cable.",
        location: "Usually found on the rear I/O panel of a desktop motherboard or on a laptop.",
        use: "Connects a computer to a router, switch or wired network for internet access and local data communication."
    },

    sata: {
        function: "Serial ATA (SATA) is an interface used to transfer data between a motherboard and compatible storage devices.",
        location: "SATA data connectors are usually found along the edge of a motherboard.",
        use: "Used to connect SATA hard drives, SATA SSDs and optical drives to a computer."
    },

    pcie: {
        function: "Peripheral Component Interconnect Express (PCIe) is a high-speed interface for connecting expansion cards to a computer.",
        location: "PCIe slots are located on the motherboard.",
        use: "Used for graphics cards, network cards, sound cards and other expansion devices."
    },

    m2: {
        function: "M.2 is a compact form factor and connector specification used for certain internal computer devices.",
        location: "M.2 sockets are usually found directly on the motherboard.",
        use: "Commonly used for compact SSDs, including NVMe drives and some SATA-based M.2 drives."
    },

    "cmos-battery": {
        function: "The CMOS battery supplies power to the motherboard's real-time clock and helps preserve certain firmware settings when the computer is disconnected from main power.",
        location: "Usually a small coin-shaped battery installed directly on the motherboard.",
        use: "Helps maintain the system clock and certain BIOS or UEFI settings when the computer is switched off."
    },

    "cpu-socket": {
        function: "The CPU socket provides the physical and electrical connection between a compatible processor and the motherboard.",
        location: "Located on the motherboard, generally near the CPU power circuitry.",
        use: "Allows a compatible CPU to be installed and communicate with the motherboard. Different sockets support different processor families."
    },

    dimm: {
        function: "DIMM stands for Dual Inline Memory Module. DIMM slots provide connections for desktop memory modules.",
        location: "Usually located beside the CPU socket on a desktop motherboard.",
        use: "They hold RAM sticks, allowing the computer to use memory for active programs and tasks."
    },

    chipset: {
        function: "The chipset is a group of controller circuitry that manages communication and connectivity between the processor and supported motherboard devices.",
        location: "Located on the motherboard, often beneath a small heatsink.",
        use: "Helps manage connections such as USB, storage interfaces and other motherboard features, depending on the platform."
    },

    vrm: {
        function: "A Voltage Regulator Module (VRM) converts and regulates electrical power into suitable voltages for components such as the CPU.",
        location: "Usually found near the CPU socket on the motherboard.",
        use: "Provides stable and controlled power to the processor and other components that require regulated voltage."
    },

    "24pin": {
        function: "The 24-pin ATX power connector supplies the motherboard with its main electrical power from the PSU.",
        location: "Usually located along the right edge of a desktop motherboard.",
        use: "Connects the power supply to the motherboard so its circuits and connected components can receive power."
    },

    "cpu-power": {
        function: "The CPU power connector supplies dedicated electrical power from the PSU to the motherboard's CPU power circuitry.",
        location: "Usually located near the CPU socket, commonly along the top edge of the motherboard.",
        use: "Provides the additional power required by the processor through the motherboard's voltage regulation circuitry."
    },

    "usb-header": {
        function: "A USB header is an internal motherboard connector that provides a connection for USB ports on the computer case.",
        location: "Usually found along the bottom or right edge of the motherboard.",
        use: "Connects front or top case USB ports to the motherboard so external USB devices can be plugged into the case."
    }

};


/* ===================================
   GAME VARIABLES
=================================== */

let questions = [];
let options = [];

let currentQuestion = 0;
let score = 0;
let answered = false;

let difficulty = "";
let levelName = "";

let missed = [];
let userAnswers = [];
let reviewIndex = 0;

let hints = 3;
let hintUsed = false;


/* ===================================
   HELPER FUNCTIONS
=================================== */

const el = id => document.getElementById(id);

/* ===================================
   MOTHERBOARD HOTSPOT EXPLORER
=================================== */

const motherboardParts = [
    {
        id: "cpu-socket",
        number: "01",
        name: "CPU Socket",
        x: 52.3,
        y: 36.6,
        description: "The CPU socket is the connector that holds the processor and provides its electrical connection to the motherboard.",
        location: "Near the upper-middle area of this board. The processor is installed here."
    },
    {
        id: "ram-slots",
        number: "02",
        name: "DIMM / RAM Slots",
        x: 68.5,
        y: 35.5,
        description: "DIMM slots hold desktop RAM modules. RAM temporarily stores data that the processor needs while programs are running.",
        location: "The four long, narrow slots to the right of the CPU socket."
    },
    {
        id: "pcie-slot",
        number: "03",
        name: "PCI Express Slot",
        x: 52.8,
        y: 63.2,
        description: "PCI Express (PCIe) slots connect expansion cards, such as graphics cards, network cards and capture cards.",
        location: "The long expansion slot below the CPU and RAM area."
    },
    {
        id: "atx-power",
        number: "04",
        name: "24-pin ATX Power",
        x: 81.5,
        y: 31.0,
        description: "The 24-pin ATX connector brings the main power supply connections from the PSU to the motherboard.",
        location: "Along the right edge of the board, beside the RAM slots."
    },
    {
        id: "cpu-power",
        number: "05",
        name: "CPU Power Connector",
        x: 34.8,
        y: 14.0,
        description: "This power connector supplies dedicated power from the PSU to the CPU voltage-regulation circuitry.",
        location: "Near the top-left edge of the motherboard."
    },
    {
        id: "vrm-heatsink",
        number: "06",
        name: "VRM Heatsink",
        x: 28.0,
        y: 37.0,
        description: "The VRM regulates power for the processor. Its heatsink helps remove heat from the voltage-regulation components underneath.",
        location: "The large covered section to the left of the CPU socket."
    },
    {
        id: "cmos-battery",
        number: "07",
        name: "CMOS Battery",
        x: 71.8,
        y: 87.0,
        description: "The CMOS battery helps keep the motherboard's real-time clock running and preserves certain firmware settings when the PC is unplugged.",
        location: "The round, coin-shaped battery near the lower-right area of this board."
    }
];

let motherboardExplored = new Set();
let motherboardChallengeProgress = new Set();
let motherboardProgressMode = "explore";
let motherboardChallengeMode = false;
let motherboardChallengeOrder = [];
let motherboardChallengeIndex = 0;
let motherboardChallengeScore = 0;
let motherboardChallengeAnswered = false;

function openMotherboardExplorer() {
    motherboardExplored = new Set();
    motherboardChallengeProgress = new Set();
    motherboardProgressMode = "explore";
    motherboardChallengeMode = false;
    motherboardChallengeOrder = [];
    motherboardChallengeIndex = 0;
    motherboardChallengeScore = 0;
    motherboardChallengeAnswered = false;

    renderMotherboardHotspots();
    showMotherboardPart(null);
    updateMotherboardProgress();

    el("motherboard-mode-button").textContent = "Start Identification Challenge";
    el("motherboard-mode-button").style.display = "inline-flex";
    el("motherboard-next-button").style.display = "none";
    el("motherboard-exit-button").style.display = "none";
    el("motherboard-challenge-status").textContent =
        "Explore all seven marked components, then try the identification challenge.";

    showScreen("motherboard");
}

function renderMotherboardHotspots() {
    const container = el("motherboard-hotspots");
    container.replaceChildren();

    motherboardParts.forEach(part => {
        const marker = document.createElement("button");
        marker.type = "button";
        marker.className = "motherboard-hotspot";
        marker.textContent = part.number;
        marker.style.left = part.x + "%";
        marker.style.top = part.y + "%";
        marker.setAttribute("aria-label", "Marker " + part.number + ": " + part.name);
        marker.title = part.name;
        marker.addEventListener("click", () => selectMotherboardPart(part.id));
        container.appendChild(marker);
    });
}

function showMotherboardPart(part) {
    document.querySelectorAll(".motherboard-hotspot").forEach(marker => {
        marker.classList.toggle(
            "selected",
            Boolean(part && marker.getAttribute("aria-label").startsWith("Marker " + part.number + ":"))
        );
    });

    const panelIndex = el("motherboard-panel-index");

    if (!part) {
        el("motherboard-part-name").textContent = "Explore the motherboard";
        el("motherboard-part-description").textContent =
            "Choose a numbered marker to see the component's name and purpose.";
        el("motherboard-part-location").textContent = "";
        if (panelIndex) panelIndex.textContent = "READY";
        return;
    }

    el("motherboard-part-name").textContent = part.name;
    el("motherboard-part-description").textContent = part.description;
    el("motherboard-part-location").textContent = part.location;
    if (panelIndex) panelIndex.textContent = "PART " + part.number;
}

function selectMotherboardPart(id) {
    const part = motherboardParts.find(item => item.id === id);
    if (!part) return;

    if (!motherboardChallengeMode) {
        motherboardProgressMode = "explore";
        motherboardExplored.add(id);
        showMotherboardPart(part);
        el("motherboard-challenge-status").textContent =
            "Good exploration. Select another marker to learn about the next component.";
        updateMotherboardProgress();
        return;
    }

    const target = motherboardParts.find(
        item => item.id === motherboardChallengeOrder[motherboardChallengeIndex]
    );
    if (!target || motherboardChallengeAnswered) return;

    if (id !== target.id) {
        el("motherboard-challenge-status").textContent =
            "Not quite. Find the " + target.name + " marker and try again.";
        return;
    }

    motherboardChallengeScore++;
    motherboardChallengeAnswered = true;
    motherboardChallengeProgress.add(id);
    showMotherboardPart(part);
    el("motherboard-challenge-status").textContent =
        "Correct! You found the " + target.name + ".";
    el("motherboard-next-button").style.display = "inline-flex";
    el("motherboard-exit-button").style.display = "inline-flex";
    updateMotherboardProgress();

    if (motherboardChallengeIndex === motherboardChallengeOrder.length - 1) {
        el("motherboard-next-button").textContent = "See Results";
    } else {
        el("motherboard-next-button").textContent = "Next Challenge";
    }
}

function startMotherboardChallenge() {
    motherboardChallengeMode = true;
    motherboardProgressMode = "challenge";
    motherboardChallengeProgress = new Set();
    updateMotherboardProgress();
    motherboardChallengeOrder = shuffle(motherboardParts.map(part => part.id));
    motherboardChallengeIndex = 0;
    motherboardChallengeScore = 0;
    motherboardChallengeAnswered = false;

    el("motherboard-mode-button").style.display = "none";
    el("motherboard-next-button").style.display = "none";
    el("motherboard-exit-button").style.display = "inline-flex";
    el("motherboard-challenge-status").textContent =
        "Find the " + motherboardParts[motherboardChallengeOrder[0]].name + " on the motherboard.";
    showMotherboardPart(null);
}

function nextMotherboardChallenge() {
    if (motherboardChallengeIndex >= motherboardChallengeOrder.length - 1) {
        finishMotherboardChallenge();
        return;
    }

    motherboardChallengeIndex++;
    motherboardChallengeAnswered = false;
    const target = motherboardParts.find(
        part => part.id === motherboardChallengeOrder[motherboardChallengeIndex]
    );

    el("motherboard-next-button").style.display = "none";
    el("motherboard-challenge-status").textContent =
        "Find the " + target.name + " on the motherboard.";
    showMotherboardPart(null);
}

function finishMotherboardChallenge() {
    motherboardChallengeMode = false;
    el("motherboard-next-button").style.display = "none";
    el("motherboard-exit-button").style.display = "none";
    el("motherboard-mode-button").style.display = "inline-flex";
    el("motherboard-mode-button").textContent = "Try Challenge Again";
    el("motherboard-challenge-status").textContent =
        "Challenge complete! You identified " + motherboardChallengeScore +
        " out of " + motherboardChallengeOrder.length + " components.";
    showMotherboardPart(null);
}

function exitMotherboardChallenge() {
    motherboardChallengeMode = false;
    motherboardChallengeAnswered = false;
    motherboardProgressMode = "explore";

    el("motherboard-mode-button").style.display = "inline-flex";
    el("motherboard-mode-button").textContent = "Start Identification Challenge";
    el("motherboard-next-button").style.display = "none";
    el("motherboard-exit-button").style.display = "none";

    el("motherboard-challenge-status").textContent =
        "Challenge stopped. Your exploration progress is saved. Start a new challenge whenever you're ready.";

    updateMotherboardProgress();
    showMotherboardPart(null);
}

function updateMotherboardProgress() {
    const isChallengeProgress = motherboardProgressMode === "challenge";
    const progressCount = isChallengeProgress
        ? motherboardChallengeProgress.size
        : motherboardExplored.size;
    const total = motherboardParts.length;
    const percent = progressCount / total * 100;

    el("motherboard-explored-count").textContent = progressCount + " / " + total;

    const fill = el("motherboard-progress-fill");
    if (fill) fill.style.width = percent + "%";

    const caption = el("motherboard-progress-caption");
    if (caption) {
        if (isChallengeProgress) {
            caption.textContent = progressCount === total
                ? "Challenge complete! You identified all seven components."
                : (total - progressCount) + " correct identification" +
                    (total - progressCount === 1 ? "" : "s") + " remaining.";
        } else {
            caption.textContent = progressCount === total
                ? "All components explored. You're ready for the challenge!"
                : (total - progressCount) + " more component" +
                    (total - progressCount === 1 ? "" : "s") + " to discover.";
        }
    }
}



/* ===================================
   ACHIEVEMENT SYSTEM
=================================== */

const ACHIEVEMENT_STORAGE_KEY = "computerSimulatorAchievements";

const achievementDefinitions = [
    {
        id: "first-quiz",
        icon: "🚀",
        title: "First Steps",
        description: "Complete your first quiz.",
        goal: 1,
        progress: stats => stats.completedQuizzes
    },
    {
        id: "perfect-score",
        icon: "🎯",
        title: "Perfect Identification",
        description: "Get every question correct in a quiz.",
        goal: 1,
        progress: stats => stats.perfectScores
    },
    {
        id: "difficulty-explorer",
        icon: "🧭",
        title: "Difficulty Explorer",
        description: "Complete Easy, Medium and Hard levels.",
        goal: 3,
        progress: stats => stats.levelsCompleted.length
    },
    {
        id: "dedicated-learner",
        icon: "📚",
        title: "Dedicated Learner",
        description: "Complete 10 quizzes.",
        goal: 10,
        progress: stats => stats.completedQuizzes
    },
    {
        id: "consistent-performer",
        icon: "⭐",
        title: "Consistent Performer",
        description: "Score at least 80% in three quizzes.",
        goal: 3,
        progress: stats => stats.highScoreQuizzes
    }
];

function getAchievementStats() {
    const defaults = {
        completedQuizzes: 0,
        perfectScores: 0,
        levelsCompleted: [],
        highScoreQuizzes: 0,
        bestScore: 0,
        totalCorrectAnswers: 0,
        totalQuestionsAnswered: 0,
        recentQuizzes: [],
        componentProgress: {},
        unlocked: []
    };

    try {
        const saved = JSON.parse(
            localStorage.getItem(ACHIEVEMENT_STORAGE_KEY) || "null"
        );

        if (!saved || typeof saved !== "object") return defaults;

        return {
            ...defaults,
            ...saved,
            levelsCompleted: Array.isArray(saved.levelsCompleted)
                ? saved.levelsCompleted
                : [],
            recentQuizzes: Array.isArray(saved.recentQuizzes)
                ? saved.recentQuizzes
                : [],
            totalCorrectAnswers: Number(saved.totalCorrectAnswers) || 0,
            totalQuestionsAnswered: Number(saved.totalQuestionsAnswered) || 0,
            componentProgress: saved.componentProgress && typeof saved.componentProgress === "object"
                ? saved.componentProgress
                : {},
            unlocked: Array.isArray(saved.unlocked)
                ? saved.unlocked
                : []
        };
    } catch (error) {
        console.warn("Achievement progress could not be read:", error);
        return defaults;
    }
}

function saveAchievementStats(stats) {
    try {
        localStorage.setItem(
            ACHIEVEMENT_STORAGE_KEY,
            JSON.stringify(stats)
        );
    } catch (error) {
        console.warn("Achievement progress could not be saved:", error);
    }
}

function recordQuizAchievementProgress() {
    const stats = getAchievementStats();
    const percent = Math.round(score / questions.length * 100);

    stats.completedQuizzes++;
    stats.totalCorrectAnswers += score;
    stats.totalQuestionsAnswered += questions.length;

    stats.recentQuizzes.unshift({
        level: levelName,
        score: score,
        total: questions.length,
        percent: percent,
        completedAt: new Date().toISOString()
    });

    // Keep the dashboard history compact.
    stats.recentQuizzes = stats.recentQuizzes.slice(0, 5);

    if (percent === 100) stats.perfectScores++;
    if (percent >= 80) stats.highScoreQuizzes++;
    if (percent > stats.bestScore) stats.bestScore = percent;

    if (!stats.levelsCompleted.includes(levelName)) {
        stats.levelsCompleted.push(levelName);
    }

    const newlyUnlocked = [];

    achievementDefinitions.forEach(achievement => {
        const earned = achievement.progress(stats) >= achievement.goal;

        if (earned && !stats.unlocked.includes(achievement.id)) {
            stats.unlocked.push(achievement.id);
            newlyUnlocked.push(achievement);
        }
    });

    saveAchievementStats(stats);
    return newlyUnlocked;
}

function recordComponentAnswer(imagePath, correct) {
    const stats = getAchievementStats();
    const componentId = imagePath.split("/").pop().replace(/\.jpg$/i, "");

    if (!componentId) return;

    if (!stats.componentProgress[componentId]) {
        stats.componentProgress[componentId] = {
            attempts: 0,
            correct: 0
        };
    }

    const progress = stats.componentProgress[componentId];
    progress.attempts++;
    if (correct) progress.correct++;

    saveAchievementStats(stats);
}


function openDashboard() {
    renderDashboard();
    showScreen("dashboard");
}

function renderDashboard() {
    const stats = getAchievementStats();
    const average = stats.totalQuestionsAnswered
        ? Math.round(stats.totalCorrectAnswers / stats.totalQuestionsAnswered * 100)
        : null;

    const statItems = [
        [stats.completedQuizzes, "Quizzes completed"],
        [stats.bestScore + "%", "Best score"],
        [average === null ? "—" : average + "%", "Average accuracy"],
        [stats.totalCorrectAnswers, "Correct answers"]
    ];

    const statsContainer = el("dashboard-stats");
    statsContainer.replaceChildren();

    statItems.forEach(([value, label]) => {
        const card = document.createElement("article");
        card.className = "dashboard-stat-card";

        const number = document.createElement("strong");
        number.textContent = value;

        const caption = document.createElement("span");
        caption.textContent = label;

        card.append(number, caption);
        statsContainer.appendChild(card);
    });

    const levelsContainer = el("dashboard-levels");
    levelsContainer.replaceChildren();

    ["Easy", "Medium", "Hard"].forEach(level => {
        const completed = stats.levelsCompleted.includes(level);
        const row = document.createElement("div");
        row.className = "dashboard-level-row";

        const label = document.createElement("span");
        label.className = "dashboard-level-name " + level.toLowerCase();
        label.textContent = level;

        const status = document.createElement("span");
        status.className = "dashboard-level-status" + (completed ? " completed" : "");
        status.textContent = completed ? "Completed ✓" : "Not completed";

        const track = document.createElement("div");
        track.className = "dashboard-level-track";

        const bar = document.createElement("div");
        bar.className = "dashboard-level-bar " + level.toLowerCase();
        bar.style.width = completed ? "100%" : "0%";

        track.appendChild(bar);
        row.append(label, track, status);
        levelsContainer.appendChild(row);
    });

    const history = el("dashboard-history");
    history.replaceChildren();

    if (!stats.recentQuizzes.length) {
        const empty = document.createElement("p");
        empty.className = "dashboard-empty";
        empty.textContent = "Your completed quizzes will appear here.";
        history.appendChild(empty);
        renderHardwareMastery(stats);
        return;
    }

    stats.recentQuizzes.forEach(quiz => {
        const row = document.createElement("article");
        row.className = "dashboard-history-row";

        const details = document.createElement("div");
        details.className = "dashboard-history-details";

        const level = document.createElement("strong");
        level.textContent = quiz.level + " Level";

        const date = document.createElement("span");
        const parsedDate = new Date(quiz.completedAt);
        date.textContent = Number.isNaN(parsedDate.getTime())
            ? "Previous quiz"
            : parsedDate.toLocaleString();

        details.append(level, date);

        const result = document.createElement("div");
        result.className = "dashboard-history-result";

        const scoreText = document.createElement("strong");
        scoreText.textContent = quiz.score + " / " + quiz.total;

        const percent = document.createElement("span");
        percent.textContent = quiz.percent + "%";

        result.append(scoreText, percent);
        row.append(details, result);
        history.appendChild(row);
    });

    renderHardwareMastery(stats);
}


function renderHardwareMastery(stats) {
    const allHardware = getAllHardware();
    const summary = el("hardware-mastery-summary");
    const categoryContainer = el("hardware-category-progress");
    const grid = el("hardware-mastery-grid");

    summary.replaceChildren();
    categoryContainer.replaceChildren();
    grid.replaceChildren();

    const masteredCount = allHardware.filter(item => {
        const progress = stats.componentProgress[item.image];
        return progress && progress.correct >= 3;
    }).length;

    const attemptedCount = allHardware.filter(item => {
        const progress = stats.componentProgress[item.image];
        return progress && progress.attempts > 0;
    }).length;

    [
        [masteredCount + " / " + allHardware.length, "Components mastered"],
        [attemptedCount, "Components practised"],
        [allHardware.length - attemptedCount, "Not tried yet"]
    ].forEach(([value, label]) => {
        const card = document.createElement("div");
        card.className = "hardware-mastery-stat";

        const number = document.createElement("strong");
        number.textContent = value;

        const caption = document.createElement("span");
        caption.textContent = label;

        card.append(number, caption);
        summary.appendChild(card);
    });

    const categories = [...new Set(allHardware.map(item => item.category))];

    categories.forEach(category => {
        const items = allHardware.filter(item => item.category === category);
        const completed = items.filter(item => {
            const progress = stats.componentProgress[item.image];
            return progress && progress.correct >= 3;
        }).length;

        const row = document.createElement("div");
        row.className = "hardware-category-row";

        const heading = document.createElement("div");
        heading.className = "hardware-category-heading";

        const name = document.createElement("strong");
        name.textContent = category;

        const count = document.createElement("span");
        count.textContent = completed + " / " + items.length + " mastered";

        heading.append(name, count);

        const track = document.createElement("div");
        track.className = "hardware-category-track";

        const bar = document.createElement("div");
        bar.className = "hardware-category-bar";
        bar.style.width = (completed / items.length * 100) + "%";

        track.appendChild(bar);
        row.append(heading, track);
        categoryContainer.appendChild(row);
    });

    allHardware.forEach(item => {
        const progress = stats.componentProgress[item.image] || {
            attempts: 0,
            correct: 0
        };
        const mastered = progress.correct >= 3;
        const accuracy = progress.attempts
            ? Math.round(progress.correct / progress.attempts * 100)
            : 0;

        const card = document.createElement("article");
        card.className = "hardware-mastery-card" + (mastered ? " mastered" : "");

        const titleRow = document.createElement("div");
        titleRow.className = "hardware-mastery-title";

        const name = document.createElement("strong");
        name.textContent = item.name;

        const status = document.createElement("span");
        status.className = "hardware-mastery-status" +
            (mastered ? " mastered" : progress.attempts ? " practising" : "");
        status.textContent = mastered
            ? "MASTERED"
            : progress.attempts
                ? "PRACTISING"
                : "NOT TRIED";

        titleRow.append(name, status);

        const details = document.createElement("p");
        details.textContent = progress.attempts
            ? progress.correct + " / 3 correct identifications · " +
              accuracy + "% accuracy"
            : item.difficulty + " level · " + item.category;

        const track = document.createElement("div");
        track.className = "hardware-mastery-track";

        const bar = document.createElement("div");
        bar.className = "hardware-mastery-bar";
        bar.style.width = Math.min(progress.correct / 3 * 100, 100) + "%";

        track.appendChild(bar);
        card.append(titleRow, details, track);
        grid.appendChild(card);
    });
}


function renderAchievementUnlocks(newlyUnlocked) {
    const container = el("achievement-unlocks");
    if (!container) return;

    container.replaceChildren();

    if (!newlyUnlocked.length) return;

    const heading = document.createElement("h3");
    heading.textContent = "Achievement unlocked!";
    container.appendChild(heading);

    newlyUnlocked.forEach(achievement => {
        const card = document.createElement("div");
        card.className = "achievement-unlock-card";

        const icon = document.createElement("span");
        icon.className = "achievement-unlock-icon";
        icon.textContent = achievement.icon;

        const details = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = achievement.title;

        const description = document.createElement("p");
        description.textContent = achievement.description;

        details.append(title, description);
        card.append(icon, details);
        container.appendChild(card);
    });
}

function openAchievements() {
    renderAchievements();
    showScreen("achievements");
}

function renderAchievements() {
    const stats = getAchievementStats();
    const grid = el("achievement-grid");
    const statsContainer = el("achievement-stats");
    const total = achievementDefinitions.length;
    const unlockedCount = stats.unlocked.length;

    statsContainer.replaceChildren();

    [
        [stats.completedQuizzes, "Quizzes completed"],
        [stats.bestScore + "%", "Best score"],
        [unlockedCount + " / " + total, "Badges unlocked"]
    ].forEach(([value, label]) => {
        const card = document.createElement("div");
        card.className = "achievement-stat";

        const number = document.createElement("strong");
        number.textContent = value;

        const caption = document.createElement("span");
        caption.textContent = label;

        card.append(number, caption);
        statsContainer.appendChild(card);
    });

    grid.replaceChildren();

    achievementDefinitions.forEach(achievement => {
        const progress = Math.min(
            achievement.progress(stats),
            achievement.goal
        );
        const unlocked = stats.unlocked.includes(achievement.id);
        const card = document.createElement("article");
        card.className = "achievement-card" + (unlocked ? " unlocked" : "");

        const icon = document.createElement("div");
        icon.className = "achievement-icon";
        icon.textContent = achievement.icon;

        const status = document.createElement("span");
        status.className = "achievement-status";
        status.textContent = unlocked ? "UNLOCKED" : "LOCKED";

        const title = document.createElement("h2");
        title.textContent = achievement.title;

        const description = document.createElement("p");
        description.textContent = achievement.description;

        const progressText = document.createElement("div");
        progressText.className = "achievement-progress-text";
        progressText.textContent = unlocked
            ? "Completed"
            : progress + " / " + achievement.goal;

        const progressTrack = document.createElement("div");
        progressTrack.className = "achievement-progress-track";

        const progressBar = document.createElement("div");
        progressBar.className = "achievement-progress-bar";
        progressBar.style.width =
            (progress / achievement.goal * 100) + "%";

        progressTrack.appendChild(progressBar);
        card.append(icon, status, title, description, progressText, progressTrack);
        grid.appendChild(card);
    });
}


// Fisher-Yates shuffle
function shuffle(list) {

    const shuffled = [...list];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


/* ===================================
   SCREEN NAVIGATION
=================================== */

function showScreen(name) {

    const menu = document.querySelector(".main-menu");

    if (menu) {
        const isRetroPreview =
            document.documentElement.dataset.menuPreview === "retro";

        // In the retro preview, keep the menu above the quiz.
        // The user can scroll down to the quiz instead of the page jumping there.
        menu.style.display =
            name === "menu" || (isRetroPreview && name === "quiz")
                ? "block"
                : "none";
    }

    el("learn-screen").style.display =
        name === "learn" ? "block" : "none";

    el("quiz-screen").style.display =
        name === "quiz" ? "block" : "none";

    el("results-screen").style.display =
        name === "results" ? "block" : "none";

    el("review-screen").style.display =
        name === "review" ? "block" : "none";

    el("achievements-screen").style.display =
        name === "achievements" ? "block" : "none";

    el("dashboard-screen").style.display =
        name === "dashboard" ? "block" : "none";

    el("motherboard-screen").style.display =
        name === "motherboard" ? "block" : "none";
}



/* ===================================
   START GAME
=================================== */

function startGame(level) {

    if (!questionBanks[level]) {
        console.error("Invalid difficulty level:", level);
        return;
    }

    levelName = level;
    difficulty = level.toLowerCase();

    questions = shuffle(questionBanks[level]).map(r => ({

        image: "images/" + r[0] + ".jpg",

        question: "Identify this " + r[1] + ".",

        answer: r[2],

        wrong: r[3],

        explanation: r[4]

    }));

    currentQuestion = 0;
    score = 0;
    missed = [];
    userAnswers = [];
    reviewIndex = 0;
    hints = 3;

    showScreen("quiz");

    showQuestion();
}


/* ===================================
   SHOW QUESTION
=================================== */

function showQuestion() {

    const q = questions[currentQuestion];

    if (!q) return;

    answered = false;

    options = shuffle([q.answer, ...q.wrong]);

    const title = el("level-title");

    title.textContent = levelName + " Level";

    title.classList.remove("easy", "medium", "hard");

    title.classList.add(difficulty);


    // Restart fade-in animation
    const quiz = el("quiz-screen");

    quiz.classList.remove("question-transition");

    void quiz.offsetWidth;

    quiz.classList.add("question-transition");


    el("question").textContent = q.question;


    // Hardware image
    const img = el("hardware-image");
    const missing = el("missing");

    missing.style.display = "none";

    img.style.display = "block";

    img.onerror = function () {

        img.style.display = "none";

        missing.style.display = "block";

        missing.textContent =
            "Picture not found: " + q.image;
    };

    img.src = q.image;


    // Progress and score
    el("question-number").textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;

    el("progress-bar").style.width =
        ((currentQuestion + 1) / questions.length * 100) + "%";

    el("score").textContent = "Score: " + score;


    // Reset feedback and hints
    el("feedback").textContent = "";

    hintUsed = false;

    el("hint-button").textContent =
        "Hint (" + hints + " left)";

    el("hint-button").disabled = hints === 0;


    // Next button
    el("next-button").style.display = "none";

    el("next-button").textContent =
        currentQuestion === questions.length - 1
            ? "See Results"
            : "Next Question";


    // Answer options
    for (let i = 0; i < 4; i++) {

        const button = el("option" + i);

        button.textContent = options[i];

        button.disabled = false;

        button.style.display = "";

        button.classList.remove("correct", "incorrect");
    }
}


/* ===================================
   CHECK ANSWER
=================================== */

function checkAnswer(selectedIndex) {

    if (answered) return;

    if (selectedIndex < 0 || selectedIndex >= options.length) {
        return;
    }

    answered = true;

    el("hint-button").disabled = true;

    const q = questions[currentQuestion];

    const correct = options[selectedIndex] === q.answer;

    // Track repeated identification attempts for this hardware component.
    recordComponentAnswer(q.image, correct);

    // Keep the original answer and option order for the review screen.
    userAnswers[currentQuestion] = {
        question: q.question,
        image: q.image,
        answer: q.answer,
        explanation: q.explanation,
        options: [...options],
        selectedAnswer: options[selectedIndex]
    };


    // Disable all options
    for (let i = 0; i < 4; i++) {

        const button = el("option" + i);

        button.disabled = true;

        if (options[i] === q.answer) {
            button.classList.add("correct");
        }
    }


    if (correct) {

        score++;

        el("feedback").textContent =
            "Correct! " + q.explanation;

    } else {

        missed.push(q.answer);

        el("option" + selectedIndex)
            .classList.add("incorrect");

        el("feedback").textContent =
            "Incorrect! Correct answer: " +
            q.answer + ". " + q.explanation;
    }


    el("score").textContent = "Score: " + score;

    el("next-button").style.display = "block";
}


/* ===================================
   NEXT QUESTION
=================================== */

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();
    }
}


/* ===================================
   FINAL RESULTS
=================================== */

function showResult() {

    const percent =
        Math.round(score / questions.length * 100);

    el("result-ring").style.setProperty("--p", percent);

    el("result-percent").textContent = percent + "%";

    el("result-score").textContent =
        score + " / " + questions.length + " correct";


    el("result-message").textContent =

        percent === 100
            ? "Perfect score! You know your hardware."

        : percent >= 80
            ? "Excellent work! You can identify almost everything."

        : percent >= 60
            ? "Good job! A little more practice and you will master it."

        : percent >= 40
            ? "Getting there. Play again and read each explanation."

        : "Keep practising. The explanations will help you learn.";


    el("result-missed").style.display =
        missed.length ? "block" : "none";

    el("result-missed").textContent =
        "Review these: " + [...new Set(missed)].join(", ");

    const newlyUnlocked = recordQuizAchievementProgress();
    renderAchievementUnlocks(newlyUnlocked);

    showScreen("results");
}


/* ===================================
   QUIZ REVIEW MODE
=================================== */

function openReview() {

    if (!questions.length || userAnswers.length !== questions.length) {
        return;
    }

    reviewIndex = 0;
    showScreen("review");
    renderReviewQuestion();
}


function renderReviewQuestion() {

    const review = userAnswers[reviewIndex];

    if (!review) return;

    el("review-counter").textContent =
        "Question " + (reviewIndex + 1) + " of " + userAnswers.length;

    el("review-question").textContent = review.question;

    const image = el("review-image");
    const missing = el("review-image-missing");

    missing.style.display = "none";
    image.style.display = "block";
    image.onerror = function () {
        image.style.display = "none";
        missing.style.display = "block";
        missing.textContent = "Picture not found: " + review.image;
    };
    image.src = review.image;

    const optionsBox = el("review-options");
    optionsBox.replaceChildren();

    review.options.forEach(option => {

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = option;
        button.disabled = true;

        if (option === review.answer) {
            button.classList.add("review-correct");
        }

        if (option === review.selectedAnswer && option !== review.answer) {
            button.classList.add("review-incorrect");
        }

        if (option === review.selectedAnswer) {
            button.classList.add("review-selected");
        }

        optionsBox.appendChild(button);
    });

    const wasCorrect = review.selectedAnswer === review.answer;

    el("review-verdict").textContent = wasCorrect
        ? "You answered correctly"
        : "Your answer: " + review.selectedAnswer + " — Correct answer: " + review.answer;

    el("review-verdict").className =
        wasCorrect ? "review-verdict correct" : "review-verdict incorrect";

    el("review-explanation").textContent = review.explanation;

    el("review-previous").disabled = reviewIndex === 0;
    el("review-next").disabled = reviewIndex === userAnswers.length - 1;
}


function previousReviewQuestion() {

    if (reviewIndex <= 0) return;

    reviewIndex--;
    renderReviewQuestion();
}


function nextReviewQuestion() {

    if (reviewIndex >= userAnswers.length - 1) return;

    reviewIndex++;
    renderReviewQuestion();
}


function backToResults() {

    showScreen("results");
}


/* ===================================
   REPLAY AND MAIN MENU
=================================== */

function playAgain() {

    startGame(levelName);
}

function goMenu() {

    showScreen("menu");
}


/* ===================================
   HINT SYSTEM
=================================== */

function useHint() {

    if (answered || hintUsed || hints === 0) return;

    hintUsed = true;

    hints--;

    const q = questions[currentQuestion];


    // Find wrong answers
    const wrongIndexes = [0, 1, 2, 3].filter(
        i => options[i] !== q.answer
    );


    // Hide two wrong answers
    shuffle(wrongIndexes)
        .slice(0, 2)
        .forEach(i => {

            el("option" + i).style.display = "none";

        });


    el("hint-button").textContent =
        "Hint (" + hints + " left)";

    el("hint-button").disabled = true;
}


/* ===================================
   LEARN HARDWARE
=================================== */

let selectedHardwareFilter = "All";
let selectedCategoryFilter = "All";


/* ===================================
   HARDWARE CATEGORY MAPPING
=================================== */

const hardwareCategories = {

    cpu: "Processing",
    gpu: "Processing",

    ram: "Memory & Storage",
    ssd: "Memory & Storage",
    hdd: "Memory & Storage",

    keyboard: "Input",
    mouse: "Input",
    webcam: "Input",
    microphone: "Input",

    monitor: "Output",
    printer: "Output",
    speaker: "Output",

    motherboard: "Motherboard",
    hdmi: "Motherboard",
    usb: "Motherboard",
    ethernet: "Motherboard",
    sata: "Motherboard",
    pcie: "Motherboard",
    m2: "Motherboard",
    "cmos-battery": "Motherboard",
    "cpu-socket": "Motherboard",
    dimm: "Motherboard",
    chipset: "Motherboard",
    vrm: "Motherboard",
    "24pin": "Motherboard",
    "cpu-power": "Motherboard",
    "usb-header": "Motherboard",

    psu: "Cooling & Power",
    "cpu-cooler": "Cooling & Power",
    "case-fan": "Cooling & Power"

};


/* ===================================
   OPEN LEARN HARDWARE
=================================== */

function openLearnHardware() {

    selectedHardwareFilter = "All";

    selectedCategoryFilter = "All";

    el("hardware-search").value = "";

    showScreen("learn");

    displayHardware();
}


/* ===================================
   GET ALL 30 COMPONENTS
=================================== */

function getAllHardware() {

    const hardware = [];

    Object.keys(questionBanks).forEach(level => {

        questionBanks[level].forEach(item => {

            hardware.push({

                image: item[0],

                type: item[1],

                name: item[2],

                explanation: item[4],

                difficulty: level,

                category: hardwareCategories[item[0]] || "Other"

            });

        });

    });

    return hardware;
}


/* ===================================
   CATEGORY BUTTON ACTIVE STATE
=================================== */

function updateCategoryButtons() {

    const container = el("category-filters");

    if (!container) return;

    const buttons = container.querySelectorAll("button");

    buttons.forEach(button => {

        let category =
            button.dataset.category ||
            button.textContent.trim();

        // Support alternate button labels
        if (category === "All Categories") {
            category = "All";
        }

        if (category === "Input Devices") {
            category = "Input";
        }

        if (category === "Output Devices") {
            category = "Output";
        }

        button.classList.toggle(
            "active",
            category === selectedCategoryFilter
        );

    });
}


/* ===================================
   DISPLAY HARDWARE CARDS
=================================== */

function displayHardware() {

    const grid = el("hardware-grid");

    const search =
        el("hardware-search").value.toLowerCase().trim();


    // Restore browsing layout
    grid.style.display = "grid";

    el("hardware-search").style.display = "block";

    el("hardware-filters").style.display = "flex";

    el("category-filters").style.display = "flex";

    grid.innerHTML = "";


    // Update active category button
    updateCategoryButtons();


    // Filter components
    const filteredHardware = getAllHardware().filter(item => {

        const matchesLevel =
            selectedHardwareFilter === "All" ||
            item.difficulty === selectedHardwareFilter;

        const matchesCategory =
            selectedCategoryFilter === "All" ||
            item.category === selectedCategoryFilter;

        const matchesSearch =
            item.name.toLowerCase().includes(search) ||
            item.image.toLowerCase().includes(search) ||
            item.category.toLowerCase().includes(search) ||
            item.explanation.toLowerCase().includes(search);

        return matchesLevel && matchesCategory && matchesSearch;

    });


    // No results
    if (filteredHardware.length === 0) {

        grid.style.display = "block";

        grid.textContent = "No components found.";

        return;
    }


    // Create cards
    filteredHardware.forEach(item => {

        const card = document.createElement("div");

        card.className = "hardware-card";


        // Component image
        const img = document.createElement("img");

        img.src = "images/" + item.image + ".jpg";

        img.alt = item.name;

        img.onerror = function () {
            this.alt = "Image not found: " + item.image;
        };


        // Component name
        const title = document.createElement("h3");

        title.textContent = item.name;


        // Difficulty
        const level = document.createElement("p");

        level.textContent = item.difficulty + " Level";


        // Category
        const category = document.createElement("p");

        category.className = "hardware-category";

        category.textContent = item.category;


        card.appendChild(img);

        card.appendChild(title);

        card.appendChild(level);

        card.appendChild(category);


        // Open component details
        card.addEventListener("click", () => {

            showHardwareDetails(item);

        });


        grid.appendChild(card);

    });
}


/* ===================================
   FILTER BY DIFFICULTY
=================================== */

function filterHardware(level) {

    selectedHardwareFilter = level;

    displayHardware();
}


/* ===================================
   FILTER BY CATEGORY
=================================== */

function filterCategory(category) {

    selectedCategoryFilter = category;

    displayHardware();
}


/* ===================================
   COMPONENT DETAIL VIEW
=================================== */

function showHardwareDetails(item) {

    const grid = el("hardware-grid");

    const details = hardwareDetails[item.image];


    // Hide all search and filter controls
    el("hardware-search").style.display = "none";

    el("hardware-filters").style.display = "none";

    el("category-filters").style.display = "none";


    // Change grid to detail layout
    grid.style.display = "block";

    grid.innerHTML = "";


    const detail = document.createElement("div");

    detail.className = "hardware-detail";


    // Back button
    const backButton = document.createElement("button");

    backButton.textContent = "← Back to Components";

    backButton.onclick = displayHardware;


    // Component name
    const title = document.createElement("h2");

    title.textContent = item.name;


    // Difficulty
    const level = document.createElement("p");

    level.textContent = item.difficulty + " Level";


    // Category
    const category = document.createElement("p");

    category.textContent = "Category: " + item.category;


    // Component image
    const img = document.createElement("img");

    img.src = "images/" + item.image + ".jpg";

    img.alt = item.name;

    img.className = "hardware-detail-image";

    img.onerror = function () {

        this.style.display = "none";

        const error = document.createElement("p");

        error.textContent =
            "Picture not found: images/" + item.image + ".jpg";

        detail.insertBefore(error, functionHeading);

    };


    detail.appendChild(backButton);

    detail.appendChild(title);

    detail.appendChild(level);

    detail.appendChild(category);

    detail.appendChild(img);


    // Check if detailed information exists
    if (!details) {

        const error = document.createElement("p");

        error.textContent =
            "Detailed information for this component is not available yet.";

        detail.appendChild(error);

        grid.appendChild(detail);

        return;
    }


    // Function section
    const functionHeading = document.createElement("h3");

    functionHeading.textContent = "What does it do?";

    const functionText = document.createElement("p");

    functionText.textContent = details.function;


    // Location section
    const locationHeading = document.createElement("h3");

    locationHeading.textContent = "Where is it located?";

    const locationText = document.createElement("p");

    locationText.textContent = details.location;


    // Practical use section
    const useHeading = document.createElement("h3");

    useHeading.textContent = "What is it used for?";

    const useText = document.createElement("p");

    useText.textContent = details.use;


    // Add information
    detail.appendChild(functionHeading);

    detail.appendChild(functionText);

    detail.appendChild(locationHeading);

    detail.appendChild(locationText);

    detail.appendChild(useHeading);

    detail.appendChild(useText);


    grid.appendChild(detail);
}


/* ===================================
   HARDWARE SEARCH
=================================== */

el("hardware-search").addEventListener(
    "input",
    displayHardware
);


/* ===================================
   INITIAL CHECK
=================================== */

// Check that all 30 components have categories
const allHardware = getAllHardware();

if (allHardware.length !== 30) {

    console.warn(
        "Expected 30 hardware components, found:",
        allHardware.length
    );

}

allHardware.forEach(item => {

    if (!hardwareCategories[item.image]) {

        console.warn(
            "Missing category for:",
            item.image
        );

    }

});


/* ===================================
   LIGHT / DARK / CYBERPUNK THEMES
=================================== */

// Optional, temporary visual preview: open the site with ?menu=retro.
// This only changes the main-menu appearance; it does not save or replace the normal theme.
(function initializeMenuPreview() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("menu") === "retro") {
        document.body.dataset.menuPreview = "retro";
    }
})();

const availableThemes = ["light", "dark", "cyberpunk"];

function applyTheme(theme) {

    const selectedTheme = availableThemes.includes(theme) ? theme : "light";
    const selector = document.getElementById("theme-select");

    document.body.dataset.theme = selectedTheme;

    if (selector) {
        selector.value = selectedTheme;
    }

    // Keep the preview's segmented theme controls synchronized with the saved theme.
    document.querySelectorAll(".theme-pill").forEach(button => {
        const isActive = button.dataset.themeValue === selectedTheme;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}


function changeTheme(theme) {

    const selectedTheme = availableThemes.includes(theme) ? theme : "light";

    applyTheme(selectedTheme);

    try {
        localStorage.setItem("computerSimulatorTheme", selectedTheme);
    } catch (error) {
        console.warn("Theme preference could not be saved:", error);
    }
}


// Light mode is the default for first-time visitors.
// A previously selected theme is restored when the game is reopened.
(function initializeTheme() {

    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem("computerSimulatorTheme") || "light";
    } catch (error) {
        console.warn("Saved theme could not be read:", error);
    }

    applyTheme(savedTheme);
})();
