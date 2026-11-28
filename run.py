import uvicorn
import os
import sys

if __name__ == "__main__":
    # Ensure current directory is in sys.path
    sys.path.insert(0, os.path.abspath(os.path.dirname(__file__)))
    print("=" * 60)
    print("LAUNCHING REVISAI FASTAPI BACKEND SERVER")
    print("=" * 60)
    print("Server running at: http://localhost:8000")
    print("Interactive Swagger Docs at: http://localhost:8000/docs")
    print("Track 02 Benchmark Lab & Private Session APIs Active")
    print("=" * 60)
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
