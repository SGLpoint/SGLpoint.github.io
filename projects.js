/* =========================================================
   Edit your projects here - no need to touch other files
   category: "powerbi" | "databricks" | "python" | "aivideo" | "datagame" | "gaming"
   summary   : (optional) short card copy. The popup always shows the full description.
   embed     : (optional) Power BI "Publish to web" URL -> interactive dashboard in the popup
               e.g. "https://app.powerbi.com/view?r=xxxxxxxx"
   youtube   : (optional) YouTube embed URL, e.g. "https://www.youtube.com/embed/VIDEO_ID"
   vertical  : (optional) true for portrait videos (3:4 / 9:16)
   sections  : (optional) array of { label, note, tables, codeTitle, code } tabs in popup
   highlights: (optional) bullet points shown in the popup
   link      : (optional) external link
   ========================================================= */
const PROJECTS = [
  {
    "title": "Extending Power BI with AI",
    "category": "powerbi",
    "alsoIn": ["gaming"],
    "summary": "A Christmas in Data explores $24.91M in sales across 25,164 sample orders.",
    "desc": "I analyzed AdventureWorks sales and returns in Power BI, then used AI to build 12 interactive 3D charts.",
    "comparison": {
      "title": "Bikes",
      "metrics": [
        { "label": "Revenue share", "percent": 94.9 },
        { "label": "Unit share", "percent": 16.5 }
      ]
    },
    "tags": [
      "Power BI",
      "DAX",
      "Python",
      "Generative AI",
      "Three.js"
    ],
    "youtube": "https://www.youtube.com/embed/W-LBXfqTAqU",
    "link": "https://sglpoint.github.io/A-Christmas-in-Data/",
    "linkText": "Play Link \u2197",
    "demo": true,
    "sections": [
      {
        "label": "Analysis & DAX",
        "note": "Road bikes led sales at $11.29M. Mountain bikes had the highest gross margin at 45.8%, compared with 38.7% for road bikes.",
        "tables": [
          {
            "title": "Bike sales \u00b7 Jan 2015\u2013Jun 2017",
            "headers": ["Bike type", "Revenue", "Gross profit", "Margin"],
            "rows": [
              ["Road", "$11.29M", "$4.37M", "38.7%"],
              ["Mountain", "$8.58M", "$3.93M", "45.8%"],
              ["Touring", "$3.77M", "$1.43M", "37.8%"]
            ]
          }
        ],
        "codeTitle": "DAX measures",
        "code": "Total Orders = DISTINCTCOUNT(AW_Sales[OrderNumber])\nTotal Revenue = SUM(AW_Sales[Revenue*])\nTotal Profit = [Total Revenue] - [Total Cost]\nGross Margin % = DIVIDE([Total Profit], [Total Revenue])"
      }
    ]
  },
  {
    "title": "Loan Default Prediction \u2014 Stacked ML Ensemble",
    "summary": "A stacked model predicted loan defaults with 91.5% accuracy on the test set.",
    "category": "python",
    "desc": "End-to-end Python machine-learning pipeline that predicts loan default. Compared 8 models and selected a stacked ensemble reaching 91.5% accuracy and 0.867 ROC AUC on held-out test data.",
    "tags": [
      "Python",
      "scikit-learn",
      "XGBoost",
      "TensorFlow",
      "H2O AutoML",
      "Stacking"
    ],
    "highlights": [
      "Cleaning, one-hot encoding, scaler comparison and KNN imputation fitted on training data only",
      "Feature selection by consensus of 4 methods (Logit p-values, F-test, RFE, Chi-square) \u2192 15 features",
      "Benchmarked Logistic Regression, XGBoost, AdaBoost, Random Forest, ANN, H2O AutoML and stacking with 3-fold CV",
      "Final stacked model on test set: Accuracy 91.5% \u00b7 Precision 89.9% \u00b7 Recall 68.7% \u00b7 F1 0.779 \u00b7 AUC 0.867",
      "Exported results to Power BI for visual model comparison"
    ],
    "sections": [
      {
        "label": "01. Feature Selection",
        "note": "Evaluated all 26 encoded features across 4 independent methods (Logit p \u2264 0.05 with Grade F+G combined for convergence, Forward F-statistic \u2265 180, RFE top 17, and Chi-Square top 17). Group 2 (\u22653 votes, 15 features) cut 42.3% of features with minimal F1 change and lower variance.",
        "tables": [
          {
            "title": "Feature Selection Consensus (26 Encoded Features \u2192 15 Selected)",
            "headers": [
              "Feature",
              "Logit",
              "Forward",
              "RFE",
              "Chi-Sq",
              "Votes",
              "Status"
            ],
            "rows": [
              {
                "cells": [
                  "loan_int_rate",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "4 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "loan_percent_income",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "4 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "person_home_ownership_OWN",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "4 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "loan_grade_D",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "4 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "loan_grade_G",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "4 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "loan_grade_F",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "4 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "loan_grade_E",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "4 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "person_home_ownership_RENT",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "4 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "loan_intent_VENTURE",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "4 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "loan_amnt",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "\u00d7",
                  "3 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "loan_grade_B",
                  "\u00d7",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "3 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "loan_grade_A",
                  "\u00d7",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "3 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "loan_intent_MEDICAL",
                  "\u2713",
                  "\u00d7",
                  "\u2713",
                  "\u2713",
                  "3 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "loan_intent_DEBTCONSOLIDATION",
                  "\u2713",
                  "\u00d7",
                  "\u2713",
                  "\u2713",
                  "3 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "person_home_ownership_MORTGAGE",
                  "\u00d7",
                  "\u2713",
                  "\u2713",
                  "\u2713",
                  "3 / 4",
                  "Selected"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "person_income",
                  "\u2713",
                  "\u2713",
                  "\u00d7",
                  "\u00d7",
                  "2 / 4",
                  "Dropped"
                ],
                "cls": "row-dim"
              },
              {
                "cells": [
                  "loan_intent_EDUCATION",
                  "\u2713",
                  "\u00d7",
                  "\u00d7",
                  "\u2713",
                  "2 / 4",
                  "Dropped"
                ],
                "cls": "row-dim"
              },
              {
                "cells": [
                  "person_emp_length",
                  "\u2713",
                  "\u2713",
                  "\u00d7",
                  "\u00d7",
                  "2 / 4",
                  "Dropped"
                ],
                "cls": "row-dim"
              },
              {
                "cells": [
                  "cb_person_default_on_file_N",
                  "\u00d7",
                  "\u2713",
                  "\u00d7",
                  "\u2713",
                  "2 / 4",
                  "Dropped"
                ],
                "cls": "row-dim"
              },
              {
                "cells": [
                  "loan_grade_C",
                  "\u2713",
                  "\u00d7",
                  "\u2713",
                  "\u00d7",
                  "2 / 4",
                  "Dropped"
                ],
                "cls": "row-dim"
              },
              {
                "cells": [
                  "cb_person_default_on_file_Y",
                  "\u00d7",
                  "\u2713",
                  "\u00d7",
                  "\u2713",
                  "2 / 4",
                  "Dropped"
                ],
                "cls": "row-dim"
              },
              {
                "cells": [
                  "loan_intent_HOMEIMPROVEMENT",
                  "\u2713",
                  "\u00d7",
                  "\u2713",
                  "\u00d7",
                  "2 / 4",
                  "Dropped"
                ],
                "cls": "row-dim"
              },
              {
                "cells": [
                  "person_home_ownership_OTHER",
                  "\u00d7",
                  "\u00d7",
                  "\u00d7",
                  "\u00d7",
                  "0 / 4",
                  "Dropped"
                ],
                "cls": "row-dim"
              },
              {
                "cells": [
                  "cb_person_cred_hist_length",
                  "\u00d7",
                  "\u00d7",
                  "\u00d7",
                  "\u00d7",
                  "0 / 4",
                  "Dropped"
                ],
                "cls": "row-dim"
              },
              {
                "cells": [
                  "person_age",
                  "\u00d7",
                  "\u00d7",
                  "\u00d7",
                  "\u00d7",
                  "0 / 4",
                  "Dropped"
                ],
                "cls": "row-dim"
              },
              {
                "cells": [
                  "loan_intent_PERSONAL",
                  "\u00d7",
                  "\u00d7",
                  "\u00d7",
                  "\u00d7",
                  "0 / 4",
                  "Dropped"
                ],
                "cls": "row-dim"
              }
            ],
            "codeTitle": "01a_feature_selection_methods.py",
            "code": "#----- Logit Feature Selection -------\n\nimport statsmodels.api as sm\n\nX_logit = X_train_prepared.copy()\n\n# Remove one reference category from each group of dummy variables\n# to avoid perfect multicollinearity.\n\ndel X_logit['person_home_ownership_MORTGAGE']\ndel X_logit['loan_intent_PERSONAL']\ndel X_logit['loan_grade_A']\ndel X_logit['cb_person_default_on_file_N']\n\n# Use the Logit() function here.\n# This function fits a logistic regression model and allows us\n# to examine the statistical significance of each predictor.\n\nmodel = sm.Logit(y_train, sm.add_constant(X_logit)).fit()\n\nprint(model.summary())\n\n# Select features with a p-value of 0.05 or lower.\nlogitFeatures = []\n\nfor feature in X_logit.columns:\n    if model.pvalues[feature] <= 0.05:\n        logitFeatures.append(feature)\n\nprint(\"\\n*** Logit Selected Features ***\")\nprint(logitFeatures)\nprint(\"Number of Selected Features:\", len(logitFeatures))\n\n\n\n#----- Forward Feature Selection -------\n\nfrom sklearn.feature_selection import f_regression\n\ndef selectForward(X, y):\n\n    # f_regression returns F-statistic and p-value for each feature.\n    ffs = f_regression(X, y)\n\n    featuresDf = pd.DataFrame()\n    selectedFeatures = []\n\n    for i in range(0, len(X.columns)):\n\n        newRow = {\n            \"feature\": X.columns[i],\n            \"ffs\": ffs[0][i],\n            \"p-value\": ffs[1][i]\n        }\n\n        featuresDf = pd.concat(\n            [featuresDf, pd.DataFrame([newRow])],\n            ignore_index=True\n        )\n\n        # Select features with a p-value of 0.05 or lower.\n        if ffs[1][i] <= 0.05:\n            selectedFeatures.append(X.columns[i])\n\n    # Sort features by F-statistic.\n    featuresDf = featuresDf.sort_values(\n        by=['ffs'], ascending=False\n    )\n\n    return selectedFeatures, featuresDf\n\n\npFeatures, featuresDf = selectForward(\n    X_train_prepared, y_train\n)\n\nprint(\"\\n*** Forward Feature Selection Scores ***\")\nprint(featuresDf)\n\n\nprint(\"\\n*** Selected Features (P-value <= 0.05) ***\")\nprint(pFeatures)\nprint(\"Number of Selected Features:\", len(pFeatures))\n\n#----- Observations and Adjustment -------\n\n# A p-value threshold of 0.05 selected 25 out of 26 features.\n# This did not significantly reduce the number of features.\n# After reviewing the F-statistic scores, we selected a\n# threshold of 180 to obtain the same number of features\n# as Logit (17 features).\n# This allows us to compare the feature selection methods\n# using the same number of features.\n\n\n#----- Second Selection: F-statistic -------\n\nforwardFeatures = list(\n    featuresDf[featuresDf['ffs'] >= 180]['feature']\n)\n\nprint(\"\\n*** Selected Features (F-statistic >= 180) ***\")\nprint(forwardFeatures)\nprint(\"Number of Selected Features:\", len(forwardFeatures))\n\n\n#----- Backward Feature Elimination (RFE) -------\n\nfrom sklearn.feature_selection import RFE\n\ndef selectRFE(X, y, n_features):\n\n    # Create the object of the model.\n    model = LogisticRegression(solver='liblinear')\n\n    # Specify the number of features to select.\n    rfe = RFE(model, n_features_to_select=n_features)\n\n    # Fit the model.\n    rfe = rfe.fit(X, y)\n\n    selectedFeatures = []\n    dfRFE = pd.DataFrame()\n\n    for i in range(0, len(X.keys())):\n\n        newRow = {\n            \"feature\": X.keys()[i],\n            \"ranking\": rfe.ranking_[i],\n            \"selected\": rfe.support_[i]\n        }\n\n        dfRFE = pd.concat(\n            [dfRFE, pd.DataFrame([newRow])],\n            ignore_index=True\n        )\n\n        if(rfe.support_[i]):\n            selectedFeatures.append(X.keys()[i])\n\n    # Sort features by ranking.\n    dfRFE = dfRFE.sort_values(\n        by=['ranking'], ascending=True\n    )\n\n    return selectedFeatures, dfRFE\n\n\n# Logit selected 17 features using a p-value threshold of 0.05.\n# Therefore, we use the same number of features in RFE\n# to compare the two feature selection methods.\n\nrfeFeatures, dfRFE = selectRFE(\n    X_train_prepared, y_train, len(logitFeatures)\n)\n\nprint(\"\\n*** RFE Feature Rankings ***\")\nprint(dfRFE)\n\nprint(\"\\n*** RFE Selected Features ***\")\nprint(rfeFeatures)\n\nprint(\"Number of Selected Features:\", len(rfeFeatures))\n\n\n#----- Chi-Square Feature Selection -------\n\nfrom sklearn.feature_selection import SelectKBest\nfrom sklearn.feature_selection import chi2\n\ndef selectChiSquare(X, y, n_features):\n\n    # Not allowed to have negative X values in KBest,\n    # so scale with MinMaxScaler.\n    scalerX = MinMaxScaler()\n    scaledX = scalerX.fit_transform(X)\n\n    # Calculate chi-square scores.\n    test = SelectKBest(score_func=chi2, k=n_features)\n    chiScores = test.fit(scaledX, y)\n\n    allFeatures = list(X.keys())\n    dfChiSquare = pd.DataFrame()\n\n    for i in range(0, len(chiScores.scores_)):\n\n        newRow = {\n            \"feature\": allFeatures[i],\n            \"chi square\": chiScores.scores_[i]\n        }\n\n        dfChiSquare = pd.concat(\n            [dfChiSquare, pd.DataFrame([newRow])],\n            ignore_index=True\n        )\n\n    # Sort features by chi-square scores.\n    dfChiSquare = dfChiSquare.sort_values(\n        by=['chi square'], ascending=False\n    )\n\n    # Select the top features.\n    selectedFeatures = list(\n        dfChiSquare['feature'].head(n_features)\n    )\n\n    return selectedFeatures, dfChiSquare\n\n\n# Use the same number of features as Logit and RFE\n# to compare the feature selection methods.\n\nchiFeatures, dfChiSquare = selectChiSquare(\n    X_train_prepared, y_train, len(logitFeatures)\n)\n\nprint(\"\\n*** Chi-Square Feature Selection Scores ***\")\nprint(dfChiSquare)\n\nprint(\"\\n*** Chi-Square Selected Features ***\")\nprint(chiFeatures)\n\nprint(\"Number of Selected Features:\", len(chiFeatures))\n\n\n#----- Compare Selected Features -------\n\n# Create an empty DataFrame to store the comparison results\n# of the four feature selection methods.\ndfFeatureComparison = pd.DataFrame()\n\n# Loop through all 26 features in the prepared training data.\nfor feature in X_train_prepared.columns:\n\n    # Create a dictionary to store the selection results\n    # for the current feature.\n\n    # The \"in\" operator checks whether the current feature\n    # exists in the list of selected features.\n\n    # Use the int() function here.\n    # It converts True to 1 and False to 0.\n    # 1 means the feature was selected by the method.\n    # 0 means the feature was not selected by the method.\n\n    newRow = {\n        \"feature\": feature,\n        \"Logit\": int(feature in logitFeatures),\n        \"Forward\": int(feature in forwardFeatures),\n        \"RFE\": int(feature in rfeFeatures),\n        \"Chi-Square\": int(feature in chiFeatures)\n    }\n\n    # Convert the dictionary into a single-row DataFrame.\n    # Use pd.concat() to combine the existing DataFrame\n    # with the new row.\n    # ignore_index=True generates a new sequential index.\n\n    dfFeatureComparison = pd.concat(\n        [dfFeatureComparison, pd.DataFrame([newRow])],\n        ignore_index=True\n    )\n\n# Create a new column called Total.\n# Add the selection results from all four methods.\n# The total indicates how many methods selected each feature.\n\ndfFeatureComparison['Total'] = (\n    dfFeatureComparison['Logit'] +\n    dfFeatureComparison['Forward'] +\n    dfFeatureComparison['RFE'] +\n    dfFeatureComparison['Chi-Square']\n)\n\n# Sort the features by their total selection counts.\n# ascending=False sorts the results from highest to lowest.\n\ndfFeatureComparison = dfFeatureComparison.sort_values(\n    by=['Total'], ascending=False\n)\n\n# Display the feature selection comparison table.\nprint(\"\\n*** Feature Selection Comparison ***\")\nprint(dfFeatureComparison)\n\n#----- Create Feature Combinations -------\n\n# Group 1: Select features recommended by at least two methods.\n# Filter the comparison table where Total is greater than\n# or equal to 2.\n# Extract the feature column and convert it into a list.\n\nfeaturesGroup1 = list(\n    dfFeatureComparison[dfFeatureComparison['Total'] >= 2]['feature']\n)\n\n# Group 2: Select features recommended by at least three methods.\n\nfeaturesGroup2 = list(\n    dfFeatureComparison[dfFeatureComparison['Total'] >= 3]['feature']\n)\n\n# Group 3: Select features recommended by all four methods.\n\nfeaturesGroup3 = list(\n    dfFeatureComparison[dfFeatureComparison['Total'] == 4]['feature']\n)\n\n# Display the selected features and the number of features\n# in each group.\n\nprint(\"\\n*** Group 1 - At Least Two Methods ***\")\nprint(featuresGroup1)\nprint(\"Number of Features:\", len(featuresGroup1))\n\nprint(\"\\n*** Group 2 - At Least Three Methods ***\")\nprint(featuresGroup2)\nprint(\"Number of Features:\", len(featuresGroup2))\n\nprint(\"\\n*** Group 3 - All Four Methods ***\")\nprint(featuresGroup3)\nprint(\"Number of Features:\", len(featuresGroup3))"
          },
          {
            "title": "Feature Group Evaluation (3-Fold CV \u00b7 Logistic Regression)",
            "headers": [
              "Feature Group",
              "Features",
              "Accuracy (Mean \u00b1 SD)",
              "Precision (Mean \u00b1 SD)",
              "Recall (Mean \u00b1 SD)",
              "F1 (Mean \u00b1 SD)"
            ],
            "rows": [
              [
                "All 26 (Baseline)",
                "26",
                "0.8669 \u00b1 0.0033",
                "0.7691 \u00b1 0.0096",
                "0.5576 \u00b1 0.0080",
                "0.6465 \u00b1 0.0085"
              ],
              [
                "Group 1 (\u22652 methods)",
                "22",
                "0.8666 \u00b1 0.0034",
                "0.7681 \u00b1 0.0099",
                "0.5566 \u00b1 0.0087",
                "0.6455 \u00b1 0.0092"
              ],
              {
                "cells": [
                  "Group 2 (\u22653 methods) \u2605",
                  "15",
                  "0.8664 \u00b1 0.0030",
                  "0.7687 \u00b1 0.0104",
                  "0.5543 \u00b1 0.0067",
                  "0.6441 \u00b1 0.0078"
                ],
                "cls": "row-win"
              },
              [
                "Group 3 (All 4 methods)",
                "9",
                "0.8602 \u00b1 0.0044",
                "0.7663 \u00b1 0.0153",
                "0.5169 \u00b1 0.0092",
                "0.6174 \u00b1 0.0112"
              ]
            ],
            "codeTitle": "01b_cross_fold_group_eval.py",
            "code": "#----- Prepare Cross-Fold Data -------\n\nkfold = KFold(n_splits=3, shuffle=True, random_state=42)\n\n# Create a list to store the prepared data from each fold.\npreparedFolds = []\n\nfor train_index, test_index in kfold.split(X_train):\n\n    # Separate training and validation data.\n    X_fold_train = X_train.iloc[train_index]\n    X_fold_test = X_train.iloc[test_index]\n\n    y_fold_train = y_train.iloc[train_index]\n    y_fold_test = y_train.iloc[test_index]\n\n    # Apply the selected scaling and imputation methods.\n    dfXPrepared_Train, dfXPrepared_Test = prepareData(\n        X_fold_train, X_fold_test,\n        StandardScaler(), n_neighbors=3\n    )\n\n    # Store the prepared training and validation data\n    # in a dictionary for each fold.\n    foldData = {\n        \"X_train\": dfXPrepared_Train,\n        \"X_test\": dfXPrepared_Test,\n        \"y_train\": y_fold_train,\n        \"y_test\": y_fold_test\n    }\n\n    # Add the prepared fold to the list.\n    preparedFolds.append(foldData)\n\nprint(\"Number of Prepared Folds:\", len(preparedFolds))\n\n#----- Logit Feature Selection -------\n\nimport statsmodels.api as sm\n\ndef selectLogit(X, y, showSummary=False):\n\n    # Create a copy to avoid changing the original data.\n    X_logit = X.copy()\n\n    #----- Observations and Adjustment -------\n\n    # Grade G has only one non-default observation\n    # in the original dataset.\n    # In Fold 2, all 38 Grade G observations are defaults.\n    # This causes quasi-complete separation in the Logit model.\n    # Therefore, we combine Grade F and Grade G for Logit only\n    # to address the convergence issue.\n\n    # The dummy variables have already been standardized.\n    # A positive value represents the original value of 1.\n    # The \"|\" operator checks whether either condition is True.\n    # Use astype(int) to convert True to 1 and False to 0.\n\n    X_logit['loan_grade_FG'] = (\n        (X_logit['loan_grade_F'] > 0) |\n        (X_logit['loan_grade_G'] > 0)\n    ).astype(int)\n\n    # Remove the individual F and G columns from X_logit only.\n    # Both features remain unchanged in the original data.\n    del X_logit['loan_grade_F']\n    del X_logit['loan_grade_G']\n\n    # Remove reference categories to avoid perfect multicollinearity.\n    del X_logit['person_home_ownership_MORTGAGE']\n    del X_logit['loan_intent_PERSONAL']\n    del X_logit['loan_grade_A']\n    del X_logit['cb_person_default_on_file_N']\n\n    # Fit the Logit model.\n    model = sm.Logit(\n        y, sm.add_constant(X_logit)\n    ).fit(disp=False, maxiter=200)\n\n    # Check whether the model successfully converged.\n    print(\"Logit Converged:\", model.mle_retvals['converged'])\n    print(\"Number of Iterations:\", model.mle_retvals['iterations'])\n\n    # Stop feature selection if the model fails to converge.\n    if not model.mle_retvals['converged']:\n        raise RuntimeError(\"Logit failed to converge.\")\n\n    # Display the model summary.\n    if showSummary:\n        print(model.summary())\n\n    selectedFeatures = []\n\n    # Select features with a p-value of 0.05 or lower.\n    for feature in X_logit.columns:\n\n        if model.pvalues[feature] <= 0.05:\n\n            # If the combined FG category is significant,\n            # include both original features as candidates.\n            # This does not indicate individual significance.\n            if feature == 'loan_grade_FG':\n\n                selectedFeatures.append('loan_grade_F')\n                selectedFeatures.append('loan_grade_G')\n\n            else:\n\n                selectedFeatures.append(feature)\n\n    return selectedFeatures\n\n\n# Apply Logit feature selection to the prepared training data.\nlogitFeatures = selectLogit(\n    X_train_prepared, y_train, showSummary=True\n)\n\nprint(\"\\n*** Logit Selected Features ***\")\nprint(logitFeatures)\nprint(\"Number of Selected Features:\", len(logitFeatures))\n\n#----- Create Feature Combinations Within Each Fold -------\n\nfor foldData in preparedFolds:\n\n    X = foldData['X_train']\n    y = foldData['y_train']\n\n    # Apply Logit Feature Selection.\n    foldLogit = selectLogit(X, y)\n\n    # Apply Forward Feature Selection.\n    foldPFeatures, foldForwardScores = selectForward(X, y)\n\n    foldForward = list(\n        foldForwardScores[foldForwardScores['ffs'] >= 180]['feature']\n    )\n\n    # Apply RFE using the number of features selected by Logit.\n    foldRFE, foldRFEScores = selectRFE(\n        X, y, len(foldLogit)\n    )\n\n    # Apply Chi-Square using the same number of features.\n    foldChi, foldChiScores = selectChiSquare(\n        X, y, len(foldLogit)\n    )\n\n    foldGroup1 = []\n    foldGroup2 = []\n    foldGroup3 = []\n\n    # Count how many methods selected each feature.\n    for feature in X.columns:\n\n        total = (\n            int(feature in foldLogit) +\n            int(feature in foldForward) +\n            int(feature in foldRFE) +\n            int(feature in foldChi)\n        )\n\n        # Features selected by at least two methods.\n        if total >= 2:\n            foldGroup1.append(feature)\n\n        # Features selected by at least three methods.\n        if total >= 3:\n            foldGroup2.append(feature)\n\n        # Features selected by all four methods.\n        if total == 4:\n            foldGroup3.append(feature)\n\n    # Store the three feature combinations for this fold.\n    foldData['Group 1'] = foldGroup1\n    foldData['Group 2'] = foldGroup2\n    foldData['Group 3'] = foldGroup3\n\n#----- Evaluate Feature Combinations -------\n\ndef evaluateFeatureGroup(groupName):\n\n    accuracyList = []\n    precisionList = []\n    recallList = []\n    f1List = []\n\n    foldNumber = 0\n\n    # Use the prepared data from each fold.\n    for foldData in preparedFolds:\n\n        foldNumber = foldNumber + 1\n\n        # Get the selected features for the current group.\n        selectedFeatures = foldData[groupName]\n\n        # Keep only the selected features.\n        X_fold_train = foldData['X_train'][selectedFeatures]\n        X_fold_test = foldData['X_test'][selectedFeatures]\n\n        y_fold_train = foldData['y_train']\n        y_fold_test = foldData['y_test']\n\n        # Create and train the logistic regression model.\n        logisticModel = LogisticRegression(\n            fit_intercept=True,\n            solver='liblinear'\n        )\n\n        logisticModel.fit(X_fold_train, y_fold_train)\n\n        # Make predictions.\n        y_pred = logisticModel.predict(X_fold_test)\n\n        # Calculate evaluation metrics.\n        accuracy = metrics.accuracy_score(y_fold_test, y_pred)\n        precision = metrics.precision_score(y_fold_test, y_pred)\n        recall = metrics.recall_score(y_fold_test, y_pred)\n        f1 = metrics.f1_score(y_fold_test, y_pred)\n\n        # Store the evaluation results.\n        accuracyList.append(accuracy)\n        precisionList.append(precision)\n        recallList.append(recall)\n        f1List.append(f1)\n\n        # Display the selected features for each fold.\n        print(\"\\nFold:\", foldNumber)\n        print(\"Number of Features:\", len(selectedFeatures))\n        print(\"Selected Features:\", selectedFeatures)\n\n    # Calculate the average and standard deviation.\n    print(\"\\nAverage Accuracy:\", np.mean(accuracyList))\n    print(\"Accuracy SD:\", np.std(accuracyList))\n\n    print(\"Average Precision:\", np.mean(precisionList))\n    print(\"Precision SD:\", np.std(precisionList))\n\n    print(\"Average Recall:\", np.mean(recallList))\n    print(\"Recall SD:\", np.std(recallList))\n\n    print(\"Average F1:\", np.mean(f1List))\n    print(\"F1 SD:\", np.std(f1List))\n\n    # Store the results for later model comparison.\n    result = {\n        \"Model\": \"Logistic Regression\",\n        \"Accuracy Mean\": np.mean(accuracyList),\n        \"Accuracy SD\": np.std(accuracyList),\n        \"Precision Mean\": np.mean(precisionList),\n        \"Precision SD\": np.std(precisionList),\n        \"Recall Mean\": np.mean(recallList),\n        \"Recall SD\": np.std(recallList),\n        \"F1 Mean\": np.mean(f1List),\n        \"F1 SD\": np.std(f1List)\n    }\n\n    return result\n\n\n#----- Group 1 -------\nprint(\"\\n*** Group 1 - At Least Two Methods ***\")\nevaluateFeatureGroup(\"Group 1\")\n\n\n#----- Group 2 -------\nprint(\"\\n*** Group 2 - At Least Three Methods ***\")\nlrResult = evaluateFeatureGroup(\"Group 2\")\n\n\n#----- Group 3 -------\nprint(\"\\n*** Group 3 - All Four Methods ***\")\nevaluateFeatureGroup(\"Group 3\")\n\n\n#----- Final Feature Selection Decision -------\n\n# Although the baseline achieved the highest average F1 score,\n# Group 2 achieved a very similar average F1 score.\n\n# Group 2 had the lowest standard deviations for\n# accuracy, recall and F1 score.\n\n# Group 2 reduced the number of features from 26 to 15\n# without a substantial loss in predictive performance.\n\n# Therefore, Group 2 was selected for further model training\n# because it provides a good balance between predictive\n# performance, model stability and feature reduction.\n\nselectedFeatures = featuresGroup2\n\nprint(\"\\nFinal Selected Features:\", selectedFeatures)\nprint(\"Number of Selected Features:\", len(selectedFeatures))"
          }
        ]
      },
      {
        "label": "02. Model Comparison (8 Models)",
        "note": "Benchmarked 6 individual classifiers and 2 manual stacking ensembles on the same 3-fold CV splits using fold-specific Group 2 features. Stacking \u2013 All 6 achieved the highest mean F1 (0.7769) and accuracy (0.9142) with lower F1 variance than XGBoost.",
        "tables": [
          {
            "title": "Individual Models (3-Fold CV \u00b7 6 Classifiers)",
            "headers": [
              "Model",
              "Accuracy (Mean \u00b1 SD)",
              "Precision (Mean \u00b1 SD)",
              "Recall (Mean \u00b1 SD)",
              "F1 (Mean \u00b1 SD)"
            ],
            "rows": [
              {
                "cells": [
                  "XGBoost \u2605 (Best Individual)",
                  "0.9133 \u00b1 0.0106",
                  "0.8858 \u00b1 0.0272",
                  "0.6914 \u00b1 0.0279",
                  "0.7766 \u00b1 0.0280"
                ],
                "cls": "row-win"
              },
              [
                "H2O AutoML (GBM)",
                "0.9133 \u00b1 0.0099",
                "0.8958 \u00b1 0.0326",
                "0.6820 \u00b1 0.0199",
                "0.7744 \u00b1 0.0248"
              ],
              [
                "Random Forest",
                "0.9080 \u00b1 0.0116",
                "0.8648 \u00b1 0.0354",
                "0.6861 \u00b1 0.0237",
                "0.7651 \u00b1 0.0286"
              ],
              [
                "ANN (Keras 10-3-1)",
                "0.8943 \u00b1 0.0054",
                "0.8436 \u00b1 0.0198",
                "0.6333 \u00b1 0.0102",
                "0.7234 \u00b1 0.0123"
              ],
              [
                "AdaBoost",
                "0.8710 \u00b1 0.0062",
                "0.7526 \u00b1 0.0084",
                "0.6083 \u00b1 0.0280",
                "0.6726 \u00b1 0.0206"
              ],
              [
                "Logistic Regression",
                "0.8664 \u00b1 0.0030",
                "0.7687 \u00b1 0.0104",
                "0.5543 \u00b1 0.0067",
                "0.6441 \u00b1 0.0078"
              ]
            ],
            "codeTitle": "02a_individual_models.py",
            "code": "#----- Step 10: Individual Model Training and Evaluation -------\n\nfrom xgboost import XGBClassifier\nfrom sklearn.ensemble import AdaBoostClassifier\nfrom sklearn.ensemble import RandomForestClassifier\n\nfrom tensorflow.keras import Sequential\nfrom tensorflow.keras.layers import Dense, Input\nfrom tensorflow.keras.utils import set_random_seed\nfrom tensorflow.keras.callbacks import EarlyStopping\n\nimport h2o\nfrom h2o.automl import H2OAutoML\n\n\n#----- Model Evaluation Function -------\n\ndef evaluateModel(model, modelName):\n\n    accuracyList = []\n    precisionList = []\n    recallList = []\n    f1List = []\n\n    foldNumber = 0\n\n    print(\"\\n***\", modelName, \"***\")\n\n    for foldData in preparedFolds:\n\n        foldNumber += 1\n\n        print(\"\\nFold:\", foldNumber)\n\n        # Use the features selected by at least three methods.\n        foldFeatures = foldData['Group 2']\n\n        # Retrieve the prepared training and validation data.\n        X_fold_train = foldData['X_train'][foldFeatures]\n        X_fold_test = foldData['X_test'][foldFeatures]\n\n        y_fold_train = foldData['y_train']\n        y_fold_test = foldData['y_test']\n\n        print(\"Number of Features:\", len(foldFeatures))\n\n        # Apply different training methods.\n\n        if modelName == \"ANN\":\n\n            y_pred = trainANN(\n                X_fold_train, y_fold_train, X_fold_test\n            )\n\n        elif modelName == \"H2O AutoML\":\n\n            y_pred = trainH2O(\n                X_fold_train, y_fold_train, X_fold_test\n            )\n\n        else:\n\n            # Train the classification model.\n            model.fit(X_fold_train, y_fold_train)\n\n            # Make predictions.\n            y_pred = model.predict(X_fold_test)\n\n\n        #----- Calculate Evaluation Metrics -------\n\n        accuracyList.append(\n            metrics.accuracy_score(y_fold_test, y_pred)\n        )\n\n        precisionList.append(\n            metrics.precision_score(y_fold_test, y_pred)\n        )\n\n        recallList.append(\n            metrics.recall_score(y_fold_test, y_pred)\n        )\n\n        f1List.append(\n            metrics.f1_score(y_fold_test, y_pred)\n        )\n\n\n    #----- Evaluation Results -------\n\n    print(\"\\n***\", modelName, \"Results ***\")\n\n    print(\"Average Accuracy:\", np.mean(accuracyList))\n    print(\"Accuracy SD:\", np.std(accuracyList))\n\n    print(\"Average Precision:\", np.mean(precisionList))\n    print(\"Precision SD:\", np.std(precisionList))\n\n    print(\"Average Recall:\", np.mean(recallList))\n    print(\"Recall SD:\", np.std(recallList))\n\n    print(\"Average F1:\", np.mean(f1List))\n    print(\"F1 SD:\", np.std(f1List))\n\n    # Store the results for model comparison.\n    result = {\n        \"Model\": modelName,\n        \"Accuracy Mean\": np.mean(accuracyList),\n        \"Accuracy SD\": np.std(accuracyList),\n        \"Precision Mean\": np.mean(precisionList),\n        \"Precision SD\": np.std(precisionList),\n        \"Recall Mean\": np.mean(recallList),\n        \"Recall SD\": np.std(recallList),\n        \"F1 Mean\": np.mean(f1List),\n        \"F1 SD\": np.std(f1List)\n    }\n\n    return result\n\n\n#----- Logistic Regression Results -------\n\n# Reuse the Logistic Regression results from Step 9.\n# The results were obtained using Group 2 feature selection.\n\ndfModelResults = pd.DataFrame([lrResult])\n\nprint(\"\\n*** Logistic Regression Results ***\")\n\nprint(\"Average Accuracy:\", lrResult[\"Accuracy Mean\"])\nprint(\"Accuracy SD:\", lrResult[\"Accuracy SD\"])\n\nprint(\"Average Precision:\", lrResult[\"Precision Mean\"])\nprint(\"Precision SD:\", lrResult[\"Precision SD\"])\n\nprint(\"Average Recall:\", lrResult[\"Recall Mean\"])\nprint(\"Recall SD:\", lrResult[\"Recall SD\"])\n\nprint(\"Average F1:\", lrResult[\"F1 Mean\"])\nprint(\"F1 SD:\", lrResult[\"F1 SD\"])\n\n\n#----- XGBoost -------\n\nxgb_boost = XGBClassifier(random_state=42)\n\nxgbResult = evaluateModel(xgb_boost, \"XGBoost\")\n\ndfModelResults = pd.concat(\n    [dfModelResults, pd.DataFrame([xgbResult])],\n    ignore_index=True\n)\n\n\n#----- AdaBoost -------\n\nada_boost = AdaBoostClassifier(random_state=42)\n\nadaResult = evaluateModel(ada_boost, \"AdaBoost\")\n\ndfModelResults = pd.concat(\n    [dfModelResults, pd.DataFrame([adaResult])],\n    ignore_index=True\n)\n\n\n#----- Random Forest -------\n\nrfModel = RandomForestClassifier(\n    n_estimators=100,\n    random_state=42\n)\n\nrfResult = evaluateModel(rfModel, \"Random Forest\")\n\ndfModelResults = pd.concat(\n    [dfModelResults, pd.DataFrame([rfResult])],\n    ignore_index=True\n)\n\n\n#----- Artificial Neural Network (ANN) -------\n\ndef trainANN(X_train, y_train, X_test):\n\n    # Set the random seed for reproducible training.\n    set_random_seed(42)\n\n    NUM_COLS = X_train.shape[1]\n\n    # Build a network model of sequential layers.\n    model = Sequential()\n\n    # Define the number of input features.\n    model.add(Input(shape=(NUM_COLS,)))\n\n    # Add 1st hidden layer.\n    model.add(Dense(10, activation='sigmoid'))\n\n    # Add 2nd hidden layer.\n    model.add(Dense(3, activation='sigmoid'))\n\n    # Add output layer.\n    model.add(Dense(1, activation='sigmoid'))\n\n    # Compile the model.\n    model.compile(\n        loss='binary_crossentropy',\n        metrics=['accuracy']\n    )\n\n    # Use the EarlyStopping() function here.\n    # Stop training when validation loss no longer improves.\n    # Restore the best model weights.\n    earlyStop = EarlyStopping(\n        monitor='val_loss',\n        patience=10,\n        min_delta=0.0001,\n        restore_best_weights=True,\n        verbose=0\n    )\n\n    # Train the model without displaying training progress.\n    model.fit(\n        X_train,\n        y_train,\n        epochs=100,\n        batch_size=256,\n        validation_split=0.1,\n        callbacks=[earlyStop],\n        verbose=0\n    )\n\n    # Make predictions without displaying progress.\n    yhats = model.predict(X_test, verbose=0)\n\n    # Convert continuous predictions to 0 or 1.\n    predictions = []\n\n    for i in range(0, len(yhats)):\n\n        if(yhats[i][0] > 0.5):\n            predictions.append(1)\n        else:\n            predictions.append(0)\n\n    return predictions\n\n\n#----- Evaluate ANN -------\n\nannResult = evaluateModel(None, \"ANN\")\n\ndfModelResults = pd.concat(\n    [dfModelResults, pd.DataFrame([annResult])],\n    ignore_index=True\n)\n\n\n#----- H2O AutoML -------\n\nh2o.init(verbose=False)\n\n# Use the no_progress() function here.\n# Disable H2O training and prediction progress bars.\nh2o.no_progress()\n\n\ndef trainH2O(X_train, y_train, X_test):\n\n    # Combine the training features and target variable.\n    dfTrain = X_train.copy()\n    dfTrain['loan_status'] = y_train\n\n    # Convert pandas DataFrames into H2OFrames.\n    hfTrain = h2o.H2OFrame(dfTrain)\n    hfTest = h2o.H2OFrame(X_test)\n\n    # Define the target and features.\n    target = \"loan_status\"\n\n    features = hfTrain.columns\n    features.remove(target)\n\n    # Launch the model training.\n    aml = H2OAutoML(\n        max_models=20,\n        sort_metric=\"AUC\",\n        max_runtime_secs=60,\n        seed=42,\n        verbosity=None\n    )\n\n    # Convert the target into a categorical variable.\n    hfTrain[target] = hfTrain[target].asfactor()\n\n    # Train the AutoML models.\n    aml.train(\n        x=features,\n        y=target,\n        training_frame=hfTrain\n    )\n\n    # Sort the leaderboard by AUC.\n    lb = aml.leaderboard.as_data_frame()\n    lb = lb.sort_values(by=\"auc\", ascending=False)\n\n    # Get the best model from the leaderboard.\n    model_id = lb.iloc[0][\"model_id\"]\n\n    best_model = h2o.get_model(model_id)\n\n    print(\"Best Model:\", best_model.model_id)\n\n    # Make predictions.\n    predictions = best_model.predict(hfTest)\n\n    # Convert H2O predictions into a pandas DataFrame.\n    dfPredictions = predictions.as_data_frame()\n\n    # Convert continuous predictions to 0 or 1.\n    y_pred = []\n\n    for i in range(0, len(dfPredictions)):\n\n        if(dfPredictions['p1'].iloc[i] > 0.5):\n            y_pred.append(1)\n        else:\n            y_pred.append(0)\n\n    return y_pred\n\n\n#----- Evaluate H2O AutoML -------\n\nh2oResult = evaluateModel(None, \"H2O AutoML\")\n\ndfModelResults = pd.concat(\n    [dfModelResults, pd.DataFrame([h2oResult])],\n    ignore_index=True\n)\n\n#----- Individual Model Comparison -------\n\n# Sort the models by average F1 score.\ndfModelResults = dfModelResults.sort_values(\n    by=['F1 Mean'],\n    ascending=False\n)\n\nprint(\"\\n*** Individual Model Comparison ***\")\n\nprint(dfModelResults)"
          },
          {
            "title": "Manual Stacking & Overall Model Comparison (All 8 Models)",
            "headers": [
              "Model",
              "Accuracy (Mean \u00b1 SD)",
              "Precision (Mean \u00b1 SD)",
              "Recall (Mean \u00b1 SD)",
              "F1 (Mean \u00b1 SD)"
            ],
            "rows": [
              {
                "cells": [
                  "Stacking - All 6 \u2605",
                  "0.9142 \u00b1 0.0094",
                  "0.8981 \u00b1 0.0278",
                  "0.6845 \u00b1 0.0216",
                  "0.7769 \u00b1 0.0242"
                ],
                "cls": "row-win"
              },
              [
                "XGBoost",
                "0.9133 \u00b1 0.0106",
                "0.8858 \u00b1 0.0272",
                "0.6914 \u00b1 0.0279",
                "0.7766 \u00b1 0.0280"
              ],
              [
                "H2O AutoML (GBM)",
                "0.9133 \u00b1 0.0099",
                "0.8958 \u00b1 0.0326",
                "0.6820 \u00b1 0.0199",
                "0.7744 \u00b1 0.0248"
              ],
              [
                "Stacking - Top 3",
                "0.9134 \u00b1 0.0092",
                "0.8996 \u00b1 0.0317",
                "0.6794 \u00b1 0.0167",
                "0.7741 \u00b1 0.0226"
              ],
              [
                "Random Forest",
                "0.9080 \u00b1 0.0116",
                "0.8648 \u00b1 0.0354",
                "0.6861 \u00b1 0.0237",
                "0.7651 \u00b1 0.0286"
              ],
              [
                "ANN (Keras 10-3-1)",
                "0.8943 \u00b1 0.0054",
                "0.8436 \u00b1 0.0198",
                "0.6333 \u00b1 0.0102",
                "0.7234 \u00b1 0.0123"
              ],
              [
                "AdaBoost",
                "0.8710 \u00b1 0.0062",
                "0.7526 \u00b1 0.0084",
                "0.6083 \u00b1 0.0280",
                "0.6726 \u00b1 0.0206"
              ],
              [
                "Logistic Regression",
                "0.8664 \u00b1 0.0030",
                "0.7687 \u00b1 0.0104",
                "0.5543 \u00b1 0.0067",
                "0.6441 \u00b1 0.0078"
              ]
            ],
            "codeTitle": "02b_manual_stacking.py",
            "code": "#----- Step 11: Manual Stacking -------\n\n\n#----- Get Base Models -------\n\ndef getUnfitModels():\n\n    models = list()\n\n    models.append(LogisticRegression(\n        fit_intercept=True,\n        solver='liblinear'\n    ))\n\n    models.append(XGBClassifier(random_state=42))\n\n    models.append(AdaBoostClassifier(random_state=42))\n\n    models.append(RandomForestClassifier(\n        n_estimators=100,\n        random_state=42\n    ))\n\n    return models\n\n\n#----- Fit Base Models -------\n\ndef fitBaseModels(X_train, y_train, X_test, models):\n\n    dfPredictions = pd.DataFrame()\n\n    # Fit base models and store their predictions.\n    for i in range(0, len(models)):\n\n        models[i].fit(X_train, y_train)\n\n        predictions = models[i].predict(X_test)\n\n        colName = str(i)\n\n        dfPredictions[colName] = predictions\n\n    return dfPredictions, models\n\n\n#----- Fit Stacked Model -------\n\ndef fitStackedModel(X, y):\n\n    model = LogisticRegression()\n\n    model.fit(X, y)\n\n    return model\n\n\n#----- Define Stacking Combinations -------\n\n# 0 = Logistic Regression\n# 1 = XGBoost\n# 2 = AdaBoost\n# 3 = Random Forest\n# 4 = ANN\n# 5 = H2O AutoML\n\nstackingGroups = {\n    \"Stacking - Top 3\": ['1', '3', '5'],\n    \"Stacking - All 6\": ['0', '1', '2', '3', '4', '5']\n}\n\n\n#----- Stacking Cross Validation -------\n\ndfStackFoldResults = pd.DataFrame()\n\nfoldNumber = 0\n\nfor foldData in preparedFolds:\n\n    foldNumber += 1\n\n    print(\"\\n*** Stacking - Fold\", foldNumber, \"***\")\n\n    # Use Group 2 selected features.\n    foldFeatures = foldData['Group 2']\n\n    X_fold_train = foldData['X_train'][foldFeatures]\n    X_fold_test = foldData['X_test'][foldFeatures]\n\n    y_fold_train = foldData['y_train']\n    y_fold_test = foldData['y_test']\n\n    print(\"Number of Features:\", len(foldFeatures))\n\n\n    #----- Split Training and Validation Data -------\n\n    # Use 70% of the fold training data for base models.\n    # Use 30% of the fold training data for the meta model.\n\n    X_base_train, X_val, y_base_train, y_val = train_test_split(\n        X_fold_train,\n        y_fold_train,\n        test_size=0.3,\n        random_state=42\n    )\n\n\n    #----- Get Base Models -------\n\n    unfitModels = getUnfitModels()\n\n\n    #----- Fit Base Models -------\n\n    # Train Logistic Regression, XGBoost,\n    # AdaBoost and Random Forest.\n\n    dfPredictions, models = fitBaseModels(\n        X_base_train,\n        y_base_train,\n        X_val,\n        unfitModels\n    )\n\n\n    #----- Generate Outer Validation Predictions -------\n\n    dfValidationPredictions = pd.DataFrame()\n\n    for i in range(0, len(models)):\n\n        predictions = models[i].predict(X_fold_test)\n\n        colName = str(i)\n\n        dfValidationPredictions[colName] = predictions\n\n\n    #----- Combine Prediction Data -------\n\n    # Combine the meta training and outer validation features\n    # to avoid training ANN and H2O twice.\n\n    X_predict = pd.concat(\n        [X_val, X_fold_test],\n        ignore_index=True\n    )\n\n    valSize = len(X_val)\n\n\n    #----- ANN -------\n\n    # Reuse the ANN function from Step 10.\n\n    annPredictions = trainANN(\n        X_base_train,\n        y_base_train,\n        X_predict\n    )\n\n    # Separate the meta training and validation predictions.\n    dfPredictions['4'] = annPredictions[:valSize]\n\n    dfValidationPredictions['4'] = annPredictions[valSize:]\n\n\n    #----- H2O AutoML -------\n\n    # Reuse the H2O AutoML function from Step 10.\n\n    h2oPredictions = trainH2O(\n        X_base_train,\n        y_base_train,\n        X_predict\n    )\n\n    # Separate the meta training and validation predictions.\n    dfPredictions['5'] = h2oPredictions[:valSize]\n\n    dfValidationPredictions['5'] = h2oPredictions[valSize:]\n\n\n    #----- Fit and Evaluate Stacked Models -------\n\n    for modelName in stackingGroups:\n\n        stackingFeatures = stackingGroups[modelName]\n\n        # Select predictions from the required base models.\n        X_stack_train = dfPredictions[stackingFeatures]\n\n        X_stack_test = dfValidationPredictions[stackingFeatures]\n\n        # Train the Logistic Regression meta model.\n        stackedModel = fitStackedModel(\n            X_stack_train,\n            y_val\n        )\n\n        # Make final stacked predictions.\n        stackedPredictions = stackedModel.predict(\n            X_stack_test\n        )\n\n        # Calculate evaluation metrics.\n        accuracy = metrics.accuracy_score(\n            y_fold_test, stackedPredictions\n        )\n\n        precision = metrics.precision_score(\n            y_fold_test, stackedPredictions\n        )\n\n        recall = metrics.recall_score(\n            y_fold_test, stackedPredictions\n        )\n\n        f1 = metrics.f1_score(\n            y_fold_test, stackedPredictions\n        )\n\n        # Store the results for each fold.\n        newRow = {\n            \"Model\": modelName,\n            \"Fold\": foldNumber,\n            \"Accuracy\": accuracy,\n            \"Precision\": precision,\n            \"Recall\": recall,\n            \"F1\": f1\n        }\n\n        dfStackFoldResults = pd.concat(\n            [dfStackFoldResults, pd.DataFrame([newRow])],\n            ignore_index=True\n        )\n\n        print(\"\\n\", modelName)\n\n        print(\"Accuracy:\", accuracy)\n        print(\"Precision:\", precision)\n        print(\"Recall:\", recall)\n        print(\"F1:\", f1)\n\n\n#----- Calculate Stacking Mean and Standard Deviation -------\n\ndfStackingResults = pd.DataFrame()\n\nfor modelName in stackingGroups:\n\n    dfResults = dfStackFoldResults[\n        dfStackFoldResults['Model'] == modelName\n    ]\n\n    print(\"\\n***\", modelName, \"Results ***\")\n\n    print(\"Average Accuracy:\", np.mean(dfResults['Accuracy']))\n    print(\"Accuracy SD:\", np.std(dfResults['Accuracy']))\n\n    print(\"Average Precision:\", np.mean(dfResults['Precision']))\n    print(\"Precision SD:\", np.std(dfResults['Precision']))\n\n    print(\"Average Recall:\", np.mean(dfResults['Recall']))\n    print(\"Recall SD:\", np.std(dfResults['Recall']))\n\n    print(\"Average F1:\", np.mean(dfResults['F1']))\n    print(\"F1 SD:\", np.std(dfResults['F1']))\n\n    # Store the mean and standard deviation.\n    newRow = {\n        \"Model\": modelName,\n\n        \"Accuracy Mean\": np.mean(dfResults['Accuracy']),\n        \"Accuracy SD\": np.std(dfResults['Accuracy']),\n\n        \"Precision Mean\": np.mean(dfResults['Precision']),\n        \"Precision SD\": np.std(dfResults['Precision']),\n\n        \"Recall Mean\": np.mean(dfResults['Recall']),\n        \"Recall SD\": np.std(dfResults['Recall']),\n\n        \"F1 Mean\": np.mean(dfResults['F1']),\n        \"F1 SD\": np.std(dfResults['F1'])\n    }\n\n    dfStackingResults = pd.concat(\n        [dfStackingResults, pd.DataFrame([newRow])],\n        ignore_index=True\n    )\n\n\n#----- Stacking Model Comparison -------\n\ndfStackingResults = dfStackingResults.sort_values(\n    by=['F1 Mean'],\n    ascending=False\n)\n\nprint(\"\\n*** Stacking Model Comparison ***\")\n\nprint(dfStackingResults)\n\n\n#----- Overall Model Comparison -------\n\ndfFinalResults = pd.concat(\n    [dfModelResults, dfStackingResults],\n    ignore_index=True\n)\n\ndfFinalResults = dfFinalResults.sort_values(\n    by=['F1 Mean'],\n    ascending=False\n)\n\nprint(\"\\n*** Overall Model Comparison ***\")\n\nprint(dfFinalResults)"
          }
        ]
      },
      {
        "label": "03. Final Test Results",
        "note": "Trained the winning Stacking \u2013 All 6 ensemble on the full 29,316-record training set (20,521 base / 8,795 meta) with the 15 Group 2 features and evaluated once on the independent 3,258-record holdout test set.",
        "tables": [
          {
            "title": "Independent Holdout Test Performance (n = 3,258)",
            "headers": [
              "Accuracy",
              "Precision",
              "Recall",
              "F1 Score",
              "ROC AUC"
            ],
            "rows": [
              {
                "cells": [
                  "91.50% (0.9150)",
                  "89.87% (0.8987)",
                  "68.73% (0.6873)",
                  "0.7789",
                  "0.8670"
                ],
                "cls": "row-win"
              }
            ],
            "codeTitle": "03a_final_model_test.py",
            "code": "#----- Step 12: Final Model Training and Testing -------\n\nimport matplotlib.pyplot as plt\nfrom sklearn.metrics import roc_curve, roc_auc_score\n\n\n#----- Prepare Final Selected Features -------\n\n# Use the final Group 2 features selected in Step 9.\n\nX_final_train = X_train_prepared[selectedFeatures]\nX_final_test = X_test_prepared[selectedFeatures]\n\ny_final_train = y_train\ny_final_test = y_test\n\nprint(\"\\n*** Final Model Data ***\")\n\nprint(\"Selected Features:\", selectedFeatures)\nprint(\"Number of Features:\", len(selectedFeatures))\n\nprint(\"Training Data:\", X_final_train.shape)\nprint(\"Testing Data:\", X_final_test.shape)\n\n\n#----- Split Base and Meta Training Data -------\n\n# Use 70% of the training data for base models.\n# Use 30% of the training data for the meta model.\n\nX_base_train, X_val, y_base_train, y_val = train_test_split(\n    X_final_train,\n    y_final_train,\n    test_size=0.3,\n    random_state=42\n)\n\nprint(\"Base Training Data:\", X_base_train.shape)\nprint(\"Meta Training Data:\", X_val.shape)\n\n\n#----- Get Base Models -------\n\nunfitModels = getUnfitModels()\n\n\n#----- Fit Base Models -------\n\n# Train Logistic Regression, XGBoost,\n# AdaBoost and Random Forest.\n\ndfPredictions, models = fitBaseModels(\n    X_base_train,\n    y_base_train,\n    X_val,\n    unfitModels\n)\n\n\n#----- Generate Test Predictions -------\n\ndfTestPredictions = pd.DataFrame()\n\nfor i in range(0, len(models)):\n\n    predictions = models[i].predict(X_final_test)\n\n    colName = str(i)\n\n    dfTestPredictions[colName] = predictions\n\n\n#----- Combine Prediction Data -------\n\n# Combine the meta training and testing features\n# to avoid training ANN and H2O twice.\n\nX_predict = pd.concat(\n    [X_val, X_final_test],\n    ignore_index=True\n)\n\nvalSize = len(X_val)\n\n\n#----- ANN -------\n\nannPredictions = trainANN(\n    X_base_train,\n    y_base_train,\n    X_predict\n)\n\ndfPredictions['4'] = annPredictions[:valSize]\n\ndfTestPredictions['4'] = annPredictions[valSize:]\n\n\n#----- H2O AutoML -------\n\nh2oPredictions = trainH2O(\n    X_base_train,\n    y_base_train,\n    X_predict\n)\n\ndfPredictions['5'] = h2oPredictions[:valSize]\n\ndfTestPredictions['5'] = h2oPredictions[valSize:]\n\n\n#----- Fit Final Stacked Model -------\n\n# Use the predictions from all six base models\n# to train the Logistic Regression meta model.\n\nstackedModel = fitStackedModel(\n    dfPredictions,\n    y_val\n)\n\n\n#----- Final Predictions -------\n\nstackedPredictions = stackedModel.predict(\n    dfTestPredictions\n)\n\n# Generate predicted probabilities for ROC analysis.\n\nstackedProbabilities = stackedModel.predict_proba(\n    dfTestPredictions\n)\n\n\n#----- Final Model Evaluation -------\n\naccuracy = metrics.accuracy_score(\n    y_final_test, stackedPredictions\n)\n\nprecision = metrics.precision_score(\n    y_final_test, stackedPredictions\n)\n\nrecall = metrics.recall_score(\n    y_final_test, stackedPredictions\n)\n\nf1 = metrics.f1_score(\n    y_final_test, stackedPredictions\n)\n\nauc = roc_auc_score(\n    y_final_test, stackedProbabilities[:, 1]\n)\n\nprint(\"\\n*** Final Model: Stacking - All 6 ***\")\n\nprint(\"Accuracy:\", accuracy)\nprint(\"Precision:\", precision)\nprint(\"Recall:\", recall)\nprint(\"F1:\", f1)\nprint(\"ROC AUC:\", auc)"
          },
          {
            "title": "Confusion Matrix & ROC Evaluation (Holdout Test Set)",
            "headers": [
              "Actual \\ Predicted",
              "No Default (0)",
              "Default (1)",
              "Support"
            ],
            "rows": [
              [
                "No Default (0)",
                "2,493 (TN)",
                "55 (FP)",
                "2,548"
              ],
              {
                "cells": [
                  "Default (1)",
                  "222 (FN)",
                  "488 (TP)",
                  "710"
                ],
                "cls": "row-win"
              }
            ],
            "codeTitle": "03b_confusion_matrix_roc.py",
            "code": "#----- Confusion Matrix -------\n\ncm = pd.crosstab(\n    y_final_test.reset_index(drop=True),\n    stackedPredictions,\n    rownames=['Actual'],\n    colnames=['Predicted']\n)\n\nprint(\"\\n*** Confusion Matrix ***\")\n\nprint(cm)\n\n\n#----- Classification Report -------\n\nprint(\"\\n*** Classification Report ***\")\n\nprint(metrics.classification_report(\n    y_final_test,\n    stackedPredictions\n))\n\n\n#----- ROC Curve -------\n\n# Calculate the false positive and true positive rates.\n\nlr_fpr, lr_tpr, _ = roc_curve(\n    y_final_test,\n    stackedProbabilities[:, 1]\n)\n\nplt.plot(\n    lr_fpr,\n    lr_tpr,\n    marker='.',\n    label='Stacking - All 6 (AUC = %.3f)' % auc\n)\n\nplt.plot(\n    [0, 1],\n    [0, 1],\n    '--',\n    label='No Skill'\n)\n\nplt.xlabel('False Positive Rate')\nplt.ylabel('True Positive Rate')\n\nplt.title('ROC Curve - Final Credit Risk Model')\n\nplt.legend()\nplt.show()"
          }
        ]
      }
    ],
    "link": "https://www.kaggle.com/datasets/laotse/credit-risk-dataset",
    "linkText": "Dataset on Kaggle \u2197"
  },
  {
    "title": "DataWorld Canada",
    "category": "datagame",
    "alsoIn": ["python"],
    "summary": "Explore the cost of living in a 3D city built on real Canadian data.",
    "desc": "I used Python and SQL to turn Canadian public data into a walkable city, from the port to the supermarket.",
    "tags": [
      "Python",
      "SQL",
      "Machine Learning",
      "Three.js"
    ],
    "youtube": "https://www.youtube.com/embed/JL_8yGlC3Kw",
    "link": "https://sglpoint.github.io/DataWorld/",
    "linkText": "Play DataWorld Canada \u2197",
    "demo": true,
    "highlights": [
      "Would a raise cover higher rent? Compare a year of take-home pay, rent and moving costs.",
      "In a simulation where U.S. orders fall by 20%, Canadian energy exporters have the most revenue at risk.",
      "I compared 11 models and tested the winner on 14,939 Toronto bus reports. On the 935 Express, it was 82% accurate but missed 23 of 30 long delays."
    ]
  },
  {
    "title": "Adventure Works Retail Analytics Dashboard",
    "summary": "Compare sales, profits and product returns by region and over time.",
    "category": "powerbi",
    "desc": "A 5-page interactive executive dashboard built with UX/UI and Guided Analytics principles to track sales, profit, product returns, time trends and geographic performance.",
    "tags": [
      "Power BI",
      "DAX",
      "UX/UI",
      "Sankey",
      "Drill-through",
      "Bookmarks"
    ],
    "embed": "",
    "youtube": "https://www.youtube.com/embed/v8rt118LoW4",
    "highlights": [
      "Guided flow: Executive Overview \u2192 Category Intelligence \u2192 Product & Returns \u2192 Time Machine & Flows \u2192 Geographic Analysis",
      "Advanced visuals: Sankey sales flow, sunburst, treemap, radar charts, waterfall and shape map",
      "Drill-through, bookmarks and time-playback interactions for self-service exploration",
      "Built for executives and sales/product managers to prioritize products and markets"
    ]
  },
  {
    "title": "BC International Trade & FX Data Lakehouse",
    "summary": "Track B.C.\u2019s reliance on U.S. trade and explore other markets with 2017\u20132026 data.",
    "category": "databricks",
    "flag": "CHARTS & ETL CODE",
    "desc": "End-to-end Databricks Medallion Architecture (Bronze \u2192 Silver \u2192 Gold) combining Bank of Canada daily FX rates and Statistics Canada trade data (2017\u20132026) to quantify U.S. market dependence and identify non-U.S. trade opportunities for BC businesses.",
    "tags": [
      "Databricks",
      "Delta Lake",
      "Medallion Architecture",
      "Unity Catalog",
      "AI/BI Dashboard",
      "ETL"
    ],
    "highlights": [
      "Business case: built for BC Chamber of Commerce analysts & leadership to evaluate U.S. tariff exposure and market diversification",
      "11 Unity Catalog tables across 3 layers: 2 Bronze raw tables \u2192 3 Silver cleaned tables \u2192 6 Gold analytics tables",
      "Market dependence findings: BC relies on the U.S. for 52.76% of exports (Energy 30.05%, Forestry 25.51%) and 35.10% of imports",
      "FX opportunity scoring: ranks 20+ non-U.S. partners by 2017\u20132026 historical exchange rate percentile (>80% export tailwind, <50% import tailwind)"
    ],
    "sections": [
      {
        "label": "01. FX Trends & U.S. Dependence",
        "note": "Databricks AI/BI Dashboard built on 6 Gold Delta tables (2017\u20132026) for the BC Chamber of Commerce to monitor FX shifts and measure BC's trade exposure to the United States. Click any chart to enlarge.",
        "visuals": [
          {
            "title": "Exchange Rate Trends (2017\u20132026)",
            "layout": "two-col",
            "images": [
              {
                "src": "images/dbx-fx-cny.png",
                "caption": "Monthly FX Trend \u2014 Chinese Renminbi (CAD)"
              },
              {
                "src": "images/dbx-fx-eur.png",
                "caption": "Monthly FX Trend \u2014 European Euro (CAD)"
              }
            ],
            "analysis": "Tracks monthly average foreign exchange rates against CAD from 2017 to 2026 with a dynamic Currency filter. Helps analysts and BC businesses spot sustained currency shifts that directly affect import purchasing costs and export competitiveness."
          },
          {
            "title": "U.S. Export Market Dependence",
            "layout": "two-col",
            "images": [
              {
                "src": "images/dbx-us-export-dep.png",
                "caption": "U.S. vs. Non-U.S. Export Share (52.76% vs. 47.24%)"
              },
              {
                "src": "images/dbx-us-export-comm.png",
                "caption": "U.S. Exports by Commodity Share"
              }
            ],
            "analysis": "Over half of BC's exports (52.76%) go to the United States, led by Energy products [C12] (30.05%) and Forestry & building materials (25.51%), followed by Metal ores (9.08%) and Consumer goods (7.82%). Pinpoints the priority sectors most exposed to U.S. tariffs."
          },
          {
            "title": "U.S. Import Market Dependence",
            "layout": "two-col",
            "images": [
              {
                "src": "images/dbx-us-import-dep.png",
                "caption": "U.S. vs. Non-U.S. Import Share (35.10% vs. 64.90%)"
              },
              {
                "src": "images/dbx-us-import-comm.png",
                "caption": "U.S. Imports by Commodity Share"
              }
            ],
            "analysis": "BC sources 35.10% of imports from the U.S., concentrated in Consumer goods [C22] (27.77%), Industrial machinery (13.41%), Electronic/electrical equipment (11.51%), and Motor vehicles & parts [C19] (9.79%). Highlights product categories where alternative suppliers could lower cost and supply risk."
          }
        ]
      },
      {
        "label": "02. Non-U.S. Markets & FX Opportunities",
        "note": "Deep dive into 9 major non-U.S. trading partners (August 2026 snapshot) plus 2017\u20132026 historical exchange rate positioning across 20+ markets. Click any chart to enlarge.",
        "visuals": [
          {
            "title": "Non-U.S. Exports by Commodity (Stacked Bar \u00b7 CAD)",
            "layout": "full",
            "images": [
              {
                "src": "images/dbx-nonus-exports.png",
                "caption": "Non-U.S. Exports by Commodity & Partner (Aug 2026 \u00b7 9 Major Partners)"
              }
            ],
            "analysis": "Compares actual CAD export values by commodity and partner to show where BC's largest non-U.S. export revenue comes from: Energy products [C12] are led by South Korea ($231.6M), Japan ($210.3M), China ($158.9M), Netherlands ($75.0M), and India ($65.2M); Metal ores [C13] by China ($391.1M) and Japan ($114.3M); Forestry [C16] by China ($185.2M)."
          },
          {
            "title": "Non-U.S. Imports by Commodity (100% Stacked Bar)",
            "layout": "full",
            "images": [
              {
                "src": "images/dbx-nonus-imports.png",
                "caption": "Non-U.S. Import Share by Commodity & Partner (Aug 2026 \u00b7 9 Major Partners)"
              }
            ],
            "analysis": "Highlights supplier concentration across key non-U.S. partners so businesses and policy makers can spot single-country reliance: South Korea accounts for 99.23% of non-U.S. energy imports; Mexico supplies 97.09% of metal ores and 59.29% of electronics; China leads forestry (79.99%), chemicals/plastics (79.28%), and consumer goods (75.68%); Japan supplies 67.95% of motor vehicles."
          },
          {
            "title": "Non-U.S. Trade Opportunities \u2014 Historical FX Rate Position",
            "layout": "full",
            "images": [
              {
                "src": "images/dbx-trade-opps.png",
                "caption": "Historical Exchange Rate Position (%) by Trading Partner (Aug 2026 \u00b7 2017\u20132026 Range)"
              }
            ],
            "analysis": "Scores each partner's monthly FX rate inside its 2017\u20132026 min\u2013max range using 80% and 50% benchmarks. Above 80% \u2014 Mexico (100%), UK (98.6%), Peru (96.7%), Eurozone (94.7%), Switzerland (90.9%), Singapore (88.0%) \u2014 signals a stronger foreign currency favoring BC exporters. Below 50% \u2014 Taiwan (44.9%), South Korea (25.4%), Brazil (22.6%), India (2.8%), Japan (2.3%), T\u00fcrkiye (0.1%), Indonesia (0.0%) \u2014 signals a weaker foreign currency favoring BC importers (to be weighed alongside tariffs, shipping, and demand)."
          }
        ]
      },
      {
        "label": "03. ETL Pipeline & Code",
        "note": "3-layer Medallion ETL built in Databricks (PySpark + Spark SQL + Unity Catalog). Raw Bank of Canada FX and Statistics Canada trade CSVs land in Bronze with ingestion timestamps, are cleaned & standardized for BC (2017\u20132026) in Silver without double-counting official totals, and are joined/aggregated into 6 BI-ready Gold tables.",
        "tables": [
          {
            "title": "Medallion ETL Overview (Bronze \u2192 Silver \u2192 Gold)",
            "wrap": true,
            "headers": [
              "Layer",
              "Unity Catalog Tables",
              "ETL Role"
            ],
            "rows": [
              [
                "Bronze",
                "bc_bronze.exchange_rates_bronze, trade_bronze",
                "Ingest raw CSVs from Bank of Canada & Statistics Canada with ingestion_timestamp"
              ],
              {
                "cells": [
                  "Silver",
                  "bc_silver.exchange_rates_daily, bc_exports, bc_imports",
                  "Filter 2017\u20132026 BC records, remove invalid rows/indexes, convert CAD units, isolate official totals"
                ],
                "cls": "row-win"
              },
              {
                "cells": [
                  "Gold",
                  "bc_gold.exchange_rate_trends, us_export_dependence, us_import_dependence, non_us_exports_by_commodity, non_us_imports_by_commodity, non_us_trade_opportunities",
                  "Aggregate monthly FX, compute U.S. vs. Non-U.S. share from official totals, join FX ranges & rank opportunities"
                ],
                "cls": "row-win"
              }
            ]
          }
        ],
        "codes": [
          {
            "note": "Bronze Layer: Load raw Bank of Canada FX & Statistics Canada trade CSVs into Unity Catalog Delta tables with an ingestion timestamp.",
            "codeTitle": "bc_bronze.py",
            "code": "-- 1. Create Bronze schema & ingest raw CSVs with ingestion_timestamp\nCREATE SCHEMA IF NOT EXISTS workspace.bc_bronze;\n\nfrom pyspark.sql import functions as F\n\n# Load the daily exchange rate dataset.\nfx_df = spark.read.csv(\n    \"/Volumes/workspace/projectdata/project/33100036.csv\",\n    header=True, inferSchema=True\n)\n\n### Add Exchange Rate Ingestion Timestamp\n\nfrom pyspark.sql import functions as F\n\nfx_bronze_df = fx_df.withColumn(\"ingestion_timestamp\", F.current_timestamp())\n\n### Create Exchange Rate Bronze Table\n\nfx_bronze_df.write.mode(\"overwrite\") .option(\"delta.columnMapping.mode\", \"name\") \\\n    .saveAsTable(\"workspace.bc_bronze.exchange_rates_bronze\")\n\n# Load the import and export dataset.\ntrade_df = spark.read.csv(\n    \"/Volumes/workspace/projectdata/project/12100175.csv\",\n    header=True,\n    inferSchema=True\n)\n\n### Add Trade Ingestion Timestamp\n\ntrade_bronze_df = trade_df.withColumn(\"ingestion_timestamp\", F.current_timestamp())\n\n### Create Trade Bronze Table\n\ntrade_bronze_df.write.mode(\"overwrite\").option(\"delta.columnMapping.mode\", \"name\") \\\n    .saveAsTable(\"workspace.bc_bronze.trade_bronze\")"
          },
          {
            "note": "Silver Layer: Filter 2017\u20132026 BC records, drop FX indexes, scale CAD values (* 1000), and retain official 'All countries' totals without double-counting.",
            "codeTitle": "bc_silver.py",
            "code": "# 2. Clean FX & BC Trade (2017-2026) while preserving official totals\nCREATE SCHEMA IF NOT EXISTS workspace.bc_silver\n\n### Load Daily Exchange Rate Data\n\nfrom pyspark.sql import functions as F\n\nfx_df = spark.table(\"workspace.bc_bronze.exchange_rates_bronze\")\n\n### Clean Daily Exchange Rate Data\n\n# Clean the daily exchange rate data, remove the exchange rate index.\nfx_silver_df = fx_df.filter(\n    (F.year(\"REF_DATE\").between(2017, 2026)) &\n    (F.col(\"UOM\") == \"Dollars\") &\n    (F.col(\"VALUE\") > 0)\n)\n\n# Keep only the required columns.\nfx_silver_df = fx_silver_df.select(\n    F.col(\"REF_DATE\").alias(\"date\"),\n    # Remove \", daily average\" from currency names.\n    F.regexp_replace(\n        F.col(\"Type of currency\"), \", daily average\", \"\"\n    ).alias(\"currency\"),\n    F.col(\"VALUE\").alias(\"exchange_rate\")\n)\n\n### Create Daily Exchange Rate Silver Table\n\nfx_silver_df.write.mode(\"overwrite\").saveAsTable(\"workspace.bc_silver.exchange_rates_daily\")\n\nfrom pyspark.sql import functions as F\n\n# Keep BC domestic exports from 2017 to 2026.\nexport_df = trade_df.filter(\n    (F.col(\"GEO\") == \"British Columbia\") &\n    (F.col(\"Trade\") == \"Domestic export\") &\n    (F.year(\"REF_DATE\").between(2017, 2026)) &\n    (F.col(\"VALUE\").isNotNull())\n)\n\n# Select and standardize the required columns.\nexport_silver_df = export_df.select(\n    F.trunc(\"REF_DATE\", \"month\").alias(\"month\"),\n    F.col(\"Principal trading partners\").alias(\"trading_partner\"),\n    F.col(\"North American Product Classification System (NAPCS)\").alias(\"commodity\"),\n    (F.col(\"VALUE\").cast(\"long\") * 1000).alias(\"export_value_cad\")\n)\n\n# Notice that here we keep \"All countries\" and \"Total of all merchandise\"\n# because we need their official totals for Gold calculations.\n# To avoid double counting, we will not sum these totals with detailed records.\n\n### Create BC Export Silver Table\n\nexport_silver_df.write.mode(\"overwrite\").saveAsTable(\"workspace.bc_silver.bc_exports\")\n\n# Keep BC imports from 2017 to 2026.\nimport_df = trade_df.filter(\n    (F.col(\"GEO\") == \"British Columbia\") &\n    (F.col(\"Trade\") == \"Import\") &\n    (F.year(\"REF_DATE\").between(2017, 2026)) &\n    (F.col(\"VALUE\").isNotNull())\n)\n\n# Select and standardize the required columns.\nimport_silver_df = import_df.select(\n    F.trunc(\"REF_DATE\", \"month\").alias(\"month\"),\n    F.col(\"Principal trading partners\").alias(\"trading_partner\"),\n    F.col(\"North American Product Classification System (NAPCS)\").alias(\"commodity\"),\n    (F.col(\"VALUE\").cast(\"long\") * 1000).alias(\"import_value_cad\")\n)\n\n# Similar logic as BC Export Data: keep official totals for Gold calculations.\n\n### Create BC Import Silver Table\n\nimport_silver_df.write.mode(\"overwrite\").saveAsTable(\"workspace.bc_silver.bc_imports\")"
          },
          {
            "note": "Gold Layer: Key PySpark & Spark SQL transformations \u2014 monthly FX averages, U.S. vs. Non-U.S. dependence views, and historical FX percentile scoring.",
            "codeTitle": "bc_gold.py (excerpts)",
            "code": "# 3. Gold Aggregations: Monthly FX, U.S. Dependence & Opportunity Scoring\nfrom pyspark.sql import functions as F\n\nfx_df = spark.table(\"workspace.bc_silver.exchange_rates_daily\")\n\n### Calculate Monthly Average Exchange Rates\n\n# Calculate monthly average exchange rates for each currency.\nfx_monthly_df = fx_df.withColumn(\n    \"Month\", F.trunc(\"date\", \"month\")\n).groupBy(\"Month\", \"currency\").agg(\n    F.avg(\"exchange_rate\").alias(\"MonthlyAverageRate\")\n).withColumnRenamed(\"currency\", \"Currency\")\n\n### Create Exchange Rate Trends Gold Table\n\nfx_monthly_df.write.mode(\"overwrite\").saveAsTable(\"workspace.bc_gold.exchange_rate_trends\")\n\nCREATE OR REPLACE TEMP VIEW us_export_data AS\n\nSELECT\n    month AS Month,\n    commodity AS Commodity,\n    -- MAX retrieves the export value for the matching trading partner.\n    -- COALESCE replaces NULL with 0 if no U.S. record is found.\n    COALESCE(MAX(CASE WHEN trading_partner = 'United States'\n        THEN export_value_cad END), 0) AS USExportsCAD,\n\n    -- MAX retrieves the official total instead of summing detailed records.\n    MAX(CASE WHEN trading_partner = 'All countries'\n        THEN export_value_cad END) AS TotalExportsCAD\n\nFROM workspace.bc_silver.bc_exports\n\nWHERE trading_partner IN ('United States', 'All countries')\n    AND commodity != 'Total of all merchandise'\n\nGROUP BY month, commodity\n\n### Calculate U.S. and Non-U.S. Export Values\n\nCREATE OR REPLACE TEMP VIEW us_export_values AS\n\n-- Get U.S. export values.\nSELECT\n    Month,\n    Commodity,\n    'U.S.' AS Market,\n    USExportsCAD AS ExportValueCAD\n\nFROM us_export_data\nWHERE TotalExportsCAD IS NOT NULL\n\nUNION ALL\n\n-- Calculate non-U.S. export values.\nSELECT\n    Month,\n    Commodity,\n    'Non-U.S.' AS Market,\n    TotalExportsCAD - USExportsCAD AS ExportValueCAD\n\nFROM us_export_data\nWHERE TotalExportsCAD IS NOT NULL\n\n# Filter non-U.S. exports and calculate total export values.\nnon_us_exports_df = export_df.where(\n    \"trading_partner NOT IN ('United States', 'All countries', 'Other countries')\"\n).where(\n    \"commodity != 'Total of all merchandise'\"\n).groupBy(\n    \"month\", \"trading_partner\", \"commodity\"\n).agg(\n    F.sum(\"export_value_cad\").alias(\"ExportValueCAD\")\n)\n\n# Select and rename the required columns.\nnon_us_exports_df = non_us_exports_df.select(\n    F.col(\"month\").alias(\"Month\"),\n    F.col(\"trading_partner\").alias(\"TradingPartner\"),\n    F.col(\"commodity\").alias(\"Commodity\"),\n    \"ExportValueCAD\"\n)\n\n### Create Non-U.S. Exports by Commodity Gold Table\n\nnon_us_exports_df.write.mode(\"overwrite\").saveAsTable(\"workspace.bc_gold.non_us_exports_by_commodity\")\n\n### Calculate Historical Exchange Rate Ranges\n\nCREATE OR REPLACE TEMP VIEW fx_rate_range AS\n\nSELECT\n    Currency,\n    MIN(MonthlyAverageRate) AS HistoricalLowRate,\n    MAX(MonthlyAverageRate) AS HistoricalHighRate\n\nFROM workspace.bc_gold.exchange_rate_trends\n\nGROUP BY Currency\n\n### Join Non-U.S. Trade Data with Exchange Rates\n\nCREATE OR REPLACE TEMP VIEW non_us_opportunity_data AS\n\nSELECT\n    COALESCE(e.Month, i.Month) AS Month,\n    COALESCE(e.TradingPartner, i.TradingPartner) AS TradingPartner,\n    COALESCE(e.Commodity, i.Commodity) AS Commodity,\n    m.Currency,\n    e.ExportValueCAD,\n    i.ImportValueCAD,\n    f.MonthlyAverageRate,\n    r.HistoricalLowRate,\n    r.HistoricalHighRate\n\nFROM workspace.bc_gold.non_us_exports_by_commodity e\n\n-- Keep both export-only and import-only records.\nFULL OUTER JOIN workspace.bc_gold.non_us_imports_by_commodity i\n    ON e.Month = i.Month\n    AND e.TradingPartner = i.TradingPartner\n    AND e.Commodity = i.Commodity\n\n-- Match each trading partner with its currency.\nJOIN partner_currency m\n    ON COALESCE(e.TradingPartner, i.TradingPartner) = m.TradingPartner\n\n-- Match trade data with monthly exchange rates.\nJOIN workspace.bc_gold.exchange_rate_trends f\n    ON COALESCE(e.Month, i.Month) = f.Month\n    AND m.Currency = f.Currency\n\nJOIN fx_rate_range r\n    ON m.Currency = r.Currency\n\n### Identify Potential Non-U.S. Trade Opportunities\n\nfrom pyspark.sql import functions as F\n\n# Load the combined trade and exchange rate data.\nopportunity_df = spark.table(\"non_us_opportunity_data\")\n\n# Calculate the exchange rate position within its historical range.\nopportunity_df = opportunity_df.where(\n    \"HistoricalHighRate > HistoricalLowRate\"\n).withColumn(\n    \"HistoricalRatePositionPct\",\n    F.round(\n        (F.col(\"MonthlyAverageRate\") - F.col(\"HistoricalLowRate\")) /\n        (F.col(\"HistoricalHighRate\") - F.col(\"HistoricalLowRate\")) * 100,\n        1\n    )\n)\n\n# Round exchange rates to 4 decimal places.\nopportunity_df = opportunity_df.withColumn(\n    \"MonthlyAverageRate\", F.round(\"MonthlyAverageRate\", 4)\n).withColumn(\n    \"HistoricalLowRate\", F.round(\"HistoricalLowRate\", 4)\n).withColumn(\n    \"HistoricalHighRate\", F.round(\"HistoricalHighRate\", 4)\n)\n\n# Select the required columns.\nopportunity_df = opportunity_df.select(\n    \"Month\",\n    \"TradingPartner\",\n    \"Commodity\",\n    \"Currency\",\n    \"ExportValueCAD\",\n    \"ImportValueCAD\",\n    \"MonthlyAverageRate\",\n    \"HistoricalLowRate\",\n    \"HistoricalHighRate\",\n    \"HistoricalRatePositionPct\"\n)\n\n### Create Non-U.S. Trade Opportunities Gold Table\n\nopportunity_df.write.mode(\"overwrite\").saveAsTable(\"workspace.bc_gold.non_us_trade_opportunities\")"
          }
        ]
      }
    ]
  },
  {
    "title": "Credit Risk Analytics Dashboard",
    "summary": "Explore default patterns and data quality across 32,581 loans in Power BI.",
    "category": "powerbi",
    "desc": "A 7-page interactive Power BI report exploring 32,581 loans to understand what drives default \u2014 from portfolio overview and risk factors to data quality checks and model feature evaluation.",
    "tags": [
      "Power BI",
      "DAX",
      "Data Quality",
      "Guided Navigation"
    ],
    "embed": "",
    "youtube": "https://www.youtube.com/embed/nIWIKQhijp8",
    "highlights": [
      "KPIs: 32,581 loans \u00b7 7,108 defaults \u00b7 21.82% default rate \u00b7 $9,589 avg loan",
      "Risk-factor analysis: renters default at 31.6% vs. 7.5% for homeowners; prior defaulters at 37.8%",
      "Data-quality page flags 4,011 missing values and invalid records before modeling",
      "Pearson correlation heatmap and model performance-vs-stability chart feed the ML pipeline"
    ]
  },
  {
    "title": "Zodiac Sea",
    "category": "gaming",
    "summary": "Explore twelve zodiac palaces by the sea and challenge AI opponents in mini-games.",
    "desc": "What would the zodiac signs look like as homes? I used AI to help me build a 3D browser game with twelve island palaces, each with its own rooms and games to discover.",
    "tags": [
      "AI",
      "Three.js",
      "WebGL 2",
      "JavaScript",
      "Game Design"
    ],
    "youtube": "https://www.youtube.com/embed/fdpGnFdnVpI",
    "link": "https://sglpoint.github.io/Zodiac-Sea/",
    "linkText": "Game Link \u2197",
    "highlights": [
      "Play eight-ball in Cancer or Gomoku in Capricorn against AI opponents at different skill levels.",
      "Ride the waterslide in Aquarius or sit down at the piano in Leo.",
      "Switch to night to see each constellation above its palace.",
      "Explore in English or Chinese with a keyboard and mouse or touch controls."
    ]
  },
  {
    "title": "The Elegance of Jade \u2014 AI Luxury Jewelry Commercial",
    "summary": "A jewelry commercial that uses light and movement to reveal the translucence of jade.",
    "category": "aivideo",
    "desc": "An AI-produced luxury jewelry commercial showcasing the poise, translucence, and cultural elegance of jade through cinematic pacing and lighting.",
    "tags": [
      "AI Video",
      "Luxury Commercial",
      "Visual Storytelling",
      "Editing"
    ],
    "youtube": "https://www.youtube.com/embed/NojV45YpQNI",
    "highlights": [
      "Concept & art direction: crafted a luxury brand narrative centered on Eastern jade aesthetics and refined visual storytelling",
      "End-to-end AI pipeline: generated cohesive visual scenes, controlled camera motion, and synced atmospheric music",
      "Post-production polish: edited shot transitions, rhythm, and color tone to match commercial advertising standards"
    ]
  },
  {
    "title": "Neon Isolation \u2014 A Cyberpunk Tale of Loneliness",
    "summary": "A short film about loneliness in the neon glow of a rain-soaked city.",
    "category": "aivideo",
    "desc": "A cyberpunk short film created with generative AI, contrasting rain-soaked neon cityscapes with themes of urban solitude and human emotion.",
    "tags": [
      "AI Video",
      "Cyberpunk",
      "Short Film",
      "Storytelling"
    ],
    "youtube": "https://www.youtube.com/embed/ZF2GxPBTwrM",
    "highlights": [
      "Narrative world-building: designed a cohesive futuristic metropolis with moody neon lighting and atmospheric depth",
      "Visual continuity: maintained character presence and emotional tone across sequential story beats",
      "Cinematic assembly: combined AI video generation, ambient sound design, and pacing to convey mood visually"
    ]
  },
  {
    "title": "A Piano Dream Above the Clouds",
    "summary": "Piano melodies meet drifting cloudscapes in this surreal vertical short.",
    "category": "aivideo",
    "desc": "A surreal AI-generated visual piece pairing soaring cloudscapes with melodic piano imagery to evoke a calm, dreamlike atmosphere.",
    "tags": [
      "AI Video",
      "Surreal Visuals",
      "Music Visual",
      "Vertical"
    ],
    "youtube": "https://www.youtube.com/embed/K6CVRTRRegU",
    "vertical": true,
    "highlights": [
      "Surreal visual design: blended ethereal sky lighting, floating cloud textures, and musical motifs into a cohesive dreamlike mood",
      "Audio-visual harmony: timed scene transitions and smooth camera motion to flow with the piano melody",
      "Portrait framing: composed vertical 3:4 visuals tailored for mobile and social viewing"
    ]
  },
  {
    "title": "AI Fashion Show",
    "summary": "A short runway film that pairs futuristic couture with cuts timed to the beat.",
    "category": "aivideo",
    "desc": "A high-energy AI-generated runway showcase designed for short-form social media, highlighting couture styling, lighting, and fluid motion.",
    "tags": [
      "AI Video",
      "Fashion Runway",
      "Short-form",
      "Social Media"
    ],
    "youtube": "https://www.youtube.com/embed/2ZS_wzvc7Dk",
    "vertical": true,
    "highlights": [
      "Editorial styling: generated futuristic and haute-couture runway looks under cohesive stage lighting",
      "Motion & rhythm: edited upbeat cuts and runway walk cycles to capture the tempo of a live fashion show",
      "Short-form delivery: tailored vertical framing and visual hooks for YouTube Shorts and social feeds"
    ]
  },
  {
    "title": "Jin Yong\u2019s Wuxia Legends \u2014 Fan-Made Opening",
    "summary": "An animated tribute to 28 characters from all 15 of Jin Yong\u2019s wuxia novels.",
    "category": "aivideo",
    "desc": "A fan-made opening that brings 28 characters from all 15 of Jin Yong\u2019s wuxia novels into one animated tribute.",
    "tags": [
      "AI Animation",
      "Wuxia",
      "Opening Sequence"
    ],
    "youtube": "https://www.youtube.com/embed/VHFrFjgV8Ao"
  }
];

const CATEGORIES = {
  "all": {
    "label": "All",
    "icon": "\u2728"
  },
  "powerbi": {
    "label": "Power BI",
    "icon": "\ud83d\udcca"
  },
  "databricks": {
    "label": "Databricks",
    "icon": "\ud83e\uddf1"
  },
  "python": {
    "label": "Python",
    "icon": "\ud83d\udc0d"
  },
  "aivideo": {
    "label": "AI Video Creation",
    "icon": "\ud83c\udfac"
  },
  "datagame": {
    "label": "Data Game Project",
    "icon": "\ud83c\udf41"
  },
  "gaming": {
    "label": "Game Project",
    "icon": "\ud83c\udfae"
  }
};
