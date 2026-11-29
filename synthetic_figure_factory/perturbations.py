import os
import cv2
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter
from typing import Dict, Any, Tuple, Optional

class FigurePerturbationEngine:
    """
    Applies controlled, mathematically verifiable visual perturbations to scientific figures
    using OpenCV and Pillow, preserving exact ground-truth defect annotations.
    """

    @staticmethod
    def apply_low_contrast(image_path: str, output_path: str, factor: float = 0.35) -> Dict[str, Any]:
        """Reduces contrast of the figure to simulate faded or poorly rendered scientific publications."""
        img = Image.open(image_path).convert("RGB")
        enhancer = ImageEnhance.Contrast(img)
        perturbed_img = enhancer.enhance(factor)
        perturbed_img.save(output_path, "PNG", dpi=(220, 220))
        
        return {
            "defect_type": "low_contrast",
            "severity": round(1.0 - factor, 2),
            "description": f"Contrast reduced by factor {factor} simulating low dynamic range display.",
            "original_path": image_path,
            "perturbed_path": output_path
        }

    @staticmethod
    def apply_gaussian_blur(image_path: str, output_path: str, radius: float = 2.5) -> Dict[str, Any]:
        """Applies Gaussian blur simulating degraded scan or low-resolution rasterization."""
        img = Image.open(image_path).convert("RGB")
        blurred_img = img.filter(ImageFilter.GaussianBlur(radius=radius))
        blurred_img.save(output_path, "PNG", dpi=(220, 220))
        
        return {
            "defect_type": "readability_blur",
            "kernel_radius": radius,
            "description": f"Gaussian blur with radius {radius} applied, obscuring fine line trajectories and small tick marks.",
            "original_path": image_path,
            "perturbed_path": output_path
        }

    @staticmethod
    def apply_compression_noise(image_path: str, output_path: str, quality: int = 15) -> Dict[str, Any]:
        """Simulates lossy JPEG compression artifacts often found in web-archived preprints."""
        img = Image.open(image_path).convert("RGB")
        temp_jpg = output_path.replace(".png", ".jpg")
        img.save(temp_jpg, "JPEG", quality=quality)
        reloaded = Image.open(temp_jpg).convert("RGB")
        reloaded.save(output_path, "PNG", dpi=(220, 220))
        if os.path.exists(temp_jpg):
            os.remove(temp_jpg)

        return {
            "defect_type": "compression_artifacts",
            "quality_level": quality,
            "description": f"JPEG lossy compression artifacts injected at quality level {quality}%, introducing ringing around text.",
            "original_path": image_path,
            "perturbed_path": output_path
        }

    @staticmethod
    def mask_bounding_box(image_path: str, output_path: str, bbox: Tuple[int, int, int, int], fill_color: Tuple[int, int, int] = (255, 255, 255)) -> Dict[str, Any]:
        """
        Masks out an arbitrary bounding box (x1, y1, x2, y2) with background fill color.
        Useful for programmatically removing axis titles, tick labels, or legends.
        """
        img = cv2.imread(image_path)
        if img is None:
            raise FileNotFoundError(f"Could not load image at {image_path}")
        
        x1, y1, x2, y2 = bbox
        cv2.rectangle(img, (x1, y1), (x2, y2), fill_color, -1)
        cv2.imwrite(output_path, img)

        return {
            "defect_type": "masked_region",
            "bbox_coords": [x1, y1, x2, y2],
            "description": f"Masked region ({x1}, {y1}) to ({x2}, {y2}) with color {fill_color}.",
            "original_path": image_path,
            "perturbed_path": output_path
        }

    @staticmethod
    def inject_tick_noise(image_path: str, output_path: str, density: int = 25) -> Dict[str, Any]:
        """Injects crowded visual marks simulating illegible crowded axis tick marks."""
        img = cv2.imread(image_path)
        h, w = img.shape[:2]
        
        # Draw dense tick dashes along bottom horizontal axis
        y_axis_level = int(h * 0.88)
        start_x = int(w * 0.15)
        end_x = int(w * 0.92)
        
        for x in np.linspace(start_x, end_x, density * 3, dtype=int):
            cv2.line(img, (x, y_axis_level - 12), (x, y_axis_level + 12), (70, 70, 70), 1)

        cv2.imwrite(output_path, img)
        return {
            "defect_type": "crowded_ticks",
            "tick_count_injected": density * 3,
            "description": "Dense high-frequency tick lines injected on coordinate baseline.",
            "original_path": image_path,
            "perturbed_path": output_path
        }
