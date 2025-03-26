import { INITIAL_START_WEIGHT, INITIAL_CURRENT_WEIGHT, MIN_SCALE, MAX_SCALE } from './config.js';

const startWeightInput = document.getElementById('startWeight');
const currentWeightInput = document.getElementById('currentWeight');
const humanSvg = document.getElementById('human-svg');
const percentageChangeDisplay = document.getElementById('percentageChange');

// Initial values from config
startWeightInput.value = INITIAL_START_WEIGHT;
currentWeightInput.value = INITIAL_CURRENT_WEIGHT;

function updateVisualization() {
    let startWeight = parseFloat(startWeightInput.value);
    let currentWeight = parseFloat(currentWeightInput.value);
    let isValid = true;

    // Use initial values if inputs are empty or invalid (NaN)
    if (isNaN(startWeight) || startWeight <= 0) {
        startWeight = INITIAL_START_WEIGHT;
        // Optionally indicate invalid input visually, though placeholder/default works
        isValid = false;
    }
    if (isNaN(currentWeight) || currentWeight < 0) { // Current weight can be 0
        currentWeight = INITIAL_CURRENT_WEIGHT;
        // Optionally indicate invalid input visually
        isValid = false;
    }

    // Calculate percentage change
    const percentageChange = ((currentWeight - startWeight) / startWeight) * 100;

    // Update display
    percentageChangeDisplay.textContent = `${percentageChange.toFixed(1)}%`;
    percentageChangeDisplay.classList.remove('invalid'); // Remove invalid class if previously set

    // Handle invalid start weight specifically for display
    if (startWeight <= 0) {
        percentageChangeDisplay.textContent = 'Invalid Start Weight';
        percentageChangeDisplay.classList.add('invalid');
        humanSvg.style.transform = `scale(1)`; // Reset scale
        return;
    }


    // Calculate scale factor based on percentage change
    // Scale factor of 1 represents the starting weight.
    // Increase/decrease scale relative to the change.
    // We'll apply a non-linear mapping for potentially better visual feel,
    // but let's stick to linear for now and apply uniform scaling.
    let scaleFactor = 1 + (percentageChange / 100);

    // Clamp the scale factor within reasonable limits defined in config
    scaleFactor = Math.max(MIN_SCALE, Math.min(MAX_SCALE, scaleFactor));

    // Apply the uniform scale transformation to the SVG
    humanSvg.style.transform = `scale(${scaleFactor})`;
}

// Event listeners for input changes
startWeightInput.addEventListener('input', updateVisualization);
currentWeightInput.addEventListener('input', updateVisualization);

// Initial calculation on page load
updateVisualization();