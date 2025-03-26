// Advanced Avatar Rendering System
// This file handles the complex human avatar with proper anatomical features

document.addEventListener('DOMContentLoaded', () => {
    // Replace the static SVG with a dynamically generated complex avatar
    const visualizer = document.querySelector('.visualizer');
    const oldSvg = document.getElementById('human-svg');
    if (oldSvg) oldSvg.remove();
    
    // Create and append the new enhanced SVG
    const newSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    newSvg.setAttribute("id", "human-svg");
    newSvg.setAttribute("viewBox", "0 0 100 200");
    newSvg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    visualizer.appendChild(newSvg);
    
    // Add definitions with enhanced gradients and filters
    addSvgDefinitions(newSvg);
    
    // Create body group (this will be scaled with weight changes)
    const bodyGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    bodyGroup.setAttribute("id", "body-scalable");
    bodyGroup.setAttribute("transform-origin", "50 100");
    newSvg.appendChild(bodyGroup);
    
    // Draw detailed torso with fat distribution areas
    drawComplexTorso(bodyGroup);
    
    // Draw arms with proper elbows and hands
    drawDetailedArms(bodyGroup);
    
    // Draw legs with proper knees and feet
    drawDetailedLegs(bodyGroup);
    
    // Create head group (won't scale with weight)
    const headGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    headGroup.setAttribute("id", "head");
    newSvg.appendChild(headGroup);
    
    // Draw properly proportioned head with facial features
    drawDetailedHead(headGroup);
});

function addSvgDefinitions(svg) {
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    
    // Enhanced gradients for better visual appeal
    defs.innerHTML = `
        <!-- Enhanced Gradients -->
        <radialGradient id="torsoGradient" cx="50%" cy="60%" r="80%" fx="50%" fy="40%">
            <stop offset="0%" style="stop-color:#ffd1dc;stop-opacity:1" />
            <stop offset="40%" style="stop-color:#ff8eb2;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#ff69b4;stop-opacity:1" />
        </radialGradient>
        
        <linearGradient id="limbGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#ffd1dc;stop-opacity:1" />
            <stop offset="50%" style="stop-color:#ff8eb2;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#ff69b4;stop-opacity:1" />
        </linearGradient>
        
        <radialGradient id="fatGradient" cx="50%" cy="50%" r="90%" fx="50%" fy="50%">
            <stop offset="0%" style="stop-color:#ffb6c1;stop-opacity:0.8" />
            <stop offset="60%" style="stop-color:#ff69b4;stop-opacity:0.6" />
            <stop offset="100%" style="stop-color:#ff1493;stop-opacity:0.4" />
        </radialGradient>
        
        <radialGradient id="skinGradient" cx="50%" cy="50%" r="90%" fx="30%" fy="30%">
            <stop offset="0%" style="stop-color:#fff0db;stop-opacity:1" />
            <stop offset="60%" style="stop-color:#ffe6cd;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#ffd8b1;stop-opacity:1" />
        </radialGradient>
        
        <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#ffccdd;stop-opacity:1" />
            <stop offset="50%" style="stop-color:#ffb6c1;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#ff9eb5;stop-opacity:1" />
        </linearGradient>
        
        <linearGradient id="jointGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#ff8eb2;stop-opacity:1" />
            <stop offset="50%" style="stop-color:#ff69b4;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#ff8eb2;stop-opacity:1" />
        </linearGradient>
        
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        
        <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
            <feOffset in="blur" dx="1" dy="2" result="offsetBlur" />
            <feComponentTransfer in="offsetBlur" result="shadow">
                <feFuncA type="linear" slope="0.5" />
            </feComponentTransfer>
            <feMerge>
                <feMergeNode in="shadow" />
                <feMergeNode in="SourceGraphic" />
            </feMerge>
        </filter>
        
        <filter id="clothTexture" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.1" numOctaves="2" seed="5" result="noise"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        
        <linearGradient id="blushGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#ff8eb2;stop-opacity:0.4" />
            <stop offset="100%" style="stop-color:#ff8eb2;stop-opacity:0" />
        </linearGradient>

        <style>
          .torso-part {
            fill: url(#torsoGradient);
            stroke: #ff69b4;
            stroke-width: 0.75;
            stroke-linecap: round;
            stroke-linejoin: round;
            filter: url(#softShadow);
          }
          
          .limb-part {
            fill: url(#limbGradient);
            stroke: #ff69b4;
            stroke-width: 0.75;
            stroke-linecap: round;
            stroke-linejoin: round;
            filter: url(#softShadow);
          }
          
          .fat-area {
            fill: url(#fatGradient);
            opacity: 0.7;
            transition: all 0.8s ease;
          }
          
          .joint-part {
            fill: url(#jointGradient);
            stroke: #ff69b4;
            stroke-width: 0.5;
          }
          
          .hand-part, .foot-part {
            fill: url(#skinGradient);
            stroke: #ffb499;
            stroke-width: 0.5;
          }
          
          .skin-part {
            fill: url(#skinGradient);
            stroke: #ffb499;
            stroke-width: 0.5;
            stroke-linecap: round;
            stroke-linejoin: round;
            filter: url(#softShadow);
          }
          
          .hair-part {
            fill: url(#hairGradient);
            stroke: #ff8eb2;
            stroke-width: 0.5;
            filter: url(#softShadow);
          }
          
          .cloth-part {
            fill: #ff8eb2;
            stroke: #ff69b4;
            stroke-width: 0.5;
            filter: url(#clothTexture);
          }
          
          .highlight {
            fill: white;
            opacity: 0.4;
          }

          .blush {
            fill: url(#blushGradient);
            opacity: 0.6;
          }
          
          .shine {
            fill: white;
            opacity: 0.2;
          }
          
          .finger {
            fill: url(#skinGradient);
            stroke: #ffb499;
            stroke-width: 0.2;
          }
          
          .toe {
            fill: url(#skinGradient);
            stroke: #ffb499;
            stroke-width: 0.2;
          }
        </style>
    `;
    
    svg.appendChild(defs);
}

function drawComplexTorso(parent) {
    // Main torso shape with defined fat areas
    const torso = document.createElementNS("http://www.w3.org/2000/svg", "path");
    torso.setAttribute("id", "torso");
    torso.setAttribute("class", "torso-part");
    torso.setAttribute("d", `
        M 35,60
        C 33,70 32,75 31,85
        Q 30,95 30,105
        Q 30,115 31,125
        C 32,134 40,140 50,140
        C 60,140 68,134 69,125
        Q 70,115 70,105
        Q 70,95 69,85
        C 68,75 67,70 65,60
        Z
    `);
    parent.appendChild(torso);
    
    // Add distinct fat distribution areas that will respond more to weight changes
    
    // Abdominal fat (belly)
    const bellyFat = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    bellyFat.setAttribute("class", "fat-area");
    bellyFat.setAttribute("id", "belly-fat");
    bellyFat.setAttribute("cx", "50");
    bellyFat.setAttribute("cy", "110");
    bellyFat.setAttribute("rx", "15");
    bellyFat.setAttribute("ry", "12");
    parent.appendChild(bellyFat);
    
    // Love handles (sides)
    const leftLoveHandle = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    leftLoveHandle.setAttribute("class", "fat-area");
    leftLoveHandle.setAttribute("id", "left-love-handle");
    leftLoveHandle.setAttribute("cx", "32");
    leftLoveHandle.setAttribute("cy", "105");
    leftLoveHandle.setAttribute("rx", "5");
    leftLoveHandle.setAttribute("ry", "8");
    parent.appendChild(leftLoveHandle);
    
    const rightLoveHandle = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    rightLoveHandle.setAttribute("class", "fat-area");
    rightLoveHandle.setAttribute("id", "right-love-handle");
    rightLoveHandle.setAttribute("cx", "68");
    rightLoveHandle.setAttribute("cy", "105");
    rightLoveHandle.setAttribute("rx", "5");
    rightLoveHandle.setAttribute("ry", "8");
    parent.appendChild(rightLoveHandle);
    
    // Upper back fat
    const upperBackFat = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    upperBackFat.setAttribute("class", "fat-area");
    upperBackFat.setAttribute("id", "upper-back-fat");
    upperBackFat.setAttribute("cx", "50");
    upperBackFat.setAttribute("cy", "75");
    upperBackFat.setAttribute("rx", "14");
    upperBackFat.setAttribute("ry", "7");
    parent.appendChild(upperBackFat);
    
    // Clothing details: Cute dress/top
    const clothing = document.createElementNS("http://www.w3.org/2000/svg", "path");
    clothing.setAttribute("class", "cloth-part");
    clothing.setAttribute("d", `
        M 35,80
        C 38,85 45,90 50,90
        C 55,90 62,85 65,80
        L 65,90
        C 62,95 55,100 50,100
        C 45,100 38,95 35,90
        Z
    `);
    parent.appendChild(clothing);
}

function drawDetailedArms(parent) {
    // Left Arm with elbow joint and hand
    // Upper arm
    const leftUpperArm = document.createElementNS("http://www.w3.org/2000/svg", "path");
    leftUpperArm.setAttribute("class", "limb-part");
    leftUpperArm.setAttribute("id", "left-upper-arm");
    leftUpperArm.setAttribute("d", `
        M 31,65  
        C 26,70 24,80 22,90
        C 21,100 21,110 22,120
    `);
    parent.appendChild(leftUpperArm);
    
    // Left arm fat deposit
    const leftArmFat = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    leftArmFat.setAttribute("class", "fat-area");
    leftArmFat.setAttribute("id", "left-arm-fat");
    leftArmFat.setAttribute("cx", "26");
    leftArmFat.setAttribute("cy", "80");
    leftArmFat.setAttribute("rx", "4");
    leftArmFat.setAttribute("ry", "7");
    parent.appendChild(leftArmFat);
    
    // Elbow joint
    const leftElbow = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    leftElbow.setAttribute("class", "joint-part");
    leftElbow.setAttribute("id", "left-elbow");
    leftElbow.setAttribute("cx", "22");
    leftElbow.setAttribute("cy", "120");
    leftElbow.setAttribute("r", "2.5");
    parent.appendChild(leftElbow);
    
    // Forearm
    const leftForearm = document.createElementNS("http://www.w3.org/2000/svg", "path");
    leftForearm.setAttribute("class", "limb-part");
    leftForearm.setAttribute("id", "left-forearm");
    leftForearm.setAttribute("d", `
        M 22,120
        C 20,130 20,140 18,150
    `);
    parent.appendChild(leftForearm);
    
    // Hand
    const leftHand = document.createElementNS("http://www.w3.org/2000/svg", "path");
    leftHand.setAttribute("class", "hand-part");
    leftHand.setAttribute("id", "left-hand");
    leftHand.setAttribute("d", `
        M 18,150
        C 17,153 15,154 15,157
        C 16,159 17,159 19,158
        C 20,160 21,160 22,159
        C 23,161 24,161 25,160
        C 26,158 26,156 25,154
        C 24,152 22,151 19,150
        C 19,150 18.5,150 18,150
    `);
    parent.appendChild(leftHand);
    
    // Fingers for left hand
    for (let i = 0; i < 4; i++) {
        const finger = document.createElementNS("http://www.w3.org/2000/svg", "line");
        finger.setAttribute("class", "finger");
        finger.setAttribute("x1", 15 + i * 2.5);
        finger.setAttribute("y1", 157);
        finger.setAttribute("x2", 14 + i * 2.5);
        finger.setAttribute("y2", 160);
        parent.appendChild(finger);
    }
    
    // Right Arm with elbow joint and hand
    // Upper arm
    const rightUpperArm = document.createElementNS("http://www.w3.org/2000/svg", "path");
    rightUpperArm.setAttribute("class", "limb-part");
    rightUpperArm.setAttribute("id", "right-upper-arm");
    rightUpperArm.setAttribute("d", `
        M 69,65  
        C 74,70 76,80 78,90
        C 79,100 79,110 78,120
    `);
    parent.appendChild(rightUpperArm);
    
    // Right arm fat deposit
    const rightArmFat = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    rightArmFat.setAttribute("class", "fat-area");
    rightArmFat.setAttribute("id", "right-arm-fat");
    rightArmFat.setAttribute("cx", "74");
    rightArmFat.setAttribute("cy", "80");
    rightArmFat.setAttribute("rx", "4");
    rightArmFat.setAttribute("ry", "7");
    parent.appendChild(rightArmFat);
    
    // Elbow joint
    const rightElbow = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    rightElbow.setAttribute("class", "joint-part");
    rightElbow.setAttribute("id", "right-elbow");
    rightElbow.setAttribute("cx", "78");
    rightElbow.setAttribute("cy", "120");
    rightElbow.setAttribute("r", "2.5");
    parent.appendChild(rightElbow);
    
    // Forearm
    const rightForearm = document.createElementNS("http://www.w3.org/2000/svg", "path");
    rightForearm.setAttribute("class", "limb-part");
    rightForearm.setAttribute("id", "right-forearm");
    rightForearm.setAttribute("d", `
        M 78,120
        C 80,130 80,140 82,150
    `);
    parent.appendChild(rightForearm);
    
    // Hand
    const rightHand = document.createElementNS("http://www.w3.org/2000/svg", "path");
    rightHand.setAttribute("class", "hand-part");
    rightHand.setAttribute("id", "right-hand");
    rightHand.setAttribute("d", `
        M 82,150
        C 83,153 85,154 85,157
        C 84,159 83,159 81,158
        C 80,160 79,160 78,159
        C 77,161 76,161 75,160
        C 74,158 74,156 75,154
        C 76,152 78,151 81,150
        C 81,150 81.5,150 82,150
    `);
    parent.appendChild(rightHand);
    
    // Fingers for right hand
    for (let i = 0; i < 4; i++) {
        const finger = document.createElementNS("http://www.w3.org/2000/svg", "line");
        finger.setAttribute("class", "finger");
        finger.setAttribute("x1", 85 - i * 2.5);
        finger.setAttribute("y1", 157);
        finger.setAttribute("x2", 86 - i * 2.5);
        finger.setAttribute("y2", 160);
        parent.appendChild(finger);
    }
}

function drawDetailedLegs(parent) {
    // Left Leg with knee and foot
    // Upper leg (thigh)
    const leftThigh = document.createElementNS("http://www.w3.org/2000/svg", "path");
    leftThigh.setAttribute("class", "limb-part");
    leftThigh.setAttribute("id", "left-thigh");
    leftThigh.setAttribute("d", `
        M 40,140
        C 35,145 33,155 31,165
    `);
    parent.appendChild(leftThigh);
    
    // Left thigh fat deposit
    const leftThighFat = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    leftThighFat.setAttribute("class", "fat-area");
    leftThighFat.setAttribute("id", "left-thigh-fat");
    leftThighFat.setAttribute("cx", "35");
    leftThighFat.setAttribute("cy", "153");
    leftThighFat.setAttribute("rx", "6");
    leftThighFat.setAttribute("ry", "10");
    parent.appendChild(leftThighFat);
    
    // Knee joint
    const leftKnee = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    leftKnee.setAttribute("class", "joint-part");
    leftKnee.setAttribute("id", "left-knee");
    leftKnee.setAttribute("cx", "31");
    leftKnee.setAttribute("cy", "165");
    leftKnee.setAttribute("r", "2.5");
    parent.appendChild(leftKnee);
    
    // Lower leg (calf)
    const leftCalf = document.createElementNS("http://www.w3.org/2000/svg", "path");
    leftCalf.setAttribute("class", "limb-part");
    leftCalf.setAttribute("id", "left-calf");
    leftCalf.setAttribute("d", `
        M 31,165
        C 30,175 29,185 30,195
    `);
    parent.appendChild(leftCalf);
    
    // Foot
    const leftFoot = document.createElementNS("http://www.w3.org/2000/svg", "path");
    leftFoot.setAttribute("class", "foot-part");
    leftFoot.setAttribute("id", "left-foot");
    leftFoot.setAttribute("d", `
        M 30,195
        Q 32,195 34,195
        L 40,195
        Q 43,195 43,193
        Q 40,192 36,192
        Q 33,192 30,193
        Q 30,194 30,195
    `);
    parent.appendChild(leftFoot);
    
    // Toes for left foot
    for (let i = 0; i < 3; i++) {
        const toe = document.createElementNS("http://www.w3.org/2000/svg", "line");
        toe.setAttribute("class", "toe");
        toe.setAttribute("x1", 36 + i * 2);
        toe.setAttribute("y1", 193);
        toe.setAttribute("x2", 37 + i * 2);
        toe.setAttribute("y2", 195);
        parent.appendChild(toe);
    }
    
    // Right Leg with knee and foot
    // Upper leg (thigh)
    const rightThigh = document.createElementNS("http://www.w3.org/2000/svg", "path");
    rightThigh.setAttribute("class", "limb-part");
    rightThigh.setAttribute("id", "right-thigh");
    rightThigh.setAttribute("d", `
        M 60,140
        C 65,145 67,155 69,165
    `);
    parent.appendChild(rightThigh);
    
    // Right thigh fat deposit
    const rightThighFat = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    rightThighFat.setAttribute("class", "fat-area");
    rightThighFat.setAttribute("id", "right-thigh-fat");
    rightThighFat.setAttribute("cx", "65");
    rightThighFat.setAttribute("cy", "153");
    rightThighFat.setAttribute("rx", "6");
    rightThighFat.setAttribute("ry", "10");
    parent.appendChild(rightThighFat);
    
    // Knee joint
    const rightKnee = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    rightKnee.setAttribute("class", "joint-part");
    rightKnee.setAttribute("id", "right-knee");
    rightKnee.setAttribute("cx", "69");
    rightKnee.setAttribute("cy", "165");
    rightKnee.setAttribute("r", "2.5");
    parent.appendChild(rightKnee);
    
    // Lower leg (calf)
    const rightCalf = document.createElementNS("http://www.w3.org/2000/svg", "path");
    rightCalf.setAttribute("class", "limb-part");
    rightCalf.setAttribute("id", "right-calf");
    rightCalf.setAttribute("d", `
        M 69,165
        C 70,175 71,185 70,195
    `);
    parent.appendChild(rightCalf);
    
    // Foot
    const rightFoot = document.createElementNS("http://www.w3.org/2000/svg", "path");
    rightFoot.setAttribute("class", "foot-part");
    rightFoot.setAttribute("id", "right-foot");
    rightFoot.setAttribute("d", `
        M 70,195
        Q 68,195 66,195
        L 60,195
        Q 57,195 57,193
        Q 60,192 64,192
        Q 67,192 70,193
        Q 70,194 70,195
    `);
    parent.appendChild(rightFoot);
    
    // Toes for right foot
    for (let i = 0; i < 3; i++) {
        const toe = document.createElementNS("http://www.w3.org/2000/svg", "line");
        toe.setAttribute("class", "toe");
        toe.setAttribute("x1", 64 - i * 2);
        toe.setAttribute("y1", 193);
        toe.setAttribute("x2", 63 - i * 2);
        toe.setAttribute("y2", 195);
        parent.appendChild(toe);
    }
}

function drawDetailedHead(parent) {
    // Enhanced Neck with proper proportions
    const neck = document.createElementNS("http://www.w3.org/2000/svg", "path");
    neck.setAttribute("class", "skin-part");
    neck.setAttribute("d", `
        M 45,48
        Q 43,54 43,58
        Q 46,60 50,60
        Q 54,60 57,58
        Q 57,54 55,48
        Q 50,46 45,48
        Z
    `);
    parent.appendChild(neck);
    
    // Enhanced face shape (properly sized)
    const face = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    face.setAttribute("class", "skin-part");
    face.setAttribute("cx", "50");
    face.setAttribute("cy", "32");
    face.setAttribute("rx", "17");
    face.setAttribute("ry", "19");
    parent.appendChild(face);
    
    // Detailed layered hair
    const hairBack = document.createElementNS("http://www.w3.org/2000/svg", "path");
    hairBack.setAttribute("class", "hair-part");
    hairBack.setAttribute("d", `
        M 32,35
        Q 30,25 36,18
        Q 44,10 50,10
        Q 56,10 64,18
        Q 70,25 68,35
        C 68,32 67,28 65,24 
        C 60,18 55,16 50,16
        C 45,16 40,18 35,24
        C 33,28 32,32 32,35
        Z
    `);
    parent.appendChild(hairBack);
    
    // Hair bangs
    const hairBangs = document.createElementNS("http://www.w3.org/2000/svg", "path");
    hairBangs.setAttribute("class", "hair-part");
    hairBangs.setAttribute("d", `
        M 40,17
        Q 37,20 36,24
        Q 36,26 38,26
        Q 40,24 40,20
        Z
        M 50,15
        Q 48,18 47,22
        Q 47,24 49,24
        Q 51,22 51,18
        Z
        M 60,17
        Q 63,20 64,24
        Q 64,26 62,26
        Q 60,24 60,20
        Z
    `);
    parent.appendChild(hairBangs);
    
    // Create complex eyes with layers
    // Left Eye
    createDetailedEye(parent, "left", 43, 32);
    // Right Eye
    createDetailedEye(parent, "right", 57, 32);
    
    // Enhanced eyebrows
    const eyebrows = document.createElementNS("http://www.w3.org/2000/svg", "path");
    eyebrows.setAttribute("stroke", "#ff8eb2");
    eyebrows.setAttribute("stroke-width", "1");
    eyebrows.setAttribute("fill", "none");
    eyebrows.setAttribute("d", `
        M 39,26 Q 43,24 47,26
        M 53,26 Q 57,24 61,26
    `);
    parent.appendChild(eyebrows);
    
    // Enhanced nose
    const nose = document.createElementNS("http://www.w3.org/2000/svg", "path");
    nose.setAttribute("fill", "#ffb6c1");
    nose.setAttribute("stroke", "#ffb6c1");
    nose.setAttribute("stroke-width", "0.3");
    nose.setAttribute("d", "M 50,36 Q 51.5,38 50,39 Q 48.5,38 50,36");
    parent.appendChild(nose);
    
    // Cute mouth with lip detail
    const mouth = document.createElementNS("http://www.w3.org/2000/svg", "path");
    mouth.setAttribute("stroke", "#ff4081");
    mouth.setAttribute("stroke-width", "1");
    mouth.setAttribute("fill", "none");
    mouth.setAttribute("d", "M 45,43 Q 50,47 55,43");
    parent.appendChild(mouth);
    
    const lips = document.createElementNS("http://www.w3.org/2000/svg", "path");
    lips.setAttribute("stroke", "#ff69b4");
    lips.setAttribute("stroke-width", "0.5");
    lips.setAttribute("fill", "none");
    lips.setAttribute("d", "M 46,43 Q 50,45 54,43");
    parent.appendChild(lips);
    
    // Enhanced rosy cheeks
    const leftCheek = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    leftCheek.setAttribute("class", "blush");
    leftCheek.setAttribute("cx", "40");
    leftCheek.setAttribute("cy", "38");
    leftCheek.setAttribute("rx", "5");
    leftCheek.setAttribute("ry", "3.5");
    parent.appendChild(leftCheek);
    
    const rightCheek = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    rightCheek.setAttribute("class", "blush");
    rightCheek.setAttribute("cx", "60");
    rightCheek.setAttribute("cy", "38");
    rightCheek.setAttribute("rx", "5");
    rightCheek.setAttribute("ry", "3.5");
    parent.appendChild(rightCheek);
    
    // Cute hair accessory
    const hairAccessory = document.createElementNS("http://www.w3.org/2000/svg", "path");
    hairAccessory.setAttribute("fill", "#ff69b4");
    hairAccessory.setAttribute("stroke", "#ff1493");
    hairAccessory.setAttribute("stroke-width", "0.5");
    hairAccessory.setAttribute("d", "M 50,14 C 47,11 44,12 44,14 C 44,16 47,18 50,17 C 53,18 56,16 56,14 C 56,12 53,11 50,14 Z");
    parent.appendChild(hairAccessory);
    
    // Add ears
    const leftEar = document.createElementNS("http://www.w3.org/2000/svg", "path");
    leftEar.setAttribute("class", "skin-part");
    leftEar.setAttribute("d", "M 33,32 Q 31,32 30,35 Q 30,38 33,38 Z");
    parent.appendChild(leftEar);
    
    const rightEar = document.createElementNS("http://www.w3.org/2000/svg", "path");
    rightEar.setAttribute("class", "skin-part");
    rightEar.setAttribute("d", "M 67,32 Q 69,32 70,35 Q 70,38 67,38 Z");
    parent.appendChild(rightEar);
    
    // Earrings
    const leftEarring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    leftEarring.setAttribute("fill", "#ff69b4");
    leftEarring.setAttribute("cx", "32");
    leftEarring.setAttribute("cy", "38");
    leftEarring.setAttribute("r", "1");
    parent.appendChild(leftEarring);
    
    const rightEarring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    rightEarring.setAttribute("fill", "#ff69b4");
    rightEarring.setAttribute("cx", "68");
    rightEarring.setAttribute("cy", "38");
    rightEarring.setAttribute("r", "1");
    parent.appendChild(rightEarring);
}

function createDetailedEye(parent, side, cx, cy) {
    // Eye white
    const eyeWhite = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    eyeWhite.setAttribute("fill", "white");
    eyeWhite.setAttribute("stroke", "#ff8eb2");
    eyeWhite.setAttribute("stroke-width", "0.5");
    eyeWhite.setAttribute("cx", cx);
    eyeWhite.setAttribute("cy", cy);
    eyeWhite.setAttribute("rx", "4.5");
    eyeWhite.setAttribute("ry", "5");
    parent.appendChild(eyeWhite);
    
    // Iris
    const iris = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    iris.setAttribute("fill", "#ffb6c1");
    iris.setAttribute("cx", cx);
    iris.setAttribute("cy", cy - 1);
    iris.setAttribute("rx", "3");
    iris.setAttribute("ry", "3.5");
    parent.appendChild(iris);
    
    // Pupil
    const pupil = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    pupil.setAttribute("fill", "#ff4081");
    pupil.setAttribute("cx", cx);
    pupil.setAttribute("cy", cy - 1);
    pupil.setAttribute("rx", "1.5");
    pupil.setAttribute("ry", "2");
    parent.appendChild(pupil);
    
    // Eye highlights
    const highlight1 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    highlight1.setAttribute("fill", "white");
    highlight1.setAttribute("cx", cx - 1);
    highlight1.setAttribute("cy", cy - 2);
    highlight1.setAttribute("r", "0.8");
    parent.appendChild(highlight1);
    
    const highlight2 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    highlight2.setAttribute("fill", "white");
    highlight2.setAttribute("cx", cx + 1);
    highlight2.setAttribute("cy", cy);
    highlight2.setAttribute("r", "0.4");
    parent.appendChild(highlight2);
    
    // Eyelashes
    const eyelashes = document.createElementNS("http://www.w3.org/2000/svg", "path");
    eyelashes.setAttribute("stroke", "#ff8eb2");
    eyelashes.setAttribute("stroke-width", "0.5");
    eyelashes.setAttribute("fill", "none");
    
    if (side === "left") {
        eyelashes.setAttribute("d", `
            M ${cx - 4},${cy - 4} L ${cx - 5},${cy - 5}
            M ${cx - 2},${cy - 5} L ${cx - 2},${cy - 6}
            M ${cx + 2},${cy - 5} L ${cx + 3},${cy - 6}
        `);
    } else {
        eyelashes.setAttribute("d", `
            M ${cx - 4},${cy - 5} L ${cx - 5},${cy - 6}
            M ${cx + 2},${cy - 5} L ${cx + 2},${cy - 6}
            M ${cx + 4},${cy - 4} L ${cx + 5},${cy - 5}
        `);
    }
    
    parent.appendChild(eyelashes);
}