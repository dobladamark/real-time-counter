const textInput = document.getElementById("text-input");
const charCount = document.getElementById("char-count")


textInput.addEventListener("input", () => {
  const length = textInput.value.length;
  charCount.textContent = `Character Count: ${length}/50`;


  if (length >= 50) {
    charCount.style.color = `red`;
    textInput.value = textInput.value.slice(0, 50)
  }else {
    charCount.style.color = `black`;
  }

});
