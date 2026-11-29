import os
import uuid
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use('Agg') # Non-interactive headless backend
import matplotlib.pyplot as plt
from typing import Dict, Any, Tuple
from ..config import settings

def set_academic_plot_style():
    """Sets a clean, publication-grade academic style inspired by Nature and IEEE transactions."""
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
        'figure.dpi': 200,
        'axes.spines.top': False,
        'axes.spines.right': False,
        'axes.grid': True,
        'grid.alpha': 0.3,
        'grid.linestyle': '--',
        'figure.facecolor': '#FFFFFF',
        'axes.facecolor': '#FFFFFF'
    })

class SyntheticFigureFactory:
    """
    Core engine of the Synthetic Scientific Figure Factory (Track 02).
    Generates controlled scientific datasets and renders visual graphs
    with systematic, programmatically verifiable defects.
    """
    
    @staticmethod
    def generate_accuracy_dataset(seed: int = 42) -> Dict[str, Any]:
        np.random.seed(seed)
        epochs = np.arange(1, 51)
        
        # Ground-truth formulas for model trajectories
        # Model 1: Baseline ResNet-50
        m1 = 65.0 + 22.0 * (1 - np.exp(-epochs / 9.0)) + np.random.normal(0, 0.3, len(epochs))
        # Model 2: ViT-B/16
        m2 = 60.0 + 29.5 * (1 - np.exp(-epochs / 14.0)) + np.random.normal(0, 0.4, len(epochs))
        # Model 3: Swin Transformer
        m3 = 62.0 + 30.0 * (1 - np.exp(-epochs / 12.0)) + np.random.normal(0, 0.3, len(epochs))
        # Model 4: Proposed RevisNet (Ours)
        m4 = 66.0 + 29.2 * (1 - np.exp(-epochs / 8.0)) + np.random.normal(0, 0.25, len(epochs))
        
        # Ensure values stay within realistic bound
        m1 = np.clip(m1, 50.0, 87.5)
        m2 = np.clip(m2, 50.0, 89.8)
        m3 = np.clip(m3, 50.0, 92.2)
        m4 = np.clip(m4, 50.0, 95.4)

        df = pd.DataFrame({
            'Epoch': epochs,
            'ResNet-50': np.round(m1, 2),
            'ViT-B/16': np.round(m2, 2),
            'Swin-T': np.round(m3, 2),
            'RevisNet (Ours)': np.round(m4, 2)
        })
        
        # Ground truth analytical metrics
        final_values = {
            'ResNet-50': float(df['ResNet-50'].iloc[-1]),
            'ViT-B/16': float(df['ViT-B/16'].iloc[-1]),
            'Swin-T': float(df['Swin-T'].iloc[-1]),
            'RevisNet (Ours)': float(df['RevisNet (Ours)'].iloc[-1])
        }
        
        highest_model = max(final_values, key=final_values.get)
        strongest_baseline = max({k: v for k, v in final_values.items() if k != 'RevisNet (Ours)'}, key=final_values.get)
        percentage_point_improvement = round(final_values['RevisNet (Ours)'] - final_values[strongest_baseline], 2)
        
        return {
            'type': 'model_accuracy',
            'df': df,
            'epochs': epochs.tolist(),
            'final_values': final_values,
            'highest_model': highest_model,
            'highest_accuracy': final_values[highest_model],
            'strongest_baseline': strongest_baseline,
            'strongest_baseline_value': final_values[strongest_baseline],
            'improvement_pp': percentage_point_improvement,
            'y_unit': '%',
            'x_unit': 'Epoch'
        }

    @staticmethod
    def generate_loss_dataset(seed: int = 101) -> Dict[str, Any]:
        np.random.seed(seed)
        epochs = np.arange(1, 41)
        
        # Training loss continuously drops
        train_loss = 1.8 * np.exp(-epochs / 9.0) + 0.12 + np.random.normal(0, 0.015, len(epochs))
        
        # Validation loss drops until inflection epoch then begins overfitting
        inflection_epoch = 21
        val_loss = []
        for ep in epochs:
            if ep <= inflection_epoch:
                vl = 1.95 * np.exp(-ep / 8.5) + 0.28 + np.random.normal(0, 0.02)
            else:
                # Overfitting divergence starts
                overfit_factor = (ep - inflection_epoch) * 0.038
                vl = 0.44 + overfit_factor + np.random.normal(0, 0.025)
            val_loss.append(max(0.1, vl))
            
        train_loss = np.round(np.clip(train_loss, 0.05, 2.5), 3)
        val_loss = np.round(np.clip(val_loss, 0.1, 2.5), 3)
        
        min_val_loss = float(np.min(val_loss))
        min_val_epoch = int(epochs[np.argmin(val_loss)])
        
        df = pd.DataFrame({
            'Epoch': epochs,
            'Training Loss': train_loss,
            'Validation Loss': val_loss
        })
        
        return {
            'type': 'training_loss',
            'df': df,
            'epochs': epochs.tolist(),
            'train_loss': train_loss.tolist(),
            'val_loss': val_loss.tolist(),
            'inflection_epoch': inflection_epoch,
            'min_val_loss': min_val_loss,
            'min_val_epoch': min_val_epoch,
            'overfitting_detected': True,
            'x_unit': 'Epoch',
            'y_unit': 'Cross-Entropy Loss'
        }

    @staticmethod
    def generate_ablation_dataset(seed: int = 7) -> Dict[str, Any]:
        np.random.seed(seed)
        configurations = [
            'Full Model (Ours)',
            'w/o Multi-Scale Attention',
            'w/o Evidence Consistency Loss',
            'w/o Graph Contrastive Prior',
            'w/o Data Augmentation'
        ]
        
        f1_scores = [91.4, 85.8, 83.2, 81.0, 78.5]
        mAP_scores = [88.7, 82.4, 80.1, 77.9, 74.2]
        latency_ms = [42.5, 38.1, 41.2, 35.0, 34.8]
        
        df = pd.DataFrame({
            'Configuration': configurations,
            'F1 Score': f1_scores,
            'mAP': mAP_scores,
            'Latency (ms)': latency_ms
        })
        
        # Calculate impact of removing components
        f1_full = f1_scores[0]
        critical_component = 'w/o Data Augmentation' # biggest drop: 91.4 - 78.5 = 12.9
        second_critical = 'w/o Graph Contrastive Prior' # 10.4 drop
        
        return {
            'type': 'ablation_study',
            'df': df,
            'configurations': configurations,
            'f1_scores': f1_scores,
            'mAP_scores': mAP_scores,
            'latency_ms': latency_ms,
            'full_model_f1': f1_full,
            'largest_degradation_component': 'Data Augmentation',
            'largest_degradation_pp': round(f1_full - f1_scores[-1], 2),
            'attention_drop_pp': round(f1_full - f1_scores[1], 2)
        }

    @classmethod
    def render_figure(cls, dataset: Dict[str, Any], defect_type: str = 'correct', task_id: str = None) -> Tuple[str, Dict[str, Any]]:
        """
        Renders the scientific figure to disk applying the chosen controlled variation/defect.
        Returns the saved file path and defect metadata.
        """
        if task_id is None:
            task_id = str(uuid.uuid4())[:8]
            
        filename = f"fig_{task_id}_{defect_type}.png"
        filepath = os.path.join(settings.SYNTHETIC_DIR, filename)
        
        set_academic_plot_style()
        fig, ax = plt.subplots(figsize=(7.5, 4.8), dpi=220)
        
        defect_metadata = {
            'defect_type': defect_type,
            'is_defective': defect_type != 'correct',
            'description': '',
            'injected_anomalies': {}
        }
        
        data_type = dataset['type']
        
        # --- 1. MODEL ACCURACY DATASET RENDERING ---
        if data_type == 'model_accuracy':
            df = dataset['df']
            colors = {'ResNet-50': '#71808B', 'ViT-B/16': '#C28A37', 'Swin-T': '#4B88A2', 'RevisNet (Ours)': '#397D78'}
            markers = {'ResNet-50': 'o', 'ViT-B/16': 's', 'Swin-T': '^', 'RevisNet (Ours)': 'D'}
            
            if defect_type == 'overlapping_curves':
                # Force curves into high visual confusion: identical colors, no markers, overlapping
                defect_metadata['description'] = "Overlapping Curves: Plotted series share identical line styling and colors, making visual disentanglement impossible."
                defect_metadata['injected_anomalies']['visual_distinguishability'] = 'poor'
                for col in ['ResNet-50', 'ViT-B/16', 'Swin-T', 'RevisNet (Ours)']:
                    ax.plot(df['Epoch'], df[col], color='#444444', alpha=0.5, linewidth=1.0, label=col)
            elif defect_type == 'inconsistent_plotted_values':
                # Artificially alter the plotted line for RevisNet to 84.0% while data table is 95.4%
                defect_metadata['description'] = "Numerical Inconsistency: The plotted curve for RevisNet terminates at ~84.2%, contradicting the true dataset record of 95.4%."
                defect_metadata['injected_anomalies']['plotted_terminal_value'] = 84.2
                defect_metadata['injected_anomalies']['true_table_value'] = dataset['final_values']['RevisNet (Ours)']
                
                for col in ['ResNet-50', 'ViT-B/16', 'Swin-T']:
                    ax.plot(df['Epoch'], df[col], label=col, color=colors[col], linewidth=1.8, markevery=5)
                # Plot altered line
                altered_m4 = df['RevisNet (Ours)'] - 11.2
                ax.plot(df['Epoch'], altered_m4, label='RevisNet (Ours)', color=colors['RevisNet (Ours)'], linewidth=2.2, markevery=5)
            elif defect_type == 'incorrect_legend':
                # Swap legend labels between ResNet-50 and RevisNet (Ours)
                defect_metadata['description'] = "Swapped Legend: The legend erroneously maps RevisNet (Ours) label to the weakest baseline curve (ResNet-50)."
                defect_metadata['injected_anomalies']['swapped_legend'] = True
                ax.plot(df['Epoch'], df['ResNet-50'], label='RevisNet (Ours)', color=colors['ResNet-50'], linewidth=1.8)
                ax.plot(df['Epoch'], df['ViT-B/16'], label='ViT-B/16', color=colors['ViT-B/16'], linewidth=1.8)
                ax.plot(df['Epoch'], df['Swin-T'], label='Swin-T', color=colors['Swin-T'], linewidth=1.8)
                ax.plot(df['Epoch'], df['RevisNet (Ours)'], label='ResNet-50', color=colors['RevisNet (Ours)'], linewidth=2.2)
            else:
                # Normal plot
                for col in ['ResNet-50', 'ViT-B/16', 'Swin-T', 'RevisNet (Ours)']:
                    lw = 2.4 if 'Ours' in col else 1.6
                    ax.plot(df['Epoch'], df[col], label=col, color=colors[col], linewidth=lw, marker=markers[col], markersize=4, markevery=6)
            
            # --- Apply Axis & Scale Variations ---
            if defect_type == 'misleading_y_scale':
                # Zoom aggressively between 91.0 and 96.0 to exaggerate differences or suppress baseline
                defect_metadata['description'] = "Misleading Y-Axis: Truncated Y-axis (range 91%-96%) exaggerates 1-2 percentage-point differences while clipping lower models."
                defect_metadata['injected_anomalies']['y_limits'] = [91.0, 96.0]
                ax.set_ylim(91.0, 96.0)
            else:
                ax.set_ylim(50.0, 100.0)
                
            if defect_type == 'missing_axis_labels':
                defect_metadata['description'] = "Missing Axis Labels: Neither X-axis nor Y-axis provides descriptive labels."
                defect_metadata['injected_anomalies']['missing_x_label'] = True
                defect_metadata['injected_anomalies']['missing_y_label'] = True
                # No labels set
            elif defect_type == 'missing_units':
                defect_metadata['description'] = "Missing Units: Y-axis is labeled 'Accuracy' without percentage unit (%), and X-axis omits epoch notation."
                defect_metadata['injected_anomalies']['missing_units'] = True
                ax.set_xlabel("Training Duration")
                ax.set_ylabel("Accuracy")
            else:
                ax.set_xlabel("Training Epochs")
                ax.set_ylabel("Top-1 Accuracy (%)")

            if defect_type == 'poor_visual_readability':
                defect_metadata['description'] = "Poor Visual Readability: Unreadable font size (4pt), overcrowded ticks, and distracting dense gridlines."
                ax.tick_params(labelsize=4)
                ax.grid(True, linestyle='-', linewidth=2.0, alpha=0.9, color='#BBBBBB')
                ax.set_title("Model Convergence Comparison", fontsize=6)
                ax.legend(loc='lower right', frameon=True, fontsize=4)
            else:
                ax.set_title("Figure 1: Benchmark Convergence Across 50 Training Epochs", fontweight='bold', pad=12)
                ax.legend(loc='lower right', frameon=True, framealpha=0.95, edgecolor='#E6E7E3')

        # --- 2. TRAINING LOSS DATASET RENDERING ---
        elif data_type == 'training_loss':
            df = dataset['df']
            
            if defect_type == 'inconsistent_plotted_values':
                defect_metadata['description'] = "Numerical Inconsistency: Plotted validation loss is depicted as continually decreasing below 0.1, hiding the real inflection."
                defect_metadata['injected_anomalies']['hidden_overfitting'] = True
                ax.plot(df['Epoch'], df['Training Loss'], label='Training Loss', color='#397D78', linewidth=2.0)
                ax.plot(df['Epoch'], df['Training Loss'] + 0.05, label='Validation Loss', color='#B75D59', linewidth=2.0, linestyle='--')
            else:
                ax.plot(df['Epoch'], df['Training Loss'], label='Training Loss', color='#397D78', linewidth=2.0)
                ax.plot(df['Epoch'], df['Validation Loss'], label='Validation Loss', color='#B75D59', linewidth=2.0, linestyle='--')
                
            if defect_type == 'misleading_y_scale':
                defect_metadata['description'] = "Misleading Y-Axis: Logarithmic or truncated scale obscuring the severity of validation loss divergence."
                ax.set_ylim(0.0, 0.6)
            else:
                ax.set_ylim(0.0, 2.2)

            if defect_type == 'missing_axis_labels':
                defect_metadata['description'] = "Missing Axis Labels: Neither X nor Y axis is labeled."
            elif defect_type == 'missing_units':
                defect_metadata['description'] = "Missing Loss Metric / Unit specification."
                ax.set_xlabel("Epoch")
                ax.set_ylabel("Loss")
            else:
                ax.set_xlabel("Training Epoch")
                ax.set_ylabel("Cross-Entropy Loss (NLL)")

            ax.set_title("Figure 2: Empirical Loss Trajectory & Overfitting Profile", fontweight='bold', pad=12)
            ax.legend(loc='upper right', frameon=True, edgecolor='#E6E7E3')

        # --- 3. ABLATION STUDY RENDERING ---
        elif data_type == 'ablation_study':
            df = dataset['df']
            x = np.arange(len(df['Configuration']))
            width = 0.35
            
            if defect_type == 'misleading_y_scale':
                defect_metadata['description'] = "Misleading Y-Axis: Truncated Y-axis baseline starting at 70% visually quadruples the apparent impact of component drops."
                ax.set_ylim(70.0, 95.0)
            else:
                ax.set_ylim(0.0, 100.0)

            rects1 = ax.bar(x - width/2, df['F1 Score'], width, label='F1 Score (%)', color='#397D78')
            rects2 = ax.bar(x + width/2, df['mAP'], width, label='mAP (%)', color='#C28A37')
            
            ax.set_xticks(x)
            ax.set_xticklabels(df['Configuration'], rotation=25, ha='right')
            
            if defect_type == 'missing_axis_labels':
                defect_metadata['description'] = "Missing Axis Labels on ablation bar chart."
            elif defect_type == 'missing_units':
                ax.set_ylabel("Metric Score")
            else:
                ax.set_ylabel("Performance (%)")
                
            ax.set_title("Figure 3: Ablation Analysis on Critical Architectural Components", fontweight='bold', pad=12)
            ax.legend(loc='upper right', frameon=True)

        if defect_type == 'correct':
            defect_metadata['description'] = "Pristine: No defects. Clear labels, units, proper scales, and accurate plotted values."

        plt.tight_layout()
        plt.savefig(filepath, dpi=220)
        plt.close(fig)
        
        # Return web relative url and metadata
        web_url = f"/static/synthetic_figures/{filename}"
        return web_url, defect_metadata
