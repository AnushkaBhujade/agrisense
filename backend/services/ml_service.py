import joblib

crop_model = joblib.load("model/crop.pkl")
soil_model = joblib.load("model/adaboost_model_soil.pkl")

def predict_soil(n, p, k, ph):
    return soil_model.predict([[n, p, k, ph]])[0]

def predict_crop(n, p, k, ph, temp, rainfall, humidity):
    features = [[n, p, k, ph, temp, rainfall, humidity]]
    pred = crop_model.predict(features)[0]

    # top 3
    probs = crop_model.predict_proba(features)
    top_idx = probs[0].argsort()[-3:][::-1]

    top_crops = [
        {
            "crop": crop_model.classes_[i],
            "confidence": float(probs[0][i])
        }
        for i in top_idx
    ]

    return pred, top_crops