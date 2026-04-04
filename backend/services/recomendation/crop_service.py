# services/crop_service.py

import joblib

data = joblib.load("model/bossting.pkl")

model = data["model"]
label_encoder = data["label_encoder"]


def predict_crop(n, p, k, temp, humidity, ph, rainfall):
    features = [[n, p, k, temp, humidity, ph, rainfall]]

    probs = model.predict_proba(features)[0]
    top_idx = probs.argsort()[-3:][::-1]

    results = [
        {
            "crop": label_encoder.inverse_transform([i])[0],
            "confidence": float(probs[i])
        }
        for i in top_idx
    ]

    return results