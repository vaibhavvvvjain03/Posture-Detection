import React from 'react';
import './App.css';
import CameraView from "./components/CameraView";

export default function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Posture AI (Math Version)</h1>
      <CameraView />
    </div>
  );
}
