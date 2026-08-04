// src/hooks/usePosture.js

import { useEffect, useRef, useState } from "react";
import { Pose } from "@mediapipe/pose";
import { Camera } from "@mediapipe/camera_utils";

import {
  spineAngle,
  neckAngle,
  shoulderSlope,
  rotationAmount,
  calculatePostureScore,
  movingAverage
} from "../utils/postureMath";

export default function usePosture(videoRef) {
  const [metrics, setMetrics] = useState(null);
  const [score, setScore] = useState(0);
  const [calibration, setCalibration] = useState(null);

  const historyRef = useRef([]);
  const poseRef = useRef(null);

  useEffect(() => {
    if (!videoRef.current) return;

    const pose = new Pose({
      locateFile: (file) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`
    });

    pose.setOptions({
      modelComplexity: 1,
      smoothLandmarks: true,
      minDetectionConfidence: 0.7,
      minTrackingConfidence: 0.7
    });

    pose.onResults((results) => {
      if (!results.poseLandmarks) return;

      const lm = results.poseLandmarks;

      const currentMetrics = {
        spine: spineAngle(lm),
        neck: neckAngle(lm),
        shoulder: shoulderSlope(lm),
        rotation: rotationAmount(lm)
      };

      setMetrics(currentMetrics);

      if (calibration) {
        const rawScore = calculatePostureScore(
          currentMetrics,
          calibration
        );
        const smoothScore = movingAverage(
          historyRef.current,
          rawScore
        );
        setScore(smoothScore);
      }
    });

    const camera = new Camera(videoRef.current, {
      onFrame: async () => {
        await pose.send({ image: videoRef.current });
      },
      width: 640,
      height: 480
    });

    camera.start();
    poseRef.current = pose;
  }, [videoRef, calibration]);

  const calibrate = () => {
    if (metrics) {
      setCalibration(metrics);
      historyRef.current = [];
    }
  };

  return { metrics, score, calibrate };
}