# VectorShift Pipeline Builder

A visual, drag-and-drop pipeline builder application built with React and FastAPI.

## 🚀 Features

- **Visual Pipeline Creation**: Drag-and-drop interface for building data processing pipelines
- **Multiple Node Types**: Input, Output, LLM, Text, Calculator, Condition, Merge, Transform, Data Source
- **Dynamic Text Nodes**: Automatically resize and create connection handles for variables
- **Pipeline Validation**: Backend analyzes if your pipeline is a valid Directed Acyclic Graph (DAG)
- **Modern UI**: Beautiful, cohesive design with smooth animations

## 📋 Prerequisites

- Node.js and npm (for frontend)
- Python 3.7+ (for backend)

## 🛠️ Setup

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs on `http://localhost:8000`

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000`

## 📁 Project Structure

```
VectorShift/
├── backend/          # FastAPI backend server
├── frontend/         # React frontend application
└── PROJECT_OVERVIEW.md  # Detailed project documentation
```

## 🎯 Usage

1. Start both backend and frontend servers
2. Drag nodes from the toolbar onto the canvas
3. Connect nodes by dragging from handles
4. Configure node settings
5. Submit pipeline to analyze structure

## 📚 Documentation

See [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) for complete documentation.

## 🛠️ Tech Stack

- **Frontend**: React, ReactFlow, Zustand
- **Backend**: FastAPI, Python, Pydantic
