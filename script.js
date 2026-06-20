// Wait for the DOM to be fully loaded before running any code
document.addEventListener('DOMContentLoaded', function () {

  // Select the elements we need
  const colorBox = document.getElementById('color-box');
  const changeColorBtn = document.getElementById('change-color-btn');

  /**
   * Generates a random hexadecimal color string, e.g. "#a3f29c".
   * @returns {string} A valid CSS hex color.
   */
  function getRandomColor() {
    const hex = Math.floor(Math.random() * 0xFFFFFF)
      .toString(16)
      .padStart(6, '0');
    return '#' + hex;
  }

  // Listen for button clicks and update the box's background color
  changeColorBtn.addEventListener('click', function () {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;

    // Also update the box shadow to glow in the new color
    colorBox.style.boxShadow = `0 8px 24px ${newColor}88`;
  });

});
