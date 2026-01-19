# Backend Setup and Run Instructions

## Prerequisites
- Python 3.7 or higher
- pip (Python package manager)

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

   Or if you prefer using a virtual environment (recommended):
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   
   pip install -r requirements.txt
   ```

## Running the Backend

Run the FastAPI server using uvicorn:

```bash
uvicorn main:app --reload
```

The `--reload` flag enables auto-reload on code changes, which is useful during development.

The server will start on `http://localhost:8000`

## API Endpoints

- **GET** `/` - Health check endpoint (returns `{"Ping": "Pong"}`)
- **POST** `/pipelines/parse` - Parse pipeline and return node/edge counts and DAG validation

## Testing

You can test the API by visiting:
- `http://localhost:8000` - Health check
- `http://localhost:8000/docs` - Interactive API documentation (Swagger UI)
- `http://localhost:8000/redoc` - Alternative API documentation
