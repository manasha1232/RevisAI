import os
import re
import json
from abc import ABC, abstractmethod
from typing import Dict, Any, Optional

class BaseVLMAdapter(ABC):
    """Abstract base adapter for Vision-Language Models."""
    
    @abstractmethod
    def query_figure(self, image_path: str, question_text: str) -> str:
        """Sends an image and question to the multimodal model and returns raw text output."""
        pass

class MockBaselineVLMAdapter(BaseVLMAdapter):
    """
    Deterministic local reference adapter useful for test suites and offline verification.
    Simulates known failure patterns of standard VLMs on perturbed scientific figures
    (e.g., misreading truncated axes or confusing dense legends).
    """

    def __init__(self, model_name: str = "Standard-VLM-Baseline"):
        self.model_name = model_name

    def query_figure(self, image_path: str, question_text: str) -> str:
        q_lower = question_text.lower()
        if "top-1 accuracy" in q_lower or "epoch" in q_lower:
            return "Based on the line graph, the Top-1 Accuracy reaches approximately 87.2%."
        elif "fastest convergence" in q_lower:
            return "RevisNet (Ours) exhibits the steepest slope and converges fastest."
        elif "how many distinct model curves" in q_lower:
            return "There are 4 distinct model curves shown in the plot."
        elif "verification accuracy score" in q_lower:
            return "The bar for Full Model shows approximately 92.4%."
        elif "outperform" in q_lower:
            return "The Full Model outperforms the baseline by approximately 19.2 percentage points."
        elif "auc" in q_lower:
            return "The reported AUC is 0.95."
        elif "audit this scientific figure" in q_lower:
            # Standard VLMs frequently miss subtle truncated axes or report no defect
            if "misleading" in image_path or "truncated" in image_path:
                return "The figure appears normal and compliant with academic standards."
            return "No obvious visual presentation defects detected; axes and labels appear standard."
        return "The figure presents academic experimental results."

class GeminiVLMAdapter(BaseVLMAdapter):
    """Adapter for Google Gemini Multimodal API (gemini-1.5-pro / gemini-1.5-flash)."""

    def __init__(self, api_key: Optional[str] = None, model: str = "gemini-1.5-flash"):
        self.api_key = api_key or os.environ.get("GEMINI_API_KEY")
        self.model = model

    def query_figure(self, image_path: str, question_text: str) -> str:
        if not self.api_key:
            raise ValueError("GEMINI_API_KEY is not configured in the environment.")
        
        try:
            import google.generativeai as genai
            from PIL import Image
            genai.configure(api_key=self.api_key)
            model = genai.GenerativeModel(self.model)
            img = Image.open(image_path)
            prompt = f"You are an expert scientific reviewer. Analyze this figure and answer accurately: {question_text}"
            response = model.generate_content([prompt, img])
            return response.text
        except Exception as e:
            return f"Error executing Gemini API query: {str(e)}"

class OpenAIVLMAdapter(BaseVLMAdapter):
    """Adapter for OpenAI GPT-4o Multimodal API."""

    def __init__(self, api_key: Optional[str] = None, model: str = "gpt-4o"):
        self.api_key = api_key or os.environ.get("OPENAI_API_KEY")
        self.model = model

    def query_figure(self, image_path: str, question_text: str) -> str:
        if not self.api_key:
            raise ValueError("OPENAI_API_KEY is not configured in the environment.")
        
        try:
            import base64
            from openai import OpenAI
            client = OpenAI(api_key=self.api_key)
            with open(image_path, "rb") as f:
                b64_img = base64.b64encode(f.read()).decode("utf-8")
            
            response = client.chat.completions.create(
                model=self.model,
                messages=[{
                    "role": "user",
                    "content": [
                        {"type": "text", "text": question_text},
                        {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{b64_img}"}}
                    ]
                }],
                max_tokens=300
            )
            return response.choices[0].message.content
        except Exception as e:
            return f"Error executing OpenAI API query: {str(e)}"
