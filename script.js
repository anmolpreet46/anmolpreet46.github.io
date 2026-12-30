// ---------- Skills ----------
const skills = {
  "Languages": ["Java", "SQL", "Python", "Bash", "HTML", "CSS"],
  "Backend": ["Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate", "REST APIs", "Microservices"],
  "Security": ["Spring Security", "JWT", "OAuth2"],
  "Testing": ["JUnit", "Mockito", "MockMvc", "Postman", "Swagger"],
  "Data": ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Kafka", "Elasticsearch", "Spark", "Hive"],
  "Cloud and tools": ["AWS S3", "AWS Glue", "Amazon Athena", "Docker", "Kubernetes", "GitHub Actions", "Git", "Linux"],
  "Problem solving": ["500+ DSA problems in Java", "370+ on LeetCode"]
};

const skillList = document.getElementById("skill-list");
for (const group in skills) {
  const items = skills[group].map((skill) => `<span>${skill}</span>`).join("");
  skillList.innerHTML += `<div><dt>${group}</dt><dd>${items}</dd></div>`;
}

// ---------- Certificates: picture, title, given by ----------
const certificates = [
  ["databricks", "Data Engineer Associate", "Databricks"],
  ["hackerrank-rest-api", "REST API (Intermediate)", "HackerRank"],
  ["informatica-cdi", "CDI Implementation Practitioner", "Informatica"],
  ["informatica-mdm", "MDM SaaS Foundation", "Informatica"],
  ["android-java", "Android and Java Developer", "Udemy"],
  ["java-masterclass", "Java Masterclass", "Udemy"],
  ["thoughtspot", "ThoughtSpot Professional", "ThoughtSpot"],
  ["tellius-ninja", "Tellius Search Ninja", "Tellius"],
  ["tellius-insights", "Tellius Search and Insights", "Tellius"],
  ["cpp-training", "C++ Training", "IIT Bombay Spoken Tutorial"],
  ["c-training", "C Training", "IIT Bombay Spoken Tutorial"]
];

const certList = document.getElementById("cert-list");
for (const [picture, title, givenBy] of certificates) {
  certList.innerHTML += `
    <figure>
      <button class="pic"><img src="certs/${picture}.jpg" alt="${title}" loading="lazy"></button>
      <figcaption><b>${title}</b><span>${givenBy}</span></figcaption>
    </figure>`;
}

// ---------- Click a picture to see it bigger ----------
const popup = document.getElementById("popup");
let pictures = [];
let current = 0;

function show(number) {
  current = (number + pictures.length) % pictures.length;
  const image = pictures[current];
  document.getElementById("popup-image").src = image.src;
  document.getElementById("popup-image").alt = image.alt;
  document.getElementById("popup-title").textContent = image.alt;
}

document.querySelectorAll(".gallery").forEach((gallery) => {
  gallery.addEventListener("click", (event) => {
    const button = event.target.closest(".pic");
    if (!button) return;
    pictures = [...gallery.querySelectorAll("img")];
    show(pictures.indexOf(button.querySelector("img")));
    popup.showModal();
  });
});

document.getElementById("next").onclick = () => show(current + 1);
document.getElementById("previous").onclick = () => show(current - 1);
document.getElementById("close").onclick = () => popup.close();
popup.onclick = (event) => { if (event.target === popup) popup.close(); };
popup.onkeydown = (event) => {
  if (event.key === "ArrowRight") show(current + 1);
  if (event.key === "ArrowLeft") show(current - 1);
};
