import { INITIAL_START_WEIGHT, INITIAL_CURRENT_WEIGHT, MIN_SCALE, MAX_SCALE } from './config.js';

const startWeightInput = document.getElementById('startWeight');
const currentWeightInput = document.getElementById('currentWeight');
// const humanSvg = document.getElementById('human-svg'); // No longer needed for scaling
const bodyScalableGroup = document.getElementById('body-scalable'); // Get the group to scale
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
        isValid = false; // Mark as potentially invalid for internal logic, though we default
    }
    if (isNaN(currentWeight) || currentWeight < 0) { // Current weight can be 0
        currentWeight = INITIAL_CURRENT_WEIGHT;
        isValid = false; // Mark as potentially invalid for internal logic
    }

    // Calculate percentage change
    const percentageChange = ((currentWeight - startWeight) / startWeight) * 100;

    // Update display
    percentageChangeDisplay.textContent = `${percentageChange.toFixed(1)}%`;
    percentageChangeDisplay.classList.remove('invalid');

    // Handle invalid start weight specifically for display and reset
    if (startWeight <= 0 || isNaN(startWeight)) { // Check NaN again for safety
        percentageChangeDisplay.textContent = 'Invalid Start';
        percentageChangeDisplay.classList.add('invalid');
        if (bodyScalableGroup) {
            bodyScalableGroup.style.transform = `scaleX(1)`; // Reset scale
        }
        return; // Stop further processing
    }
    // Also handle potentially invalid current weight for display (optional)
    if (currentWeight < 0 || isNaN(currentWeight)) {
        // You might want to show a specific message or just rely on the default value calculation
        // For now, we let it proceed with the default value if NaN/negative
    }


    // Calculate scale factor based on percentage change
    // Scale factor of 1 represents the starting weight.
    let scaleFactor = 1 + (percentageChange / 100);

    // Clamp the scale factor within reasonable limits defined in config
    scaleFactor = Math.max(MIN_SCALE, Math.min(MAX_SCALE, scaleFactor));

    // Apply the horizontal scale transformation (scaleX) ONLY to the body-scalable group
    if (bodyScalableGroup) {
         bodyScalableGroup.style.transform = `scaleX(${scaleFactor})`;
    } else {
        console.error("Element with ID 'body-scalable' not found.");
    }
}

// Event listeners for input changes
startWeightInput.addEventListener('input', updateVisualization);
currentWeightInput.addEventListener('input', updateVisualization);

// Initial calculation on page load
updateVisualization();