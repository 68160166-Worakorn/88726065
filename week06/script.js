const title = document.querySelector(".site-title");
title.textContent = `${title.textContent} — ยินดีต้อนรับ`;

let likeCount = 0;
const likeBtn = document.getElementById("like-btn");
const likeDisplay = document.getElementById("like-count");

likeBtn.addEventListener("click", () => {
  likeCount = likeCount + 1;
  likeDisplay.textContent = `ถูกใจแล้ว ${likeCount} ครั้ง`;
});

class Skill {
  constructor(name, level) {
    this.name = name;
    this.level = level;
  }

  describe() {
    return `${this.name}: ระดับ ${this.level}`;
  }

  show() {
    document.getElementById("skill-output").textContent = this.describe();
  }
}

const html = new Skill("HTML", "ปานกลาง");
const css = new Skill("CSS", "ปานกลาง");
const js = new Skill("JavaScript", "เริ่มต้น");

console.log(html.describe());
console.log(css.describe());
console.log(js.describe());

const skillBtn = document.getElementById("skill-btn");

skillBtn.addEventListener("click", () => js.show());
