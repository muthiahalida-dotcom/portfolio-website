// Initialize Scroll Animation
AOS.init({
  duration: 1000,
  once: true,
});

// Data Projects
const projects = [
  {
    title: "e-Commerce (Mobile)",
    link: "https://drive.google.com/drive/folders/1tgx3aCqS2X1BhSFsHKa2a-vAk-JW8ar7?usp=drive_link",
    desc: "Google Drive Archives",
  },
  {
    title: "Attendance Application",
    link: "https://drive.google.com/drive/folders/1ySUWrJymhN7Ybxw-LKfeHlnl0kVwjaJY?usp=drive_link",
    desc: "Google Drive Archives",
  },
  {
    title: "Perentjana Djaja",
    link: "https://perentjanadjaja.id/v2/",
    desc: "Corporate Website",
  },
  {
    title: "Muthia Cafe",
    link: "https://muthiacafe.vercel.app/login",
    desc: "Website Application",
  },
  {
    title: "Wedding Invitation",
    link: "https://muthia-wedding-invitation.vercel.app/",
    desc: "Digital Invitation",
  },
];

// Data Skills
const skills = [
  "HTML",
  "CSS",
  "Bootstrap",
  "Tailwind",
  "Wordpress",
  "Python",
  "Java",
  "C#",
  "Android Studio",
  "JavaScript",
  "Next JS",
  "React JS",
  "Node JS",
  "Git",
  "React Native",
  "SQL",
  "Firebase",
  "Supabase",
  "Canva",
  "Figma",
  "Microsoft Office",
];

// Render Projects
const projectContainer = document.getElementById("project-container");
projects.forEach((proj, index) => {
  projectContainer.innerHTML += `
        <div class="col-md-4" data-aos="fade-up" data-aos-delay="${index * 100}">
            <div class="card h-100 p-4">
                <h4 class="fw-bold text-primary">${proj.title}</h4>
                <p class="text-secondary small mb-4">${proj.desc}</p>
                <a href="${proj.link}" target="_blank" class="btn btn-sm btn-outline-primary mt-auto rounded-pill px-4">View Detail</a>
            </div>
        </div>
    `;
});

// Render Skills
const skillsContainer = document.getElementById("skills-container");
skills.forEach((skill) => {
  skillsContainer.innerHTML += `<span class="skill-badge">${skill}</span>`;
});
