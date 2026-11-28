import os
import fitz # PyMuPDF
from typing import Dict, Any, List
from ..config import settings

class PDFProcessor:
    """
    Extracts text, page layouts, metadata, and embedded scientific figures
    from academic research papers using PyMuPDF.
    """
    
    @classmethod
    def process_pdf(cls, file_path: str, manuscript_id: str) -> Dict[str, Any]:
        if not os.path.exists(file_path):
            raise FileNotFoundError(f"PDF file not found at {file_path}")
            
        doc = fitz.open(file_path)
        page_count = len(doc)
        
        pages_text: List[Dict[str, Any]] = []
        extracted_images: List[Dict[str, Any]] = []
        full_text = ""
        
        for page_idx in range(page_count):
            page = doc[page_idx]
            page_num = page_idx + 1
            text = page.get_text("text")
            full_text += f"\n--- Page {page_num} ---\n" + text
            
            pages_text.append({
                "page_number": page_num,
                "text": text,
                "char_count": len(text)
            })
            
            # Extract images from page
            image_list = page.get_images(full=True)
            for img_idx, img_info in enumerate(image_list):
                xref = img_info[0]
                base_image = doc.extract_image(xref)
                image_bytes = base_image["image"]
                image_ext = base_image["ext"]
                
                # Filter out tiny icon/bullet images (< 15KB or < 120x120)
                width = base_image.get("width", 0)
                height = base_image.get("height", 0)
                if width > 180 and height > 150:
                    img_filename = f"extracted_{manuscript_id}_p{page_num}_img{img_idx}.{image_ext}"
                    img_save_path = os.path.join(settings.SYNTHETIC_DIR, img_filename)
                    with open(img_save_path, "wb") as f_img:
                        f_img.write(image_bytes)
                        
                    extracted_images.append({
                        "figure_id": f"fig_p{page_num}_{img_idx}",
                        "page_number": page_num,
                        "image_path": img_save_path,
                        "web_url": f"/static/synthetic_figures/{img_filename}",
                        "width": width,
                        "height": height
                    })
                    
        metadata = doc.metadata or {}
        doc.close()
        
        return {
            "page_count": page_count,
            "metadata": metadata,
            "pages": pages_text,
            "full_text": full_text,
            "extracted_images": extracted_images
        }
