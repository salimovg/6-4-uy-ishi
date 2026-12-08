// const fs = require("fs");

// 1-vazifa
// function qoshish(a, b) {
//   return a + b;
// }

// function ayirish(a, b) {
//   return a - b;
// }

// function chiqarish(matn, natija) {
//   console.log(`${matn}: ${natija}`);
// }

// chiqarish("10 + 5", qoshish(10, 5));
// chiqarish("10 - 5", ayirish(10, 5));

// 2-vazifa
// fs.writeFileSync("matn.txt", "Men Node.js o'rganyapman.");
// const matn = fs.readFileSync("matn.txt", "utf-8");
// console.log(matn);

// fs.writeFileSync("salom.txt", "Salom, dunyo!");

// 3-vazifa
// const raqamlar = Array.from({ length: 10 }, () => Math.floor(Math.random() * 100));
// fs.writeFileSync("raqamlar.bin", Buffer.from(raqamlar));

// const buffer = fs.readFileSync("raqamlar.bin");
// console.log("Buffer:", buffer);
// console.log("Matn:", Array.from(buffer).join(", "));

// 4-vazifa
// fs.mkdirSync("html", { recursive: true });
// fs.mkdirSync("static", { recursive: true });

// fs.appendFileSync("html/index.html", "");
// fs.appendFileSync("static/script.js", "");
// fs.appendFileSync("static/script.ts", "");
// fs.appendFileSync("static/style.css", "");
// fs.appendFileSync("go.mod", "");
// fs.appendFileSync("go.sum", "");
// fs.appendFileSync("golang-todo-app", "");

// console.log("4-vazifa bajarildi!");