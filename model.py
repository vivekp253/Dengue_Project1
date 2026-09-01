import pickle
from pathlib import Path

import pandas as pd


# ============================================================
# PATHS
# ============================================================

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "stack_model.pkl"
SCALER_PATH = BASE_DIR / "scaler.pkl"
FEATURES_PATH = BASE_DIR / "features.pkl"

SERIAL_ENCODER_PATH = BASE_DIR / "serial_encoder.pkl"
DATE_ENCODER_PATH = BASE_DIR / "date_encoder.pkl"
GENDER_ENCODER_PATH = BASE_DIR / "gender_encoder.pkl"
RESULT_ENCODER_PATH = BASE_DIR / "result_encoder.pkl"


# ============================================================
# LOAD MODEL FILES
# ============================================================

def load_artifacts():

    required_files = [
        MODEL_PATH,
        SCALER_PATH,
        FEATURES_PATH,
        SERIAL_ENCODER_PATH,
        DATE_ENCODER_PATH,
        GENDER_ENCODER_PATH,
        RESULT_ENCODER_PATH,
    ]

    for file_path in required_files:
        if not file_path.exists():
            raise FileNotFoundError(
                f"{file_path.name} not found in project folder."
            )

    with MODEL_PATH.open("rb") as f:
        model = pickle.load(f)

    with SCALER_PATH.open("rb") as f:
        scaler = pickle.load(f)

    with FEATURES_PATH.open("rb") as f:
        features = pickle.load(f)

    with SERIAL_ENCODER_PATH.open("rb") as f:
        serial_encoder = pickle.load(f)

    with DATE_ENCODER_PATH.open("rb") as f:
        date_encoder = pickle.load(f)

    with GENDER_ENCODER_PATH.open("rb") as f:
        gender_encoder = pickle.load(f)

    with RESULT_ENCODER_PATH.open("rb") as f:
        result_encoder = pickle.load(f)

    return (
        model,
        scaler,
        features,
        serial_encoder,
        date_encoder,
        gender_encoder,
        result_encoder,
    )


# ============================================================
# NUMERIC VALUE VALIDATION
# ============================================================

def _to_float(value, field_name):

    if value is None or str(value).strip() == "":
        raise ValueError(f"{field_name} is required.")

    try:
        return float(value)

    except (TypeError, ValueError):
        raise ValueError(
            f"{field_name} must be a valid number."
        )


# ============================================================
# LABEL ENCODING
# ============================================================

def _encode_value(value, encoder, field_name):

    if value is None or str(value).strip() == "":
        raise ValueError(f"{field_name} is required.")

    value = str(value).strip()

    try:
        return int(
            encoder.transform([value])[0]
        )

    except ValueError:
        raise ValueError(
            f"{field_name} value '{value}' was not present "
            f"in the training dataset."
        )


# ============================================================
# PREPROCESS USER INPUT
# ============================================================

def preprocess_input(
    user_input,
    features,
    serial_encoder,
    date_encoder,
    gender_encoder,
):

    if not isinstance(user_input, dict):
        raise ValueError("Input data must be a dictionary.")

    # --------------------------------------------------------
    # Encode categorical features exactly like Colab notebook
    # --------------------------------------------------------

    # Automatically use valid values from training dataset
    serial = _encode_value(
        "A2308164543",
        serial_encoder,
        "Serial"
    )

    date = _encode_value(
        "2/8/2023",
        date_encoder,
        "Date"
    )

    gender_raw = user_input.get("Gender")

    if gender_raw is None:
        raise ValueError("Gender is required.")

    # Match dataset values: Male / Female
    gender_text = str(gender_raw).strip().capitalize()

    gender = _encode_value(
        gender_text,
        gender_encoder,
        "Gender"
    )

    # --------------------------------------------------------
    # Numeric CBC features
    # --------------------------------------------------------

    data = {
        "Serial": serial,
        "Date": date,
        "Gender": gender,

        "Age": _to_float(
            user_input.get("Age"),
            "Age"
        ),

        "Haemoglobin": _to_float(
            user_input.get("Haemoglobin"),
            "Haemoglobin"
        ),

        "ESR": _to_float(
            user_input.get("ESR"),
            "ESR"
        ),

        "WBC": _to_float(
            user_input.get("WBC"),
            "WBC"
        ),

        "Neutrophil": _to_float(
            user_input.get("Neutrophil"),
            "Neutrophil"
        ),

        "Lymphocyte": _to_float(
            user_input.get("Lymphocyte"),
            "Lymphocyte"
        ),

        "Monocyte": _to_float(
            user_input.get("Monocyte"),
            "Monocyte"
        ),

        "Eosinophil": _to_float(
            user_input.get("Eosinophil"),
            "Eosinophil"
        ),

        "Basophil": _to_float(
            user_input.get("Basophil"),
            "Basophil"
        ),

        "RBC": _to_float(
            user_input.get("RBC"),
            "RBC"
        ),

        "Platelets": _to_float(
            user_input.get("Platelets"),
            "Platelets"
        ),
    }

    # --------------------------------------------------------
    # Convert to DataFrame
    # --------------------------------------------------------

    input_df = pd.DataFrame([data])

    # IMPORTANT:
    # Maintain exactly the same feature order as training
    input_df = input_df.reindex(columns=features)

    if input_df.isnull().any().any():
        missing = input_df.columns[
            input_df.isnull().any()
        ].tolist()

        raise ValueError(
            f"Missing feature values: {missing}"
        )

    return input_df


# ============================================================
# FINAL PREDICTION FUNCTION
# ============================================================

def predict_result(user_input):

    (
        model,
        scaler,
        features,
        serial_encoder,
        date_encoder,
        gender_encoder,
        result_encoder,
    ) = load_artifacts()

    # Same preprocessing as notebook
    input_frame = preprocess_input(
        user_input,
        features,
        serial_encoder,
        date_encoder,
        gender_encoder,
    )

    # Same StandardScaler used during training
    scaled_input = scaler.transform(input_frame)

    # Prediction
    prediction_encoded = int(
        model.predict(scaled_input)[0]
    )

    # Convert encoded prediction back to
    # original Result label
    try:
        prediction_label = result_encoder.inverse_transform(
            [prediction_encoded]
        )[0]

    except Exception:
        prediction_label = str(prediction_encoded)

    # --------------------------------------------------------
    # Prediction probability
    # --------------------------------------------------------

    confidence = 0.0

    if hasattr(model, "predict_proba"):

        probabilities = model.predict_proba(
            scaled_input
        )[0]

        classes = list(model.classes_)

        if prediction_encoded in classes:

            class_index = classes.index(
                prediction_encoded
            )

            confidence = float(
                probabilities[class_index]
            )

        else:
            confidence = float(
                max(probabilities)
            )

    # --------------------------------------------------------
    # Display label
    # --------------------------------------------------------

    label_text = str(prediction_label).strip()

    if label_text.lower() == "positive":
        final_result = "Dengue Positive"

    elif label_text.lower() == "negative":
        final_result = "Dengue Negative"

    else:
        final_result = label_text

    return final_result, confidence