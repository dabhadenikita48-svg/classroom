let video = document.querySelector("video");
let stream;

let students = [
  { name: "Rahul Sharma", status: "Attentive" },
  { name: "Priya Verma", status: "Attentive" },
  { name: "Amit Patel", status: "Attentive" },
  { name: "Neha Singh", status: "Attentive" }
];

// Start Camera
function startCamera() {
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(s => {
      stream = s;
      video.srcObject = stream;
      setInterval(monitorActivity, 3000);
    })
    .catch(() => alert("Camera access denied"));
}

// Stop Camera
function stopCamera() {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
  }
}

// Monitor AI
function monitorActivity() {

  students.forEach(student => {
    let rand = Math.random();

    if (rand > 0.7) {
      student.status = "Distracted";
      let msg = student.name + " is distracted!";
      addLiveAlert(msg);
    } else {
      student.status = "Attentive";
    }
  });

  updateAttendance();
  updateStats();
}

// Update Attendance UI
function updateAttendance() {
  let list = document.querySelector("#attendance .list");
  list.innerHTML = "";

  students.forEach(s => {
    let li = document.createElement("li");
    li.textContent = s.name + " - " + s.status;
    li.style.color = s.status === "Distracted" ? "red" : "lightgreen";
    list.appendChild(li);
  });
}

// Live Alerts
function addLiveAlert(msg) {
  let list = document.getElementById("alertList");

  let li = document.createElement("li");
  li.textContent = msg;

  list.prepend(li);
}

// Stats Update
function updateStats() {
  let attentive = students.filter(s => s.status === "Attentive").length;
  let distracted = students.length - attentive;

  document.querySelector(".card:nth-child(2)").innerText = "🟢 Attentive: " + attentive;
  document.querySelector(".card:nth-child(3)").innerText = "🔴 Distracted: " + distracted;
}

// Section Switch
function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}