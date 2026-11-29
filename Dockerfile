# Production Multi-Stage Dockerfile for REVISAI Backend
FROM python:3.11-slim

WORKDIR /app

# System dependencies for OpenCV, Pillow, and text extraction
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libgl1 \
    libglib2.0-0 \
    libgomp1 \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Copy and install python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application modules
COPY backend ./backend
COPY synthetic_figure_factory ./synthetic_figure_factory
COPY visual_analysis ./visual_analysis
COPY question_generator ./question_generator
COPY ground_truth ./ground_truth
COPY model_evaluation ./model_evaluation
COPY sample_tasks ./sample_tasks

EXPOSE 8000

CMD ["python", "-m", "uvicorn", "backend.app.main:app", "--host", "0.0.0.0", "--port", "8000"]
