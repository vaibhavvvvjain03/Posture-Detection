# 🧘‍♂️ Posture Detection AI (Math & Vision Based)

An AI-powered, real-time posture tracking application built with **React**, **Vite**, and **Google MediaPipe Pose**. Using computer vision and 3D landmark geometry, this application calculates body biomechanics in real-time, provides personalized neutral posture calibration, and computes a dynamic posture score (0–100%).

---

## 🌟 Key Features

- **📷 Real-Time WebCam Tracking**: High-precision 3D body landmark extraction using Google MediaPipe Pose.
- **📐 Biomechanical Math & Metrics**:
  - **Spine Angle**: Angle formed between the hip midpoint and shoulder midpoint relative to the vertical plane.
  - **Neck Alignment**: Angular offset from the shoulder midpoint to the nose landmark.
  - **Shoulder Levelness**: Measures vertical height displacement between left and right shoulders.
  - **Torso Rotation**: Tracks rotational twist based on z-depth variance between shoulders.
- **🎯 One-Click Neutral Calibration**: Establishes a personalized baseline neutral posture for customized scoring regardless of camera angle.
- **📊 Dynamic Posture Score**: Weighted biomechanical formula (40% Spine, 30% Neck, 15% Shoulder, 15% Rotation).
- **📈 Moving Average Smoothing**: Filters out frame-to-frame noise and micro-movements for smooth visual feedback.

---

## 📐 Biomechanical Calculations & Formulas

| Metric | Biomechanical Formula / Description | Weight in Score |
| :--- | :--- | :--- |
| **Spine Angle** | `atan2(shoulderMid.y - hipMid.y, shoulderMid.x - hipMid.x)` | **40%** |
| **Neck Angle** | `atan2(nose.y - shoulderMid.y, nose.x - shoulderMid.x)` | **30%** |
| **Shoulder Slope**| `y_left_shoulder - y_right_shoulder` | **15%** |
| **Torso Rotation**| `\| z_left_shoulder - z_right_shoulder \|` | **15%** |

---

## 📁 Repository Structure

```text
Posture-Detection/
├── posture-math/
│   └── frontend/
│       ├── public/          # Static assets
│       ├── src/
│       │   ├── components/  # React UI components (CameraView, PostureStats)
│       │   ├── hooks/       # Custom MediaPipe pose integration hook (usePosture)
│       │   ├── utils/       # Mathematical formulas & scoring algorithms (postureMath.js)
│       │   ├── App.jsx      # Main application entry component
│       │   ├── main.jsx     # Vite React DOM entry point
│       │   └── index.css    # Global styling tokens
│       ├── package.json     # Project dependencies & scripts
│       └── vite.config.js   # Vite build configuration
├── fa.mp3                   # Audio notification asset
├── .gitignore               # Ignored build & node modules files
└── README.md                # Project documentation
```

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Computer Vision**: [MediaPipe Pose](https://developers.google.com/mediapipe/solutions/vision/pose_landmarker) & [Camera Utils](https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils)
- **Language**: JavaScript (ES6+ / JSX)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (v18+ recommended) installed on your system.

### 1. Clone the Repository

```bash
git clone https://github.com/vaibhavvvvjain03/Posture-Detection.git
cd Posture-Detection/posture-math/frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

### 4. Build for Production

```bash
npm run build
```

---

## 💡 How to Use

1. **Allow Camera Access**: Grant webcam access when prompted by your browser.
2. **Sit Up Straight**: Adjust your sitting position to an upright, natural posture.
3. **Click "Calibrate Neutral Posture"**: Sets your reference baseline for posture scoring.
4. **Monitor Live Score**: Work normally while watching your live posture metrics and percentage score update in real-time.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
