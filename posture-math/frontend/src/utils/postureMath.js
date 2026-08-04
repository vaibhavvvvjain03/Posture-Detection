// src/utils/postureMath.js

export function calculateAngle(x1, y1, x2, y2) {
  return Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
}

export function midpoint(p1, p2) {
  return {
    x: (p1.x + p2.x) / 2,
    y: (p1.y + p2.y) / 2,
    z: (p1.z + p2.z) / 2
  };
}

// Ideal vertical angle is around -90°
export function spineAngle(landmarks) {
  const leftShoulder = landmarks[11];
  const rightShoulder = landmarks[12];
  const leftHip = landmarks[23];
  const rightHip = landmarks[24];

  const shoulderMid = midpoint(leftShoulder, rightShoulder);
  const hipMid = midpoint(leftHip, rightHip);

  return calculateAngle(hipMid.x, hipMid.y, shoulderMid.x, shoulderMid.y);
}

export function neckAngle(landmarks) {
  const nose = landmarks[0];
  const leftShoulder = landmarks[11];
  const rightShoulder = landmarks[12];

  const shoulderMid = midpoint(leftShoulder, rightShoulder);

  return calculateAngle(shoulderMid.x, shoulderMid.y, nose.x, nose.y);
}

export function shoulderSlope(landmarks) {
  return landmarks[11].y - landmarks[12].y;
}

export function rotationAmount(landmarks) {
  return Math.abs(landmarks[11].z - landmarks[12].z);
}

// Normalize deviation into score (0–100)
export function scoreFromDeviation(deviation, maxDeviation) {
  const normalized = Math.min(deviation / maxDeviation, 1);
  return 100 - normalized * 100;
}

export function calculatePostureScore(metrics, calibration) {
  const spineDev = Math.abs(metrics.spine - calibration.spine);
  const neckDev = Math.abs(metrics.neck - calibration.neck);
  const shoulderDev = Math.abs(metrics.shoulder - calibration.shoulder);
  const rotationDev = Math.abs(metrics.rotation - calibration.rotation);

  const spineScore = scoreFromDeviation(spineDev, 15);
  const neckScore = scoreFromDeviation(neckDev, 15);
  const shoulderScore = scoreFromDeviation(shoulderDev, 0.05);
  const rotationScore = scoreFromDeviation(rotationDev, 0.2);

  return (
    spineScore * 0.4 +
    neckScore * 0.3 +
    shoulderScore * 0.15 +
    rotationScore * 0.15
  );
}

export function movingAverage(history, value, maxLength = 20) {
  history.push(value);
  if (history.length > maxLength) history.shift();
  const sum = history.reduce((a, b) => a + b, 0);
  return sum / history.length;
}