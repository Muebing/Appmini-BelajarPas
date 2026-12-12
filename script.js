// Data kuis
const questions = [
    {
        question: "Ketika belajar materi baru, saya lebih suka:",
        options: [
            { text: "Melihat diagram, gambar, atau video", type: "visual" },
            { text: "Mendengarkan penjelasan atau diskusi", type: "auditori" },
            { text: "Langsung praktik atau mencoba sendiri", type: "kinestetik" }
        ]
    },
    {
        question: "Saat mengingat informasi, saya lebih mudah dengan:",
        options: [
            { text: "Membayangkan gambar atau warna", type: "visual" },
            { text: "Mengulang kata-kata dalam hati", type: "auditori" },
            { text: "Menggerakkan tubuh atau menulis", type: "kinestetik" }
        ]
    },
    {
        question: "Saya paling fokus ketika:",
        options: [
            { text: "Membaca buku atau melihat presentasi", type: "visual" },
            { text: "Mendengarkan podcast atau ceramah", type: "auditori" },
            { text: "Melakukan eksperimen atau aktivitas fisik", type: "kinestetik" }
        ]
    },
    {
        question: "Jika diminta menjelaskan sesuatu, saya akan:",
        options: [
            { text: "Menggambar atau membuat sketsa", type: "visual" },
            { text: "Berbicara dan menjelaskan dengan kata-kata", type: "auditori" },
            { text: "Mendemonstrasikan atau memperagakan", type: "kinestetik" }
        ]
    },
    {
        question: "Saat belajar bahasa baru, saya lebih suka:",
        options: [
            { text: "Melihat tulisan dan membaca teks", type: "visual" },
            { text: "Mendengarkan dan meniru pengucapan", type: "auditori" },
            { text: "Menulis berulang kali atau role-play", type: "kinestetik" }
        ]
    },
    {
        question: "Di kelas, saya paling terbantu dengan:",
        options: [
            { text: "Catatan visual, mind map, atau slide", type: "visual" },
            { text: "Diskusi kelompok atau tanya jawab", type: "auditori" },
            { text: "Praktikum, simulasi, atau permainan", type: "kinestetik" }
        ]
    },
    {
        question: "Ketika merasa bosan, saya suka:",
        options: [
            { text: "Menonton video atau melihat gambar", type: "visual" },
            { text: "Mendengarkan musik atau berbicara", type: "auditori" },
            { text: "Berjalan-jalan atau bergerak", type: "kinestetik" }
        ]
    },
    {
        question: "Saya lebih mudah mengikuti petunjuk dengan:",
        options: [
            { text: "Diagram atau peta visual", type: "visual" },
            { text: "Instruksi lisan yang dijelaskan", type: "auditori" },
            { text: "Mencoba sendiri sambil praktik", type: "kinestetik" }
        ]
    }
];

// Data hasil
const results = {
    visual: {
        title: "Visual Learner",
        description: "Kamu belajar paling baik melalui apa yang kamu lihat! Otak kamu bekerja optimal dengan gambar, diagram, warna, dan visualisasi. Kamu cenderung mengingat informasi dengan membayangkan bentuk dan pola visual.",
        tips: [
            "Gunakan highlighter warna-warni untuk menandai catatan penting",
            "Buat mind map atau diagram untuk merangkum materi",
            "Tonton video edukatif dan presentasi visual saat belajar"
        ]
    },
    auditori: {
        title: "Auditory Learner",
        description: "Kamu belajar paling baik melalui apa yang kamu dengar! Otak kamu optimal dengan suara, diskusi, dan penjelasan verbal. Kamu cenderung mengingat informasi dengan mengulang kata-kata atau mendengarkan ulang.",
        tips: [
            "Rekam penjelasan dan dengarkan ulang saat belajar",
            "Ikut diskusi kelompok atau jelaskan materi ke orang lain",
            "Dengarkan podcast edukatif atau audiobook"
        ]
    },
    kinestetik: {
        title: "Kinesthetic Learner",
        description: "Kamu belajar paling baik melalui praktik langsung! Otak kamu optimal dengan gerakan, sentuhan, dan pengalaman nyata. Kamu cenderung mengingat informasi dengan melakukan atau mencoba sendiri.",
        tips: [
            "Praktikkan langsung konsep yang dipelajari",
            "Buat model atau eksperimen untuk memahami materi",
            "Belajar sambil berjalan atau gunakan gerakan untuk mengingat"
        ]
    }
};

// State aplikasi
let currentQuestion = 0;
let answers = [];
let userData = {};

// Elemen DOM
const landingSection = document.getElementById('landing');
const quizSection = document.getElementById('quiz');
const formSection = document.getElementById('form');
const resultSection = document.getElementById('result');
const quizContainer = document.querySelector('.quiz-container');

const navStartBtn = document.getElementById('navStartBtn');
const heroStartBtn = document.getElementById('heroStartBtn');
const ctaStartBtn = document.getElementById('ctaStartBtn');
const questionNumber = document.getElementById('questionNumber');
const progressBar = document.getElementById('progressBar');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');

const userForm = document.getElementById('userForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');

const userName = document.getElementById('userName');
const resultType = document.getElementById('resultType');
const resultDescription = document.getElementById('resultDescription');
const tipsList = document.getElementById('tipsList');
const retakeBtn = document.getElementById('retakeBtn');

// Event listeners
navStartBtn.addEventListener('click', startQuiz);
heroStartBtn.addEventListener('click', startQuiz);
ctaStartBtn.addEventListener('click', startQuiz);
userForm.addEventListener('submit', handleFormSubmit);
retakeBtn.addEventListener('click', resetQuiz);

// Fungsi mulai kuis
function startQuiz() {
    landingSection.classList.remove('active');
    quizContainer.style.display = 'flex';
    showSection(quizSection);
    currentQuestion = 0;
    answers = [];
    displayQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Tampilkan pertanyaan
function displayQuestion() {
    const question = questions[currentQuestion];
    
    questionNumber.textContent = currentQuestion + 1;
    questionText.textContent = question.question;
    
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    progressBar.style.width = progress + '%';
    
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option.text;
        button.addEventListener('click', () => selectAnswer(option.type, button));
        optionsContainer.appendChild(button);
    });
}

// Pilih jawaban
function selectAnswer(type, button) {
    answers.push(type);
    
    const allButtons = optionsContainer.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.classList.remove('selected'));
    button.classList.add('selected');
    
    setTimeout(() => {
        currentQuestion++;
        
        if (currentQuestion < questions.length) {
            displayQuestion();
        } else {
            showSection(formSection);
        }
    }, 300);
}

// Handle form submit
function handleFormSubmit(e) {
    e.preventDefault();
    
    nameError.textContent = '';
    emailError.textContent = '';
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    
    let isValid = true;
    
    if (name.length < 3) {
        nameError.textContent = 'Nama minimal 3 karakter';
        isValid = false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        emailError.textContent = 'Format email tidak valid';
        isValid = false;
    }
    
    if (isValid) {
        userData = { name, email };
        showResult();
    }
}

// Tampilkan hasil
function showResult() {
    const counts = {
        visual: 0,
        auditori: 0,
        kinestetik: 0
    };
    
    answers.forEach(answer => {
        counts[answer]++;
    });
    
    let dominantType = 'visual';
    let maxCount = counts.visual;
    
    if (counts.auditori > maxCount) {
        dominantType = 'auditori';
        maxCount = counts.auditori;
    }
    
    if (counts.kinestetik > maxCount) {
        dominantType = 'kinestetik';
        maxCount = counts.kinestetik;
    }
    
    const result = results[dominantType];
    
    userName.textContent = userData.name;
    resultType.textContent = result.title;
    resultDescription.textContent = result.description;
    
    tipsList.innerHTML = '';
    result.tips.forEach(tip => {
        const li = document.createElement('li');
        li.textContent = tip;
        tipsList.appendChild(li);
    });
    
    showSection(resultSection);
}

// Reset kuis
function resetQuiz() {
    currentQuestion = 0;
    answers = [];
    userData = {};
    nameInput.value = '';
    emailInput.value = '';
    nameError.textContent = '';
    emailError.textContent = '';
    quizContainer.style.display = 'none';
    landingSection.classList.add('active');
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Fungsi helper untuk menampilkan section
function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    section.classList.add('active');
}
