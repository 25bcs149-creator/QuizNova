"use strict";

const QUIZZES = [
  { id: "html", title: "HTML Foundations", category: "HTML", difficulty: "Easy", description: "Learn the building blocks behind every web page.", icon: "〈〉", color: "blue", questions: [
    { type: "Multiple choice", text: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Machine Language", "HyperTool Multi Language", "Home Tool Markup Language"], answer: 0, explanation: "HTML stands for HyperText Markup Language. It describes the structure and meaning of web content." },
    { type: "True or false", text: "The <title> element usually appears inside the <head> element.", options: ["True", "False"], answer: 0, explanation: "The title belongs in the document head and is commonly shown in the browser tab." },
    { type: "Multiple choice", text: "Which element creates a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1, explanation: "The anchor element, written as <a>, creates a hyperlink. Its href attribute gives the destination." },
    { type: "Multiple choice", text: "Which attribute provides alternative text for an image?", options: ["title", "src", "alt", "name"], answer: 2, explanation: "The alt attribute describes an image for assistive technology and when the image cannot load." },
    { type: "True or false", text: "HTML elements can have semantic meaning, such as <nav> for navigation.", options: ["True", "False"], answer: 0, explanation: "Semantic elements communicate the purpose of content to browsers, developers, and assistive technology." },
    { type: "Multiple choice", text: "Which element represents the main content of a page?", options: ["<body>", "<main>", "<section>", "<content>"], answer: 1, explanation: "The <main> element identifies the page's primary content." },
    { type: "Multiple choice", text: "Which heading is generally the most important?", options: ["<h6>", "<head>", "<h1>", "<header>"], answer: 2, explanation: "<h1> is the highest-level heading in the heading hierarchy." },
    { type: "True or false", text: "A button can be used to submit a form.", options: ["True", "False"], answer: 0, explanation: "A button inside a form submits it by default, unless its type is set to button or reset." },
    { type: "Multiple choice", text: "Which attribute connects a label to an input by id?", options: ["for", "target", "field", "bind"], answer: 0, explanation: "The label's for value should match the input's id." },
    { type: "Multiple choice", text: "Which declaration tells the browser to use modern HTML?", options: ["<html5>", "<!DOCTYPE html>", "<doctype=5>", "<meta html=5>"], answer: 1, explanation: "<!DOCTYPE html> is the short doctype declaration for modern HTML." }
  ] },
  { id: "css", title: "CSS Essentials", category: "CSS", difficulty: "Easy", description: "Make the web clearer, brighter, and more you.", icon: "✳", color: "pink", questions: [
    { type: "Multiple choice", text: "What does CSS stand for?", options: ["Creative Style System", "Cascading Style Sheets", "Computer Styled Sections", "Colorful Sheet Syntax"], answer: 1, explanation: "CSS means Cascading Style Sheets and controls how HTML content is presented." },
    { type: "True or false", text: "The CSS color property changes an element's text color.", options: ["True", "False"], answer: 0, explanation: "The color property sets the foreground text color; background-color controls the background." },
    { type: "Multiple choice", text: "Which selector targets an element with id='intro'?", options: [".intro", "intro", "#intro", "*intro"], answer: 2, explanation: "A hash marks an ID selector in CSS." },
    { type: "Multiple choice", text: "Which property adds space inside an element's border?", options: ["margin", "padding", "gap", "outline"], answer: 1, explanation: "Padding is the space between content and border. Margin is outside the border." },
    { type: "True or false", text: "Flexbox is a CSS layout model.", options: ["True", "False"], answer: 0, explanation: "Flexbox arranges items along a row or column and helps distribute available space." },
    { type: "Multiple choice", text: "Which value makes an element a flex container?", options: ["position: flex", "display: flex", "layout: flex", "flex: display"], answer: 1, explanation: "Setting display to flex turns an element into a flex container." },
    { type: "Multiple choice", text: "Which property rounds an element's corners?", options: ["corner-radius", "border-round", "border-radius", "radius"], answer: 2, explanation: "border-radius controls the rounding of an element's corners." },
    { type: "True or false", text: "A class selector begins with a period.", options: ["True", "False"], answer: 0, explanation: "For example, .card selects elements with class='card'." },
    { type: "Multiple choice", text: "Which unit is relative to the root font size?", options: ["px", "rem", "vh", "%"], answer: 1, explanation: "The rem unit is based on the font size of the root element." },
    { type: "Multiple choice", text: "Which property controls the space between grid tracks?", options: ["padding", "spacing", "gap", "track-space"], answer: 2, explanation: "The gap property sets spacing between rows and columns in grid and flex layouts." }
  ] },
  { id: "javascript", title: "JavaScript Jumpstart", category: "JavaScript", difficulty: "Medium", description: "Explore the language that brings web pages to life.", icon: "JS", color: "yellow", questions: [
    { type: "Multiple choice", text: "Which keyword declares a block-scoped variable that can be reassigned?", options: ["const", "let", "static", "define"], answer: 1, explanation: "let creates a block-scoped variable that can be reassigned." },
    { type: "True or false", text: "JavaScript arrays use zero-based indexing.", options: ["True", "False"], answer: 0, explanation: "The first item in a JavaScript array is at index 0." },
    { type: "Multiple choice", text: "Which method adds an item to the end of an array?", options: ["append()", "push()", "add()", "insertEnd()"], answer: 1, explanation: "Array.prototype.push() adds one or more values to the end of an array." },
    { type: "Multiple choice", text: "What does === check?", options: ["Value only", "Type only", "Value and type", "Whether values are strings"], answer: 2, explanation: "Strict equality checks that both value and type are equal without coercion." },
    { type: "True or false", text: "A JavaScript function can return a value.", options: ["True", "False"], answer: 0, explanation: "The return statement sends a value back from a function." },
    { type: "Multiple choice", text: "Which method selects the first matching element?", options: ["document.getAll()", "document.querySelector()", "document.find()", "document.select()"], answer: 1, explanation: "querySelector returns the first element matching a CSS selector." },
    { type: "Multiple choice", text: "Which event commonly fires when a button is activated?", options: ["change", "hover", "click", "pressing"], answer: 2, explanation: "The click event fires when an element is clicked or activated in an equivalent way." },
    { type: "True or false", text: "JSON.stringify converts a JavaScript value to a JSON string.", options: ["True", "False"], answer: 0, explanation: "JSON.stringify serializes a supported JavaScript value into a JSON string." },
    { type: "Multiple choice", text: "Which keyword is used to create a class?", options: ["object", "class", "prototype", "struct"], answer: 1, explanation: "The class keyword defines a class in JavaScript." },
    { type: "Multiple choice", text: "What does addEventListener do?", options: ["Adds a CSS rule", "Connects a function to an event", "Creates an HTML element", "Starts a timer"], answer: 1, explanation: "addEventListener registers a function to run when a particular event occurs." }
  ] },
  { id: "python", title: "Python Basics", category: "Python", difficulty: "Easy", description: "Get comfortable with a friendly, readable language.", icon: "Py", color: "blue", questions: [
    { type: "Multiple choice", text: "Which function displays output in Python?", options: ["echo()", "show()", "print()", "write()"], answer: 2, explanation: "print() writes text or other values to standard output." },
    { type: "True or false", text: "Python uses indentation to mark code blocks.", options: ["True", "False"], answer: 0, explanation: "Indentation is part of Python syntax and groups statements into blocks." },
    { type: "Multiple choice", text: "Which symbol begins a single-line comment?", options: ["//", "#", "<!--", "**"], answer: 1, explanation: "A hash begins a single-line comment in Python." },
    { type: "Multiple choice", text: "Which collection stores key-value pairs?", options: ["list", "tuple", "dictionary", "set"], answer: 2, explanation: "A Python dictionary maps keys to values." },
    { type: "True or false", text: "Python list indexing starts at zero.", options: ["True", "False"], answer: 0, explanation: "Like many programming languages, Python lists use zero-based indexing." },
    { type: "Multiple choice", text: "How do you define a function?", options: ["function greet():", "def greet():", "make greet():", "fun greet():"], answer: 1, explanation: "The def keyword starts a function definition in Python." },
    { type: "Multiple choice", text: "Which type represents a whole number?", options: ["str", "float", "int", "bool"], answer: 2, explanation: "int represents integers, or whole numbers." },
    { type: "True or false", text: "The expression 3 == 3 evaluates to True.", options: ["True", "False"], answer: 0, explanation: "The equality operator == compares two values; here they are equal." },
    { type: "Multiple choice", text: "Which keyword starts a conditional branch?", options: ["when", "if", "check", "case"], answer: 1, explanation: "if introduces a conditional statement in Python." },
    { type: "Multiple choice", text: "Which method adds an item to a list?", options: ["push()", "append()", "insertLast()", "addEnd()"], answer: 1, explanation: "append() adds an item to the end of a list." }
  ] },
  { id: "java", title: "Java Foundations", category: "Java", difficulty: "Medium", description: "Test your knowledge of classes, types, and syntax.", icon: "J", color: "orange", questions: [
    { type: "Multiple choice", text: "Which method is the usual entry point of a Java application?", options: ["run()", "start()", "main()", "init()"], answer: 2, explanation: "A standard Java application starts from a main method with a specific signature." },
    { type: "True or false", text: "Java is statically typed.", options: ["True", "False"], answer: 0, explanation: "Java checks variable types as part of compilation." },
    { type: "Multiple choice", text: "Which keyword creates a subclass relationship?", options: ["implements", "extends", "inherits", "using"], answer: 1, explanation: "A Java class uses extends to inherit from another class." },
    { type: "Multiple choice", text: "Which type stores a true or false value?", options: ["bit", "Boolean", "boolean", "truth"], answer: 2, explanation: "The primitive Java type boolean stores true or false." },
    { type: "True or false", text: "Java source files commonly use the .java extension.", options: ["True", "False"], answer: 0, explanation: "Java source code is stored in files with a .java extension." },
    { type: "Multiple choice", text: "Which keyword creates an object from a class?", options: ["create", "new", "object", "make"], answer: 1, explanation: "The new keyword creates an instance of a class." },
    { type: "Multiple choice", text: "Which collection type is designed for a resizable ordered list?", options: ["HashMap", "TreeSet", "ArrayList", "StringBuilder"], answer: 2, explanation: "ArrayList is a resizable array implementation of the List interface." },
    { type: "True or false", text: "A Java class can contain fields and methods.", options: ["True", "False"], answer: 0, explanation: "Classes can define state through fields and behavior through methods." },
    { type: "Multiple choice", text: "Which access modifier makes a member available from any class?", options: ["private", "protected", "public", "package"], answer: 2, explanation: "public allows access wherever the containing type is accessible." },
    { type: "Multiple choice", text: "What is a constructor mainly used for?", options: ["Ending a program", "Initializing a new object", "Importing a package", "Repeating a loop"], answer: 1, explanation: "A constructor initializes a newly created object." }
  ] },
  { id: "data-structures", title: "Data Structures", category: "Data Structures", difficulty: "Hard", description: "See how well you know the ways data is organized.", icon: "▤", color: "purple", questions: [
    { type: "Multiple choice", text: "Which structure follows Last In, First Out?", options: ["Queue", "Stack", "Graph", "Heap"], answer: 1, explanation: "A stack removes the most recently added item first." },
    { type: "True or false", text: "A queue commonly follows First In, First Out.", options: ["True", "False"], answer: 0, explanation: "A queue removes items in the order they were added." },
    { type: "Multiple choice", text: "What is the average lookup time for a well-distributed hash table?", options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], answer: 2, explanation: "Hash tables offer average constant-time lookup, though worst cases can be slower." },
    { type: "Multiple choice", text: "Which traversal visits a binary search tree in sorted order?", options: ["Preorder", "Inorder", "Postorder", "Level order"], answer: 1, explanation: "Inorder traversal visits left subtree, node, then right subtree." },
    { type: "True or false", text: "A linked list node can store a reference to the next node.", options: ["True", "False"], answer: 0, explanation: "Each node in a singly linked list points to the next node." },
    { type: "Multiple choice", text: "Which structure is commonly used for breadth-first search?", options: ["Stack", "Queue", "Set only", "Array only"], answer: 1, explanation: "Breadth-first search uses a queue to visit nodes in layers." },
    { type: "Multiple choice", text: "In a min-heap, where is the smallest element found?", options: ["At the root", "At the last leaf", "At any leaf", "In the middle"], answer: 0, explanation: "The min-heap property keeps the smallest value at the root." },
    { type: "True or false", text: "A graph can contain cycles.", options: ["True", "False"], answer: 0, explanation: "A graph may be cyclic or acyclic depending on its edges." },
    { type: "Multiple choice", text: "Which data structure is a natural fit for undo history?", options: ["Stack", "Queue", "Matrix", "Tree"], answer: 0, explanation: "Undo operations often use a stack because the most recent action is undone first." },
    { type: "Multiple choice", text: "What does a balanced search tree aim to keep small?", options: ["Number of values", "Tree height", "Key size", "Number of leaves"], answer: 1, explanation: "Balancing limits tree height to keep search and update operations efficient." }
  ] },
  { id: "general-knowledge", title: "General Knowledge Mix", category: "General Knowledge", difficulty: "Medium", description: "A little bit of everything, all in one quiz.", icon: "✦", color: "orange", questions: [
    { type: "Multiple choice", text: "Which is the largest ocean on Earth?", options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"], answer: 2, explanation: "The Pacific Ocean is the largest ocean on Earth." },
    { type: "True or false", text: "A leap year usually has 366 days.", options: ["True", "False"], answer: 0, explanation: "Leap years add an extra day to February, making 366 days in total." },
    { type: "Multiple choice", text: "Which is the capital of Japan?", options: ["Kyoto", "Tokyo", "Osaka", "Sapporo"], answer: 1, explanation: "Tokyo is the capital of Japan." },
    { type: "Multiple choice", text: "How many sides does a hexagon have?", options: ["Five", "Six", "Seven", "Eight"], answer: 1, explanation: "A hexagon is a polygon with six sides." },
    { type: "True or false", text: "The equator divides Earth into Northern and Southern Hemispheres.", options: ["True", "False"], answer: 0, explanation: "The equator is the imaginary line that separates Earth's northern and southern halves." },
    { type: "Multiple choice", text: "Which language is primarily spoken in Brazil?", options: ["Spanish", "Portuguese", "French", "Italian"], answer: 1, explanation: "Portuguese is the official and most widely spoken language in Brazil." },
    { type: "Multiple choice", text: "Which planet is famous for its prominent rings?", options: ["Mars", "Saturn", "Mercury", "Venus"], answer: 1, explanation: "Saturn's large and visible ring system is especially well known." },
    { type: "True or false", text: "The United Nations was founded after World War II.", options: ["True", "False"], answer: 0, explanation: "The United Nations was established in 1945, near the end of World War II." },
    { type: "Multiple choice", text: "Which instrument measures temperature?", options: ["Barometer", "Thermometer", "Altimeter", "Compass"], answer: 1, explanation: "A thermometer is used to measure temperature." },
    { type: "Multiple choice", text: "Which color is made by mixing blue and yellow paint?", options: ["Purple", "Green", "Orange", "Pink"], answer: 1, explanation: "Mixing blue and yellow pigment typically makes green." }
  ] },
  { id: "science", title: "Science Spotlight", category: "Science", difficulty: "Medium", description: "From tiny atoms to the stars above us.", icon: "⚛", color: "blue", questions: [
    { type: "Multiple choice", text: "What is the chemical symbol for water?", options: ["CO₂", "H₂O", "O₂", "NaCl"], answer: 1, explanation: "A water molecule contains two hydrogen atoms and one oxygen atom." },
    { type: "True or false", text: "Earth orbits the Sun.", options: ["True", "False"], answer: 0, explanation: "Earth travels around the Sun in an orbit." },
    { type: "Multiple choice", text: "Which gas do plants absorb during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: 2, explanation: "Plants use carbon dioxide and water to make sugars during photosynthesis." },
    { type: "Multiple choice", text: "What is the center of an atom called?", options: ["Electron cloud", "Nucleus", "Shell", "Proton field"], answer: 1, explanation: "An atom's nucleus contains protons and usually neutrons." },
    { type: "True or false", text: "Sound travels through a vacuum in the same way it travels through air.", options: ["True", "False"], answer: 1, explanation: "Sound needs a medium such as air, liquid, or solid to travel; a vacuum has no medium." },
    { type: "Multiple choice", text: "Which force pulls objects toward Earth?", options: ["Friction", "Magnetism", "Gravity", "Tension"], answer: 2, explanation: "Gravity attracts masses and gives objects weight near Earth." },
    { type: "Multiple choice", text: "What is the basic unit of life?", options: ["Atom", "Cell", "Organ", "Tissue"], answer: 1, explanation: "The cell is the smallest unit generally considered living." },
    { type: "True or false", text: "Light travels faster than sound in air.", options: ["True", "False"], answer: 0, explanation: "Light travels far faster than sound, which is why distant lightning is seen before thunder is heard." },
    { type: "Multiple choice", text: "Which part of a plant commonly absorbs water from soil?", options: ["Leaves", "Flowers", "Roots", "Fruit"], answer: 2, explanation: "Roots absorb water and minerals from the soil." },
    { type: "Multiple choice", text: "Which state of matter has a fixed shape and volume?", options: ["Gas", "Liquid", "Plasma", "Solid"], answer: 3, explanation: "A solid generally keeps a fixed shape and volume." }
  ] },
  { id: "mathematics", title: "Maths in Motion", category: "Mathematics", difficulty: "Hard", description: "Warm up your number sense and problem solving.", icon: "∑", color: "purple", questions: [
    { type: "Multiple choice", text: "What is 12 × 8?", options: ["86", "92", "96", "108"], answer: 2, explanation: "12 multiplied by 8 equals 96." },
    { type: "True or false", text: "A right angle measures 90 degrees.", options: ["True", "False"], answer: 0, explanation: "A right angle is exactly 90 degrees." },
    { type: "Multiple choice", text: "What is the square root of 144?", options: ["10", "11", "12", "14"], answer: 2, explanation: "12 × 12 = 144, so the principal square root is 12." },
    { type: "Multiple choice", text: "What is 3/4 as a percentage?", options: ["25%", "50%", "75%", "80%"], answer: 2, explanation: "3 divided by 4 is 0.75, which is 75 percent." },
    { type: "True or false", text: "The sum of the interior angles of a triangle is 180 degrees in Euclidean geometry.", options: ["True", "False"], answer: 0, explanation: "In standard Euclidean geometry, a triangle's interior angles add to 180 degrees." },
    { type: "Multiple choice", text: "What is the next prime number after 7?", options: ["8", "9", "10", "11"], answer: 3, explanation: "11 is prime; 8, 9, and 10 are composite." },
    { type: "Multiple choice", text: "If x + 5 = 12, what is x?", options: ["5", "7", "12", "17"], answer: 1, explanation: "Subtract 5 from both sides to get x = 7." },
    { type: "True or false", text: "The number 1 is a prime number.", options: ["True", "False"], answer: 1, explanation: "A prime number has exactly two distinct positive divisors. The number 1 has only one." },
    { type: "Multiple choice", text: "What is the perimeter of a square with side length 6?", options: ["12", "24", "30", "36"], answer: 1, explanation: "A square has four equal sides, so its perimeter is 4 × 6 = 24." },
    { type: "Multiple choice", text: "What is 2 to the power of 5?", options: ["10", "16", "25", "32"], answer: 3, explanation: "2⁵ means 2 × 2 × 2 × 2 × 2, which equals 32." }
  ] },
  { id: "computer-fundamentals", title: "Computer Fundamentals", category: "Computer Fundamentals", difficulty: "Easy", description: "Know your way around the essential computer concepts.", icon: "▣", color: "pink", questions: [
    { type: "Multiple choice", text: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Core Program Utility", "Central Power User"], answer: 0, explanation: "CPU stands for Central Processing Unit, which executes instructions in a computer." },
    { type: "True or false", text: "RAM is generally volatile memory.", options: ["True", "False"], answer: 0, explanation: "RAM usually loses its stored data when power is turned off." },
    { type: "Multiple choice", text: "Which one is an input device?", options: ["Monitor", "Printer", "Keyboard", "Speaker"], answer: 2, explanation: "A keyboard sends input to a computer." },
    { type: "Multiple choice", text: "What is the smallest common unit of digital information?", options: ["Byte", "Bit", "Kilobyte", "Pixel"], answer: 1, explanation: "A bit is a binary digit that can represent 0 or 1." },
    { type: "True or false", text: "An operating system helps manage computer hardware and software.", options: ["True", "False"], answer: 0, explanation: "An operating system manages resources and provides services for applications." },
    { type: "Multiple choice", text: "Which is an example of secondary storage?", options: ["CPU register", "Cache", "SSD", "RAM"], answer: 2, explanation: "An SSD stores data persistently, even when the computer is off." },
    { type: "Multiple choice", text: "What does URL identify?", options: ["A web resource address", "A computer's power supply", "A type of keyboard", "A programming loop"], answer: 0, explanation: "A URL is an address that identifies a resource on a network." },
    { type: "True or false", text: "A byte is commonly made up of eight bits.", options: ["True", "False"], answer: 0, explanation: "A byte is conventionally eight bits." },
    { type: "Multiple choice", text: "Which software is used to browse websites?", options: ["Compiler", "Web browser", "Spreadsheet", "Device driver"], answer: 1, explanation: "A web browser requests and displays web pages." },
    { type: "Multiple choice", text: "Which number system uses only 0 and 1?", options: ["Decimal", "Hexadecimal", "Binary", "Octal"], answer: 2, explanation: "Binary is a base-2 number system using the digits 0 and 1." }
  ] }
];

const STORAGE_KEYS = { session: "quiznovaCurrentQuiz", history: "quiznovaHistory", profile: "quiznovaProfile", xp: "quiznovaTotalXp", streak: "quiznovaStreak", badges: "quiznovaAchievements", bookmarks: "quiznovaBookmarks", theme: "quiznovaTheme" };
const LEADERBOARD_DATA = {
  weekly: [{ name: "Avery Chen", initials: "AC", quizzes: 18, points: 1640 }, { name: "Jordan Lee", initials: "JL", quizzes: 15, points: 1420 }, { name: "Sam Rivera", initials: "SR", quizzes: 13, points: 1285 }, { name: "Taylor Brooks", initials: "TB", quizzes: 11, points: 1120 }, { name: "Morgan Patel", initials: "MP", quizzes: 9, points: 980 }],
  daily: [{ name: "Jordan Lee", initials: "JL", quizzes: 4, points: 420 }, { name: "Avery Chen", initials: "AC", quizzes: 4, points: 390 }, { name: "Riley Kim", initials: "RK", quizzes: 3, points: 340 }, { name: "Sam Rivera", initials: "SR", quizzes: 3, points: 310 }, { name: "Taylor Brooks", initials: "TB", quizzes: 2, points: 260 }],
  allTime: [{ name: "Avery Chen", initials: "AC", quizzes: 126, points: 10820 }, { name: "Sam Rivera", initials: "SR", quizzes: 113, points: 9650 }, { name: "Jordan Lee", initials: "JL", quizzes: 102, points: 9140 }, { name: "Morgan Patel", initials: "MP", quizzes: 94, points: 8420 }, { name: "Taylor Brooks", initials: "TB", quizzes: 88, points: 7810 }]
};

document.addEventListener("DOMContentLoaded", initializePage);

function initializePage() {
  initializeTheme();
  document.querySelectorAll("[data-year]").forEach((item) => { item.textContent = new Date().getFullYear(); });
  setupNavigation();
  const page = document.body.dataset.page;
  if (page === "home") renderHomeCategories();
  if (page === "dashboard") initializeDashboard();
  if (page === "quiz") displayQuizPage();
  if (page === "result") displayResults();
  if (page === "leaderboard") initializeLeaderboard();
  if (page === "login") initializeProfileForm();
}

function initializeTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "dark";
  document.documentElement.dataset.theme = savedTheme;
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  const nav = document.querySelector(".nav");
  if (nav && !nav.querySelector(".theme-toggle")) {
    const themeButton = document.createElement("button");
    themeButton.className = "theme-toggle";
    themeButton.type = "button";
    themeButton.setAttribute("aria-label", "Switch to light theme");
    nav.append(themeButton);
    updateThemeButton(themeButton);
    themeButton.addEventListener("click", () => {
      const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = nextTheme;
      localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
      updateThemeButton(themeButton);
    });
  }
}

function updateThemeButton(button) {
  const lightTheme = document.documentElement.dataset.theme === "light";
  button.textContent = lightTheme ? "☾" : "☼";
  button.setAttribute("aria-label", lightTheme ? "Switch to dark theme" : "Switch to light theme");
  button.title = lightTheme ? "Switch to dark theme" : "Switch to light theme";
}

function renderHomeCategories() {
  const container = document.querySelector("#home-categories");
  if (!container) return;
  container.innerHTML = QUIZZES.slice(0, 6).map((quiz) => `<a class="category-card ${quiz.color}" href="dashboard.html?category=${encodeURIComponent(quiz.category)}"><span class="category-symbol">${quiz.icon}</span><span class="category-name">${quiz.category}</span><span class="category-arrow">↗</span></a>`).join("");
}

function loadQuizzes() {
  return QUIZZES;
}

function initializeDashboard() {
  const quizzes = loadQuizzes();
  const categories = document.querySelector("#category-filters");
  categories.innerHTML = `<button class="category-pill active" data-category="all" type="button">All topics</button>` + quizzes.map((quiz) => `<button class="category-pill" data-category="${quiz.category}" type="button">${quiz.category}</button>`).join("");
  const params = new URLSearchParams(window.location.search);
  const requestedCategory = params.get("category");
  if (requestedCategory && quizzes.some((quiz) => quiz.category === requestedCategory)) {
    setActiveCategory(requestedCategory);
  }
  document.querySelector("#quiz-search").addEventListener("input", searchQuizzes);
  document.querySelectorAll(".filter-button").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.toggle("active", item === button));
    renderQuizCards();
  }));
  categories.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    setActiveCategory(button.dataset.category);
    renderQuizCards();
  });
  document.querySelector("[data-daily-challenge]").addEventListener("click", startDailyChallenge);
  renderQuizCards();
  renderHistory();
  renderDashboardProgress();
  renderBookmarks();
  if (params.get("challenge") === "daily") startDailyChallenge();
}

function setActiveCategory(category) {
  document.querySelectorAll(".category-pill").forEach((button) => button.classList.toggle("active", button.dataset.category === category));
}

function searchQuizzes() {
  renderQuizCards();
}

function filterQuizzes() {
  const query = document.querySelector("#quiz-search").value.trim().toLowerCase();
  const selectedCategory = document.querySelector(".category-pill.active")?.dataset.category || "all";
  const selectedDifficulty = document.querySelector(".filter-button.active")?.dataset.difficulty || "all";
  return loadQuizzes().filter((quiz) => {
    const matchesText = `${quiz.title} ${quiz.category} ${quiz.description}`.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === "all" || quiz.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "all" || quiz.difficulty === selectedDifficulty;
    return matchesText && matchesCategory && matchesDifficulty;
  });
}

function renderQuizCards() {
  const list = document.querySelector("#quiz-list");
  if (!list) return;
  const quizzes = filterQuizzes();
  list.innerHTML = quizzes.map((quiz) => `<article class="quiz-card ${quiz.color}"><div class="quiz-card-top"><span class="category-symbol">${quiz.icon}</span><span class="difficulty-badge ${quiz.difficulty.toLowerCase()}">${quiz.difficulty}</span></div><p class="quiz-card-category">${quiz.category}</p><h2>${quiz.title}</h2><p class="quiz-card-description">${quiz.description}</p><div class="quiz-card-meta"><span>◉ ${quiz.questions.length} questions</span><span>◷ ~${Math.ceil(quiz.questions.length * 0.6)} min</span></div><button class="button button-card" type="button" data-start-quiz="${quiz.id}">Start quiz <span>→</span></button></article>`).join("");
  document.querySelector("#empty-state").hidden = quizzes.length > 0;
  list.querySelectorAll("[data-start-quiz]").forEach((button) => button.addEventListener("click", () => startQuiz(button.dataset.startQuiz)));
}

function startQuiz(quizId, questionSet = null, title = null, isDaily = false) {
  const quiz = loadQuizzes().find((item) => item.id === quizId);
  if (!quiz) return;
  const questions = questionSet || quiz.questions;
  const session = { quizId: quiz.id, title: title || quiz.title, category: quiz.category, questions, answers: Array(questions.length).fill(null), firstAnswers: Array(questions.length).fill(null), answerTimes: Array(questions.length).fill(null), hiddenOptions: Array.from({ length: questions.length }, () => []), currentIndex: 0, hintsUsed: 0, lifelineUsed: false, isDaily, startedAt: Date.now(), questionStartedAt: Date.now(), remainingSeconds: 600 };
  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
  window.location.href = "quiz.html";
}

function startDailyChallenge() {
  const daySeed = Math.floor(Date.now() / 86400000);
  const dailyQuiz = loadQuizzes()[daySeed % loadQuizzes().length];
  startQuiz(dailyQuiz.id, dailyQuiz.questions, `Daily Challenge: ${dailyQuiz.category}`, true);
}

function getCurrentSession() {
  try {
    const session = JSON.parse(localStorage.getItem(STORAGE_KEYS.session));
    if (!session) return null;
    const questionCount = session.questions?.length || 0;
    session.answers ||= Array(questionCount).fill(null);
    session.firstAnswers ||= [...session.answers];
    session.answerTimes ||= Array(questionCount).fill(null);
    session.hiddenOptions ||= Array.from({ length: questionCount }, () => []);
    session.hintsUsed ||= 0;
    session.lifelineUsed ||= false;
    session.questionStartedAt ||= Date.now();
    return session;
  } catch (error) { return null; }
}

function saveCurrentSession(session) {
  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
}

function displayQuizPage() {
  const session = getCurrentSession();
  if (!session || !Array.isArray(session.questions) || !session.questions.length) {
    window.location.replace("dashboard.html");
    return;
  }
  document.querySelector("#quiz-category-label").textContent = `${session.category.toUpperCase()} · ${session.questions.length} QUESTIONS`;
  document.querySelector("#quiz-title").textContent = session.title;
  createQuestionNav(session);
  showQuestion(session);
  document.querySelector("#previous-question").addEventListener("click", () => moveQuestion(-1));
  document.querySelector("#next-question").addEventListener("click", () => moveQuestion(1));
  document.querySelector("#submit-quiz").addEventListener("click", submitQuiz);
  document.querySelector("#hint-button").addEventListener("click", showHint);
  document.querySelector("#fifty-fifty-button").addEventListener("click", useFiftyFifty);
  document.querySelector("#bookmark-button").addEventListener("click", toggleBookmark);
  updateTimer(session);
  window.quizTimer = window.setInterval(() => updateTimer(getCurrentSession()), 1000);
}

function createQuestionNav(session) {
  const nav = document.querySelector("#question-nav");
  nav.innerHTML = session.questions.map((question, index) => `<button class="question-jump" data-question-index="${index}" type="button" aria-label="Go to question ${index + 1}">${index + 1}</button>`).join("");
  nav.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    const current = getCurrentSession();
    current.currentIndex = Number(button.dataset.questionIndex);
    current.questionStartedAt = Date.now();
    saveCurrentSession(current);
    showQuestion(current);
  }));
}

function showQuestion(session) {
  const index = session.currentIndex;
  const question = session.questions[index];
  document.querySelector("#question-count").textContent = `Question ${index + 1} of ${session.questions.length}`;
  document.querySelector("#progress-percent").textContent = `${Math.round(((index + 1) / session.questions.length) * 100)}%`;
  document.querySelector("#quiz-progress").style.width = `${((index + 1) / session.questions.length) * 100}%`;
  document.querySelector("#question-number").textContent = String(index + 1).padStart(2, "0");
  document.querySelector("#question-type").textContent = question.type.toUpperCase();
  document.querySelector("#question-text").textContent = question.text;
  const options = document.querySelector("#answer-options");
  const hiddenOptions = session.hiddenOptions?.[index] || [];
  options.innerHTML = question.options.map((option, optionIndex) => hiddenOptions.includes(optionIndex) ? "" : `<button class="answer-option ${session.answers[index] === optionIndex ? "selected" : ""}" type="button" data-answer-index="${optionIndex}"><span class="answer-letter">${String.fromCharCode(65 + optionIndex)}</span><span>${escapeHtml(option)}</span><span class="answer-check">✓</span></button>`).join("");
  options.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => checkAnswer(Number(button.dataset.answerIndex))));
  document.querySelector("#previous-question").disabled = index === 0;
  document.querySelector("#next-question").hidden = index === session.questions.length - 1;
  document.querySelector("#submit-quiz").hidden = index !== session.questions.length - 1;
  document.querySelector("#hint-count").textContent = `${session.hintsUsed || 0} / 3 used`;
  document.querySelector("#hint-button").disabled = session.hintsUsed >= 3;
  const fiftyButton = document.querySelector("#fifty-fifty-button");
  const hasEnoughOptions = question.options.length >= 4;
  fiftyButton.disabled = Boolean(session.lifelineUsed) || !hasEnoughOptions;
  fiftyButton.textContent = session.lifelineUsed ? "50:50 used" : hasEnoughOptions ? "50:50 one use" : "50:50 unavailable for True / False";
  fiftyButton.classList.toggle("lifeline-used", Boolean(session.lifelineUsed));
  document.querySelector("#hint-message").hidden = true;
  updateBookmarkButton(session);
  document.querySelectorAll(".question-jump").forEach((button, buttonIndex) => {
    button.classList.toggle("current", index === buttonIndex);
    button.classList.toggle("answered", session.answers[buttonIndex] !== null);
  });
}

function checkAnswer(answerIndex) {
  const session = getCurrentSession();
  if (!session) return;
  if (session.answerTimes[session.currentIndex] === null) {
    session.answerTimes[session.currentIndex] = Math.max(0, (Date.now() - session.questionStartedAt) / 1000);
    session.firstAnswers[session.currentIndex] = answerIndex;
  }
  session.answers[session.currentIndex] = answerIndex;
  saveCurrentSession(session);
  showQuestion(session);
}

function moveQuestion(direction) {
  const session = getCurrentSession();
  if (!session) return;
  session.currentIndex = Math.max(0, Math.min(session.questions.length - 1, session.currentIndex + direction));
  session.questionStartedAt = Date.now();
  saveCurrentSession(session);
  showQuestion(session);
}

function updateTimer(session) {
  if (!session) return;
  const timer = document.querySelector("#quiz-timer");
  const minutes = Math.floor(session.remainingSeconds / 60);
  const seconds = session.remainingSeconds % 60;
  timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  timer.closest(".timer").classList.toggle("timer-low", session.remainingSeconds <= 60);
  if (session.remainingSeconds <= 0) {
    window.clearInterval(window.quizTimer);
    finishQuiz(session);
    return;
  }
  session.remainingSeconds -= 1;
  saveCurrentSession(session);
}

function calculateScore(session) {
  const correct = session.questions.reduce((total, question, index) => total + (session.answers[index] === question.answer ? 1 : 0), 0);
  const answered = session.answers.filter((answer) => answer !== null).length;
  const speedBonus = session.questions.reduce((total, question, index) => total + (session.answers[index] === question.answer && session.firstAnswers?.[index] === question.answer && session.answerTimes?.[index] !== null && session.answerTimes?.[index] < 10 ? 5 : 0), 0);
  return { correct, incorrect: answered - correct, unanswered: session.questions.length - answered, total: session.questions.length, percentage: Math.round((correct / session.questions.length) * 100), baseXp: correct * 10, speedBonus, xpEarned: correct * 10 + speedBonus };
}

function submitQuiz() {
  const session = getCurrentSession();
  if (session) finishQuiz(session);
}

function finishQuiz(session) {
  window.clearInterval(window.quizTimer);
  const result = { ...session, score: calculateScore(session), completedAt: new Date().toISOString() };
  result.progress = updatePlayerProgress(result);
  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(result));
  saveQuizHistory(result);
  window.location.href = "result.html";
}

const ACHIEVEMENTS = {
  firstQuiz: { name: "First Quiz", icon: "✦", description: "Complete your first quiz." },
  perfectScore: { name: "Perfect Score", icon: "★", description: "Answer every question correctly." },
  quizMaster: { name: "Quiz Master", icon: "♛", description: "Complete ten quizzes." },
  dailyChallenger: { name: "Daily Challenger", icon: "☀", description: "Complete a daily challenge." }
};

function getStoredXp() {
  return Number(localStorage.getItem(STORAGE_KEYS.xp)) || 0;
}

function getLevelProgress(totalXp) {
  const levels = [
    { name: "Beginner", start: 0, next: 100 },
    { name: "Intermediate", start: 100, next: 300 },
    { name: "Advanced", start: 300, next: 600 },
    { name: "Expert", start: 600, next: null }
  ];
  const current = [...levels].reverse().find((level) => totalXp >= level.start) || levels[0];
  const progressXp = totalXp - current.start;
  const range = current.next ? current.next - current.start : 0;
  return { level: current.name, totalXp, progressXp, range, percent: current.next ? Math.min(100, Math.round((progressXp / range) * 100)) : 100, next: current.next };
}

function readBadges() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.badges)) || []; } catch (error) { return []; }
}

function updateDailyStreak() {
  const today = getLocalDateKey(new Date());
  let streak = { current: 0, best: 0, lastDate: "" };
  try { streak = { ...streak, ...(JSON.parse(localStorage.getItem(STORAGE_KEYS.streak)) || {}) }; } catch (error) { /* Start with an empty streak. */ }
  if (streak.lastDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    streak.current = streak.lastDate === getLocalDateKey(yesterday) ? streak.current + 1 : 1;
    streak.lastDate = today;
    streak.best = Math.max(streak.best, streak.current);
    localStorage.setItem(STORAGE_KEYS.streak, JSON.stringify(streak));
  }
  return streak;
}

function getLocalDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function updatePlayerProgress(result) {
  const newTotalXp = getStoredXp() + result.score.xpEarned;
  localStorage.setItem(STORAGE_KEYS.xp, String(newTotalXp));
  const streak = updateDailyStreak();
  const previousHistory = readQuizHistory();
  const completedCount = previousHistory.length + 1;
  const badges = readBadges();
  const newBadges = [];
  function award(id, condition) {
    if (condition && !badges.includes(id)) {
      badges.push(id);
      newBadges.push(id);
    }
  }
  award("firstQuiz", completedCount >= 1);
  award("perfectScore", result.score.correct === result.score.total);
  award("quizMaster", completedCount >= 10);
  award("dailyChallenger", result.isDaily);
  localStorage.setItem(STORAGE_KEYS.badges, JSON.stringify(badges));
  return { newTotalXp, level: getLevelProgress(newTotalXp), streak, badges, newBadges };
}

function readQuizHistory() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.history)) || []; } catch (error) { return []; }
}

function getHintForQuestion(question, category) {
  const text = question.text.toLowerCase();
  if (/hyperlink|destination|anchor/.test(text)) return "Think of the HTML element that wraps clickable text and uses an href destination.";
  if (/alternative text|image/.test(text)) return "Look for the image attribute that gives a text description to screen readers.";
  if (/selector|class selector|id=/.test(text)) return "Recall the punctuation CSS uses to distinguish a class selector from an ID selector.";
  if (/space inside|border|padding/.test(text)) return "Picture the box model: is the space inside or outside the border?";
  if (/flex/.test(text)) return "Think about the display mode that lays child items along a flexible row or column.";
  if (/array|list/.test(text)) return "Consider how ordered collections number their first item and add new values.";
  if (/function|method/.test(text)) return "Focus on the keyword or method name used to define or call reusable behavior.";
  if (/key-value|dictionary/.test(text)) return "Look for a collection that pairs a unique lookup key with a stored value.";
  if (/queue|breadth-first/.test(text)) return "Breadth-first work visits nearby items first; think about which end of a line is served next.";
  if (/stack|undo|last in/.test(text)) return "Think of a pile where you take the most recently placed item first.";
  if (/prime/.test(text)) return "A prime number has exactly two positive divisors: one and itself.";
  if (/percentage|percent/.test(text)) return "Convert the fraction to a decimal, then multiply by one hundred.";
  if (/square root/.test(text)) return "Find the number that multiplied by itself gives the value in the question.";
  if (/chemical symbol|water/.test(text)) return "Recall the atoms present in a water molecule and how many of each it has.";
  if (/photosynthesis|plants absorb/.test(text)) return "Plants take in a gas that they combine with water using light energy.";
  if (/capital/.test(text)) return "Think of the country's current seat of government, rather than a historic or regional city.";
  if (/ocean/.test(text)) return "Compare the major oceans by area; one spans a large part of the globe.";
  if (/cpu/.test(text)) return "Expand each letter of the acronym and think of the computer component that executes instructions.";
  if (/memory|ram/.test(text)) return "Ask whether the data stays stored after the device loses power.";
  const categoryHints = {
    HTML: "Think about the semantic role of this element or attribute in the structure of a web document.",
    CSS: "Recall how CSS rules describe presentation, spacing, selectors, or page layout.",
    JavaScript: "Trace what the language feature does when code runs in a browser.",
    Python: "Use Python's readable syntax rules and consider the type of value or collection involved.",
    Java: "Think about Java's class-based structure, types, and object lifecycle.",
    "Data Structures": "Consider how data is arranged and the order in which it is accessed.",
    "General Knowledge": "Narrow the choices using a familiar fact about places, nature, or everyday science.",
    Science: "Think about the basic physical or biological process behind the concept.",
    Mathematics: "Write down the values and apply the relevant arithmetic rule one step at a time.",
    "Computer Fundamentals": "Consider the role this component or concept plays in a computer system."
  };
  return categoryHints[category] || "Think about the key idea in the question and eliminate choices that do not fit it.";
}

function showHint() {
  const session = getCurrentSession();
  if (!session || session.hintsUsed >= 3) return;
  const hint = document.querySelector("#hint-message");
  hint.textContent = getHintForQuestion(session.questions[session.currentIndex], session.category);
  hint.hidden = false;
  session.hintsUsed += 1;
  saveCurrentSession(session);
  document.querySelector("#hint-count").textContent = `${session.hintsUsed} / 3 used`;
  document.querySelector("#hint-button").disabled = session.hintsUsed >= 3;
}

function useFiftyFifty() {
  const session = getCurrentSession();
  if (!session || session.lifelineUsed) return;
  const question = session.questions[session.currentIndex];
  const wrongAnswers = question.options.map((option, index) => index).filter((index) => index !== question.answer);
  const removed = wrongAnswers.slice(0, 2);
  session.hiddenOptions[session.currentIndex] = [...new Set([...(session.hiddenOptions[session.currentIndex] || []), ...removed])];
  if (removed.includes(session.answers[session.currentIndex])) session.answers[session.currentIndex] = null;
  session.lifelineUsed = true;
  saveCurrentSession(session);
  showQuestion(session);
}

function readBookmarks() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.bookmarks)) || []; } catch (error) { return []; }
}

function updateBookmarkButton(session) {
  const key = `${session.quizId}:${session.currentIndex}`;
  const saved = readBookmarks().some((item) => item.key === key);
  const button = document.querySelector("#bookmark-button");
  button.textContent = saved ? "★ Bookmarked" : "☆ Bookmark";
  button.classList.toggle("is-bookmarked", saved);
}

function toggleBookmark() {
  const session = getCurrentSession();
  if (!session) return;
  const key = `${session.quizId}:${session.currentIndex}`;
  const bookmarks = readBookmarks();
  const existingIndex = bookmarks.findIndex((item) => item.key === key);
  if (existingIndex >= 0) bookmarks.splice(existingIndex, 1);
  else bookmarks.push({ key, quizId: session.quizId, questionIndex: session.currentIndex });
  localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
  updateBookmarkButton(session);
}

function renderBookmarks() {
  const container = document.querySelector("#bookmarked-questions");
  if (!container) return;
  const bookmarks = readBookmarks();
  const valid = bookmarks.map((bookmark) => ({ ...bookmark, quiz: loadQuizzes().find((quiz) => quiz.id === bookmark.quizId) })).filter((item) => item.quiz && item.quiz.questions[item.questionIndex]);
  if (!valid.length) {
    container.innerHTML = `<p class="history-empty">Bookmark a tricky question during a quiz and it will be ready to revisit here.</p>`;
    return;
  }
  container.innerHTML = valid.map((item) => `<article class="bookmark-item"><div><span>${escapeHtml(item.quiz.category)} · Question ${item.questionIndex + 1}</span><strong>${escapeHtml(item.quiz.questions[item.questionIndex].text)}</strong></div><button class="button button-quiet" type="button" data-remove-bookmark="${item.key}">Remove</button></article>`).join("");
  container.querySelectorAll("[data-remove-bookmark]").forEach((button) => button.addEventListener("click", () => {
    const remaining = readBookmarks().filter((item) => item.key !== button.dataset.removeBookmark);
    localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(remaining));
    renderBookmarks();
  }));
}

function renderDashboardProgress() {
  const progress = getLevelProgress(getStoredXp());
  const streak = readStoredStreak();
  document.querySelector("#dashboard-xp").textContent = `${progress.totalXp} XP`;
  document.querySelector("#dashboard-level").textContent = progress.next ? `${progress.level} · ${progress.progressXp} / ${progress.range} to next level` : `${progress.level} · top level reached`;
  document.querySelector("#dashboard-xp-progress").style.width = `${progress.percent}%`;
  document.querySelector("#dashboard-streak").textContent = `${streak.current} ${streak.current === 1 ? "day" : "days"}`;
  document.querySelector("#dashboard-badges").textContent = `${readBadges().length} earned`;
}

function readStoredStreak() {
  try { return { current: 0, best: 0, lastDate: "", ...(JSON.parse(localStorage.getItem(STORAGE_KEYS.streak)) || {}) }; } catch (error) { return { current: 0, best: 0, lastDate: "" }; }
}

function saveQuizHistory(result) {
  let history = [];
  try { history = JSON.parse(localStorage.getItem(STORAGE_KEYS.history)) || []; } catch (error) { history = []; }
  history.unshift({ quizId: result.quizId, title: result.title, category: result.category, score: result.score, completedAt: result.completedAt });
  localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history.slice(0, 20)));
}

function displayResults() {
  const result = getCurrentSession();
  if (!result || !result.score) {
    window.location.replace("dashboard.html");
    return;
  }
  document.querySelector("#result-percentage").textContent = `${result.score.percentage}%`;
  document.querySelector("#result-quiz-title").textContent = result.title;
  document.querySelector("#correct-count").textContent = result.score.correct;
  document.querySelector("#incorrect-count").textContent = result.score.incorrect;
  document.querySelector("#unanswered-count").textContent = result.score.unanswered;
  document.querySelector("#total-count").textContent = result.score.total;
  document.querySelector("#result-heading").textContent = result.score.percentage >= 80 ? "Brilliant work!" : result.score.percentage >= 50 ? "Nice work!" : "Good effort!";
  document.querySelector("#result-subtitle").textContent = `${result.score.correct} correct out of ${result.score.total}. Every question is a chance to learn something new.`;
  document.querySelector(".score-ring").style.setProperty("--score", `${result.score.percentage}%`);
  document.querySelector("#xp-earned").textContent = `+${result.score.xpEarned} XP`;
  document.querySelector("#speed-bonus").textContent = `Speed bonus: +${result.score.speedBonus} XP`;
  const progress = getLevelProgress(getStoredXp());
  document.querySelector("#result-level").textContent = progress.level;
  document.querySelector("#total-xp").textContent = `${progress.totalXp} total XP`;
  document.querySelector("#result-xp-progress").style.width = `${progress.percent}%`;
  const progressSummary = result.progress || { streak: readStoredStreak(), newBadges: [] };
  document.querySelector("#result-streak").textContent = `${progressSummary.streak.current} ${progressSummary.streak.current === 1 ? "day" : "days"}`;
  document.querySelector("#new-badges").textContent = progressSummary.newBadges.length ? `New: ${progressSummary.newBadges.map((id) => ACHIEVEMENTS[id].name).join(", ")}` : "No new badges this round";
  document.querySelector("#result-hints-used").textContent = `${result.hintsUsed || 0} / 3 hints used`;
  document.querySelector("#lifeline-result").textContent = result.lifelineUsed ? "Used" : "Not used";
  document.querySelector("#replay-quiz").addEventListener("click", () => startQuiz(result.quizId, result.questions, result.title, result.isDaily));
  document.querySelector("#answer-review").innerHTML = result.questions.map((question, index) => {
    const userAnswer = result.answers[index];
    const correct = userAnswer === question.answer;
    const status = userAnswer === null ? "Unanswered" : correct ? "Correct" : "Incorrect";
    return `<article class="review-card ${userAnswer === null ? "review-unanswered" : correct ? "review-correct" : "review-incorrect"}"><div class="review-card-heading"><span class="review-index">${String(index + 1).padStart(2, "0")}</span><h3>${escapeHtml(question.text)}</h3><span class="review-status">${status}</span></div><p class="review-your-answer"><strong>Your answer:</strong> ${userAnswer === null ? "No answer selected" : escapeHtml(question.options[userAnswer])}</p><p class="review-correct-answer"><strong>Correct answer:</strong> ${escapeHtml(question.options[question.answer])}</p><p class="review-explanation">${escapeHtml(question.explanation)}</p></article>`;
  }).join("");
}

function renderHistory() {
  const target = document.querySelector("#quiz-history");
  if (!target) return;
  let history = [];
  try { history = JSON.parse(localStorage.getItem(STORAGE_KEYS.history)) || []; } catch (error) { history = []; }
  target.innerHTML = history.length ? history.slice(0, 5).map((item) => `<div class="history-item"><div><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.category)} · ${new Date(item.completedAt).toLocaleDateString()}</span></div><span class="history-score">${item.score.percentage}%</span></div>`).join("") : `<p class="history-empty">Your completed quizzes will show up here. Pick a topic to get started.</p>`;
}

function initializeLeaderboard() {
  document.querySelectorAll(".leaderboard-tab").forEach((tab) => tab.addEventListener("click", () => {
    document.querySelectorAll(".leaderboard-tab").forEach((item) => {
      item.classList.toggle("active", item === tab);
      item.setAttribute("aria-selected", String(item === tab));
    });
    renderLeaderboard(tab.dataset.period);
  }));
  renderLeaderboard("weekly");
}

function renderLeaderboard(period) {
  const rows = document.querySelector("#leaderboard-rows");
  rows.innerHTML = LEADERBOARD_DATA[period].map((player, index) => `<tr class="${index < 3 ? "top-rank" : ""}"><td><span class="rank-number">${String(index + 1).padStart(2, "0")}</span></td><td><div class="player-cell"><span class="player-avatar">${player.initials}</span><strong>${player.name}</strong>${index === 0 ? "<span class=\"crown\">✦</span>" : ""}</div></td><td>${player.quizzes}</td><td><strong>${player.points.toLocaleString()}</strong></td></tr>`).join("");
}

function initializeProfileForm() {
  const form = document.querySelector("#profile-form");
  const nameInput = document.querySelector("#profile-name");
  const emailInput = document.querySelector("#profile-email");
  const submit = document.querySelector("#profile-submit");
  const message = document.querySelector("#profile-message");
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.profile) || "null");
  if (saved) nameInput.value = saved.name;
  renderProfileSummary();
  document.querySelectorAll("[data-form-mode]").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll("[data-form-mode]").forEach((item) => item.classList.toggle("active", item === button));
    submit.textContent = button.dataset.formMode === "register" ? "Create local profile" : "Continue";
    message.textContent = "";
  }));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const profile = { name: nameInput.value.trim(), email: emailInput.value.trim() };
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    message.textContent = `Hi ${profile.name}, your local profile is ready. You can start a quiz whenever you like.`;
    message.classList.add("success-message");
  });
}

function renderProfileSummary() {
  const progress = getLevelProgress(getStoredXp());
  const streak = readStoredStreak();
  document.querySelector("#profile-xp").textContent = `${progress.totalXp} XP`;
  document.querySelector("#profile-level").textContent = progress.level;
  document.querySelector("#profile-streak").textContent = `${streak.current} ${streak.current === 1 ? "day" : "days"} current streak`;
  document.querySelector("#profile-xp-progress").style.width = `${progress.percent}%`;
  const earned = readBadges();
  document.querySelector("#achievement-badges").innerHTML = Object.entries(ACHIEVEMENTS).map(([id, badge]) => `<article class="achievement-badge ${earned.includes(id) ? "earned" : "locked"}"><span class="badge-icon">${badge.icon}</span><div><strong>${badge.name}</strong><small>${earned.includes(id) ? badge.description : "Locked · " + badge.description}</small></div><span class="badge-state">${earned.includes(id) ? "Earned" : "Locked"}</span></article>`).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}
