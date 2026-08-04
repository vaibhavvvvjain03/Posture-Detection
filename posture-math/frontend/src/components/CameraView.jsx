// src/components/CameraView.jsx

import { useRef } from "react";
import usePosture from "../hooks/usePosture";

export default function CameraView() {
  const videoRef = useRef(null);
  const { metrics, score, calibrate } = usePosture(videoRef);

  return (
    <div>
      <video ref={videoRef} autoPlay muted width="640" height="480" />

      <div style={{ marginTop: 20 }}>
        <button onClick={calibrate}>
          Calibrate Neutral Posture
        </button>

        {metrics && (
          <div>
            <p>Spine: {metrics.spine.toFixed(2)}°</p>
            <p>Neck: {metrics.neck.toFixed(2)}°</p>
            <p>Shoulder: {metrics.shoulder.toFixed(3)}</p>
            <p>Rotation: {metrics.rotation.toFixed(3)}</p>
            <h2>Score: {score.toFixed(0)}%</h2>
          </div>
        )}
      </div>
    </div>
  );
}