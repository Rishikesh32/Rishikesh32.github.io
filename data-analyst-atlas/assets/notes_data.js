/* Data Analyst Atlas — Comprehensive Chapter-wise Notes & Formulas */
window.ATLAS_NOTES = [
  {
    "id": "statistics",
    "num": 1,
    "title": "Statistics Foundations",
    "mental_model": "Summarize central tendency and spread; quantify uncertainty via probability distributions and hypothesis tests.",
    "formulas": [
      {
        "name": "Population vs. Sample Variance & Standard Deviation",
        "tex": "\\sigma = \\sqrt{\\frac{\\sum_{i=1}^N (x_i - \\mu)^2}{N}}, \\quad s = \\sqrt{\\frac{\\sum_{i=1}^n (x_i - \\bar{x})^2}{n - 1}}",
        "characters": [
          {
            "sym": "\\sigma",
            "name": "Population Standard Deviation",
            "type": "\\mathbb{R}^+",
            "desc": "True dispersion metric across entire census."
          },
          {
            "sym": "s",
            "name": "Sample Standard Deviation",
            "type": "\\mathbb{R}^+",
            "desc": "Unbiased estimator of dispersion computed from sample data."
          },
          {
            "sym": "\\mu, \\bar{x}",
            "name": "Population Mean and Sample Mean",
            "type": "\\mathbb{R}",
            "desc": "Arithmetic centers of distributions."
          },
          {
            "sym": "n - 1",
            "name": "Bessel's Correction Degrees of Freedom",
            "type": "\\mathbb{N}",
            "desc": "Corrects for downward bias caused by using sample mean \\bar{x} instead of true population mean \\mu."
          }
        ],
        "explanation": "Standard deviation measures the average distance of data points from the mean. Without dividing by n-1 in sample calculations, sample variance consistently underestimates population spread.",
        "code": "sample_std = np.std(data, ddof=1)"
      },
      {
        "name": "Standard Normal Z-Score Transformation",
        "tex": "Z = \\frac{x - \\mu}{\\sigma}",
        "characters": [
          {
            "sym": "Z",
            "name": "Standardized Score",
            "type": "\\mathbb{R}",
            "desc": "Number of standard deviations a data point lies above or below the distribution mean."
          },
          {
            "sym": "x",
            "name": "Observed Data Point",
            "type": "\\mathbb{R}",
            "desc": "Raw measurement value."
          }
        ],
        "explanation": "Standardizes heterogeneous metrics into a standard normal \\mathcal{N}(0, 1) scale. Observations with |Z| > 3 are standard statistical outlier candidates.",
        "code": "z_scores = (x - x.mean()) / x.std(ddof=1)"
      },
      {
        "name": "Bayes' Theorem for Diagnostic & Business Inference",
        "tex": "P(A \\mid B) = \\frac{P(B \\mid A) \\cdot P(A)}{P(B)} = \\frac{P(B \\mid A) \\cdot P(A)}{\\sum_{i} P(B \\mid A_i) \\cdot P(A_i)}",
        "characters": [
          {
            "sym": "P(A \\mid B)",
            "name": "Posterior Probability",
            "type": "[0, 1]",
            "desc": "Probability of event A occurring given observed evidence B."
          },
          {
            "sym": "P(B \\mid A)",
            "name": "Likelihood Function",
            "type": "[0, 1]",
            "desc": "Probability of observing evidence B given hypothesis A is true."
          },
          {
            "sym": "P(A)",
            "name": "Prior Probability",
            "type": "[0, 1]",
            "desc": "Baseline probability of hypothesis A before observing evidence."
          },
          {
            "sym": "P(B)",
            "name": "Marginal Likelihood",
            "type": "[0, 1]",
            "desc": "Total evidence normalizing constant across all hypotheses."
          }
        ],
        "intuition": "Bayes' theorem calculates updated beliefs when observing customer churn or transactional signals, preventing the base-rate fallacy where analysts overestimate effects without considering natural prior frequencies."
      },
      {
        "name": "Pearson's Chi-Square Test of Independence (\\chi^2)",
        "tex": "\\chi^2 = \\sum_{i=1}^{r} \\sum_{j=1}^{c} \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}, \\quad E_{ij} = \\frac{R_i \\cdot C_j}{N}",
        "characters": [
          {
            "sym": "O_{ij}",
            "name": "Observed Frequency Count",
            "type": "\\mathbb{N}_0",
            "desc": "Actual number of observations in row i and column j of contingency table."
          },
          {
            "sym": "E_{ij}",
            "name": "Expected Frequency Count",
            "type": "\\mathbb{R}^+",
            "desc": "Theoretical frequency under the null hypothesis of independence."
          },
          {
            "sym": "R_i, C_j",
            "name": "Row and Column Marginal Totals",
            "type": "\\mathbb{N}_0",
            "desc": "Sum of counts in row i and column j respectively."
          },
          {
            "sym": "N",
            "name": "Total Sample Size",
            "type": "\\mathbb{N}",
            "desc": "Total count of all observations across all table cells."
          }
        ],
        "intuition": "Measures whether two categorical variables (e.g. user subscription tier vs. churn status) are statistically independent. Large \\chi^2 values relative to the critical threshold reject independence."
      }
    ],
    "key_takeaways": [
      "Always report median and Interquartile Range (IQR) for skewed distributions (e.g. salary, revenue); report mean and standard deviation for normal distributions.",
      "The Central Limit Theorem guarantees that the distribution of sample means approaches normality as n \\ge 30, regardless of the underlying population shape."
    ]
  },
  {
    "id": "spreadsheets",
    "num": 2,
    "title": "Spreadsheets: Excel & Sheets",
    "mental_model": "Master functional lookup chains, dynamic arrays, pivot modeling, and sensitivity analysis.",
    "formulas": [
      {
        "name": "Compound Annual Growth Rate (CAGR)",
        "tex": "\\text{CAGR} = \\left( \\frac{V_{\\text{final}}}{V_{\\text{begin}}} \\right)^{\\frac{1}{n}} - 1",
        "characters": [
          {
            "sym": "V_{\\text{final}}",
            "name": "Ending Period Value",
            "type": "\\$",
            "desc": "Final balance or metric value."
          },
          {
            "sym": "V_{\\text{begin}}",
            "name": "Beginning Period Value",
            "type": "\\$",
            "desc": "Initial starting baseline value."
          },
          {
            "sym": "n",
            "name": "Compounding Periods / Years",
            "type": "\\mathbb{N}",
            "desc": "Number of years elapsed."
          }
        ],
        "explanation": "Smoothes out erratic year-over-year fluctuations to provide a single annualized compound growth rate.",
        "code": "= (Ending_Value / Beginning_Value) ^ (1 / Years) - 1"
      },
      {
        "name": "Net Present Value (NPV)",
        "tex": "\\text{NPV} = \\sum_{t=0}^n \\frac{C_t}{(1 + r)^t} - C_0",
        "characters": [
          {
            "sym": "C_t",
            "name": "Cash Inflow at Period t",
            "type": "\\$",
            "desc": "Future cash flow generated in year t."
          },
          {
            "sym": "r",
            "name": "Discount Rate / WACC",
            "type": "[0, 1]",
            "desc": "Hurdle rate reflecting cost of capital and investment risk."
          },
          {
            "sym": "C_0",
            "name": "Initial Capital Outlay",
            "type": "\\$",
            "desc": "Initial upfront investment cost."
          }
        ],
        "explanation": "Discounts future projected cash flows to present value. A project with NPV > 0 adds net enterprise value.",
        "code": "= NPV(rate, cash_flows_range) - initial_investment"
      }
    ],
    "key_takeaways": [
      "Use XLOOKUP instead of VLOOKUP to prevent broken formulas when columns are inserted or moved.",
      "INDEX/MATCH offers faster recalculation times on million-row enterprise workbooks than legacy lookup functions."
    ]
  },
  {
    "id": "sql",
    "num": 3,
    "title": "SQL: Querying & Analytics",
    "mental_model": "Filter, join, aggregate, and window across relational data tables using clear, explainable declarative queries.",
    "formulas": [
      {
        "name": "Cumulative Running Total via Window Specification",
        "tex": "\\text{RunningSum}_i = \\sum_{j=1}^i V_j \\quad \\Longleftrightarrow \\quad \\text{SUM}(V) \\text{ OVER } (\\text{PARTITION BY } k \\text{ ORDER BY } t \\text{ ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW})",
        "characters": [
          {
            "sym": "k",
            "name": "Partition Key",
            "type": "\\text{Identifier}",
            "desc": "Column grouping boundaries (e.g. customer_id, region)."
          },
          {
            "sym": "t",
            "name": "Ordering Timestamp / Sequence",
            "type": "\\text{Timestamp}",
            "desc": "Chronological sort order within partition."
          }
        ],
        "explanation": "Calculates running cumulative metrics dynamically without expensive self-joins or correlated subqueries.",
        "code": "SELECT customer_id, date, amount, SUM(amount) OVER (PARTITION BY customer_id ORDER BY date) AS cumulative_spend FROM orders;"
      }
    ],
    "key_takeaways": [
      "Qualify filtered window results using Common Table Expressions (CTEs) or subqueries because WHERE executes before WINDOW functions in SQL order of execution.",
      "Always inspect EXPLAIN plans to confirm queries hit indexes rather than performing full table scans."
    ]
  },
  {
    "id": "python",
    "num": 4,
    "title": "Python for Data Analysis",
    "mental_model": "Pandas DataFrames and NumPy arrays enable vectorized transformations across structured datasets.",
    "formulas": [
      {
        "name": "Interquartile Range (IQR) Outlier Fences",
        "tex": "\\text{IQR} = Q_3 - Q_1, \\quad \\text{Lower Fence} = Q_1 - 1.5 \\times \\text{IQR}, \\quad \\text{Upper Fence} = Q_3 + 1.5 \\times \\text{IQR}",
        "characters": [
          {
            "sym": "Q_1",
            "name": "First Quartile (25th Percentile)",
            "type": "\\mathbb{R}",
            "desc": "Value below which 25% of observations fall."
          },
          {
            "sym": "Q_3",
            "name": "Third Quartile (75th Percentile)",
            "type": "\\mathbb{R}",
            "desc": "Value below which 75% of observations fall."
          },
          {
            "sym": "\\text{IQR}",
            "name": "Interquartile Range",
            "type": "\\mathbb{R}^+",
            "desc": "Middle 50% spread of the data."
          }
        ],
        "explanation": "Tukey's IQR method identifies non-parametric outliers robustly, without assuming data normality.",
        "code": "q1, q3 = df['col'].quantile([0.25, 0.75])\niqr = q3 - q1\noutliers = df[(df['col'] < q1 - 1.5 * iqr) | (df['col'] > q3 + 1.5 * iqr)]"
      }
    ],
    "key_takeaways": [
      "Vectorized NumPy/Pandas operations execute in compiled C extensions, running up to 100x faster than Python for-loops.",
      "Always check df.dtypes and memory usage using df.info(memory_usage='deep')."
    ]
  },
  {
    "id": "cleaning",
    "num": 5,
    "title": "Data Cleaning & Preparation",
    "mental_model": "Transform raw, untrusted records into reliable analytical tables through type coercion, deduplication, and sanity validations.",
    "formulas": [
      {
        "name": "Normalized Levenshtein String Similarity",
        "tex": "\\text{Sim}(s_1, s_2) = 1 - \\frac{\\text{Lev}(s_1, s_2)}{\\max(|s_1|, |s_2|)}",
        "characters": [
          {
            "sym": "\\text{Lev}(s_1, s_2)",
            "name": "Levenshtein Edit Distance",
            "type": "\\mathbb{N}",
            "desc": "Minimum single-character insertions, deletions, or substitutions to transform s_1 to s_2."
          },
          {
            "sym": "|s_1|, |s_2|",
            "name": "String Lengths",
            "type": "\\mathbb{N}",
            "desc": "Character counts of candidate strings."
          }
        ],
        "explanation": "Standard metric for fuzzy string matching, entity deduplication, and customer name standardization.",
        "code": "similarity = 1.0 - (levenshtein_distance(s1, s2) / max(len(s1), len(s2)))"
      }
    ],
    "key_takeaways": [
      "Treat missing data systematically: MCAR (Missing Completely at Random), MAR (Missing at Random), or MNAR (Missing Not at Random).",
      "Enforce data contracts with Great Expectations or Pydantic to catch schema drift before ingestion."
    ]
  },
  {
    "id": "eda",
    "num": 6,
    "title": "Exploratory Data Analysis (EDA)",
    "mental_model": "Uncover underlying distributions, correlations, and anomalies through statistical profiling and bivariate visualizations.",
    "formulas": [
      {
        "name": "Pearson Correlation Coefficient",
        "tex": "r = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum_{i=1}^n (x_i - \\bar{x})^2} \\sqrt{\\sum_{i=1}^n (y_i - \\bar{y})^2}}",
        "characters": [
          {
            "sym": "r",
            "name": "Linear Correlation Coefficient",
            "type": "[-1, 1]",
            "desc": "Measures strength and direction of linear relationship between variables x and y."
          },
          {
            "sym": "\\bar{x}, \\bar{y}",
            "name": "Sample Means",
            "type": "\\mathbb{R}",
            "desc": "Center of respective variables."
          }
        ],
        "explanation": "Measures linear co-movement. Anscombe's Quartet demonstrates that datasets with identical r can exhibit completely different non-linear structures.",
        "code": "r = df['x'].corr(df['y'])"
      }
    ],
    "key_takeaways": [
      "Correlation does not imply causation; confounding variables and selection bias create spurious correlations.",
      "Plot distribution histograms and boxplots before running any statistical model."
    ]
  },
  {
    "id": "visualization",
    "num": 7,
    "title": "Data Visualization & Dashboards",
    "mental_model": "Maximize data-ink ratio; choose chart geometries that match human preattentive visual perception.",
    "formulas": [
      {
        "name": "Tufte's Data-Ink Ratio & Lie Factor",
        "tex": "\\text{Data-Ink Ratio} = \\frac{\\text{Data-Ink}}{\\text{Total Ink Used}}, \\quad \\text{Lie Factor} = \\frac{\\text{Size of Effect Shown in Graphic}}{\\text{Size of Effect in Data}}",
        "characters": [
          {
            "sym": "\\text{Lie Factor}",
            "name": "Graphical Integrity Metric",
            "type": "\\mathbb{R}^+",
            "desc": "1.0 indicates accurate visual representation; > 1.05 or < 0.95 indicates distortion."
          }
        ],
        "explanation": "Eliminate non-essential chart junk (gratuitous 3D effects, heavy gridlines) to minimize cognitive load on executive readers.",
        "code": "# Best practice: start bar charts at zero; avoid pie charts with > 5 categories"
      }
    ],
    "key_takeaways": [
      "Position along a common scale is the most accurate visual perception channel (Cleveland & McGill).",
      "Use color intentionally for emphasis or categorical grouping; never use rainbow color maps for quantitative metrics."
    ]
  },
  {
    "id": "metrics",
    "num": 8,
    "title": "Business Metrics & KPIs",
    "mental_model": "Deconstruct business models into input drivers and output results; balance acquisition, retention, and unit economics.",
    "formulas": [
      {
        "name": "Customer Lifetime Value (LTV) & CAC Ratio",
        "tex": "\\text{LTV} = \\frac{\\text{ARPU} \\times \\text{Gross Margin \\%}}{\\text{Churn Rate}}, \\quad \\text{LTV:CAC Ratio} = \\frac{\\text{LTV}}{\\text{CAC}}",
        "characters": [
          {
            "sym": "\\text{ARPU}",
            "name": "Average Revenue Per User",
            "type": "\\$/\\text{Month}",
            "desc": "Mean monthly revenue generated per active subscription."
          },
          {
            "sym": "\\text{Churn Rate}",
            "name": "Monthly Customer Churn",
            "type": "[0, 1]",
            "desc": "Percentage of customers cancelling service each period."
          },
          {
            "sym": "\\text{CAC}",
            "name": "Customer Acquisition Cost",
            "type": "\\$",
            "desc": "Total sales and marketing expenditure divided by new customers acquired."
          }
        ],
        "explanation": "Core SaaS unit economics formula. An LTV:CAC ratio \\ge 3:1 indicates healthy, scalable customer acquisition unit economics.",
        "code": "ltv = (arpu * gross_margin) / churn_rate\nltv_cac = ltv / cac"
      }
    ],
    "key_takeaways": [
      "Cohort retention analysis reveals true product-market fit better than aggregated vanity metric counts.",
      "Net Promoter Score (NPS) = % Promoters (9-10) - % Detractors (0-6)."
    ]
  },
  {
    "id": "experiments",
    "num": 9,
    "title": "Business Experiments & A/B Testing",
    "mental_model": "Hypothesize, randomize, and measure causal lift; control false positive rates (Type I) and statistical power (Type II).",
    "formulas": [
      {
        "name": "Two-Sample Independent T-Statistic",
        "tex": "t = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}}, \\quad n \\approx \\frac{2 (Z_{\\alpha/2} + Z_{\\beta})^2 \\sigma^2}{\\Delta^2}",
        "characters": [
          {
            "sym": "\\bar{x}_1, \\bar{x}_2",
            "name": "Treatment and Control Means",
            "type": "\\mathbb{R}",
            "desc": "Observed sample averages of KPI."
          },
          {
            "sym": "s_1^2, s_2^2",
            "name": "Sample Variances",
            "type": "\\mathbb{R}^+",
            "desc": "Dispersion in each experiment variant."
          },
          {
            "sym": "n",
            "name": "Required Sample Size per Variant",
            "type": "\\mathbb{N}",
            "desc": "Sample size required to detect Minimum Detectable Effect \\Delta at power 1-\\beta and significance \\alpha."
          },
          {
            "sym": "\\Delta",
            "name": "Minimum Detectable Effect (MDE)",
            "type": "\\mathbb{R}^+",
            "desc": "Smallest percentage lift that the business cares to detect reliably."
          }
        ],
        "explanation": "Determines whether observed differences in conversion rate or revenue are statistically significant or attributable to chance.",
        "code": "t_stat, p_val = stats.ttest_ind(treatment, control)"
      }
    ],
    "key_takeaways": [
      "Never stop an A/B test early upon seeing p < 0.05 without pre-committed sample size calculations (peeking problem).",
      "Verify randomization integrity via Sample Ratio Mismatch (SRM) chi-square goodness of fit testing."
    ]
  },
  {
    "id": "regression",
    "num": 10,
    "title": "Regression Analysis & Econometrics",
    "mental_model": "Quantify relationships between independent drivers and outcome variables; validate linear regression Gauss-Markov assumptions.",
    "formulas": [
      {
        "name": "Ordinary Least Squares (OLS) Coefficients & R^2",
        "tex": "\\hat{\\beta}_1 = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2}, \\quad R^2 = 1 - \\frac{\\text{SS}_{\\text{res}}}{\\text{SS}_{\\text{tot}}} = 1 - \\frac{\\sum (y_i - \\hat{y}_i)^2}{\\sum (y_i - \\bar{y})^2}",
        "characters": [
          {
            "sym": "\\hat{\\beta}_1",
            "name": "Slope Coefficient",
            "type": "\\mathbb{R}",
            "desc": "Expected change in outcome y for a one-unit change in driver x."
          },
          {
            "sym": "R^2",
            "name": "Coefficient of Determination",
            "type": "[0, 1]",
            "desc": "Proportion of total outcome variance explained by the regression model."
          }
        ],
        "explanation": "OLS minimizes the sum of squared vertical residuals between actual observations and the fitted regression plane.",
        "code": "model = sm.OLS(y, sm.add_constant(X)).fit()\nprint(model.summary())"
      }
    ],
    "key_takeaways": [
      "Variance Inflation Factor (VIF) > 5 indicates severe multicollinearity among independent predictors.",
      "Heteroskedasticity (non-constant residual variance) invalidates standard error t-tests; use robust Huber-White standard errors."
    ]
  },
  {
    "id": "forecasting",
    "num": 11,
    "title": "Forecasting & Time Series",
    "mental_model": "Decompose time series into trend, seasonality, and residual noise; evaluate forecasts with scale-invariant metrics.",
    "formulas": [
      {
        "name": "Exponential Smoothing & MAPE",
        "tex": "\\hat{y}_{t+1} = \\alpha y_t + (1 - \\alpha) \\hat{y}_t, \\quad \\text{MAPE} = \\frac{100\\%}{n} \\sum_{t=1}^n \\left| \\frac{y_t - \\hat{y}_t}{y_t} \\right|",
        "characters": [
          {
            "sym": "\\hat{y}_{t+1}",
            "name": "Forecasted Value",
            "type": "\\mathbb{R}",
            "desc": "Predicted metric for next time step."
          },
          {
            "sym": "\\alpha",
            "name": "Smoothing Factor",
            "type": "[0, 1]",
            "desc": "Weight assigned to most recent observation versus historical estimate."
          },
          {
            "sym": "\\text{MAPE}",
            "name": "Mean Absolute Percentage Error",
            "type": "\\%",
            "desc": "Percentage error metric commonly reported to executive stakeholders."
          }
        ],
        "explanation": "Exponential smoothing assigns exponentially decaying weights to historical observations. Holt-Winters extends this with explicit trend and seasonal terms.",
        "code": "mape = np.mean(np.abs((y_true - y_pred) / y_true)) * 100"
      }
    ],
    "key_takeaways": [
      "Check for stationarity using the Augmented Dickey-Fuller (ADF) test before fitting ARIMA models.",
      "Always use temporal out-of-time splits (train on past, test on future) rather than random cross-validation to prevent temporal data leakage."
    ]
  },
  {
    "id": "ml",
    "num": 12,
    "title": "Machine Learning for Analysts",
    "mental_model": "Classify customer churn and segment user cohorts using decision trees, logistic regression, and k-means clustering.",
    "formulas": [
      {
        "name": "Logistic Regression Sigmoid Activation",
        "tex": "P(y=1|x) = \\sigma(w^T x + b) = \\frac{1}{1 + e^{-(w^T x + b)}}",
        "characters": [
          {
            "sym": "w^T x + b",
            "name": "Linear Logit / Log-Odds",
            "type": "\\mathbb{R}",
            "desc": "Linear combination of weighted features plus bias."
          },
          {
            "sym": "\\sigma(z)",
            "name": "Sigmoid Logistic Function",
            "type": "\\mathbb{R} \\to (0, 1)",
            "desc": "S-shaped curve mapping arbitrary real values to bounded probabilities."
          }
        ],
        "explanation": "Transforms linear feature combinations into valid probabilities for binary classification (e.g. churn vs retain).",
        "code": "prob = 1.0 / (1.0 + np.exp(-(np.dot(w, x) + b)))"
      }
    ],
    "key_takeaways": [
      "ROC-AUC measures ranking discrimination capability invariant to decision classification threshold.",
      "SHAP (SHapley Additive exPlanations) values provide local feature attribution explaining why a model made a specific prediction."
    ]
  },
  {
    "id": "bi",
    "num": 13,
    "title": "Business Intelligence & Data Modeling",
    "mental_model": "Model data into dimensional Star Schemas (Facts & Dimensions); architect semantic layers for consistent metric reporting.",
    "formulas": [
      {
        "name": "Kimball Star Schema Fact-to-Dimension Key Relationship",
        "tex": "\\text{Fact Table} \\xrightarrow{\\text{N : 1}} \\text{Dimension Tables} \\quad [\\text{Foreign Key } \\text{FK}_{\\text{dim}} = \\text{Primary Key } \\text{PK}_{\\text{dim}}]",
        "characters": [
          {
            "sym": "\\text{Fact Table}",
            "name": "Quantitative Metrics Table",
            "type": "\\text{Relation}",
            "desc": "Contains numerical additive measures (e.g., revenue, quantity) and dimension foreign keys."
          },
          {
            "sym": "\\text{Dimension Table}",
            "name": "Contextual Attributes Table",
            "type": "\\text{Relation}",
            "desc": "Contains descriptive context (e.g., customer name, product category, date attributes)."
          }
        ],
        "explanation": "Star schemas optimize analytical query performance in columnar cloud data warehouses (Snowflake, BigQuery) by minimizing complex table join paths.",
        "code": "-- Fact: fact_orders (order_id, customer_fk, date_fk, amount)\n-- Dim: dim_customers (customer_pk, name, segment)"
      }
    ],
    "key_takeaways": [
      "Slowly Changing Dimensions (SCD Type 2) track historical attribute changes using valid_from and valid_to timestamps.",
      "Avoid chasm traps and fan traps by pre-aggregating facts at differing granularities before joining."
    ]
  },
  {
    "id": "data-eng",
    "num": 14,
    "title": "Analytics Engineering & dbt",
    "mental_model": "Treat SQL transformation pipelines as software engineering code; version-control dbt models with automated schema tests.",
    "formulas": [
      {
        "name": "dbt Ref Dependency DAG Resolution",
        "tex": "\\text{Model}_B = f(\\text{ref}(\\text{Model}_A)) \\quad \\implies \\quad \\text{DAG Edge: } A \\longrightarrow B",
        "characters": [
          {
            "sym": "\\text{ref}()",
            "name": "dbt Macro Reference",
            "type": "\\text{Function}",
            "desc": "Constructs Directed Acyclic Graph (DAG) dependency and handles environment schema interpolation."
          }
        ],
        "explanation": "dbt automates pipeline lineage, executing models in topological dependency order and enforcing data quality tests.",
        "code": "-- models/marts/fct_revenue.sql\nSELECT * FROM {{ ref('stg_payments') }} WHERE status = 'success'"
      }
    ],
    "key_takeaways": [
      "Implement automated primary key uniqueness and not-null tests on every dbt staging and mart model.",
      "Incremental models process only new or updated records (via timestamp filters), cutting cloud warehouse spend."
    ]
  },
  {
    "id": "storytelling",
    "num": 15,
    "title": "Data Storytelling & Executive Presentations",
    "mental_model": "Synthesize data into structured business narratives; apply the Pyramid Principle and Bottom Line Up Front (BLUF).",
    "formulas": [
      {
        "name": "Minto Pyramid Principle / Situation-Complication-Resolution",
        "tex": "\\text{Narrative} = \\text{BLUF (Recommendation)} \\longrightarrow \\text{Key Arguments (3 Drivers)} \\longrightarrow \\text{Supporting Data}",
        "characters": [
          {
            "sym": "\\text{BLUF}",
            "name": "Bottom Line Up Front",
            "type": "\\text{Structure}",
            "desc": "Lead with the core conclusion and financial impact before diving into methodology."
          }
        ],
        "explanation": "Executive leaders make decisions on high-level recommendations first. Supporting data is structured hierarchically to back up the primary thesis.",
        "code": "# Executive Slide Structure:\n# Headline: 'Expand into Region X to capture $4.2M ARR in Q3'\n# Body: Three concise metric callout charts validating the claim"
      }
    ],
    "key_takeaways": [
      "Every chart headline should state a complete business insight, not just a description (e.g. 'Retention fell 12% in Q2 due to onboarding friction' vs 'Q2 Retention').",
      "Eliminate unnecessary metric decimal precision when presenting to C-suite stakeholders (e.g., '$14.2M' vs '$14,198,241.18')."
    ]
  },
  {
    "id": "career",
    "num": 16,
    "title": "Career Development & Analytical Influence",
    "mental_model": "Progress from tactical ticket puller to strategic commercial advisor; quantify business impact and communicate with executive presence.",
    "formulas": [
      {
        "name": "Analytical Impact Equation",
        "tex": "\\text{Business Impact} = \\text{Analysis Quality} \\times \\text{Stakeholder Alignment} \\times \\text{Execution Velocity}",
        "characters": [
          {
            "sym": "\\text{Analysis Quality}",
            "name": "Rigorous Methodology",
            "type": "[0, 1]",
            "desc": "Statistical correctness, clean data, and valid assumptions."
          },
          {
            "sym": "\\text{Stakeholder Alignment}",
            "name": "Executive Buy-In",
            "type": "[0, 1]",
            "desc": "Ensuring decision-makers understand and trust the recommendation."
          },
          {
            "sym": "\\text{Execution Velocity}",
            "name": "Operational Implementation",
            "type": "[0, 1]",
            "desc": "Speed at which business takes concrete action."
          }
        ],
        "explanation": "A mathematically flawless analysis delivers zero business value if stakeholders do not act on its findings. Multiplicative factors highlight that alignment is as critical as analytical rigor.",
        "code": "impact = methodology_score * alignment_score * execution_speed"
      }
    ],
    "key_takeaways": [
      "Frame every analytics request around the decision it informs: 'What decision will you make differently based on this number?'",
      "Maintain an end-to-end portfolio demonstrating causal business lift, clean code, and executive presentation decks."
    ]
  }
];
