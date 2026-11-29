import os
import uuid
from typing import Dict, Any, List, Optional, Tuple
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

def set_academic_style():
    """Sets a publication-grade scientific visual style inspired by Nature and IEEE transactions."""
    plt.style.use('default')
    plt.rcParams.update({
        'font.family': 'sans-serif',
        'font.sans-serif': ['DejaVu Sans', 'Arial', 'Helvetica'],
        'font.size': 10,
        'axes.labelsize': 11,
        'axes.titlesize': 12,
        'xtick.labelsize': 9,
        'ytick.labelsize': 9,
        'legend.fontsize': 9,
        'figure.titlesize': 13,
        'figure.dpi': 220,
        'axes.spines.top': False,
        'axes.spines.right': False,
        'axes.grid': True,
        'grid.alpha': 0.3,
        'grid.linestyle': '--',
        'figure.facecolor': '#FFFFFF',
        'axes.facecolor': '#FFFFFF'
    })

class SyntheticFigureGenerator:
    """
    Core engine generating reproducible scientific datasets and 220 DPI figures.
    Supports: Line graphs, Bar charts, ROC curves, Confusion matrices, and Ablation plots.
    """

    @staticmethod
    def generate_line_dataset(seed: int = 42, num_points: int = 50) -> Dict[str, Any]:
        """Generates multi-model training accuracy convergence curves."""
        np.random.seed(seed)
        epochs = np.arange(1, num_points + 1)
        
        m1 = 65.0 + 22.0 * (1 - np.exp(-epochs / 9.0)) + np.random.normal(0, 0.25, len(epochs))
        m2 = 60.0 + 29.5 * (1 - np.exp(-epochs / 14.0)) + np.random.normal(0, 0.35, len(epochs))
        m3 = 62.0 + 30.0 * (1 - np.exp(-epochs / 12.0)) + np.random.normal(0, 0.30, len(epochs))
        m4 = 66.0 + 29.2 * (1 - np.exp(-epochs / 8.0)) + np.random.normal(0, 0.20, len(epochs))
        
        df = pd.DataFrame({
            "Epoch": epochs,
            "ResNet-50": np.clip(m1, 50.0, 87.5),
            "ViT-B/16": np.clip(m2, 50.0, 89.8),
            "Swin-Base": np.clip(m3, 50.0, 92.2),
            "RevisNet (Ours)": np.clip(m4, 50.0, 95.4)
        })

        return {
            "type": "line_graph",
            "title": "Model Accuracy Convergence on Scientific Reasoning",
            "x_label": "Training Epochs",
            "y_label": "Top-1 Accuracy (%)",
            "data": df.to_dict(orient="list"),
            "series_names": ["ResNet-50", "ViT-B/16", "Swin-Base", "RevisNet (Ours)"],
            "seed": seed,
            "metadata": {
                "final_accuracies": {col: float(df[col].iloc[-1]) for col in df.columns if col != "Epoch"},
                "fastest_converger": "RevisNet (Ours)",
                "epochs_total": int(num_points)
            }
        }

    @staticmethod
    def generate_bar_dataset(seed: int = 42) -> Dict[str, Any]:
        """Generates component ablation study bar chart data."""
        np.random.seed(seed)
        components = ["Full Model", "w/o Causal Graph", "w/o Multi-Task", "w/o Perturbation Engine", "Standard Baseline"]
        base_scores = [92.4, 86.8, 84.1, 79.5, 73.2]
        noise = np.random.normal(0, 0.3, len(components))
        scores = [round(float(s + n), 2) for s, n in zip(base_scores, noise)]
        
        df = pd.DataFrame({"Configuration": components, "Score": scores})
        
        return {
            "type": "bar_chart",
            "title": "Ablation Study: Component Impact on Reasoning Accuracy",
            "x_label": "Architectural Configuration",
            "y_label": "Verification Accuracy (%)",
            "data": df.to_dict(orient="list"),
            "categories": components,
            "values": scores,
            "seed": seed,
            "metadata": {
                "best_component": components[0],
                "worst_component": components[-1],
                "ablation_drop_causal": round(scores[0] - scores[1], 2),
                "full_delta": round(scores[0] - scores[-1], 2)
            }
        }

    @staticmethod
    def generate_roc_dataset(seed: int = 42) -> Dict[str, Any]:
        """Generates ROC curves for defect detection classifiers."""
        np.random.seed(seed)
        fpr = np.linspace(0, 1, 100)
        
        # 3 Models with different AUC
        tpr_revis = np.clip(1.0 - (1.0 - fpr)**4.0 + np.random.normal(0, 0.01, 100), 0, 1)
        tpr_baseline = np.clip(1.0 - (1.0 - fpr)**2.2 + np.random.normal(0, 0.01, 100), 0, 1)
        tpr_chance = fpr.copy()
        
        tpr_revis.sort()
        tpr_baseline.sort()
        
        auc_revis = round(float(np.trapezoid(tpr_revis, fpr) if hasattr(np, 'trapezoid') else np.trapz(tpr_revis, fpr)), 3)
        auc_base = round(float(np.trapezoid(tpr_baseline, fpr) if hasattr(np, 'trapezoid') else np.trapz(tpr_baseline, fpr)), 3)
        
        df = pd.DataFrame({
            "FPR": fpr.tolist(),
            "RevisAI (AUC=" + str(auc_revis) + ")": tpr_revis.tolist(),
            "Standard Baseline (AUC=" + str(auc_base) + ")": tpr_baseline.tolist()
        })

        return {
            "type": "roc_curve",
            "title": "Receiver Operating Characteristic (ROC): Visual Defect Detection",
            "x_label": "False Positive Rate (1 - Specificity)",
            "y_label": "True Positive Rate (Sensitivity)",
            "data": df.to_dict(orient="list"),
            "auc_revis": auc_revis,
            "auc_base": auc_base,
            "seed": seed,
            "metadata": {
                "superior_model": "RevisAI",
                "auc_margin": round(auc_revis - auc_base, 3)
            }
        }

    @staticmethod
    def generate_confusion_matrix_dataset(seed: int = 42) -> Dict[str, Any]:
        """Generates multi-class confusion matrix for defect classification."""
        np.random.seed(seed)
        classes = ["Correct", "Truncated Y", "Missing Units", "Low Contrast", "Crowded Ticks"]
        n = len(classes)
        
        # High diagonal, realistic off-diagonal confusions
        cm = np.zeros((n, n), dtype=int)
        for i in range(n):
            for j in range(n):
                if i == j:
                    cm[i, j] = np.random.randint(85, 98)
                else:
                    cm[i, j] = np.random.randint(1, 8)
                    
        return {
            "type": "confusion_matrix",
            "title": "Defect Classification Confusion Matrix",
            "classes": classes,
            "matrix": cm.tolist(),
            "seed": seed,
            "metadata": {
                "most_confused_pair": [classes[1], classes[2]],
                "total_samples": int(np.sum(cm)),
                "overall_accuracy": round(float(np.trace(cm) / np.sum(cm) * 100), 2)
            }
        }

    @classmethod
    def render(cls, dataset: Dict[str, Any], output_path: str, custom_ylim: Optional[Tuple[float, float]] = None,
               hide_labels: bool = False, hide_legend: bool = False, invert_y: bool = False) -> str:
        """Renders publication-grade 220 DPI figure on disk."""
        set_academic_style()
        fig_type = dataset.get("type", "line_graph")
        os.makedirs(os.path.dirname(os.path.abspath(output_path)), exist_ok=True)
        
        fig, ax = plt.subplots(figsize=(6.5, 4.2))
        
        if fig_type == "line_graph":
            df = pd.DataFrame(dataset["data"])
            x_col = "Epoch"
            colors = ["#71808B", "#4A7C59", "#3F68A4", "#397D78"]
            for idx, series in enumerate(dataset["series_names"]):
                ax.plot(df[x_col], df[series], label=series, color=colors[idx % len(colors)], linewidth=2.0)
            
            if not hide_legend:
                ax.legend(frameon=True, facecolor="#FFFFFF", framealpha=0.9, loc="lower right")
            if not hide_labels:
                ax.set_xlabel(dataset.get("x_label", "Epochs"))
                ax.set_ylabel(dataset.get("y_label", "Metric"))
            ax.set_title(dataset.get("title", "Trajectory"), pad=10)

        elif fig_type == "bar_chart":
            categories = dataset["categories"]
            values = dataset["values"]
            colors = ["#397D78", "#4A7C59", "#C28A37", "#B75D59", "#71808B"]
            bars = ax.bar(categories, values, color=colors[:len(categories)], width=0.55, edgecolor="#172B3A", linewidth=0.8)
            
            for bar in bars:
                h = bar.get_height()
                ax.annotate(f"{h:.1f}%", xy=(bar.get_x() + bar.get_width() / 2, h),
                            xytext=(0, 3), textcoords="offset points", ha="center", va="bottom", fontsize=8.5)
            
            if not hide_labels:
                ax.set_ylabel(dataset.get("y_label", "Score"))
            ax.set_title(dataset.get("title", "Ablation"), pad=10)
            plt.xticks(rotation=20, ha="right")

        elif fig_type == "roc_curve":
            df = pd.DataFrame(dataset["data"])
            ax.plot(df["FPR"], df.iloc[:, 1], color="#397D78", linewidth=2.2, label=df.columns[1])
            ax.plot(df["FPR"], df.iloc[:, 2], color="#71808B", linewidth=1.8, linestyle="--", label=df.columns[2])
            ax.plot([0, 1], [0, 1], color="#CCCCCC", linestyle=":", label="Random Guess (AUC=0.500)")
            
            if not hide_legend:
                ax.legend(loc="lower right")
            if not hide_labels:
                ax.set_xlabel(dataset.get("x_label", "False Positive Rate"))
                ax.set_ylabel(dataset.get("y_label", "True Positive Rate"))
            ax.set_title(dataset.get("title", "ROC Analysis"), pad=10)

        elif fig_type == "confusion_matrix":
            cm = np.array(dataset["matrix"])
            classes = dataset["classes"]
            im = ax.imshow(cm, interpolation='nearest', cmap=plt.cm.Blues)
            fig.colorbar(im, ax=ax, fraction=0.046, pad=0.04)
            
            tick_marks = np.arange(len(classes))
            ax.set_xticks(tick_marks)
            ax.set_yticks(tick_marks)
            ax.set_xticklabels(classes, rotation=25, ha="right")
            ax.set_yticklabels(classes)
            
            thresh = cm.max() / 2.
            for i in range(cm.shape[0]):
                for j in range(cm.shape[1]):
                    ax.text(j, i, format(cm[i, j], 'd'),
                            ha="center", va="center",
                            color="white" if cm[i, j] > thresh else "black")
            
            if not hide_labels:
                ax.set_ylabel('True Defect Class')
                ax.set_xlabel('Predicted Defect Class')
            ax.set_title(dataset.get("title", "Confusion Matrix"), pad=10)

        if custom_ylim:
            ax.set_ylim(custom_ylim)
        if invert_y:
            ax.invert_yaxis()

        plt.tight_layout()
        plt.savefig(output_path, dpi=220)
        plt.close(fig)
        return output_path
