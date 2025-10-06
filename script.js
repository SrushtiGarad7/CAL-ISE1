const arrayContainer = document.getElementById("arrayContainer");
const statusDiv = document.getElementById("status");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
  const arr = document
    .getElementById("arrayInput")
    .value.split(",")
    .map(Number)
    .filter((n) => !isNaN(n));
  const target = parseInt(document.getElementById("targetInput").value);

  if (arr.length === 0 || isNaN(target)) {
    alert("Please enter a valid sorted array and target number!");
    return;
  }

  arrayContainer.innerHTML = "";
  statusDiv.innerText = "";
  arr.forEach((num) => {
    const box = document.createElement("div");
    box.classList.add("box");
    box.innerText = num;
    arrayContainer.appendChild(box);
  });

  binarySearchAnimate(arr, target);
});

async function binarySearchAnimate(arr, target) {
  let low = 0;
  let high = arr.length - 1;
  const boxes = document.querySelectorAll(".box");

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);

    boxes.forEach((b) => (b.className = "box"));
    boxes[low].classList.add("low");
    boxes[mid].classList.add("mid");
    boxes[high].classList.add("high");

    statusDiv.innerText = `Low: ${low} (${arr[low]}), Mid: ${mid} (${arr[mid]}), High: ${high} (${arr[high]})`;

    await new Promise((r) => setTimeout(r, 1500));

    if (arr[mid] === target) {
      boxes[mid].classList.add("found");
      statusDiv.innerText = `✅ Element ${target} found at index ${mid}`;
      return;
    } else if (arr[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  statusDiv.innerText = `❌ Element ${target} not found in the array.`;
}
