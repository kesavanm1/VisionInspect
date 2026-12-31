# VisionInspect

AI-based industrial bolt inspection system structured with a **React + Vite + Tailwind CSS** frontend and a **Python (OpenCV + YOLO)** backend.

## Project Structure

```text
.
├── backend/
│   ├── data/
│   │   ├── cropped/
│   │   └── raw/
│   ├── models/
│   ├── src/
│   │   ├── __init__.py
│   │   ├── preprocessing/
│   │   │   ├── __init__.py
│   │   │   └── image_processor.py
│   │   ├── detection/
│   │   │   ├── __init__.py
│   │   │   └── bolt_detector.py
│   │   ├── classification/
│   │   │   ├── __init__.py
│   │   │   └── view_classifier.py
│   │   └── measurement/
│   │       ├── __init__.py
│   │       └── dimension_measurer.py
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── styles/
│       │   └── index.css
│       ├── App.jsx
│       └── main.jsx
└── README.md
```

## Prerequisites

- **Node.js** (v18+) and **npm**
- **Python** (3.10+) and **pip**

## Setup Instructions

### 1. Frontend (React + Vite + Tailwind CSS)

```bash
cd frontend
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

### 2. Backend (Python + OpenCV + YOLO)

```bash
cd backend
python -m venv venv
```

Activate the virtual environment:

- **Windows (PowerShell):**
  ```powershell
  .\venv\Scripts\Activate.ps1
  ```
- **macOS / Linux:**
  ```bash
  source venv/bin/activate
  ```

Install dependencies:

```bash
pip install -r requirements.txt
```

## Status

Initial project scaffolding and configuration only. Detection, classification, and dimension measurement logic are not implemented yet.
