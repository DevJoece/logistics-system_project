const colorBox = document.getElementById('colorBox');
const colorCode = document.getElementById('colorCode');
const hiddenColorInput = document.getElementById('hiddenColorInput');
const colorPicker = document.getElementById('colorPicker');

  // Open the color picker when the color box is clicked
  colorPicker.addEventListener('click', () => {
    hiddenColorInput.click();
});

  // Update the color display when a new color is selected
  hiddenColorInput.addEventListener('input', () => {
    const selectedColor = hiddenColorInput.value;
    colorBox.style.backgroundColor = selectedColor;
    colorCode.textContent = selectedColor;
});