// Dynamically load skills from student.json when served over HTTP/HTTPS (e.g., GitHub Pages)
fetch("student.json")
  .then((response) => {
    if (!response.ok) throw new Error("Failed to fetch student.json");
    return response.json();
  })
  .then((data) => {
    if (!Array.isArray(data.skills)) return;
    const list = document.getElementById("skill-list");
    list.innerHTML = "";
    data.skills.forEach((skill) => {
      const item = document.createElement("li");
      item.textContent = skill;
      list.appendChild(item);
    });
  })
  .catch(() => {
    // Graceful fallback keeps the default HTML skills visible when opened via file://
    console.info("Using default HTML skills list.");
  });
