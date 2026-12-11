

  const pics = Array.from(document.querySelectorAll(".room-main, .room-thumbs img"));
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  let current = 0;

  function show(i) {
    current = (i + pics.length) % pics.length;
    lbImg.src = pics[current].src;
    lb.classList.add("open");
  }

  pics.forEach((p, i) => p.addEventListener("click", () => show(i)));

  document.getElementById("lb-close").onclick = () => lb.classList.remove("open");
  document.getElementById("lb-next").onclick = () => show(current + 1);
  document.getElementById("lb-prev").onclick = () => show(current - 1);
  lb.addEventListener("click", (e) => {
    if (e.target === lb) lb.classList.remove("open");
  });