let spotlight = document.querySelector(".box");

document.body.addEventListener("mousemove", (e) => {
  let x = e.clientX;
  let y = e.clientY;

  document.documentElement.style.setProperty("--x", `${x}px`);
  document.documentElement.style.setProperty("--y", `${y}px`);
});

let h1 = document.querySelector("h1");
let x = 0;
let characters =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

document.body.addEventListener("click", (e) => {
 

  if (x == 0) {
    document.documentElement.style.setProperty("--radius", "100%");
    x = 1;
     let letterLoad = setInterval(() => {
    let str = h1.innerText
      .split("")
      .map((e) => {
        return characters.split("")[
          Math.floor(Math.random() * characters.length)
        ];
      })
      .join("");
    h1.innerText = str;
  }, 50);

  setTimeout(() => {
    clearInterval(letterLoad);
    h1.innerText = "Enable spotlight again";
  }, 1000);
  } else {
    document.documentElement.style.setProperty("--radius", "200px");
    x = 0;
     let letterLoad = setInterval(() => {
    let str = h1.innerText
      .split("")
      .map((e) => {
        return characters.split("")[
          Math.floor(Math.random() * characters.length)
        ];
      })
      .join("");
    h1.innerText = str;
  }, 50);

  setTimeout(() => {
    clearInterval(letterLoad);
    h1.innerText = "Click anywhere to revel";
  }, 1000);
  }
});
