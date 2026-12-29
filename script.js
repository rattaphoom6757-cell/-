const COURT_IMG = "https://i.postimg.cc/FKYwXd0Y/1798546486025.jpg";
const CRY_GIF   = "https://i.postimg.cc/15KkGZ9p/1798548088331.gif";
const THANK_GIF = "https://i.postimg.cc/C1qykB1Y/1798547985800.gif";
const REPLY_URL = "https://www.instagram.com/rattaphoomchimram?evlk=MXh3cml0Y2V5cnVqMg==";

const sceneImg = document.getElementById("sceneImg");
const storyText = document.getElementById("storyText");
const actions = document.getElementById("actions");
const runBtn = document.getElementById("runBtn");
const imageContainer = document.querySelector(".image-container");

const errorNote = document.createElement("div");
errorNote.className = "img-error";
errorNote.hidden = true;
imageContainer.appendChild(errorNote);

// พรีโหลดรูป/GIF ตั้งแต่อยู่ฉากแรก ลดอาการกดแล้วไม่ขึ้น
[COURT_IMG, CRY_GIF, THANK_GIF].forEach((url) => {
  const pre = new Image();
  pre.src = url;
});

function setSceneMedia(url, altText) {
  errorNote.hidden = true;
  errorNote.textContent = "";
  sceneImg.hidden = false;
  sceneImg.alt = altText;

  sceneImg.onload = () => {
    errorNote.hidden = true;
    sceneImg.hidden = false;
  };

  sceneImg.onerror = () => {
    sceneImg.hidden = true;
    errorNote.hidden = false;
    errorNote.textContent = `โหลดรูปไม่สำเร็จ: ${url}`;
  };

  // เคลียร์ก่อนแล้วค่อยใส่ใหม่ เพื่อให้ GIF เริ่มเล่นและไม่ค้างเฟรมเดิม
  sceneImg.removeAttribute("src");
  sceneImg.src = url;
}

const positions = [
  { top: "18px", left: "18px", right: "auto", bottom: "auto" },
  { top: "18px", right: "18px", left: "auto", bottom: "auto" },
  { bottom: "24px", left: "18px", top: "auto", right: "auto" },
  { bottom: "24px", right: "18px", top: "auto", left: "auto" }
];

let posIndex = 0;

function clearButtons() {
  actions.innerHTML = "";
  runBtn.hidden = true;
}

function addButton(label, className, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `btn ${className}`;
  btn.textContent = label;
  btn.addEventListener("click", onClick);
  actions.appendChild(btn);
}

// ฉากที่ 1
function showScene1() {
  clearButtons();
  setSceneMedia(COURT_IMG, "ศาลคาปิบาร่า");
  storyText.textContent = "ในจักรวาลแห่งหนึ่งที่เต็มไปด้วยคาปิบาร่า...";
  addButton("ต่อไป", "btn-primary", showScene2);
}

// ฉากที่ 2
function showScene2() {
  clearButtons();
  storyText.textContent = "มีคดีนึงเกิดขึ้น ณ ศาลแห่งนี้";
  addButton("ต่อไป", "btn-primary", showScene3);
}

// ฉากที่ 3
function showScene3() {
  clearButtons();
  storyText.textContent =
    "ทนายจำเลย: จำเลยได้ยอมรับผิดกับสิ่งที่เขาทำแล้ว ฝ่ายโจทก์จะให้อภัยเขาไหม?";
  addButton("ให้อภัย", "btn-primary", showThankScene);
  addButton("ไม่ให้อภัย", "btn-secondary", showCryScene);
}

// ฉากที่ 4 (ไม่ให้อภัย -> เปลี่ยนเป็น GIF ร้องไห้ + ปุ่มย้ายที่)
function showCryScene() {
  clearButtons();
  setSceneMedia(CRY_GIF, "คาปิบาร่าร้องไห้");
  storyText.textContent = "คาปิบาร่า: แงงงงงงงงงง😭";

  addButton(
    "อะ ๆ ก็ได้ ให้อภัยก็ได้ เซ้าซี้จริง",
    "btn-primary",
    showThankScene
  );

  runBtn.hidden = false;
  moveRunButton();
}

function moveRunButton() {
  const pos = positions[posIndex % positions.length];
  runBtn.style.top = pos.top;
  runBtn.style.bottom = pos.bottom;
  runBtn.style.left = pos.left;
  runBtn.style.right = pos.right;
  posIndex += 1;
}

runBtn.addEventListener("click", () => {
  storyText.textContent = "คาปิบาร่า: แงงงงงงงงงง😭 (ยังไม่ยอมแพ้หรอก!)";
  moveRunButton();
});

// ฉากจบเมื่อให้อภัย (ทั้งจากฉาก 3 และฉาก 4)
function showThankScene() {
  clearButtons();
  setSceneMedia(THANK_GIF, "คาปิบาร่าขอบคุณ");
  storyText.textContent = "คาปิบาร่า: ขอบคุณครับบบ";

  addButton(
    "ช่วยตอบกลับหน่อยได้ไหมครับจะตายแล้ว",
    "btn-primary",
    () => {
      if (REPLY_URL) {
        window.open(REPLY_URL, "_blank", "noopener,noreferrer");
      } else {
        storyText.textContent = "คาปิบาร่า: แคปหน้าจอนี้แล้วส่งกลับไปในแชตเลยนะ!";
      }
    }
  );

  addButton(
    "ยังไม่ใช่ตอนนี้ ขอคลิปใหม่ก่อน",
    "btn-secondary",
    showScene1
  );
}

showScene1();
