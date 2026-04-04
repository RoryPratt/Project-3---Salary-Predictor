from sklearn.linear_model import LinearRegression
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, QuantileTransformer, PolynomialFeatures
import pandas as pd
import json
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split


df = pd.read_csv("./data.csv")

y_train = df['43']
X_train = df.drop('43', axis=1)

#X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

pipe = Pipeline([
    ('scale', StandardScaler()),
    ('model', LinearRegression())
])

scaler = StandardScaler()
scaler.fit(X_train)
x_processed = scaler.transform(X_train)
#print(x_processed)
print(x_processed.tolist()[0])

pipe.fit(X_train, y_train)

scaler = pipe.named_steps["scale"]

# with open("data_p1.json", "r") as file:
#    data_p1 = json.load(file)

# data = {
#     **data_p1,
#     "intercept": pipe.named_steps["model"].intercept_,
#     "coefficients": pipe.named_steps["model"].coef_.tolist(),
#     "mean": scaler.mean_.tolist(),
#     "scale": scaler.scale_.tolist()
# }

#with open("./Salary Predictor/src/model_parameters.json", "w") as file:
#   json.dump(data, file)


pred = pipe.predict(X_train)

#print(pred)


# print(r"R^2: {}", pipe.score(X_test, y_test))

# count = 0
# n = len(pred)
# for prediction, actual in zip(pred, y_test):
#     count += (prediction - actual)**2 / (n - 2)

# print(r"standard error:", count**0.5)
# print(r"mean absolute error:", sum(abs(pred - y_test)) / n)
# print(r"average actual value:", sum(y_test) / n)
# print(r"average predicted value:", sum(pred) / n)



#plt.show()