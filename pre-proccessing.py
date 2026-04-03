import pandas as pd
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
import joblib


df = pd.read_csv("job_salary_prediction_dataset.csv")

Onehotencoded_columns = ['job_title', 'company_size', 'education_level', 'location', 'industry']

ct = ColumnTransformer(
    transformers=[
        ('encoder', OneHotEncoder(sparse_output=False), Onehotencoded_columns),
        ('remove_cols', 'drop', ['skills_count', 'remote_work', 'certifications'])
        ], 
    remainder='passthrough'
)

joblib.dump(ct, 'column_transformer.joblib')

df_encoded = pd.DataFrame(ct.fit_transform(df))


df_encoded.to_csv('data.csv', index=False)

