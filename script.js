import { INITIAL_START_WEIGHT, INITIAL_CURRENT_WEIGHT, MIN_SCALE, MAX_SCALE } from './config.js';

const startWeightInput = document.getElementById('startWeight');
const currentWeightInput = document.getElementById('currentWeight');
const bodyScalableGroup = document.getElementById('body-scalable');
const percentageChangeDisplay = document.getElementById('percentageChange');
const humanSvg = document.getElementById('human-svg');

// Initial values from config
startWeightInput.value = INITIAL_START_WEIGHT;
currentWeightInput.value = INITIAL_CURRENT_WEIGHT;

// Add subtle breathing animation to the avatar
function breathingAnimation() {
    let scale = 1;
    let increasing = true;
    const breathe = () => {
        if (increasing) {
            scale += 0.0005;
            if (scale >= 1.01) increasing = false;
        } else {
            scale -= 0.0005;
            if (scale <= 0.99) increasing = true;
        }
        
        // Apply subtle vertical scale but maintain horizontal weight scale
        const currentTransform = bodyScalableGroup.style.transform;
        const scaleXMatch = currentTransform.match(/scaleX\(([^)]+)\)/);
        const scaleX = scaleXMatch ? parseFloat(scaleXMatch[1]) : 1;
        
        bodyScalableGroup.style.transform = `scaleX(${scaleX}) scaleY(${scale})`;
        requestAnimationFrame(breathe);
    };
    
    requestAnimationFrame(breathe);
}

function updateVisualization() {
    let startWeight = parseFloat(startWeightInput.value);
    let currentWeight = parseFloat(currentWeightInput.value);
    let isValid = true;

    // Use initial values if inputs are empty or invalid (NaN)
    if (isNaN(startWeight) || startWeight <= 0) {
        startWeight = INITIAL_START_WEIGHT;
        isValid = false;
    }
    if (isNaN(currentWeight) || currentWeight < 0) {
        currentWeight = INITIAL_CURRENT_WEIGHT;
        isValid = false;
    }

    // Calculate percentage change
    const percentageChange = ((currentWeight - startWeight) / startWeight) * 100;

    // Update display with animation
    percentageChangeDisplay.textContent = `${percentageChange.toFixed(1)}%`;
    percentageChangeDisplay.classList.remove('invalid');
    
    // Add animation based on weight change
    if (percentageChange < 0) {
        percentageChangeDisplay.style.animation = 'pulseGlow 2s infinite';
        percentageChangeDisplay.style.color = '#4fc3f7';
    } else if (percentageChange > 0) {
        percentageChangeDisplay.style.animation = 'none';
        percentageChangeDisplay.style.color = '#ff9800';
    } else {
        percentageChangeDisplay.style.animation = 'none';
    }

    // Handle invalid start weight specifically for display and reset
    if (startWeight <= 0 || isNaN(startWeight)) {
        percentageChangeDisplay.textContent = 'Invalid Start';
        percentageChangeDisplay.classList.add('invalid');
        percentageChangeDisplay.style.animation = 'none';
        if (bodyScalableGroup) {
            bodyScalableGroup.style.transform = `scaleX(1) scaleY(1)`;
        }
        return;
    }

    // Calculate scale factor based on percentage change
    let scaleFactor = 1 + (percentageChange / 100);

    // Clamp the scale factor within reasonable limits defined in config
    scaleFactor = Math.max(MIN_SCALE, Math.min(MAX_SCALE, scaleFactor));

    // Get current Y scale (for breathing)
    const currentTransform = bodyScalableGroup.style.transform;
    const scaleYMatch = currentTransform.match(/scaleY\(([^)]+)\)/);
    const scaleY = scaleYMatch ? parseFloat(scaleYMatch[1]) : 1;

    // Apply the transformation preserving the breathing animation
    if (bodyScalableGroup) {
         bodyScalableGroup.style.transform = `scaleX(${scaleFactor}) scaleY(${scaleY})`;
    }
}

// Event listeners for input changes
startWeightInput.addEventListener('input', updateVisualization);
currentWeightInput.addEventListener('input', updateVisualization);

// Initial calculation and start breathing animation
document.addEventListener('DOMContentLoaded', () => {
    updateVisualization();
    breathingAnimation();
});