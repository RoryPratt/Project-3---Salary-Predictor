type ModelData = {
  categorical_features: string[];
  ohe_categories: string[][];
  mean: number[];
  scale: number[];
  coefficients: number[];
  intercept: number;
};

type InputRow = Record<string, string | number>;

function transformRow(row: InputRow, model: ModelData): number[] {
  const features: number[] = [];

  for (let i = 0; i < model.categorical_features.length; i++) {
    const featureName = model.categorical_features[i];
    const categories = model.ohe_categories[i];
    const value = String(row[featureName]);

    for (const category of categories) {
      features.push(value === category ? 1 : 0);
    }
  }

  features.push(Number(row["experience_years"]));

  return features;
}

function scaleFeatures(features: number[], model: ModelData): number[] {
  return features.map((x, i) => (x - model.mean[i]) / model.scale[i]);
}

function predict(row: InputRow, model: ModelData): number {
  const features = transformRow(row, model);
  const scaled = scaleFeatures(features, model);

  let y = model.intercept;
  for (let i = 0; i < scaled.length; i++) {
    y += scaled[i] * model.coefficients[i];
  }

  return y;
}

export default predict;
