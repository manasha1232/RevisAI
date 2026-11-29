import os
import cv2
import numpy as np
from typing import Dict, Any, List

class ScientificVisualAnalyzer:
    """
    Performs deterministic computer vision analysis on scientific figures using OpenCV
    and scikit-image. Computes structural properties, contrast metrics, and blur index.
    """

    @staticmethod
    def compute_blur_metric(image_path: str) -> float:
        """
        Computes the focus/blur metric using the variance of the Laplacian (OpenCV).
        Higher values (> 150.0) indicate sharp figures; lower values (< 80.0) indicate blur/degradation.
        """
        img = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)
        if img is None:
            raise FileNotFoundError(f"Image not found at {image_path}")
        variance = cv2.Laplacian(img, cv2.CV_64F).var()
        return round(float(variance), 2)

    @staticmethod
    def compute_contrast_ratio(image_path: str) -> Dict[str, float]:
        """
        Computes Michelson contrast, RMS contrast, and shannon entropy (scikit-image/OpenCV).
        """
        img = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)
        if img is None:
            raise FileNotFoundError(f"Image not found at {image_path}")
        
        i_min = float(np.min(img))
        i_max = float(np.max(img))
        michelson = (i_max - i_min) / (i_max + i_min + 1e-6)
        rms = float(np.std(img / 255.0))
        
        # Shannon entropy for information density (scikit-image measure)
        try:
            from skimage.measure import shannon_entropy
            entropy_val = round(float(shannon_entropy(img)), 3)
        except Exception:
            # Fallback numpy calculation of Shannon entropy
            hist = np.histogram(img, bins=256, range=(0, 256), density=True)[0]
            hist = hist[hist > 0]
            entropy_val = round(float(-np.sum(hist * np.log2(hist))), 3)

        return {
            "michelson_contrast": round(michelson, 3),
            "rms_contrast": round(rms, 3),
            "dynamic_range": int(i_max - i_min),
            "shannon_entropy": entropy_val
        }

    @staticmethod
    def detect_coordinate_axes(image_path: str) -> Dict[str, Any]:
        """
        Detects primary horizontal and vertical coordinate axes using Hough Line Transform (OpenCV)
        and Canny edge detector (scikit-image / OpenCV).
        """
        img = cv2.imread(image_path)
        if img is None:
            raise FileNotFoundError(f"Image not found at {image_path}")
        
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        # Edge detection using scikit-image feature or OpenCV
        try:
            from skimage.feature import canny
            edges = canny(gray / 255.0, sigma=1.2).astype(np.uint8) * 255
        except Exception:
            edges = cv2.Canny(gray, 50, 150, apertureSize=3)
            
        lines = cv2.HoughLinesP(edges, 1, np.pi / 180, threshold=100, minLineLength=120, maxLineGap=15)
        
        horizontal_axes = []
        vertical_axes = []
        
        if lines is not None:
            for line in lines:
                pts = line[0] if hasattr(line, '__len__') and len(line) == 1 and hasattr(line[0], '__len__') else line
                if len(pts) >= 4:
                    x1, y1, x2, y2 = pts[0], pts[1], pts[2], pts[3]
                    angle = np.degrees(np.arctan2(abs(y2 - y1), abs(x2 - x1)))
                    length = np.hypot(x2 - x1, y2 - y1)
                    if angle < 5:
                        horizontal_axes.append({"x1": int(x1), "y1": int(y1), "x2": int(x2), "y2": int(y2), "length": round(float(length), 1)})
                    elif abs(angle - 90) < 5:
                        vertical_axes.append({"x1": int(x1), "y1": int(y1), "x2": int(x2), "y2": int(y2), "length": round(float(length), 1)})

        return {
            "horizontal_axes_count": len(horizontal_axes),
            "vertical_axes_count": len(vertical_axes),
            "detected_axes_lines": horizontal_axes[:3] + vertical_axes[:3]
        }

    @classmethod
    def full_structural_inspection(cls, image_path: str) -> Dict[str, Any]:
        """Runs the complete suite of deterministic vision inspections using OpenCV and scikit-image."""
        img = cv2.imread(image_path)
        h, w, c = img.shape
        blur = cls.compute_blur_metric(image_path)
        contrast = cls.compute_contrast_ratio(image_path)
        axes = cls.detect_coordinate_axes(image_path)
        
        is_sharp = blur >= 80.0
        has_adequate_contrast = contrast["rms_contrast"] >= 0.15

        return {
            "dimensions": {"width": w, "height": h, "channels": c, "aspect_ratio": round(w / h, 2)},
            "blur_metric": blur,
            "is_sharp": is_sharp,
            "contrast": contrast,
            "has_adequate_contrast": has_adequate_contrast,
            "axes_detection": axes,
            "analysis_backends": ["OpenCV", "scikit-image"],
            "structural_integrity_score": round(min(100.0, (blur / 3.0) + (contrast["rms_contrast"] * 100)), 1)
        }
