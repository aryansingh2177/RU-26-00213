const info = document.getElementById("info");
const tabButtons = document.querySelectorAll("[data-info]");
const details = {
  course: "B.Tech in Computer Science and Engineering with specialization in AI/ML (Roll No: RU-26-00213).",
  education: "Pursuing B.Tech at Rungta International Skills University, Bhilai | Class 12 (2025) & Class 10 (2023) from Shyamlal Jain Uchh Vidyalaya.",
  skills: "HTML5, CSS3, JavaScript, Responsive Design, Git and GitHub.",
  goal: "To build a strong career in AI/ML and Java Full Stack Software Development."
};

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    info.textContent = details[button.dataset.info];
  });
});

const themeButton = document.getElementById("theme");
themeButton.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
});
