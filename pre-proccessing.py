import pandas as pd
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
import joblib
import json


df = pd.read_csv("job_salary_prediction_dataset.csv")

Onehotencoded_columns = ['job_title', 'company_size', 'education_level', 'location', 'industry']

numeric_features = ["experience_years"]

ct = ColumnTransformer(
    transformers=[
        ('encoder', OneHotEncoder(sparse_output=False), Onehotencoded_columns),
        ('remove_cols', 'drop', ['skills_count', 'remote_work', 'certifications'])
        ], 
    remainder='passthrough'
)

df_encoded = pd.DataFrame(ct.fit_transform(df))

cat_encoder = ct.named_transformers_["encoder"]

feature_names = ct.get_feature_names_out().tolist()

data_p1 = {
    "numeric_features": numeric_features,
    "categorical_features": Onehotencoded_columns,
    "ohe_categories": [cats.tolist() for cats in cat_encoder.categories_],
    "feature_names": feature_names
}


df_encoded.to_csv('data.csv', index=False)

with open("data_p1.json", "w") as file:
    json.dump(data_p1, file)
