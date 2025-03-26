import { INITIAL_START_WEIGHT, INITIAL_CURRENT_WEIGHT, MIN_SCALE, MAX_SCALE } from './config.js';

const startWeightInput = document.getElementById('startWeight');
const currentWeightInput = document.getElementById('currentWeight');
const percentageChangeDisplay = document.getElementById('percentageChange');
const visualizer = document.querySelector('.visualizer');

// Initial values from config
startWeightInput.value = INITIAL_START_WEIGHT;
currentWeightInput.value = INITIAL_CURRENT_WEIGHT;

// Create sparkle effect
function createSparkles() {
    // Clear existing sparkles first
    const existingSparkles = visualizer.querySelectorAll('.sparkle');
    existingSparkles.forEach(sparkle => sparkle.remove());
    
    // Create new sparkles
    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = `${Math.random() * 100}%`;
        sparkle.style.top = `${Math.random() * 100}%`;
        sparkle.style.animationDelay = `${Math.random() * 2}s`;
        sparkle.style.width = `${5 + Math.random() * 5}px`;
        sparkle.style.height = sparkle.style.width;
        visualizer.appendChild(sparkle);
    }
}

// Add floating animation to the avatar
function floatingAnimation() {
    const humanSvg = document.getElementById('human-svg');
    if (humanSvg) {
        humanSvg.style.animation = 'float 4s ease-in-out infinite';
    }
}

// Add subtle breathing animation to the avatar
function breathingAnimation() {
    const bodyScalableGroup = document.getElementById('body-scalable');
    if (!bodyScalableGroup) return;
    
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
        const currentTransform = bodyScalableGroup.getAttribute('transform') || '';
        // Extract the current scaleX value if it exists
        const scaleXMatch = currentTransform.match(/scaleX\(([^)]+)\)/);
        const scaleX = scaleXMatch ? parseFloat(scaleXMatch[1]) : 1;
        
        bodyScalableGroup.setAttribute('transform', `scaleX(${scaleX}) scaleY(${scale})`);
        requestAnimationFrame(breathe);
    };
    
    requestAnimationFrame(breathe);
}

function updateVisualization() {
    const bodyScalableGroup = document.getElementById('body-scalable');
    if (!bodyScalableGroup) return;
    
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
        percentageChangeDisplay.style.color = '#ff69b4';
        
        // Add extra sparkles for weight loss
        if (percentageChange <= -5) {
            createSparkles();
        }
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
            bodyScalableGroup.setAttribute('transform', 'scaleX(1) scaleY(1)');
        }
        return;
    }

    // Calculate scale factor based on percentage change
    let scaleFactor = 1 + (percentageChange / 100) * 0.5; // Scale at half the percentage for more realistic look

    // Clamp the scale factor within reasonable limits defined in config
    scaleFactor = Math.max(MIN_SCALE, Math.min(MAX_SCALE, scaleFactor));

    // Get current Y scale (for breathing)
    const currentTransform = bodyScalableGroup.getAttribute('transform') || '';
    const scaleYMatch = currentTransform.match(/scaleY\(([^)]+)\)/);
    const scaleY = scaleYMatch ? parseFloat(scaleYMatch[1]) : 1;

    // Apply the transformation preserving the breathing animation
    bodyScalableGroup.setAttribute('transform', `scaleX(${scaleFactor}) scaleY(${scaleY})`);
    
    // Update fat distribution areas based on weight change
    updateFatAreas(percentageChange);
}

// New function to specifically update the fat distribution areas
function updateFatAreas(percentageChange) {
    // Scale factor specifically for fat areas (more dramatic than overall body)
    let fatScaleFactor = 1 + (percentageChange / 100) * 0.8; // More dramatic scale for fat
    fatScaleFactor = Math.max(0.5, Math.min(1.5, fatScaleFactor));
    
    // Get all fat area elements
    const fatAreas = document.querySelectorAll('.fat-area');
    
    fatAreas.forEach(area => {
        // Get original dimensions
        const originalRx = parseFloat(area.getAttribute('rx'));
        const originalRy = parseFloat(area.getAttribute('ry'));
        
        // Apply scaling to the fat areas
        area.setAttribute('rx', originalRx * fatScaleFactor);
        area.setAttribute('ry', originalRy * fatScaleFactor);
        
        // Adjust opacity based on weight change
        if (percentageChange < 0) {
            // Reduce opacity for weight loss
            area.style.opacity = Math.max(0.1, 0.7 * fatScaleFactor);
        } else {
            // Increase opacity for weight gain
            area.style.opacity = Math.min(0.9, 0.7 * fatScaleFactor);
        }
    });
}

// Event listeners for input changes
startWeightInput.addEventListener('input', updateVisualization);
currentWeightInput.addEventListener('input', updateVisualization);

// Initial calculation and start animations
document.addEventListener('DOMContentLoaded', () => {
    // Delay to ensure the avatar.js has time to create the elements
    setTimeout(() => {
        updateVisualization();
        breathingAnimation();
        floatingAnimation();
        createSparkles();
    }, 100);
});