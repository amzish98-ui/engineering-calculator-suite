"""Server-side static chart rendering for PDF embedding only.

This is the only module in the backend that imports matplotlib - the live
UI uses interactive Recharts on the frontend instead.
"""

import io

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt


def render_chart_png(points: list[dict], title: str = "", x_label: str = "", y_label: str = "") -> bytes:
    xs = [p["x"] for p in points]
    ys = [p["y"] for p in points]

    fig, ax = plt.subplots(figsize=(5, 3), dpi=150)
    ax.plot(xs, ys, color="#10b981", linewidth=1.5)
    ax.set_title(title, fontsize=10)
    ax.set_xlabel(x_label, fontsize=8)
    ax.set_ylabel(y_label, fontsize=8)
    ax.tick_params(labelsize=7)
    ax.grid(True, linestyle="--", alpha=0.4)
    fig.tight_layout()

    buffer = io.BytesIO()
    fig.savefig(buffer, format="png")
    plt.close(fig)
    buffer.seek(0)
    return buffer.getvalue()
