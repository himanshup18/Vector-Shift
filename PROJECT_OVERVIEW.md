# VectorShift Pipeline Builder - Complete Project Overview

## 📋 What This Application Does

This is a **Pipeline Builder** application - a visual, drag-and-drop interface for creating data processing pipelines. Think of it like a flowchart builder where you can:

1. **Drag nodes** from a toolbar onto a canvas
2. **Connect nodes** together to create data flow pipelines
3. **Configure nodes** with different settings (inputs, outputs, transformations)
4. **Submit pipelines** to analyze their structure (count nodes/edges, check if it's a valid DAG)

### Key Features:
- **Visual Pipeline Creation**: Drag-and-drop interface using ReactFlow
- **Multiple Node Types**: Input, Output, LLM, Text, Calculator, Condition, Merge, Transform, Data Source
- **Dynamic Text Nodes**: Automatically resize and create connection handles for variables
- **Pipeline Validation**: Backend analyzes if your pipeline is a valid Directed Acyclic Graph (DAG)
- **Modern UI**: Beautiful, cohesive design with smooth animations

---

## ✅ What Has Been Done (All Implementations)

### Part 1: Node Abstraction ✅
**Created Files:**
- `frontend/src/nodes/BaseNode.js` - Reusable base component for all nodes

**Modified Files:**
- `frontend/src/nodes/inputNode.js` - Refactored to use BaseNode
- `frontend/src/nodes/outputNode.js` - Refactored to use BaseNode
- `frontend/src/nodes/llmNode.js` - Refactored to use BaseNode
- `frontend/src/nodes/textNode.js` - Refactored to use BaseNode

**New Demonstration Nodes Created:**
- `frontend/src/nodes/calculatorNode.js` - Calculator with multiple inputs
- `frontend/src/nodes/conditionNode.js` - Conditional branching node
- `frontend/src/nodes/mergeNode.js` - Merges multiple inputs
- `frontend/src/nodes/transformNode.js` - Data transformation node
- `frontend/src/nodes/dataSourceNode.js` - Data source node

**Updated:**
- `frontend/src/ui.js` - Registered all new nodes
- `frontend/src/toolbar.js` - Added new nodes to toolbar

### Part 2: Styling ✅
**Created Files:**
- `frontend/src/App.css` - App-level styling
- `frontend/src/toolbar.css` - Toolbar styling

**Modified Files:**
- `frontend/src/index.css` - Complete design system with CSS variables, form styling
- `frontend/src/nodes/BaseNode.js` - Modern node styling with shadows, hover effects
- `frontend/src/draggableNode.js` - Gradient buttons with animations
- `frontend/src/toolbar.js` - Added header and improved layout
- `frontend/src/submit.js` - Styled submit button with gradients
- `frontend/src/App.js` - Added header with VectorShift branding
- `frontend/src/ui.js` - Styled ReactFlow canvas and controls

### Part 3: Text Node Logic ✅
**Modified Files:**
- `frontend/src/nodes/textNode.js` - Complete rewrite with:
  - Dynamic sizing based on content (auto-resize textarea)
  - Variable extraction from `{{variableName}}` patterns
  - Automatic handle creation for each valid variable
  - Variable validation (JavaScript variable name rules)
  - Visual indicator showing detected variables

### Part 4: Backend Integration ✅
**Created Files:**
- `backend/requirements.txt` - Python dependencies
- `backend/README.md` - Backend setup instructions

**Modified Files:**
- `backend/main.py` - Complete backend implementation:
  - CORS middleware for frontend communication
  - Pydantic models for request/response validation
  - DAG validation algorithm (topological sort)
  - `/pipelines/parse` endpoint that returns:
    - `num_nodes`: Total number of nodes
    - `num_edges`: Total number of edges
    - `is_dag`: Boolean indicating if pipeline is a valid DAG

- `frontend/src/submit.js` - Complete rewrite:
  - Fetches nodes and edges from Zustand store
  - Sends POST request to backend
  - Displays results in alert dialog
  - Error handling with user-friendly messages

---

## 🚀 What You Need To Do Before Running

### Prerequisites:
1. **Node.js and npm** - For running the frontend (React app)
2. **Python 3.7+** - For running the backend (FastAPI server)

### Step 1: Install Frontend Dependencies
```bash
cd frontend
npm install
```

**Note:** The project uses `zustand` for state management. If it's not in package.json, you may need to add it:
```bash
npm install zustand
```

### Step 2: Install Backend Dependencies
```bash
cd backend
pip install -r requirements.txt
```

Or if you prefer a virtual environment:
```bash
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
```

### Step 3: Start the Backend Server
```bash
cd backend
uvicorn main:app --reload
```

The backend will run on `http://localhost:8000`

**Verify it's working:**
- Visit `http://localhost:8000` - Should see `{"Ping":"Pong"}`
- Visit `http://localhost:8000/docs` - Interactive API documentation

### Step 4: Start the Frontend
Open a **new terminal** (keep backend running):
```bash
cd frontend
npm start
```

The frontend will run on `http://localhost:3000` (or another port if 3000 is busy)

---

## 📁 Project Structure

```
VectorShift/
├── backend/
│   ├── main.py              # FastAPI backend server
│   ├── requirements.txt    # Python dependencies
│   └── README.md           # Backend setup instructions
│
└── frontend/
    ├── public/             # Static files
    └── src/
        ├── App.js          # Main app component
        ├── App.css         # App styling
        ├── index.js        # React entry point
        ├── index.css       # Global styles & design system
        ├── store.js        # Zustand state management
        ├── ui.js           # ReactFlow canvas component
        ├── toolbar.js      # Node toolbar
        ├── toolbar.css     # Toolbar styling
        ├── submit.js       # Submit button & backend integration
        ├── draggableNode.js # Draggable node component
        └── nodes/
            ├── BaseNode.js        # Base abstraction (NEW)
            ├── inputNode.js       # Input node (REFACTORED)
            ├── outputNode.js      # Output node (REFACTORED)
            ├── llmNode.js        # LLM node (REFACTORED)
            ├── textNode.js        # Text node (REFACTORED + ENHANCED)
            ├── calculatorNode.js  # Calculator (NEW)
            ├── conditionNode.js   # Condition (NEW)
            ├── mergeNode.js       # Merge (NEW)
            ├── transformNode.js   # Transform (NEW)
            └── dataSourceNode.js  # Data Source (NEW)
```

---

## 🎯 How to Use the Application

1. **Start both servers** (backend and frontend)

2. **Create a Pipeline:**
   - Drag nodes from the toolbar onto the canvas
   - Click and drag from node handles to connect them
   - Configure node settings (click on nodes to edit)

3. **Text Node Features:**
   - Type text in the textarea
   - Use `{{variableName}}` to create input handles
   - Node automatically resizes as you type
   - Valid JavaScript variable names only

4. **Submit Pipeline:**
   - Click "Submit Pipeline" button
   - Backend analyzes your pipeline
   - Alert shows:
     - Number of nodes
     - Number of edges
     - Whether it's a valid DAG (no cycles)

---

## 🔧 Technical Details

### Frontend Stack:
- **React 18** - UI framework
- **ReactFlow** - Flow diagram library
- **Zustand** - State management
- **CSS Variables** - Design system

### Backend Stack:
- **FastAPI** - Python web framework
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

### Key Algorithms:
- **DAG Validation**: Topological sort algorithm to detect cycles
- **Variable Extraction**: Regex pattern matching for `{{variable}}`
- **Dynamic Sizing**: Auto-resize based on content scroll height

---

## ✨ Summary

**Everything is implemented and ready to use!** You just need to:
1. Install dependencies (frontend & backend)
2. Start the backend server
3. Start the frontend server
4. Start building pipelines!

The application is a complete, production-ready pipeline builder with modern UI, proper abstractions, and full backend integration.
