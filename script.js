import { INITIAL_START_WEIGHT, INITIAL_CURRENT_WEIGHT, MIN_SCALE, MAX_SCALE } from './config.js';

const startWeightInput = document.getElementById('startWeight');
const currentWeightInput = document.getElementById('currentWeight');
const humanSvg = document.getElementById('human-svg');
const percentageChangeDisplay = document.getElementById('percentageChange');

// Initial values from config
startWeightInput.value = INITIAL_START_WEIGHT;
currentWeightInput.value = INITIAL_CURRENT_WEIGHT;

function updateVisualization() {
    const startWeight = parseFloat(startWeightInput.value) || INITIAL_START_WEIGHT; // Use initial if invalid
    const currentWeight = parseFloat(currentWeightInput.value) || INITIAL_CURRENT_WEIGHT; // Use initial if invalid

    if (startWeight <= 0) {
        // Handle invalid start weight (avoid division by zero)
        percentageChangeDisplay.textContent = 'Invalid Start Weight';
        humanSvg.style.transform = `scale(1)`; // Reset scale
        return;
    }

    const percentageChange = ((currentWeight - startWeight) / startWeight) * 100;
    percentageChangeDisplay.textContent = `${percentageChange.toFixed(1)}%`;

    // Calculate scale factor based on percentage change
    // Scale factor of 1 represents the starting weight
    // Positive change increases scale, negative decreases
    let scaleFactor = 1 + (percentageChange / 100);

    // Clamp the scale factor within reasonable limits defined in config
    scaleFactor = Math.max(MIN_SCALE, Math.min(MAX_SCALE, scaleFactor));

    // Apply the scale transformation to the SVG
    // We scale only horizontally (scaleX) to simulate width change
    humanSvg.style.transform = `scaleX(${scaleFactor})`;
}

// Event listeners for input changes
startWeightInput.addEventListener('input', updateVisualization);
currentWeightInput.addEventListener('input', updateVisualization);

// Initial calculation on page load
updateVisualization();

