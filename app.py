from flask import Flask, jsonify, render_template, request
from pathlib import Path
import traceback

from model import predict_result


app = Flask(__name__, template_folder="templates")

BASE_DIR = Path(__file__).resolve().parent


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/predict", methods=["GET", "POST"])
def predict():
    try:
        if request.method == "GET":
            return jsonify({"status": "error", "message": "Use POST to submit prediction data."}), 405

        if request.is_json:
            payload = request.get_json(silent=True) or {}
        else:
            payload = request.form.to_dict(flat=True)

        if not payload:
            return jsonify({"status": "error", "message": "No input data received."}), 400

        print("PAYLOAD RECEIVED:", payload, flush=True)
        print("Calling predict_result...", flush=True)
        result, confidence = predict_result(payload)
        print("Prediction completed.", flush=True)
        print(result, confidence)
        return jsonify(
            {
                "status": "success",
                "prediction": result,
                "confidence": round(confidence, 4),
                "confidence_percent": round(confidence * 100, 2),
            }
        )

    except ValueError as exc:
        return jsonify({"status": "error", "message": str(exc)}), 400
    except Exception as exc:
        traceback.print_exc()
        return jsonify(
            {
                "status": "error",
                "message": str(exc)
            }
        ), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True, use_reloader=False)
