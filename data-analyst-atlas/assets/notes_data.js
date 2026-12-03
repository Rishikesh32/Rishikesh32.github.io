/* Data Analyst Atlas — Complete Distributable Master Notes with Worked Examples & Spoken Formulas */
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
            "desc": "True dispersion metric across entire census.",
            "pronunciation": "\"sigma\" (pronounced SIG-muh)",
            "plain_english": "In simple terms: True dispersion metric across entire census."
          },
          {
            "sym": "s",
            "name": "Sample Standard Deviation",
            "type": "\\mathbb{R}^+",
            "desc": "Unbiased estimator of dispersion computed from sample data.",
            "pronunciation": "\"s\" (symbol variable)",
            "plain_english": "In simple terms: Unbiased estimator of dispersion computed from sample data."
          },
          {
            "sym": "\\mu, \\bar{x}",
            "name": "Population Mean and Sample Mean",
            "type": "\\mathbb{R}",
            "desc": "Arithmetic centers of distributions.",
            "pronunciation": "\"mu\" (pronounced MYOO)",
            "plain_english": "In simple terms: Arithmetic centers of distributions."
          },
          {
            "sym": "n - 1",
            "name": "Bessel's Correction Degrees of Freedom",
            "type": "\\mathbb{N}",
            "desc": "Corrects for downward bias caused by using sample mean \\bar{x} instead of true population mean \\mu.",
            "pronunciation": "\"n - 1\" (symbol variable)",
            "plain_english": "In simple terms: Corrects for downward bias caused by using sample mean \\bar{x} instead of true population mean \\mu."
          }
        ],
        "explanation": "Standard deviation measures the average distance of data points from the mean. Without dividing by n-1 in sample calculations, sample variance consistently underestimates population spread.",
        "code": "sample_std = np.std(data, ddof=1)",
        "spoken_reading": "Sigma equals the square root of the sum of squared deviations from mu divided by big N; sample standard deviation s equals the square root of the sum of squared deviations from x-bar divided by n minus 1.",
        "step_by_step": [
          "Compute the mean (mu for population, x-bar for sample).",
          "Subtract the mean from every data point x_i and square each difference so negatives do not cancel.",
          "Sum all squared differences and divide by N (census) or n minus 1 (Bessel's correction for a sample).",
          "Take the square root to bring dispersion back to the original units (such as dollars or seconds)."
        ],
        "intuition": "Standard deviation measures the average distance of data points from the mean. Without dividing by n-1 in sample calculations, sample variance consistently underestimates population spread."
      },
      {
        "name": "Standard Normal Z-Score Transformation",
        "tex": "Z = \\frac{x - \\mu}{\\sigma}",
        "characters": [
          {
            "sym": "Z",
            "name": "Standardized Score",
            "type": "\\mathbb{R}",
            "desc": "Number of standard deviations a data point lies above or below the distribution mean.",
            "pronunciation": "\"Z\" (symbol variable)",
            "plain_english": "In simple terms: Number of standard deviations a data point lies above or below the distribution mean."
          },
          {
            "sym": "x",
            "name": "Observed Data Point",
            "type": "\\mathbb{R}",
            "desc": "Raw measurement value.",
            "pronunciation": "\"x\" (Input Feature Vector or Token)",
            "plain_english": "In simple terms: Raw measurement value."
          }
        ],
        "explanation": "Standardizes heterogeneous metrics into a standard normal \\mathcal{N}(0, 1) scale. Observations with |Z| > 3 are standard statistical outlier candidates.",
        "code": "z_scores = (x - x.mean()) / x.std(ddof=1)",
        "spoken_reading": "Z equals x minus mu, all divided by sigma.",
        "step_by_step": [
          "Subtract the population mean mu from the raw observation x to measure distance from center.",
          "Divide by the standard deviation sigma to express that distance in standard deviation units.",
          "Values beyond plus or minus 2 (or 3) standard deviations stand out as statistical outliers."
        ],
        "intuition": "Standardizes heterogeneous metrics into a standard normal \\mathcal{N}(0, 1) scale. Observations with |Z| > 3 are standard statistical outlier candidates."
      },
      {
        "name": "Bayes' Theorem for Diagnostic & Business Inference",
        "tex": "P(A \\mid B) = \\frac{P(B \\mid A) \\cdot P(A)}{P(B)} = \\frac{P(B \\mid A) \\cdot P(A)}{\\sum_{i} P(B \\mid A_i) \\cdot P(A_i)}",
        "characters": [
          {
            "sym": "P(A \\mid B)",
            "name": "Posterior Probability",
            "type": "[0, 1]",
            "desc": "Probability of event A occurring given observed evidence B.",
            "pronunciation": "\"given / conditioned on\" (pronounced GIV-un)",
            "plain_english": "In simple terms: Probability of event A occurring given observed evidence B."
          },
          {
            "sym": "P(B \\mid A)",
            "name": "Likelihood Function",
            "type": "[0, 1]",
            "desc": "Probability of observing evidence B given hypothesis A is true.",
            "pronunciation": "\"given / conditioned on\" (pronounced GIV-un)",
            "plain_english": "In simple terms: Probability of observing evidence B given hypothesis A is true."
          },
          {
            "sym": "P(A)",
            "name": "Prior Probability",
            "type": "[0, 1]",
            "desc": "Baseline probability of hypothesis A before observing evidence.",
            "pronunciation": "\"P\" (Probability)",
            "plain_english": "In simple terms: Baseline probability of hypothesis A before observing evidence."
          },
          {
            "sym": "P(B)",
            "name": "Marginal Likelihood",
            "type": "[0, 1]",
            "desc": "Total evidence normalizing constant across all hypotheses.",
            "pronunciation": "\"P\" (Probability)",
            "plain_english": "In simple terms: Total evidence normalizing constant across all hypotheses."
          }
        ],
        "intuition": "Bayes' theorem calculates updated beliefs when observing customer churn or transactional signals, preventing the base-rate fallacy where analysts overestimate effects without considering natural prior frequencies.",
        "spoken_reading": "Probability of A given B equals the probability of B given A times the probability of A, divided by the total probability of B.",
        "step_by_step": [
          "1. P(A) is what you believed before seeing evidence (the Prior).",
          "2. P(B|A) is how likely you would observe this evidence if your belief was true (the Likelihood).",
          "3. P(B) is the total probability of observing this evidence under all scenarios.",
          "4. P(A|B) is your updated, realistic belief after observing the evidence (the Posterior)."
        ]
      },
      {
        "name": "Pearson's Chi-Square Test of Independence (\\chi^2)",
        "tex": "\\chi^2 = \\sum_{i=1}^{r} \\sum_{j=1}^{c} \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}, \\quad E_{ij} = \\frac{R_i \\cdot C_j}{N}",
        "characters": [
          {
            "sym": "O_{ij}",
            "name": "Observed Frequency Count",
            "type": "\\mathbb{N}_0",
            "desc": "Actual number of observations in row i and column j of contingency table.",
            "pronunciation": "\"O_{ij}\" (symbol variable)",
            "plain_english": "In simple terms: Actual number of observations in row i and column j of contingency table."
          },
          {
            "sym": "E_{ij}",
            "name": "Expected Frequency Count",
            "type": "\\mathbb{R}^+",
            "desc": "Theoretical frequency under the null hypothesis of independence.",
            "pronunciation": "\"E_{ij}\" (symbol variable)",
            "plain_english": "In simple terms: Theoretical frequency under the null hypothesis of independence."
          },
          {
            "sym": "R_i, C_j",
            "name": "Row and Column Marginal Totals",
            "type": "\\mathbb{N}_0",
            "desc": "Sum of counts in row i and column j respectively.",
            "pronunciation": "\"R_i, C_j\" (symbol variable)",
            "plain_english": "In simple terms: Sum of counts in row i and column j respectively."
          },
          {
            "sym": "N",
            "name": "Total Sample Size",
            "type": "\\mathbb{N}",
            "desc": "Total count of all observations across all table cells.",
            "pronunciation": "\"N\" (Sample Size or Sequence Length)",
            "plain_english": "In simple terms: Total count of all observations across all table cells."
          }
        ],
        "intuition": "Measures whether two categorical variables (e.g. user subscription tier vs. churn status) are statistically independent. Large \\chi^2 values relative to the critical threshold reject independence.",
        "spoken_reading": "Chi-squared equals the sum across all cells of observed count O sub i j minus expected count E sub i j, squared, divided by E sub i j.",
        "step_by_step": [
          "Calculate expected cell count E_ij = (row total R_i times column total C_j) divided by grand total N.",
          "Measure each cell's squared gap (O_ij minus E_ij)^2 relative to E_ij.",
          "Sum across all contingency table cells and compare against a chi-square critical value for (rows-1)*(cols-1) degrees of freedom."
        ]
      }
    ],
    "key_takeaways": [
      "Always report median and Interquartile Range (IQR) for skewed distributions (e.g. salary, revenue); report mean and standard deviation for normal distributions.",
      "The Central Limit Theorem guarantees that the distribution of sample means approaches normality as n \\ge 30, regardless of the underlying population shape."
    ],
    "deep_dive_topics": [
      {
        "id": "descriptive",
        "title": "Descriptive statistics",
        "lead": "Before running models or hypothesis tests, you must understand the shape, center, and spread of your data. A single number never tells the whole story, and choosing the wrong summary metric can lead to disastrous business decisions.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Measures of Central Tendency",
            "content": "- **Mean (\\(\\bar{x}\\)):** The arithmetic average: \\(\\bar{x} = \\frac{1}{n}\\sum x_i\\). Highly sensitive to extreme values.\n\n- **Median:** The 50th percentile. Half the observations fall above, half below. Robust against heavy tails and outliers.\n\n- **Mode:** The most frequently occurring value, particularly useful for categorical variables and discrete distributions.\n\n#### The Skewness Trap\n\nIn right-skewed distributions (such as customer lifetime value, income, or page load times), a tiny fraction of enormous numbers pulls the mean far to the right of the median. If a company claims \"our average customer spends $450\", but the median is $35, designing product tiers for the mean alienates 80% of your real audience."
          },
          {
            "title": "Measures of Dispersion",
            "content": "Knowing the center without the spread is dangerous. We measure dispersion using:\n\n- **Variance (\\(s^2\\)):** The average squared deviation from the mean: \\(s^2 = \\frac{1}{n-1}\\sum (x_i - \\bar{x})^2\\).\n\n- **Standard Deviation (\\(s\\)):** The square root of variance, returned to the original units of measurement.\n\n- **Interquartile Range (IQR):** \\(Q_3 - Q_1\\), capturing the span of the middle 50% of the data. Outliers are conventionally flagged as any point outside \\([Q_1 - 1.5 \\times \\text{IQR}, Q_3 + 1.5 \\times \\text{IQR}]\\).\n\n#### Worked Example \u00b7 Mean vs Median, Standard Deviation & IQR on 7 order values\n\nSuppose 7 orders have values (in dollars): `[15, 20, 22, 25, 28, 30, 350]`.\n\n- **Mean:** \\((15+20+22+25+28+30+350) / 7 = 490 / 7 = \\mathbf{\\$70.00}\\) (pulled sharply by the $350 whale order).\n\n- **Median:** The 4th sorted value = **$25.00** (captures the typical customer accurately).\n\n- **IQR & Outlier Fence:** \\(Q_1 = 20\\), \\(Q_3 = 30\\), so \\(\\text{IQR} = 30 - 20 = 10\\). Upper fence \\(= 30 + 1.5(10) = \\$45\\). Because \\(\\$350 > \\$45\\), $350 is flagged as an outlier.\n\n```python\nimport numpy as np\norders = np.array([15, 20, 22, 25, 28, 30, 350])\nprint(\"Mean:\", orders.mean())              # 70.0\nprint(\"Median:\", np.median(orders))      # 25.0\nprint(\"Sample SD:\", orders.std(ddof=1))  # 123.59 (original $ units)\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "distributions",
        "title": "Distributions",
        "lead": "A probability distribution describes how probabilities are distributed over values of a random variable. Recognizing which theoretical distribution matches your empirical data allows you to calculate expected value, risk, and confidence.",
        "why_it_matters": "For any normally distributed variable:\n\n- \\(\\approx 68.2\\%\\) of observations fall within \\(\\mu \\pm 1\\sigma\\)\n\n- \\(\\approx 95.4\\%\\) of observations fall within \\(\\mu \\pm 2\\sigma\\)\n\n- \\(\\approx 99.7\\%\\) of observations fall within \\(\\mu \\pm 3\\sigma\\)",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Core Distributions in Analytics",
            "content": "- **Normal (Gaussian) Distribution:** Symmetrical bell curve governed by mean \\(\\mu\\) and standard deviation \\(\\sigma\\). Governs phenomena shaped by the addition of many independent random factors.\n\n- **Poisson Distribution:** Models counts of events occurring in a fixed interval of time or space (e.g. support calls per minute, server crash events) at a constant average rate \\(\\lambda\\).\n\n- **Binomial Distribution:** Models the number of successes in \\(n\\) independent Bernoulli trials with probability \\(p\\) (e.g. number of conversions out of 1,000 visitors).\n\n- **Exponential Distribution:** Models the continuous time between events in a Poisson point process (e.g. time until next customer churn or machinery failure).\n\n- **Log-Normal & Power Law Distributions:** Heavy-tailed distributions where rare events dominate total volume (e.g. web traffic, wealth, file sizes).\n\n#### The Empirical Rule (68\u201395\u201399.7)\n\nFor any normally distributed variable:\n\n- \\(\\approx 68.2\\%\\) of observations fall within \\(\\mu \\pm 1\\sigma\\)\n\n- \\(\\approx 95.4\\%\\) of observations fall within \\(\\mu \\pm 2\\sigma\\)\n\n- \\(\\approx 99.7\\%\\) of observations fall within \\(\\mu \\pm 3\\sigma\\)\n\n#### Worked Example \u00b7 Matching business problems to distributions\n\n- **Normal:** Checkout page load time has \\(\\mu = 1.8\\text{s}\\), \\(\\sigma = 0.3\\text{s}\\). About 95% of loads fall between \\(1.2\\text{s}\\) and \\(2.4\\text{s}\\).\n\n- **Poisson:** Support desk gets an average of \\(\\lambda = 4\\) tickets/hour. Probability of getting 6+ tickets in the next hour is calculated with Poisson.\n\n- **Binomial:** An email campaign converts \\(p = 5\\%\\) of \\(n = 200\\) recipients; expected conversions \\(= n \\cdot p = 10\\).\n\n```python\nfrom scipy import stats\n# Normal: P(load time <= 2.4s)\nprint(round(stats.norm.cdf(2.4, loc=1.8, scale=0.3), 3))    # 0.977 (97.7%)\n# Poisson: P(tickets == 6) when average lambda = 4/hr\nprint(round(stats.poisson.pmf(6, mu=4), 3))                 # 0.104 (10.4%)\n# Binomial: P(at least 15 conversions out of 200 at p=0.05)\nprint(round(1 - stats.binom.cdf(14, n=200, p=0.05), 3))     # 0.077 (7.7%)\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "probability",
        "title": "Probability",
        "lead": "Probability provides the mathematical framework for making decisions under uncertainty. Understanding conditional probability and Bayesian updating prevents intuitive reasoning errors that plague business analysis.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Conditional Probability & Independence",
            "content": "The probability of event \\(A\\) occurring given that event \\(B\\) has already occurred is:\n\n$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$$\n\nTwo events are **statistically independent** if and only if \\(P(A \\cap B) = P(A) \\times P(B)\\), meaning knowing the outcome of \\(B\\) provides zero information about \\(A\\)."
          },
          {
            "title": "Bayes' Theorem",
            "content": "Bayes' Theorem formalizes how prior beliefs should update when confronted with new empirical evidence:\n\n$$P(\\text{Hypothesis} \\mid \\text{Evidence}) = \\frac{P(\\text{Evidence} \\mid \\text{Hypothesis}) \\times P(\\text{Hypothesis})}{P(\\text{Evidence})}$$\n\n#### The Base Rate Fallacy\n\nSuppose a fraud detection algorithm is 99% accurate: if an account is fraudulent, it alerts 99% of the time, and if legitimate, it alerts only 1% of the time. If only 0.1% of accounts are actually fraudulent, what is the probability an alerted account is truly fraud? Applying Bayes' Theorem reveals it is only \\(\\approx 9\\%\\)! The tiny base rate of fraud means the overwhelming majority of alerts are false positives.\n\n#### Worked Example \u00b7 Step-by-step Bayes calculation on 10,000 accounts\n\n- Out of 10,000 accounts, \\(0.1\\%\\) are fraud = **10 fraud**, and **9,990 legitimate**.\n\n- Alert fires on \\(99\\% \\times 10 \\approx \\mathbf{10}\\) true frauds, AND falsely fires on \\(1\\% \\times 9,990 \\approx \\mathbf{100}\\) legitimate accounts.\n\n- Total alerts \\(= 10 + 100 = 110\\). True fraud probability given an alert: \\(10 / 110 = \\mathbf{9.1\\%}\\)."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "sampling",
        "title": "Sampling & the central limit theorem",
        "lead": "You rarely have access to complete population data. Instead, you observe samples. The Central Limit Theorem is the foundational theorem of inferential statistics that allows us to make probabilistic statements about unknown populations.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "The Central Limit Theorem (CLT)",
            "content": "The Central Limit Theorem states that as sample size \\(n\\) increases, the sampling distribution of the sample mean \\(\\bar{x}\\) approaches a normal distribution, **regardless of the shape of the underlying population distribution**, with:\n\n$$\\text{Mean} = \\mu \\quad \\text{and} \\quad \\text{Standard Error (SE)} = \\frac{\\sigma}{\\sqrt{n}}$$"
          },
          {
            "title": "Standard Error vs Standard Deviation",
            "content": "- **Standard Deviation (\\(s\\)):** Measures the spread of individual observations in the population or sample.\n\n- **Standard Error (\\(\\text{SE}\\)):** Measures the precision of the sample statistic (how much \\(\\bar{x}\\) would bounce around across repeated samples). As sample size quadruples, standard error is halved.\n\n#### Sampling Bias\n\nThe CLT only holds if the sample is an independent and identically distributed (i.i.d.) random sample. Convenience samples, voluntary responses, and survivorship bias (e.g. analyzing only active users while ignoring churned ones) introduce systematic biases that no amount of sample size can fix.\n\n#### Worked Example \u00b7 Halving Standard Error by quadrupling sample size\n\nSuppose order values have standard deviation \\(\\sigma = \\$60\\). If you sample \\(n = 100\\) orders, \\(\\text{SE} = 60 / \\sqrt{100} = \\mathbf{\\$6.00}\\). To cut uncertainty in half (\\(\\text{SE} = \\$3.00\\)), you must sample \\(n = 400\\) orders (\\(60 / \\sqrt{400} = \\$3.00\\))."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "inference",
        "title": "Confidence intervals & hypothesis tests",
        "lead": "Inferential statistics allows us to draw conclusions about a wider population from sample evidence. Hypothesis testing formalizes decision-making, while confidence intervals quantify the precision of our estimates.",
        "why_it_matters": "| Truth \\ Decision | Fail to reject \\(H_0\\) | Reject \\(H_0\\) |\n| :--- | :--- | :--- |\n| \\(H_0\\) is True | Correct (\\(1 - \\alpha\\)) | **Type I Error (\\(\\alpha\\))** \u2014 False Positive |\n| \\(H_0\\) is False | **Type II Error (\\(\\beta\\))** \u2014 False Negative | **Power (\\(1 - \\beta\\))** \u2014 True Positive |",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Constructing Confidence Intervals",
            "content": "A \\(95\\%\\) confidence interval for a population mean is calculated as:\n\n$$\\text{CI}_{95\\%} = \\bar{x} \\pm t^* \\times \\frac{s}{\\sqrt{n}}$$\n\nWhere \\(t^*\\) is the critical value from the Student's t-distribution corresponding to the chosen confidence level and degrees of freedom \\(n - 1\\)."
          },
          {
            "title": "Hypothesis Testing Framework",
            "content": "- **State Hypotheses:** Null hypothesis \\(H_0\\) (no difference / effect) vs Alternative \\(H_1\\) (treatment effect).\n\n- **Choose Significance Level (\\(\\alpha\\)):** Typically set to 0.05, representing the maximum acceptable Type I error rate.\n\n- **Compute Test Statistic & p-value:** Calculate the probability of observing data at least as extreme as our sample, assuming \\(H_0\\) is true.\n\n- **Decide:** If \\(p \\le \\alpha\\), reject \\(H_0\\); otherwise, fail to reject \\(H_0\\).\n\n#### Type I vs Type II Errors\n\n| Truth \\ Decision | Fail to reject \\(H_0\\) | Reject \\(H_0\\) |\n| :--- | :--- | :--- |\n| \\(H_0\\) is True | Correct (\\(1 - \\alpha\\)) | **Type I Error (\\(\\alpha\\))** \u2014 False Positive |\n| \\(H_0\\) is False | **Type II Error (\\(\\beta\\))** \u2014 False Negative | **Power (\\(1 - \\beta\\))** \u2014 True Positive |\n\n#### Worked Example \u00b7 95% Confidence Interval & two-sample t-test\n\nIn a sample of \\(n = 100\\) sessions, average session value is \\(\\bar{x} = \\$48.00\\) with sample SD \\(s = \\$20.00\\) (\\(t^* \\approx 1.98\\)):\n\n$$\\text{CI}_{95\\%} = 48 \\pm 1.98 \\times \\frac{20}{\\sqrt{100}} = 48 \\pm 3.96 \\implies [\\$44.04,\\; \\$51.96]$$\n\n```python\nfrom scipy import stats\n# Compare checkout spend between Control and Variant\nt_stat, p_val = stats.ttest_ind(variant_spend, control_spend, equal_var=False)\nprint(f\"t={t_stat:.2f}, p={p_val:.4f}\")   # e.g. t=2.41, p=0.0168 (< 0.05 -> reject H0)\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "correlation",
        "title": "Correlation vs causation",
        "lead": "\"Correlation does not imply causation\" is the most repeated axiom in statistics, yet confusing the two remains the single most common cause of executive misdirection. Analysts must rigorously distinguish correlation from causal mechanisms.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Measuring Linear and Monotonic Association",
            "content": "- **Pearson's \\(r\\):** Measures linear association between continuous variables, bounded between \\(-1\\) and \\(+1\\). It is vulnerable to non-linear curvature and extreme outliers.\n\n- **Spearman's \\(\\rho\\):** Measures monotonic rank relationships, resilient to outliers and non-linear monotonic trends."
          },
          {
            "title": "Causal Threats & Confounding",
            "content": "When variable \\(X\\) is correlated with variable \\(Y\\), four causal explanations exist:\n\n- **Direct Causation:** \\(X \\to Y\\) (e.g. lowering price increases units sold).\n\n- **Reverse Causality:** \\(Y \\to X\\) (e.g. highly engaged users receive more automated emails).\n\n- **Confounding Variable:** A third variable \\(Z\\) causes both \\(X\\) and \\(Y\\) (e.g. heat causes both ice cream sales and swimming drownings).\n\n- **Coincidence:** Spurious correlation produced by random noise in finite samples.\n\n#### Simpson's Paradox\n\nSimpson's Paradox occurs when a statistical trend appears across distinct subgroups, but reverses when the groups are aggregated. This happens when an unobserved confounding variable creates an uneven distribution of participants across categories. Always inspect segmented data before presenting aggregated conclusions.\n\n#### Worked Example \u00b7 Simpson's Paradox in campaign conversion\n\n| Segment | Campaign A | Campaign B | Winner in segment |\n| :--- | :--- | :--- | :--- |\n| Mobile users | **50%** (50 / 100) | 45% (450 / 1,000) | Campaign A |\n| Desktop users | **20%** (200 / 1,000) | 15% (15 / 100) | Campaign A |\n| **Combined Total** | 22.7% (250 / 1,100) | **42.3%** (465 / 1,100) | **Campaign B (Reversed!)** |\n\nCampaign A beats Campaign B inside Mobile (50% vs 45%) AND inside Desktop (20% vs 15%)\u2014yet because 91% of A's traffic came from lower-converting Desktop while 91% of B's came from Mobile, B appears almost twice as strong in the aggregate!\n\nPut it together\n\nProjects for this area\n\nStarter\n\n#### Distribution Audit\n\nTake an orders or delivery latency dataset. Compute mean, median, IQR, skewness, and standard deviation. Identify extreme outliers and plot a histogram with fitted normal and log-normal density curves.\n\nIntermediate\n\n#### Confidence Interval Simulation\n\nWrite a script that draws 1,000 random samples from an exponential distribution. Calculate 95% confidence intervals for each sample and verify that empirically 95% of the intervals contain the true population mean.\n\nStretch\n\n#### Confounder & Simpson's Analysis\n\nAnalyze a historical conversion dataset across multiple marketing channels. Identify an instance where aggregate conversion dropped despite increasing across every individual channel due to an unaddressed mix-shift.\n\n#### You've mastered this area when you can\u2026"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Select appropriate summary metrics for skewed vs symmetrical distributions",
          "Apply the Central Limit Theorem to calculate standard errors and margin of error",
          "Construct and correctly interpret frequentist confidence intervals",
          "Formulate null hypotheses and evaluate p-values with Type I and Type II error bounds",
          "Update probabilistic beliefs using Bayes' Theorem without committing base-rate fallacies",
          "Disentangle confounding factors and identify Simpson's Paradox in real-world data"
        ]
      }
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
            "desc": "Final balance or metric value.",
            "pronunciation": "\"V\" (Value Matrix or Vector)",
            "plain_english": "In simple terms: Final balance or metric value."
          },
          {
            "sym": "V_{\\text{begin}}",
            "name": "Beginning Period Value",
            "type": "\\$",
            "desc": "Initial starting baseline value.",
            "pronunciation": "\"V\" (Value Matrix or Vector)",
            "plain_english": "In simple terms: Initial starting baseline value."
          },
          {
            "sym": "n",
            "name": "Compounding Periods / Years",
            "type": "\\mathbb{N}",
            "desc": "Number of years elapsed.",
            "pronunciation": "\"n\" (symbol variable)",
            "plain_english": "In simple terms: Number of years elapsed."
          }
        ],
        "explanation": "Smoothes out erratic year-over-year fluctuations to provide a single annualized compound growth rate.",
        "code": "= (Ending_Value / Beginning_Value) ^ (1 / Years) - 1",
        "spoken_reading": "C-A-G-R equals V final divided by V begin, raised to the power of 1 over n, minus 1.",
        "step_by_step": [
          "Divide ending metric value V_final by starting metric value V_begin to get total growth multiple.",
          "Raise that ratio to the 1/n power (where n is the number of years) to annualize compounding.",
          "Subtract 1 to express the steady annual percentage growth rate."
        ],
        "intuition": "Smoothes out erratic year-over-year fluctuations to provide a single annualized compound growth rate."
      },
      {
        "name": "Net Present Value (NPV)",
        "tex": "\\text{NPV} = \\sum_{t=0}^n \\frac{C_t}{(1 + r)^t} - C_0",
        "characters": [
          {
            "sym": "C_t",
            "name": "Cash Inflow at Period t",
            "type": "\\$",
            "desc": "Future cash flow generated in year t.",
            "pronunciation": "\"C_t\" (symbol variable)",
            "plain_english": "In simple terms: Future cash flow generated in year t."
          },
          {
            "sym": "r",
            "name": "Discount Rate / WACC",
            "type": "[0, 1]",
            "desc": "Hurdle rate reflecting cost of capital and investment risk.",
            "pronunciation": "\"r\" (Rank or Return rate)",
            "plain_english": "In simple terms: Hurdle rate reflecting cost of capital and investment risk."
          },
          {
            "sym": "C_0",
            "name": "Initial Capital Outlay",
            "type": "\\$",
            "desc": "Initial upfront investment cost.",
            "pronunciation": "\"C_0\" (symbol variable)",
            "plain_english": "In simple terms: Initial upfront investment cost."
          }
        ],
        "explanation": "Discounts future projected cash flows to present value. A project with NPV > 0 adds net enterprise value.",
        "code": "= NPV(rate, cash_flows_range) - initial_investment",
        "spoken_reading": "N-P-V equals the sum from t equals 1 to big T of cash flow C sub t divided by 1 plus r to the power of t, minus initial cost C sub 0.",
        "step_by_step": [
          "Discount each future period's cash flow C_t back to today by dividing by (1 + r)^t.",
          "Sum all discounted future cash inflows across the project horizon.",
          "Subtract initial upfront investment C_0; positive NPV means the project creates net value above hurdle rate r."
        ],
        "intuition": "Discounts future projected cash flows to present value. A project with NPV > 0 adds net enterprise value."
      }
    ],
    "key_takeaways": [
      "Use XLOOKUP instead of VLOOKUP to prevent broken formulas when columns are inserted or moved.",
      "INDEX/MATCH offers faster recalculation times on million-row enterprise workbooks than legacy lookup functions."
    ],
    "deep_dive_topics": [
      {
        "id": "formulas",
        "title": "Formulas & references",
        "lead": "A formula is a recipe that points at other cells. Type `=B2*C2` once, drag it down 4,000 rows, and every row computes its own revenue. That drag only works because the spreadsheet rewrites each **reference** as it copies, and the dollar signs you add decide which parts it may rewrite.",
        "why_it_matters": "Most spreadsheet errors that reach a manager are reference errors: a tax rate that drifted to an empty cell, a total that stops three rows short. If you can read `$A2` and `A$2` at a glance, you can write a formula once and trust every copy of it.",
        "key_ideas": [
          "Relative references move with the formula; absolute references (`$F$1`) stay put.",
          "A dollar sign locks only the column letter or row number that follows it.",
          "A two-way table needs mixed references: `=$A2*B$1`.",
          "Put constants such as rates in their own labelled cell, never inside formulas.",
          "Error codes are clues: #REF! means a deleted cell, #VALUE! means text in arithmetic."
        ],
        "pitfalls": [
          "Forgetting to lock a rate cell, so row 3 multiplies by an empty F2 and silently returns 0.",
          "Hard-coding numbers such as `*1.08` into formulas, so nobody can see or change the assumption.",
          "Totals like `=SUM(C2:C500)` that stop short when new rows are added. Use a Table (Ctrl+T) or a whole-column range.",
          "Typing over one formula cell with a number, which breaks the pattern without any warning."
        ],
        "subsections": [
          {
            "title": "Relative and absolute references",
            "content": "A plain reference like `A2` is **relative**. The spreadsheet stores it as \"two columns left, same row\", so copying it one row down turns it into `A3`. That is exactly what you want for per-row inputs such as units and price.\n\nA tax rate or exchange rate lives in one cell. Lock it with dollar signs, `$F$1`, and it becomes **absolute**: every copy points at the same cell."
          },
          {
            "title": "Mixed references for two-way tables",
            "content": "A dollar sign locks only the part that follows it. `$A2` locks the column and lets the row move; `A$1` locks the row and lets the column move. You need these **mixed references** whenever one formula fills a grid in both directions, such as units down the side times prices across the top.\n\nUnits run down column A and unit prices across row 1. The formula in B2 is copied to all twelve cells. Toggle the dollar signs and watch which references each copy points at: green cells hold the right units \u00d7 price, red cells picked up the wrong neighbours."
          },
          {
            "title": "Functions, order and errors",
            "content": "Formulas follow the usual order of operations: brackets, then `^`, then `*` and `/`, then `+` and `-`. So `=A2*B2*1+F1` adds the raw tax rate instead of applying it. Functions such as `SUM`, `ROUND`, `IF` and `SUMIFS` take ranges like `B2:B500`. When something breaks, the error code tells you where to look.\n\n```excel\n' Row 2 of an orders table: A = units, B = unit price, F1 = tax rate\n=A2*B2                     ' revenue, relative: becomes A3*B3 on the next row\n=A2*B2*(1+$F$1)            ' revenue incl. tax, tax cell locked\n=ROUND(A2*B2*(1+$F$1), 2)  ' round to cents for display and totals\n=IF(A2=0, \"\", B2/A2)       ' avoid #DIV/0! on empty rows\n=SUMIFS($C:$C, $D:$D, \"North\", $E:$E, \">=2026-01-01\")  ' conditional total\n=$A2*B$1                   ' mixed: fills a units x price grid in both directions\n```\n\n| Error | What it means | Usual cause |\n| :--- | :--- | :--- |\n| `#DIV/0!` | Division by zero or by an empty cell | A rate or average on a blank row |\n| `#VALUE!` | Wrong type of input | Text such as `\"1,200 \"` used in arithmetic |\n| `#REF!` | The referenced cell no longer exists | A row or column was deleted under the formula |\n| `#NAME?` | Unknown function or name | A typo, or a function your version does not have |\n| `#N/A` | A lookup found no match | A missing key or a stray space (lesson 02.2) |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Predict what `=$A2*B$1` becomes when copied to D5",
          "Fill a units \u00d7 price grid from one formula without any wrong cells",
          "Move an assumption out of a formula into its own labelled input cell",
          "Explain what causes #REF!, #VALUE! and #DIV/0! and fix each one"
        ]
      },
      {
        "id": "lookups",
        "title": "Lookups (XLOOKUP & INDEX/MATCH)",
        "lead": "Your orders tab has a SKU on every row, but the product name, category and list price live in a separate products tab. A **lookup** fetches them: for each order, find the SKU in the products table and bring back the matching value. It is the spreadsheet version of a SQL join, done one cell at a time.",
        "why_it_matters": "Almost every report combines two tables: orders with products, tickets with agents, campaigns with spend. Lookups are how you do that in a sheet, and a wrong lookup quietly attaches the wrong price to thousands of rows. Knowing how each function matches is what keeps the join honest.",
        "key_ideas": [
          "A lookup finds a position in one column and returns the same position from another.",
          "Prefer XLOOKUP, or INDEX/MATCH where XLOOKUP is not available.",
          "VLOOKUP without `FALSE` does an approximate match and can return a wrong value with no error.",
          "Every #N/A is a data question: missing key, stray space or mismatched type.",
          "A lookup returns the first match only, so check the lookup table for duplicate keys."
        ],
        "pitfalls": [
          "Wrapping every lookup in `IFERROR(\u2026, 0)`, which turns missing products into zero revenue that nobody notices.",
          "Leaving VLOOKUP's last argument out and getting approximate matches on unsorted IDs.",
          "Looking up a number against text (\"1042\" vs 1042): they look identical and never match.",
          "Duplicate keys in the lookup table, so the second product's price is never used."
        ],
        "subsections": [
          {
            "title": "How a lookup works: find, then return",
            "content": "Every lookup does two things. It searches a **lookup array** (the SKU column) for your value and notes the position of the first match. Then it returns the item at that same position from a **return array** (the price column). `XLOOKUP` does both in one function; `INDEX`/`MATCH` splits them into two."
          },
          {
            "title": "XLOOKUP, INDEX/MATCH and VLOOKUP",
            "content": "`XLOOKUP` (Excel 2021 and Microsoft 365, and Google Sheets) is the modern default: exact match unless told otherwise, a built-in \"not found\" value, and it can look left. `INDEX(return, MATCH(value, lookup, 0))` does the same job in every version. `VLOOKUP` still fills old workbooks, but it identifies the return column by a typed number, and that number does not move when the table changes.\n\nTry a lowercase key (`p-103`), a key with a trailing space (`P-103 `) and a SKU that does not exist. Then insert the Supplier column and compare the three functions."
          },
          {
            "title": "When lookups fail",
            "content": "`#N/A` means \"no match\", and the cause is usually the data, not the formula: a trailing space, a SKU stored as a number in one table and as text in the other, or a genuinely new product. Lookups in Excel and Sheets ignore letter case, so `p-103` matches `P-103`, but they never ignore spaces. Approximate match is for ranges such as discount tiers, where you want the largest threshold that does not exceed the value.\n\n```excel\n' Orders tab: B2 = SKU. Products tab: A = SKU, B = Product, C = Category, D = Price\n=XLOOKUP(B2, Products!A:A, Products!D:D, \"Not found\")      ' exact match by default\n=INDEX(Products!D:D, MATCH(B2, Products!A:A, 0))            ' 0 = exact match\n=VLOOKUP(B2, Products!A:D, 4, FALSE)                        ' FALSE = exact; omit it and you get approximate\n=XLOOKUP(TRIM(B2), Products!A:A, Products!D:D, \"Not found\") ' strip stray spaces first\n\n' Approximate match: discount tier for an order value in E2 (tier table sorted by Min)\n=XLOOKUP(E2, Tiers!A:A, Tiers!B:B, 0, -1)                   ' -1 = exact or next smaller\n=COUNTIF(Products!A:A, B2)                                   ' 0 means the SKU is missing, 2+ means duplicates\n```\n\n| Function | Default match | Survives inserted columns | Not-found handling |\n| :--- | :--- | :--- | :--- |\n| `XLOOKUP` | Exact | Yes | Built-in 4th argument |\n| `INDEX`/`MATCH` | Whatever you pass to MATCH (use 0) | Yes | Wrap in `IFNA` |\n| `VLOOKUP` | Approximate if the last argument is omitted | No, the column number is typed | Wrap in `IFNA` |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Write the same lookup with XLOOKUP and with INDEX/MATCH",
          "Diagnose an #N/A caused by a trailing space or a number stored as text",
          "Explain why VLOOKUP breaks when a column is inserted",
          "Use an approximate-match lookup to assign discount tiers"
        ]
      },
      {
        "id": "pivots",
        "title": "Pivot tables",
        "lead": "A **pivot table** groups rows and aggregates them without a single formula. You drop Region into Rows, Month into Columns and Revenue into Values, and 5,000 order lines become a 4 \u00d7 12 grid of totals. Under the hood it is a `GROUP BY` query with a drag-and-drop interface.",
        "why_it_matters": "\"Revenue by region by month\", \"tickets per agent per week\", \"average order value by channel\": most ad-hoc questions are group-and-aggregate questions. A pivot answers them in under a minute, and it is the fastest way to sanity-check a dataset before you build anything bigger.",
        "key_ideas": [
          "A pivot is GROUP BY plus an aggregate, with an optional second grouping spread across columns.",
          "The source must be flat: one row per record, one header per column, no blank rows or subtotals.",
          "Choose the aggregation from the question: sum, count, average or distinct count.",
          "Pivots do not update on their own: refresh after the source changes."
        ],
        "pitfalls": [
          "Forgetting to refresh, then presenting last week's numbers.",
          "A source range of `A1:F500` that misses new rows. Format the source as a Table so the range grows.",
          "Averaging an average: a pivot of \"average revenue\" over pre-averaged rows weights small groups like big ones.",
          "Leaving subtotal rows inside the source data, so every total is counted twice."
        ],
        "subsections": [
          {
            "title": "From flat rows to a grid",
            "content": "The source must be a flat table: one row per order, one column per field, a header on every column. The pivot splits rows into groups by the Rows field, splits again by the Columns field, and runs one aggregation per cell. It adds grand totals on both edges for free."
          },
          {
            "title": "Four drop zones, one query",
            "content": "The field list has four zones. Each maps to part of a SQL query, which is a useful way to check that you asked the question you meant.\n\nThe twelve cards are the source orders, coloured by the field in Rows. Change the zones and watch the same rows regroup. The readout shows the SQL your pivot is running."
          },
          {
            "title": "Pick the right aggregation",
            "content": "Sum is the default for numbers, but it is not always the question. Average order value needs Average, \"how many orders\" needs Count, and \"how many customers\" needs a distinct count, which in Excel means ticking \"Add this data to the Data Model\" when you create the pivot.\n\n```sql\n-- The pivot \"Rows: region, Columns: month, Values: Sum of revenue\" as SQL\nSELECT region,\n       SUM(CASE WHEN month = 'Jan' THEN revenue END) AS jan,\n       SUM(CASE WHEN month = 'Feb' THEN revenue END) AS feb,\n       SUM(revenue)                                  AS total\nFROM orders\nGROUP BY region\nORDER BY region;\n```\n\n```excel\n' The same single cell (North, Jan) as a formula, useful for fixed report layouts\n=SUMIFS(Orders[Revenue], Orders[Region], \"North\", Orders[Month], \"Jan\")\n' Average order value per region without a pivot\n=AVERAGEIFS(Orders[Revenue], Orders[Region], A2)\n```\n\n| Question | Values field | Aggregation |\n| :--- | :--- | :--- |\n| How much did we sell? | Revenue | Sum |\n| How many orders? | Order ID | Count |\n| What does a typical order look like? | Revenue | Average (check the median too) |\n| How many customers bought? | Customer ID | Distinct count (Data Model) |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Build a region-by-month revenue pivot and read off one cell",
          "Translate any pivot layout into the equivalent SQL",
          "Choose Sum, Count, Average or Distinct count for a given question",
          "Explain why a pivot shows stale numbers and how to fix it"
        ]
      },
      {
        "id": "cleaning-sheets",
        "title": "Cleaning data in sheets",
        "lead": "Exports from shop platforms, CRMs and survey tools arrive with stray spaces, inconsistent capitals, two fields jammed into one column and numbers stored as text. None of that shows on screen, yet every pivot, lookup and total downstream depends on it. Cleaning is a sequence of small, visible formula steps applied to a copy of the raw data.",
        "why_it_matters": "A region typed as \"North \" with a trailing space becomes its own row in a pivot, and a revenue column stored as text sums to zero. Analysts often spend more time cleaning than analysing, so doing it with repeatable formulas instead of manual edits saves hours every month.",
        "key_ideas": [
          "Never edit the raw tab. Clean in helper columns or a second tab so every step can be checked and repeated.",
          "TRIM, then fix case, then split or combine, then convert types, then remove duplicates.",
          "Invisible differences (spaces, non-breaking spaces, text vs number) break pivots and lookups.",
          "Check your work: count distinct values and compare totals before and after."
        ],
        "pitfalls": [
          "Fixing values by hand, so next month's export has the same problems and nobody remembers the fixes.",
          "Running Remove Duplicates before trimming, so near-duplicates survive.",
          "Trusting `PROPER` blindly: it turns \"McDonald\" into \"Mcdonald\" and \"IBM\" into \"Ibm\".",
          "TRIM not removing a web page's non-breaking space (character 160). Substitute it first."
        ],
        "subsections": [
          {
            "title": "One cell, step by step",
            "content": "Build each fix as a helper column so you can see what changed. `TEXTSPLIT` (Excel 365) or `SPLIT` (Sheets) breaks \"name, city\" at the comma. `TRIM` removes leading and trailing spaces and collapses double spaces inside. `PROPER` capitalizes each word, while `UPPER` and `LOWER` force one case."
          },
          {
            "title": "Why invisible differences matter",
            "content": "To a pivot or a lookup, \"North\" and \"North \" are different values. A few hundred rows with a trailing space or a typo split one region into several, and each piece looks plausible on its own. Clean the key columns before you group or join on them.\n\nSix rows from a customer export, with every space that would break matching shown as a dot. Steps run in the order listed. Watch the distinct-city count and the total: `SUM` skips numbers stored as text, so the total stays at zero until step 4."
          },
          {
            "title": "Numbers, dates and duplicates",
            "content": "A number stored as text is left-aligned and often shows a small green triangle in Excel. Convert it with `VALUE` after stripping symbols with `SUBSTITUTE`. Dates that arrive as text need `DATEVALUE` or `DATE` built from pieces. Remove duplicates only after cleaning, otherwise \"jane smith\" and \"Jane Smith\" survive as two customers.\n\n```excel\n' A2 = \"  jane SMITH ,  london \", B2 = \"$1,200\" (text)\n=TRIM(A2)                                           ' \"jane SMITH , london\"\n=PROPER(TRIM(INDEX(TEXTSPLIT(A2, \",\"), 1)))         ' \"Jane Smith\"  (Excel 365)\n=PROPER(TRIM(INDEX(SPLIT(A2, \",\"), 1, 2)))          ' \"London\"      (Google Sheets)\n=TRIM(TEXTBEFORE(A2, \",\"))                          ' first part, Excel 365\n=VALUE(SUBSTITUTE(SUBSTITUTE(B2, \"$\", \"\"), \",\", \"\")) ' 1200 as a real number\n=TRIM(SUBSTITUTE(A2, CHAR(160), \" \"))               ' non-breaking spaces from web pages\n=UNIQUE(C2:C500)                                    ' list the distinct cleaned values\n=COUNTIF(C:C, C2) > 1                               ' TRUE on rows whose value repeats\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Split a \"name, city\" column into two clean columns with formulas",
          "Spot and convert numbers stored as text",
          "Explain why trimming must come before removing duplicates",
          "Verify a cleanup by comparing distinct counts and totals before and after"
        ]
      },
      {
        "id": "charts-sheets",
        "title": "Charts in spreadsheets",
        "lead": "A chart answers one question about a table. Before you click Insert \u203a Chart, say the question out loud: is it about change over time, comparing categories, parts of a whole or a relationship between two numbers? The question picks the chart type, and the table layout decides what lands on each axis.",
        "why_it_matters": "Most stakeholders read your chart, not your table. A line chart of monthly revenue makes a dip obvious in a second, while the same numbers in a pie hide it completely. Choosing well and cleaning up the defaults is the cheapest way to make an analysis land.",
        "key_ideas": [
          "Choose the chart from the question: time \u2192 line, compare \u2192 bar, share \u2192 pie or 100% bar, relationship \u2192 scatter.",
          "First column becomes categories, header row becomes series; switch rows and columns if they land wrong.",
          "Bars start at zero. Lines may zoom in, but say so.",
          "Make the title the finding, and label series directly instead of using a legend."
        ],
        "pitfalls": [
          "A pie with ten slices, where nobody can tell 11% from 13%.",
          "A column chart with a truncated axis that makes a 3% difference look like 300%.",
          "Charting a range that includes the totals row, so the last bar dwarfs the rest.",
          "3-D effects, which distort the sizes you are asking people to compare."
        ],
        "subsections": [
          {
            "title": "Let the question pick the chart",
            "content": "Four questions cover most business charts. Time goes left to right on a line. Comparisons use bars sorted by size, starting at zero. Parts of a whole use a pie or a 100% bar, and only with two or three parts. Relationships use a scatter plot with one dot per row."
          },
          {
            "title": "Lay out the data so the chart reads it right",
            "content": "Spreadsheets build a chart from the selected block. By default, the first column becomes the categories on the x-axis and each header in the top row becomes a series in the legend. If months end up in the legend, use Switch Row/Column in Excel or \"Switch rows / columns\" in the Sheets chart editor.\n\nThe data is six months of example revenue for two channels, web and store, in $k. Each question uses the slice of the table it needs. Try every chart type on every question and read the verdict."
          },
          {
            "title": "Strip the defaults",
            "content": "Default charts carry clutter: gridlines, a legend you could replace with direct labels, a title that names the data instead of the finding. Rename the title to the takeaway (\"Web revenue grew 50% while store slipped\"), label the series at the line ends, and remove anything that does not help the reader compare.\n\n| Chart | Use for | Avoid when |\n| :--- | :--- | :--- |\n| Line | Trends over ordered time | Categories have no natural order |\n| Column / bar | Comparing categories or a few periods | The axis does not start at zero |\n| Stacked or 100% bar | Composition across groups | You need to compare the middle segments |\n| Pie | One whole split into 2\u20133 parts | More than 3 slices or comparing pies |\n| Scatter | Relationship between two measures | One axis is time (use a line) |\n| Combo (two axes) | Two units, e.g. revenue and conversion rate | It invites false visual correlations |\n\n```excel\n' Google Sheets: tiny in-cell charts next to each row of a table\n=SPARKLINE(B2:G2)                                   ' line by default\n=SPARKLINE(B2:G2, {\"charttype\", \"column\"})\n=SPARKLINE(H2, {\"charttype\", \"bar\"; \"max\", MAX(H$2:H$20)})  ' share-of-max bar\n' Excel: Insert \u203a Sparklines \u203a Line, then pick the data range B2:G2\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Name the right chart for a trend, a comparison, a share and a relationship",
          "Fix a chart whose series and categories came out swapped",
          "Rewrite a default chart title as a one-line finding"
        ]
      },
      {
        "id": "what-if",
        "title": "What-if analysis & models",
        "lead": "A spreadsheet model turns a few assumptions into an answer: price, cost and demand go in, monthly profit comes out. Once it is built, you can ask \"what if?\" by changing one input, by laying out a whole table of inputs at once, or by working backwards from the answer you need to the input that produces it.",
        "why_it_matters": "\"Should we raise the price?\", \"how many customers do we need to break even?\", \"what if shipping costs go up 10%?\" These questions come to analysts constantly. A small, transparent model lets you answer in minutes and show exactly which assumption drives the result.",
        "key_ideas": [
          "Separate inputs, calculations and outputs, and colour the inputs.",
          "A data table shows the output across many input values at once.",
          "Goal Seek works backwards from a target to one input, and returns only one of possibly several answers.",
          "The model is only as good as its assumptions: say which ones are guesses."
        ],
        "pitfalls": [
          "Hard-coding an assumption inside a formula, where nobody can find or change it.",
          "Reporting Goal Seek's answer without noticing a second, better solution on the other side of the peak.",
          "Presenting a model's output to the dollar when the demand assumption is a rough guess.",
          "Leaving a large data table on automatic calculation, which slows every edit in a big workbook."
        ],
        "subsections": [
          {
            "title": "Inputs, calculations, outputs",
            "content": "Keep the three apart. **Inputs** are typed numbers, coloured so everyone knows they may be changed. **Calculations** are formulas that only reference inputs or other calculations. **Outputs** are the few numbers the decision depends on. Never type a number into a calculation cell.\n\n\\[ \\text{profit}(p) = (p - c)\\,(2000 - 40p) - F \\qquad p^{*} = \\frac{50 + c}{2} \\]\n\\(p\\) is price, \\(c\\) unit cost, \\(F\\) fixed cost per month. Setting the derivative to zero gives the profit-maximizing price \\(p^{*}\\): with \\(c = 12\\) it is $31, and only half of any cost increase is passed on to the price."
          },
          {
            "title": "Data tables and Goal Seek",
            "content": "A **data table** (Data \u203a What-If Analysis \u203a Data Table in Excel) recalculates the model for a whole column of input values, so you see profit at $20, $25, $30 and beyond at once. **Goal Seek** runs the model backwards: set profit to $3,000 by changing price, and Excel searches for the price that gets there. Because profit rises and then falls, two prices work, and Goal Seek returns the one nearest your starting value.\n\nDrag the price and watch the dot ride the curve; the table on the right is a one-variable data table that refreshes with every input. Then set a profit goal and press Goal Seek to see the search home in on a price.\n\n```excel\n' Inputs in B2:B6 as in the diagram. Calculations:\nD2: =B5-B6*B2          ' units sold\nD3: =B2*D2             ' revenue\nD4: =B3*D2+B4          ' total cost\nF2: =D3-D4             ' profit (the output)\n\n' One-variable data table: prices in H3:H8, a link to the output above the results\nI2: =F2\n' Select H2:I8 \u203a Data \u203a What-If Analysis \u203a Data Table \u203a Column input cell: B2\n\n' Goal Seek: Data \u203a What-If Analysis \u203a Goal Seek\n'   Set cell: F2   To value: 3000   By changing cell: B2\n```\n\n| Tool | Answers | Notes |\n| :--- | :--- | :--- |\n| Data table | \"What is profit at each of these prices?\" | One or two inputs; recalculates live. Sheets has no built-in command, so build the grid with formulas. |\n| Goal Seek | \"Which price gives exactly $3,000?\" | One input, one target; returns one solution near the start value. |\n| Scenario Manager | \"Best, base and worst case side by side\" | Saves named sets of inputs; a simple scenarios table works too. |\n| Solver (add-in) | \"Best price under constraints\" | Optimizes several inputs with limits, e.g. price \u2264 $40. |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Lay out a small model with clearly separate inputs, calculations and outputs",
          "Build a one-variable data table for profit across six prices",
          "Use Goal Seek for a break-even price and explain why there may be two answers",
          "Say which assumption in your model moves the output the most"
        ]
      }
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
            "desc": "Column grouping boundaries (e.g. customer_id, region).",
            "pronunciation": "\"k\" (symbol variable)",
            "plain_english": "In simple terms: Column grouping boundaries (e.g. customer_id, region)."
          },
          {
            "sym": "t",
            "name": "Ordering Timestamp / Sequence",
            "type": "\\text{Timestamp}",
            "desc": "Chronological sort order within partition.",
            "pronunciation": "\"t\" (Time step, Horizon, or Transpose)",
            "plain_english": "In simple terms: Chronological sort order within partition."
          }
        ],
        "explanation": "Calculates running cumulative metrics dynamically without expensive self-joins or correlated subqueries.",
        "code": "SELECT customer_id, date, amount, SUM(amount) OVER (PARTITION BY customer_id ORDER BY date) AS cumulative_spend FROM orders;",
        "spoken_reading": "Running sum at row i equals the sum from j equals 1 to i of value V sub j, written in SQL as SUM of V OVER PARTITION BY partition key k, ORDER BY timestamp t, ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW.",
        "step_by_step": [
          "PARTITION BY k divides rows into independent buckets (for example, one bucket per customer_id).",
          "ORDER BY t sorts events chronologically inside each bucket.",
          "ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW accumulates every value from the start of the partition up through the current row without collapsing rows."
        ],
        "intuition": "Calculates running cumulative metrics dynamically without expensive self-joins or correlated subqueries."
      }
    ],
    "key_takeaways": [
      "Qualify filtered window results using Common Table Expressions (CTEs) or subqueries because WHERE executes before WINDOW functions in SQL order of execution.",
      "Always inspect EXPLAIN plans to confirm queries hit indexes rather than performing full table scans."
    ],
    "deep_dive_topics": [
      {
        "id": "select",
        "title": "SELECT, filtering & sorting",
        "lead": "The `SELECT` statement retrieves rows and columns from database tables. Writing disciplined queries requires understanding column projection, three-valued logic with `NULL`, and deterministic sorting.",
        "why_it_matters": "In columnar cloud warehouses like BigQuery and Snowflake, `SELECT *` scans every column on disk and drives up query cost, while misunderstanding `NULL` silently drops real customer orders from revenue reports.",
        "key_ideas": [
          "Select explicit column names instead of `SELECT *` to lower warehouse scan costs.",
          "`WHERE` runs before `SELECT`, so column aliases defined in `SELECT` cannot be used in `WHERE`.",
          "`NULL` is unknown: use `IS NULL` or `COALESCE()` instead of `=` or `!=`.",
          "Include a unique primary key as the final column in `ORDER BY` for deterministic `LIMIT` results."
        ],
        "pitfalls": [
          "Writing `WHERE status != 'cancelled'` and accidentally losing rows where `status IS NULL`.",
          "Writing `WHERE coupon_code = NULL` (always returns 0 rows) instead of `IS NULL`.",
          "Filtering on a `SELECT` alias like `WHERE net_after_fee > 100`, which throws an \"unknown column\" error in standard SQL."
        ],
        "subsections": [
          {
            "title": "Column Projection and Filtering",
            "content": "In production analytics, avoid `SELECT *`. Explicitly naming required columns reduces network bandwidth, memory consumption, and billing. Use `WHERE` to filter candidate rows using comparison operators (`=`, `>=`, `IN`, `BETWEEN`, `LIKE`) and computed expressions.\n\n#### Worked Example \u00b7 Sample orders table & explicit projection\n\nSuppose our `orders` table has 5 rows:\n\n| order_id | customer_id | channel | amount | status | coupon_code |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n| 101 | 1 | web | 120.00 | completed | SAVE10 |\n| 102 | 2 | mobile | 45.00 | cancelled | NULL |\n| 103 | 1 | web | 85.00 | completed | NULL |\n| 104 | 3 | mobile | 210.00 | NULL | VIP20 |\n| 105 | 4 | web | 60.00 | completed | SAVE10 |\n\nTo pull only high-value web orders without scanning unnecessary columns:\n\n```sql\nSELECT\n  order_id,\n  customer_id,\n  amount,\n  ROUND(amount * 0.9, 2) AS net_after_fee\nFROM orders\nWHERE channel = 'web'\n  AND amount >= 80;\n```\n\n**Output (2 rows):**\n\n| order_id | customer_id | amount | net_after_fee |\n| :--- | :--- | :--- | :--- |\n| 101 | 1 | 120.00 | 108.00 |\n| 103 | 1 | 85.00 | 76.50 |"
          },
          {
            "title": "Three-Valued Logic & Handling NULL",
            "content": "In SQL, `NULL` means \"missing or unknown\"\u2014not zero and not an empty string. Comparing anything to `NULL` with `=` or `!=` evaluates to `UNKNOWN`, which `WHERE` drops. Always test for missingness with `IS NULL` / `IS NOT NULL`, or substitute defaults with `COALESCE(col, fallback)`.\n\n#### Worked Example \u00b7 Why status != 'cancelled' drops order 104\n\n```sql\n-- BUG: order 104 has status = NULL, so NULL != 'cancelled' is UNKNOWN (dropped!)\nSELECT order_id, status FROM orders\nWHERE status != 'cancelled';\n-- Returns: 101, 103, 105  (order 104 is missing!)\n\n-- FIX: explicitly keep NULLs or wrap with COALESCE\nSELECT\n  order_id,\n  COALESCE(status, 'pending') AS clean_status\nFROM orders\nWHERE COALESCE(status, 'pending') != 'cancelled';\n-- Returns: 101 (completed), 103 (completed), 104 (pending), 105 (completed)\n```"
          },
          {
            "title": "Deterministic Ordering & Pagination",
            "content": "Without an explicit `ORDER BY` clause, relational tables are unordered mathematical sets\u2014row order can change between identical runs. When paginating with `LIMIT` and `OFFSET`, always append a unique tie-breaker column (such as primary key `order_id`) so tied rows never jump between pages.\n\n#### Worked Example \u00b7 Top orders with deterministic tie-breaking\n\n```sql\n-- Fetch top 3 largest non-cancelled orders; break amount ties by order_id\nSELECT order_id, channel, amount\nFROM orders\nWHERE COALESCE(status, '') != 'cancelled'\nORDER BY amount DESC, order_id ASC\nLIMIT 3 OFFSET 0;\n```\n\n**Output:** `(104, mobile, 210.00)`, `(101, web, 120.00)`, `(103, web, 85.00)`."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "aggregation",
        "title": "Aggregation & GROUP BY",
        "lead": "Aggregations collapse multiple rows into summary metrics. Mastering `GROUP BY` grain, how aggregates handle `NULL`, and the difference between row filters (`WHERE`) and group filters (`HAVING`) prevents silent metric inflation.",
        "why_it_matters": "Every KPI dashboard\u2014monthly active customers, average order value (AOV), conversion rate\u2014depends on collapsing raw transaction rows to the exact reporting grain without counting duplicates or misfiltering groups.",
        "key_ideas": [
          "Every non-aggregated column in `SELECT` must appear in `GROUP BY`.",
          "`WHERE` filters raw rows before grouping; `HAVING` filters summary buckets after grouping.",
          "`COUNT(*)` counts all rows; `COUNT(col)` ignores `NULL`s; `AVG(col)` divides only by non-null rows.",
          "`SUM(CASE WHEN ... THEN ... ELSE 0 END)` builds clean pivot summaries in a single scan."
        ],
        "pitfalls": [
          "Putting an aggregate like `WHERE SUM(amount) > 1000` inside `WHERE` instead of `HAVING`.",
          "Assuming `AVG(discount)` treats `NULL` as `0`\u2014it ignores `NULL` rows completely, overstating average discount unless you write `AVG(COALESCE(discount, 0))`."
        ],
        "subsections": [
          {
            "title": "COUNT(*), COUNT(col), and COUNT(DISTINCT col)",
            "content": "Not all counts measure the same thing. `COUNT(*)` counts every row in the group; `COUNT(col)` skips rows where `col` is `NULL`; and `COUNT(DISTINCT col)` counts unique non-null values.\n\n#### Worked Example \u00b7 Comparing all three COUNT variants\n\nRunning on the 5-row `orders` table above (where `coupon_code` is NULL on rows 102 and 103, and `customer_id = 1` appears twice):\n\n```sql\nSELECT\n  COUNT(*)                    AS total_orders,\n  COUNT(coupon_code)          AS orders_with_coupon,\n  COUNT(DISTINCT customer_id) AS unique_customers,\n  SUM(amount)                 AS gross_revenue\nFROM orders;\n```\n\n| total_orders | orders_with_coupon | unique_customers | gross_revenue |\n| :--- | :--- | :--- | :--- |\n| 5 | 3 | 4 | 520.00 |"
          },
          {
            "title": "The Mechanics of GROUP BY, WHERE & HAVING",
            "content": "The `GROUP BY` clause defines the output grain: every non-aggregated column in `SELECT` must appear in `GROUP BY`. Remember the two filtering stages:\n\n- **WHERE:** Filters individual rows *before* groups are formed (cannot reference `SUM()` or `COUNT()`).\n\n- **HAVING:** Filters aggregated group buckets *after* `GROUP BY` computes the summaries.\n\n#### Worked Example \u00b7 Channel summary with WHERE + GROUP BY + HAVING\n\n```sql\nSELECT\n  channel,\n  COUNT(DISTINCT customer_id) AS active_customers,\n  SUM(amount)                 AS completed_revenue,\n  ROUND(AVG(amount), 2)       AS aov\nFROM orders\nWHERE status = 'completed'    -- Step 1: keep only rows 101 ($120), 103 ($85), 105 ($60)\nGROUP BY channel              -- Step 2: all 3 completed rows are 'web' (sum = $265)\nHAVING SUM(amount) >= 200;    -- Step 3: keep channels with >= $200 completed revenue\n```\n\n**Output:**\n\n| channel | active_customers | completed_revenue | aov |\n| :--- | :--- | :--- | :--- |\n| web | 2 | 265.00 | 88.33 |\n\nNotice `mobile` disappeared in Step 1 because order 102 was `cancelled` and order 104 had `NULL` status. If mobile had a completed $50 order, Step 3 (`HAVING`) would drop it after grouping."
          },
          {
            "title": "Conditional Aggregation (Pivot-Style Metrics)",
            "content": "Using `CASE WHEN` inside `SUM()` or `COUNT()` computes multiple segment metrics in one pass without extra joins.\n\n#### Worked Example \u00b7 Revenue breakdown by status in one table scan\n\n```sql\nSELECT\n  channel,\n  SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END) AS completed_rev,\n  SUM(CASE WHEN status = 'cancelled' THEN amount ELSE 0 END) AS cancelled_rev\nFROM orders\nGROUP BY channel;\n```\n\n| channel | completed_rev | cancelled_rev |\n| :--- | :--- | :--- |\n| web | 265.00 | 0.00 |\n| mobile | 0.00 | 45.00 |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "joins",
        "title": "Joins",
        "lead": "Real business data is normalized across separate tables. Joins stitch tables together based on shared keys. Knowing how each join treats unmatched rows\u2014and spotting duplicate keys before they multiply metrics\u2014is essential for accurate reporting.",
        "why_it_matters": "The two deadliest bugs in analytics SQL are accidental `INNER JOIN` filters (quietly deleting orders from new/unregistered customers) and one-to-many fan-outs (silently doubling or tripling company revenue).",
        "key_ideas": [
          "Always check row counts before and after a join (`COUNT(*)`) to catch silent drops or fan-outs.",
          "Use `LEFT JOIN` when your left table holds facts (orders, events) you must never drop.",
          "Aggregate many-side child tables to the parent grain in a CTE before joining to avoid multiplying parent amounts."
        ],
        "pitfalls": [
          "Adding a right-table filter in `WHERE` (`LEFT JOIN customers c ... WHERE c.country = 'US'`), which turns your `LEFT JOIN` into an `INNER JOIN` by dropping unmatched `NULL` rows. Put right-table conditions inside `ON ... AND c.country = 'US'` instead.",
          "Joining on non-unique columns or keys with `NULL`s without understanding key cardinality (1:1 vs 1:N vs M:N)."
        ],
        "subsections": [
          {
            "title": "Join Archetypes With Sample Tables",
            "content": "Consider two small tables\u2014`orders_small` (3 rows) and `customers` (3 rows). Notice order `o3` has `cust_id = 99` (no matching customer) and customer `3 (Cy)` has placed no orders:\n\n**Table: orders_small (left)**\n\n| order_id | cust_id | amount |\n| :--- | :--- | :--- |\n| o1 | 1 | 50 |\n| o2 | 2 | 80 |\n| o3 | 99 | 30 |\n\n**Table: customers (right)**\n\n| id | name |\n| :--- | :--- |\n| 1 | Ana |\n| 2 | Ben |\n| 3 | Cy |\n\n- **INNER JOIN:** Returns only rows that match in both tables (unmatched `o3` and `Cy` are dropped).\n\n- **LEFT (OUTER) JOIN:** Preserves every row from the left table; unmatched right columns become `NULL`.\n\n- **FULL OUTER JOIN:** Preserves every row from both tables, filling `NULL` on whichever side has no match.\n\n- **CROSS JOIN:** Pairs every left row with every right row (\\(3 \\times 3 = 9\\) rows), useful for building date/product grids.\n\n#### Worked Example \u00b7 Comparing INNER, LEFT, and FULL OUTER JOIN outputs\n\n```sql\n-- 1. INNER JOIN (returns 2 rows: o1, o2 \u2014 drops o3 and Cy!)\nSELECT o.order_id, c.name, o.amount\nFROM orders_small o\nINNER JOIN customers c ON o.cust_id = c.id;\n\n-- 2. LEFT JOIN (returns all 3 orders; o3 gets name = NULL)\nSELECT o.order_id, c.name, o.amount\nFROM orders_small o\nLEFT JOIN customers c ON o.cust_id = c.id;\n\n-- 3. FULL OUTER JOIN (returns 4 rows: o1, o2, o3, plus Cy with NULL order_id)\nSELECT o.order_id, c.name, o.amount\nFROM orders_small o\nFULL OUTER JOIN customers c ON o.cust_id = c.id;\n```\n\n**LEFT JOIN Result (3 rows, preserves all $160 revenue):**\n\n| order_id | name | amount |\n| :--- | :--- | :--- |\n| o1 | Ana | 50 |\n| o2 | Ben | 80 |\n| o3 | *NULL* | 30 |\n\n#### The Fan-Out Multiplication Bug (One-to-Many Join)\n\nIf an `orders` row ($100) has 3 matching rows in `order_items`, joining them directly produces 3 rows\u2014each still carrying `orders.amount = $100`. Summing `orders.amount` reports **$300 instead of $100**!\n\n#### Worked Example \u00b7 Fixing a Fan-Out Bug by Pre-Aggregating\n\n```sql\n-- WRONG: order 101 has 3 items -> shipping_fee ($10) is counted 3 times ($30)!\nSELECT SUM(o.shipping_fee) AS wrong_shipping_total\nFROM orders o\nJOIN order_items i ON o.order_id = i.order_id;\n\n-- RIGHT: aggregate child table to order grain FIRST, then join 1-to-1\nWITH item_totals AS (\n  SELECT order_id, COUNT(*) AS item_count, SUM(line_price) AS items_subtotal\n  FROM order_items\n  GROUP BY order_id\n)\nSELECT\n  o.order_id,\n  it.item_count,\n  it.items_subtotal + o.shipping_fee AS exact_order_total\nFROM orders o\nLEFT JOIN item_totals it ON o.order_id = it.order_id;\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "subqueries",
        "title": "Subqueries & CTEs",
        "lead": "Complex analytical questions require multi-stage transformations. Common Table Expressions (CTEs) break nested subqueries into clean, readable, top-down steps that teammates can audit effortlessly.",
        "why_it_matters": "Inside-out nested subqueries take minutes to decipher and hide subtle bugs. CTEs mirror how analysts think\u2014Step 1: clean, Step 2: compute first order, Step 3: aggregate cohort\u2014and let you test each intermediate step independently.",
        "key_ideas": [
          "Chain multiple CTEs with commas inside a single `WITH` keyword at the top of the query.",
          "Use scalar subqueries for single-number comparisons, or replace correlated subqueries with window functions for speed.",
          "Always use `NOT EXISTS` (or a `LEFT JOIN ... WHERE right.id IS NULL` anti-join) instead of `NOT IN`."
        ],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Common Table Expressions (WITH Clauses)",
            "content": "A CTE creates a named temporary result set scoped to one query. Each CTE can reference any earlier CTE defined above it.\n\n#### Worked Example \u00b7 Monthly new-user cohorts using chained CTEs\n\n```sql\nWITH first_orders AS (\n  -- Step 1: find each customer's very first completed order date\n  SELECT\n    customer_id,\n    MIN(order_date) AS first_order_date\n  FROM orders\n  WHERE status = 'completed'\n  GROUP BY customer_id\n),\ncohort_size AS (\n  -- Step 2: count how many new customers started in each month\n  SELECT\n    DATE_TRUNC('month', first_order_date) AS cohort_month,\n    COUNT(customer_id)                    AS new_users\n  FROM first_orders\n  GROUP BY 1\n)\nSELECT cohort_month, new_users\nFROM cohort_size\nORDER BY cohort_month;\n```\n\n**Sample Output:**\n\n| cohort_month | new_users |\n| :--- | :--- |\n| 2026-01-01 | 412 |\n| 2026-02-01 | 538 |\n| 2026-03-01 | 605 |"
          },
          {
            "title": "Scalar Subqueries vs Correlated Subqueries",
            "content": "A **scalar subquery** runs once and returns a single value (like an overall average). A **correlated subquery** references a column from the outer row and re-evaluates per row\u2014often cleaner and faster when rewritten as a CTE or window function.\n\n#### Worked Example \u00b7 Finding orders above the company average\n\n```sql\n-- Scalar subquery runs once: finds all orders above overall average ($104)\nSELECT order_id, customer_id, amount\nFROM orders\nWHERE amount > (SELECT AVG(amount) FROM orders);\n\n-- Correlated subquery: orders above THAT customer's own average\nSELECT o.order_id, o.customer_id, o.amount\nFROM orders o\nWHERE o.amount > (\n  SELECT AVG(o2.amount)\n  FROM orders o2\n  WHERE o2.customer_id = o.customer_id\n);\n```\n\n#### NOT EXISTS vs NOT IN with NULLs\n\nAlways prefer `WHERE NOT EXISTS (...)` over `WHERE id NOT IN (...)`. If a `NOT IN` subquery returns even a single `NULL`, the condition becomes `id != 1 AND id != NULL` = `UNKNOWN` for **every row**, returning zero rows!\n\n#### Worked Example \u00b7 Why NOT IN breaks when one NULL appears\n\n```sql\n-- Suppose churned_users contains (2, NULL)\n-- BUG: returns 0 rows even for active user id = 1!\nSELECT id, name FROM customers\nWHERE id NOT IN (SELECT user_id FROM churned_users);\n\n-- SAFE: NOT EXISTS ignores NULLs and works reliably\nSELECT c.id, c.name\nFROM customers c\nWHERE NOT EXISTS (\n  SELECT 1 FROM churned_users cu\n  WHERE cu.user_id = c.id\n);\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "window",
        "title": "Window functions",
        "lead": "Unlike `GROUP BY`, which collapses rows into one summary per group, window functions compute metrics across related rows (a \"window\") **while keeping every original row intact**.",
        "why_it_matters": "Ranking top products per category, deduplicating event logs, calculating 7-day rolling revenue, and computing month-over-month growth all require window functions. They also appear in almost every data analyst SQL interview.",
        "key_ideas": [
          "Window functions run after `GROUP BY` and `HAVING`, and preserve individual row grain.",
          "`PARTITION BY` resets the calculation per group (like `GROUP BY` without collapsing rows).",
          "You cannot filter a window result directly in `WHERE`\u2014wrap it in a CTE or use `QUALIFY` (Snowflake/BigQuery/DuckDB)."
        ],
        "pitfalls": [
          "Writing `WHERE ROW_NUMBER() OVER (...) = 1` in Postgres/MySQL\u2014window functions execute after `WHERE`, so wrap in a CTE first.",
          "Forgetting `ROWS BETWEEN ...` when computing running sums with duplicate dates: default `RANGE BETWEEN` groups equal `ORDER BY` keys together and jumps tied rows!"
        ],
        "subsections": [
          {
            "title": "Ranking Functions: ROW_NUMBER, RANK & DENSE_RANK",
            "content": "When scores tie, the three ranking functions behave differently. Suppose four orders for Ana and Ben are ranked by revenue descending (100, 100, 80):\n\n- `ROW_NUMBER()`: Unique sequential integers with no ties: **1, 2, 3**.\n\n- `RANK()`: Ties share a rank and leave gaps afterwards: **1, 1, 3**.\n\n- `DENSE_RANK()`: Ties share a rank with no gaps afterwards: **1, 1, 2**.\n\n#### Worked Example \u00b7 Side-by-side ranking on tied product sales\n\n```sql\nSELECT\n  product,\n  revenue,\n  ROW_NUMBER() OVER (ORDER BY revenue DESC) AS row_num,\n  RANK()       OVER (ORDER BY revenue DESC) AS rnk,\n  DENSE_RANK() OVER (ORDER BY revenue DESC) AS dense_rnk\nFROM product_sales;\n```\n\n| product | revenue | row_num | rnk | dense_rnk |\n| :--- | :--- | :--- | :--- | :--- |\n| Laptop | 1000 | 1 | 1 | 1 |\n| Tablet | 1000 | 2 | 1 | 1 |\n| Monitor | 750 | 3 | 3 | 2 |\n| Mouse | 200 | 4 | 4 | 3 |\n\n**Deduplication pattern:** To keep only each customer's latest order, filter `WHERE rn = 1` inside a CTE using `ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn`."
          },
          {
            "title": "Navigation Functions: LAG & LEAD",
            "content": "`LAG(col, 1)` fetches the value from 1 row earlier in the partition; `LEAD(col, 1)` fetches 1 row ahead. Both eliminate expensive self-joins when computing growth rates or time between user events.\n\n#### Worked Example \u00b7 Day-over-day revenue change with LAG()\n\n```sql\nSELECT\n  day,\n  revenue,\n  LAG(revenue, 1) OVER (ORDER BY day)                  AS prev_day_rev,\n  revenue - LAG(revenue, 1) OVER (ORDER BY day)        AS daily_change\nFROM daily_sales;\n```\n\n| day | revenue | prev_day_rev | daily_change |\n| :--- | :--- | :--- | :--- |\n| 2026-05-01 | 500 | *NULL* | *NULL* |\n| 2026-05-02 | 650 | 500 | +150 |\n| 2026-05-03 | 600 | 650 | -50 |"
          },
          {
            "title": "Running Totals & Moving Averages (Window Frames)",
            "content": "Add a `ROWS BETWEEN ...` frame inside `OVER()` to compute cumulative totals or trailing rolling averages per customer or across calendar dates.\n\n#### Worked Example \u00b7 Cumulative spend per customer + 3-row moving average\n\n```sql\nSELECT\n  customer_id,\n  order_date,\n  revenue,\n  SUM(revenue) OVER (\n    PARTITION BY customer_id\n    ORDER BY order_date\n    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n  ) AS cumulative_spend,\n  ROUND(AVG(revenue) OVER (\n    PARTITION BY customer_id\n    ORDER BY order_date\n    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW\n  ), 2) AS rolling_3_order_avg\nFROM customer_orders;\n```\n\n| customer_id | order_date | revenue | cumulative_spend | rolling_3_order_avg |\n| :--- | :--- | :--- | :--- | :--- |\n| 1 | 2026-01-05 | 100 | 100 | 100.00 |\n| 1 | 2026-02-10 | 200 | 300 | 150.00 |\n| 1 | 2026-03-15 | 300 | 600 | 200.00 |\n| 1 | 2026-04-02 | 400 | 1000 | 300.00 |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "performance",
        "title": "Query performance",
        "lead": "A query that finishes in 1 second on 10,000 rows can time out or burn warehouse budget on a billion rows. Reading execution plans, writing sargable filters, and pruning partitions turns sluggish queries into fast pipelines.",
        "why_it_matters": "In Snowflake and BigQuery, scanning 500 GB instead of 500 MB because of a missing partition filter or `SELECT *` costs 100\u00d7 more money and stalls BI dashboards.",
        "key_ideas": [
          "Keep indexed or partitioned columns \"naked\" (unwrapped) on the left side of `WHERE` comparisons.",
          "Prefer `created_at >= '2026-01-01' AND created_at < '2026-02-01'` over `DATE_TRUNC(...) = ...`.",
          "Always filter large fact tables before joining, and prune unneeded columns early."
        ],
        "pitfalls": [
          "Using `SELECT DISTINCT` as a band-aid to hide duplicate rows caused by a broken join (it slows queries and masks bugs).",
          "Using leading wildcards like `WHERE email LIKE '%@gmail.com'`, which cannot use standard B-tree indexes."
        ],
        "subsections": [
          {
            "title": "Reading Execution Plans (EXPLAIN ANALYZE)",
            "content": "Running `EXPLAIN ANALYZE` before a query displays the optimizer's actual steps, row estimates, and wall-clock time:\n\n- **Seq Scan (Full Table Scan):** Reads every page on disk because no index or partition filter applies.\n\n- **Index Scan / Index Only Scan:** Jumps via a B-tree index straight to matching rows in milliseconds.\n\n- **Hash Join vs Nested Loop:** Nested loops compare pairs in \\(O(N \\times M)\\) without an index; Hash Joins hash the smaller table in memory for \\(O(N + M)\\) throughput.\n\n#### Non-Sargable Predicates\n\nWrapping an indexed column inside a function (`YEAR(created_at)`, `LOWER(email)`) forces the engine to compute the function for every row, disabling the B-tree index.\n\n#### Worked Example \u00b7 Fixing a slow non-sargable query with EXPLAIN ANALYZE\n\n```sql\n-- SLOW (Non-Sargable): function on indexed column forces Seq Scan\nEXPLAIN ANALYZE\nSELECT order_id, amount FROM orders_10m\nWHERE EXTRACT(YEAR FROM created_at) = 2026;\n-- Plan: Seq Scan on orders_10m (cost=0..248100 rows=840000) (actual time=1248.4 ms)\n\n-- FAST (Sargable): open range lets the B-tree index seek directly\nEXPLAIN ANALYZE\nSELECT order_id, amount FROM orders_10m\nWHERE created_at >= '2026-01-01'\n  AND created_at <  '2027-01-01';\n-- Plan: Index Scan using idx_orders_created_at (actual time=4.2 ms) \u2014 ~300x faster!\n```"
          },
          {
            "title": "Warehouse Partition Pruning & Pre-Filtering",
            "content": "Cloud warehouses partition huge event tables by date (e.g. `event_date`). Filtering on the partition key and selecting only needed columns cuts bytes scanned dramatically.\n\n#### Worked Example \u00b7 BigQuery / Snowflake cost-saving query\n\n```sql\n-- BAD: SELECT * + no partition filter -> scans 2.4 TB (~$12 per query!)\nSELECT * FROM analytics.page_views WHERE user_id = 4291;\n\n-- GOOD: explicit columns + partition filter -> scans 1.8 GB (< $0.01)\nSELECT view_timestamp, page_url, device_type\nFROM analytics.page_views\nWHERE event_date BETWEEN '2026-11-01' AND '2026-11-30'\n  AND user_id = 4291;\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Trace the logical order of SQL execution from FROM to ORDER BY",
          "Handle NULL comparisons and three-valued logic without dropping records",
          "Select correct join types and prevent Cartesian product row duplication",
          "Structure complex multi-stage pipelines using Common Table Expressions",
          "Calculate rolling metrics, rankings, and lead/lag differences using window functions",
          "Diagnose query bottlenecks using EXPLAIN plans and write sargable predicates"
        ]
      }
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
            "desc": "Value below which 25% of observations fall.",
            "pronunciation": "\"Q sub 1\" (First Quartile, pronounced Q-one)",
            "plain_english": "In simple terms: Value below which 25% of observations fall."
          },
          {
            "sym": "Q_3",
            "name": "Third Quartile (75th Percentile)",
            "type": "\\mathbb{R}",
            "desc": "Value below which 75% of observations fall.",
            "pronunciation": "\"Q sub 3\" (Third Quartile, pronounced Q-three)",
            "plain_english": "In simple terms: Value below which 75% of observations fall."
          },
          {
            "sym": "\\text{IQR}",
            "name": "Interquartile Range",
            "type": "\\mathbb{R}^+",
            "desc": "Middle 50% spread of the data.",
            "pronunciation": "\"I-Q-R\" (Interquartile Range)",
            "plain_english": "In simple terms: Middle 50% spread of the data."
          }
        ],
        "explanation": "Tukey's IQR method identifies non-parametric outliers robustly, without assuming data normality.",
        "code": "q1, q3 = df['col'].quantile([0.25, 0.75])\niqr = q3 - q1\noutliers = df[(df['col'] < q1 - 1.5 * iqr) | (df['col'] > q3 + 1.5 * iqr)]",
        "spoken_reading": "I-Q-R equals Q sub 3 minus Q sub 1; lower fence equals Q sub 1 minus 1.5 times I-Q-R; upper fence equals Q sub 3 plus 1.5 times I-Q-R.",
        "step_by_step": [
          "Sort values and find Q_1 (25th percentile) and Q_3 (75th percentile).",
          "Subtract Q_1 from Q_3 to measure the middle 50 percent spread (IQR).",
          "Flag any observation below Q_1 - 1.5*IQR or above Q_3 + 1.5*IQR as a robust non-parametric outlier."
        ],
        "intuition": "Tukey's IQR method identifies non-parametric outliers robustly, without assuming data normality."
      }
    ],
    "key_takeaways": [
      "Vectorized NumPy/Pandas operations execute in compiled C extensions, running up to 100x faster than Python for-loops.",
      "Always check df.dtypes and memory usage using df.info(memory_usage='deep')."
    ],
    "deep_dive_topics": [
      {
        "id": "python-basics",
        "title": "Python essentials",
        "lead": "You don't need all of Python to analyse data. You need values and their types, two containers (the **list**, an ordered sequence, and the **dict**, a set of key-value pairs), loops, comprehensions and small functions. Almost every pandas line you write later is these pieces in disguise.",
        "why_it_matters": "API responses arrive as lists of dicts, config lives in dicts, and file names come in lists. When a pandas call fails, the error message talks about these basic types. Knowing them lets you read the traceback instead of guessing.",
        "key_ideas": [
          "A list is ordered and indexed from 0; a dict maps unique keys to values.",
          "A list of dicts is a table: one dict per row, one key per column.",
          "A comprehension is expression, loop and optional filter in one line.",
          "In a dict comprehension, a repeated key silently overwrites the earlier value.",
          "Types matter: text that looks like a number does not add like one."
        ],
        "pitfalls": [
          "Off-by-one indexing: `orders[1]` is the second order, not the first.",
          "Building a dict keyed by a non-unique field and losing rows without any error.",
          "Using a mutable default such as `def f(rows=[])`; the same list is reused across calls.",
          "Writing loops over millions of rows in plain Python when pandas or NumPy can do it in one vectorized call."
        ],
        "subsections": [
          {
            "title": "Records: a list of dicts",
            "content": "A natural way to hold a few orders in plain Python is a list where each item is a dict. You reach an order by its position (starting at 0) and a field by its key. This \"list of records\" shape is exactly what `pd.DataFrame(records)` turns into a table.\n\nEach value has a type, and the type decides what operations make sense. The classic analyst bug is a number stored as text: `\"42\" + \"8\"` gives `\"428\"`, not 50.\n\n| Type | Example | Analyst use | Watch out for |\n| :--- | :--- | :--- | :--- |\n| `int`, `float` | `3`, `42.5` | Counts, amounts | `0.1 + 0.2` is `0.30000000000000004` |\n| `str` | `\"paid\"` | Categories, ids, names | Numbers read as text |\n| `bool` | `True` | Flags, filters | `True` counts as 1 in a sum |\n| `list` | `[42, 18.5]` | Ordered items, file lists | Mutable: changes are shared |\n| `dict` | `{\"Ana\": 42}` | Lookups, records, config | Keys must be unique |\n| `None` | `None` | Missing value | Becomes `NaN` in pandas |\n\n#### Worked Example \u00b7 Parsing messy text numbers, dict lookups & DataFrame creation\n\n```python\nraw_price = \"$1,204.50\"\nclean_price = float(raw_price.replace(\"$\", \"\").replace(\",\", \"\"))   # 1204.5 (float, ready for math)\n\norders = [\n    {\"id\": 101, \"customer\": \"Ana\", \"amount\": 42.0},\n    {\"id\": 102, \"customer\": \"Ben\", \"amount\": 18.5},\n]\norders[1][\"amount\"]            # 18.5  (2nd item because indexing starts at 0)\norders[1].get(\"coupon\", \"NONE\") # \"NONE\" (safe lookup without crashing on missing keys)\n\nimport pandas as pd\ndf = pd.DataFrame(orders)      # turns list of dicts straight into a 2x3 table\n# Output:\n#     id customer  amount\n# 0  101      Ana    42.0\n# 1  102      Ben    18.5\n```"
          },
          {
            "title": "Loops and comprehensions",
            "content": "A **comprehension** builds a new list or dict from an existing one in a single expression. It reads left to right as \"give me *this*, for each item, if a condition holds\". It does the same work as a loop with `append`, in one line.\n\nStep through the six orders below. Switch to a dict comprehension keyed by customer and watch what happens when Ana appears twice.\n\nFunctions wrap a few lines you use more than once, with a name and parameters. f-strings format numbers for output: `f\"{x:,.2f}\"` prints 1234.5 as `1,234.50`.\n\n```python\norders = [\n    {\"id\": 101, \"customer\": \"Ana\", \"amount\": 42.0,  \"status\": \"paid\"},\n    {\"id\": 102, \"customer\": \"Ben\", \"amount\": 18.5,  \"status\": \"refunded\"},\n    {\"id\": 103, \"customer\": \"Ana\", \"amount\": 75.0,  \"status\": \"paid\"},\n]\n\n# list comprehension: amounts of paid orders\npaid = [o[\"amount\"] for o in orders if o[\"status\"] == \"paid\"]      # [42.0, 75.0]\n\n# dict comprehension: duplicate keys keep the LAST value\nlast_by_customer = {o[\"customer\"]: o[\"amount\"] for o in orders}     # {'Ana': 75.0, 'Ben': 18.5}\n\n# to total per customer, accumulate instead\ntotals = {}\nfor o in orders:\n    totals[o[\"customer\"]] = totals.get(o[\"customer\"], 0) + o[\"amount\"]\n\ndef with_vat(amount, rate=0.20):\n    \"\"\"Return amount including VAT, rounded to cents.\"\"\"\n    return round(amount * (1 + rate), 2)\n\nprint(f\"Paid revenue: {sum(paid):,.2f}\")                            # Paid revenue: 117.00\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Pull one field out of a list of dicts by index and key",
          "Rewrite a for-loop with append as a list comprehension with a filter",
          "Explain why a dict comprehension keyed by customer can return fewer entries than rows",
          "Write a small function with a default parameter and a docstring"
        ]
      },
      {
        "id": "numpy",
        "title": "NumPy",
        "lead": "NumPy gives Python one new object, the **ndarray**: a grid of numbers that all share one type, stored side by side in memory. Because of that, one line like `prices * units` multiplies a million pairs in compiled code, with no Python loop in sight. pandas columns are NumPy arrays underneath.",
        "why_it_matters": "Every fast pandas operation is a NumPy operation. Knowing arrays, axes and broadcasting explains why `df[\"amount\"] * 1.2` is instant, why `.apply` with a Python function is slow, and what \"shapes (3,4) (3,)\" means in an error.",
        "key_ideas": [
          "An ndarray is one type, one contiguous block, any number of dimensions.",
          "Vectorized operations run in compiled code; Python loops over elements are slow.",
          "`axis=0` collapses rows (one result per column); `axis=1` collapses columns.",
          "Broadcasting right-aligns shapes; sizes must match or be 1.",
          "Use `[:, None]` or `.reshape(-1, 1)` to turn a vector into a column."
        ],
        "pitfalls": [
          "Mixing up axes: `sum(axis=0)` gives column totals, not row totals.",
          "Expecting a length-3 vector to line up with 3 rows; it lines up with the last axis.",
          "Storing mixed types in one array, which turns everything into slow `object` or text.",
          "Using `==` to find missing values: `np.nan == np.nan` is False; use `np.isnan`."
        ],
        "subsections": [
          {
            "title": "Why arrays are fast",
            "content": "A Python list stores pointers to separate number objects scattered in memory, and a loop handles them one at a time. An array stores raw 8-byte numbers in one block, so a single compiled loop can sweep through it. Applying one operation to the whole array at once is called **vectorization**.\n\n#### Worked Example \u00b7 Vectorized math vs Python loop\n\n```python\nimport numpy as np\n\nprices = np.array([10.0, 25.0, 40.0])\nunits  = np.array([3, 2, 5])\n\n# Slow Python loop style: [p * u for p, u in zip(prices, units)]\n# Fast NumPy vectorized style (no loop):\ntotals = prices * units\nprint(totals)          # [ 30.  50. 200.]\nprint(totals.sum())    # 280.0\n```"
          },
          {
            "title": "Axes and broadcasting",
            "content": "A 2-D array has **axis 0** (down the rows) and **axis 1** (across the columns). `units.sum(axis=0)` collapses the rows and gives one total per column. **Broadcasting** lets arrays of different shapes combine: NumPy lines the shapes up from the right, and each pair of sizes must be equal or 1. A size-1 dimension is stretched to match, without copying data.\n\nPick two shapes and see whether they broadcast. A is units sold per store and quarter; B is a multiplier such as price per quarter or a per-store adjustment.\n\nIn real code you rarely write loops over arrays. You use vectorized arithmetic, reductions along an axis, boolean masks to filter, and `np.where` for if-else on every element.\n\n```python\nimport numpy as np\n\nunits = np.array([[12, 15, 11, 18],      # store A, quarters 1-4\n                  [ 8,  9, 10,  7],      # store B\n                  [20, 22, 19, 25]])     # store C\nprice = np.array([2.0, 3.0, 2.0, 4.0])   # one price per quarter, shape (4,)\n\nrevenue = units * price                  # (3, 4) * (4,) broadcasts to (3, 4)\nrevenue.sum(axis=1)                      # per store:   [163.  91. 244.]\nrevenue.sum(axis=0)                      # per quarter: [ 80. 138.  80. 200.]\n\nuplift = np.array([1.0, 1.1, 0.9])       # one factor per store, shape (3,)\nadjusted = revenue * uplift[:, None]     # reshape to (3, 1) first, or you get an error\n\nbig = revenue[revenue > 50]              # boolean mask keeps matching cells (1-D result)\nflag = np.where(revenue > 50, \"high\", \"low\")\ncentered = units - units.mean(axis=0)    # subtract each column's mean: (3, 4) - (4,)\n```\n\n#### Worked Example \u00b7 Exact output for axes, boolean mask & np.where\n\n```python\n# From revenue (3 stores x 4 quarters):\n# [[24, 45, 22, 72],\n#  [16, 27, 20, 28],\n#  [40, 66, 38, 100]]\n\nprint(revenue.sum(axis=1))    # [163.  91. 244.]  (1 total per store)\nprint(revenue.sum(axis=0))    # [ 80. 138.  80. 200.]  (1 total per quarter)\nprint(revenue[revenue > 50])  # [ 72.  66. 100.]\nprint(np.where(revenue > 50, \"high\", \"low\")[0])  # ['low' 'low' 'low' 'high']\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Explain why a vectorized sum beats a Python loop",
          "Predict the result shape of two arrays, or say why they won't broadcast",
          "Compute row and column totals with the right axis",
          "Filter an array with a boolean mask and label values with `np.where`"
        ]
      },
      {
        "id": "pandas",
        "title": "pandas fundamentals",
        "lead": "A pandas **DataFrame** is a table: an index that labels the rows, column names, and one typed column (a **Series**) per field. You load a file into one, then filter rows, pick columns, add calculated columns, group and sort, each as one readable line.",
        "why_it_matters": "pandas is where SQL thinking meets Python: `WHERE` becomes a boolean filter, `SELECT` becomes a column list, `GROUP BY` becomes `groupby`. It handles millions of rows on a laptop and connects to every chart, stats and ML library you will use.",
        "key_ideas": [
          "A DataFrame is an index plus named, typed columns; each column is a Series.",
          "Check `df.info()` and dtypes right after loading.",
          "Filter with boolean masks, select with a list of names, order with `sort_values`.",
          "Use `.loc` for label-based access and for every assignment.",
          "Method chains keep a transformation readable and free of stray variables."
        ],
        "pitfalls": [
          "Writing `df[df.a > 1 and df.b < 2]`; use `&` with parentheses around each condition.",
          "Chained assignment like `df[mask][\"flag\"] = 1`, which may change a copy and leave `df` untouched.",
          "Summing an `object` column of text numbers; convert with `pd.to_numeric` first.",
          "Forgetting that `groupby` drops rows whose key is missing unless you pass `dropna=False`."
        ],
        "subsections": [
          {
            "title": "Anatomy of a DataFrame",
            "content": "Every column has one **dtype**: `int64`, `float64`, `datetime64`, `bool` or `object` (usually text). Check dtypes first after every load. An amount column with dtype `object` means something like `\"$1,204.50\"` slipped in, and sums will fail or concatenate."
          },
          {
            "title": "Filter, select, sort",
            "content": "Filtering uses a **boolean mask**: `df[\"status\"] == \"paid\"` gives True or False per row, and `df[mask]` keeps the True rows. Combine conditions with `&` and `|`, each wrapped in parentheses. A list of names selects columns, and `sort_values` orders rows. Try the three on a mini `orders` table."
          },
          {
            "title": "Selecting by label or by position",
            "content": "Square brackets cover the common cases. For anything more precise, use `.loc` (by labels and masks) or `.iloc` (by integer position). Write new values with `.loc` too, so pandas changes the original DataFrame rather than a temporary copy.\n\n| You want | Write | Note |\n| :--- | :--- | :--- |\n| One column | `df[\"amount\"]` | Returns a Series |\n| Several columns | `df[[\"customer\", \"amount\"]]` | A list inside the brackets |\n| Rows matching a condition | `df[df[\"amount\"] >= 50]` | Boolean mask |\n| Rows and columns by label | `df.loc[mask, [\"customer\", \"amount\"]]` | Slices include the end label |\n| Rows and columns by position | `df.iloc[:10, :3]` | Slices exclude the end, like Python |\n| Set values safely | `df.loc[mask, \"flag\"] = True` | Avoids chained assignment |\n\n#### Worked Example \u00b7 .loc vs .iloc on the 5-row orders DataFrame\n\n```python\n# Index labels are [1001, 1002, 1003, 1004, 1005]\ndf.loc[1001:1002, [\"customer\", \"amount\"]]\n# Output (inclusive of label 1002!):\n#      customer  amount\n# 1001      Ana    42.0\n# 1002      Ben    18.5\n\ndf.iloc[0:2, [0, 2]]\n# Output (position 2 is excluded!):\n#      customer  amount\n# 1001      Ana    42.0\n# 1002      Ben    18.5\n```"
          },
          {
            "title": "Chains: from file to answer",
            "content": "Most analyses are a short chain of verbs. Writing them as a **method chain**, one verb per line, reads top to bottom like a recipe and leaves no half-finished variables lying around.\n\n```python\nimport pandas as pd\n\ndf = pd.read_csv(\"orders.csv\", parse_dates=[\"order_date\"])\ndf.info()                      # rows, columns, dtypes, non-null counts\ndf.head()                      # first 5 rows\ndf[\"status\"].value_counts()    # how many paid, pending, refunded\n\nby_region = (\n    df\n    .query('status == \"paid\" and amount >= 50')\n    .assign(net=lambda d: d[\"amount\"] - d[\"discount\"])\n    .groupby(\"region\", as_index=False)\n    .agg(revenue=(\"net\", \"sum\"), orders=(\"order_id\", \"count\"))\n    .sort_values(\"revenue\", ascending=False)\n)\n\n# the same filter without query()\nmask = (df[\"status\"] == \"paid\") & (df[\"amount\"] >= 50)    # parentheses are required\ndf.loc[mask, [\"customer\", \"amount\"]].sort_values(\"amount\", ascending=False)\n```\n\n#### Worked Example \u00b7 Inspecting df.dtypes & printed by_region output\n\n```python\n# 1. Catch string numbers before summing\nbad = pd.Series([\"$1,204.50\", \"$42.00\"])\nclean = pd.to_numeric(bad.str.replace(r\"[$,]\", \"\", regex=True))\n# clean -> dtype: float64  [1204.5, 42.0]\n\n# 2. Printed output of the by_region chain above:\n#   region   revenue  orders\n# 0  North  18420.50     194\n# 1   West  12110.00     132\n# 2  South   9850.25     118\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Load a CSV, parse its dates and read its dtypes",
          "Filter rows with two conditions and select two columns in one line",
          "Explain the difference between `.loc` and `.iloc`",
          "Write a groupby with named aggregations, sorted by the result"
        ]
      },
      {
        "id": "wrangling",
        "title": "Merging & reshaping",
        "lead": "Real questions span several tables, and the table you have is rarely the shape you need. `merge` joins tables on a key, like SQL `JOIN`. `pivot_table` turns a long list of facts into a grid, and `melt` turns a grid back into a long list.",
        "why_it_matters": "A bad join is the most common way an analysis silently goes wrong: revenue doubles because a lookup table had duplicate keys, or orders vanish because an inner join dropped unknown customers. Reshaping is how you get data into the form a chart or a model expects.",
        "key_ideas": [
          "`how` sets which unmatched rows survive: inner, left, right or outer.",
          "Duplicate keys multiply rows; `validate=\"m:1\"` turns that into an error.",
          "`indicator=True` shows where each row came from.",
          "Long data suits grouping and plotting; wide data suits reading.",
          "`pivot` fails on duplicates; `pivot_table` aggregates them."
        ],
        "pitfalls": [
          "Using an inner join by default and silently dropping orders with unknown customers.",
          "Merging on keys with different dtypes (`\"1\"` against `1`) and getting no matches.",
          "Forgetting that `pivot_table` averages by default when you wanted a sum.",
          "Not checking `len()` before and after every merge."
        ],
        "subsections": [
          {
            "title": "Join types and row counts",
            "content": "`how=` decides which unmatched rows survive. **inner** keeps only matches, **left** keeps every left row, **right** every right row, **outer** everything. Unmatched cells become `NaN`. Always compare row counts before and after a merge.\n\nThe real danger is a **duplicate key** on the side you expected to be unique. Every matching order is repeated once per duplicate, so sums inflate. Pass `validate=\"m:1\"` and pandas raises an error instead."
          },
          {
            "title": "Long and wide",
            "content": "**Long** (tidy) data has one row per fact: region, month, revenue. **Wide** data spreads one variable across columns: a row per region, a column per month. Long is best for grouping, plotting with seaborn and storing. Wide is best for reading and for spreadsheets.\n\n`pivot` only rearranges, so it fails if two rows land in the same cell. `pivot_table` aggregates those rows with `aggfunc` (mean by default, so pass `\"sum\"` for revenue).\n\n```python\nimport pandas as pd\n\n# join: every order keeps its row, customer columns are added\nmerged = orders.merge(\n    customers, on=\"customer_id\", how=\"left\",\n    validate=\"m:1\",          # raise if customers has duplicate ids\n    indicator=True,          # adds _merge: both / left_only / right_only\n)\nassert len(merged) == len(orders)\nmerged[\"_merge\"].value_counts()          # how many orders had no customer?\n\n# stack files with the same columns (e.g. one export per month)\nall_months = pd.concat([jan, feb, mar], ignore_index=True)\n\n# long -> wide\nwide = sales.pivot_table(index=\"region\", columns=\"month\",\n                         values=\"revenue\", aggfunc=\"sum\", fill_value=0)\n\n# wide -> long\nlong = wide.reset_index().melt(id_vars=\"region\", var_name=\"month\",\n                               value_name=\"revenue\")\n```\n\n#### Worked Example \u00b7 Output of .merge() with _merge indicator & pivot_table()\n\n```python\nprint(merged[[\"order_id\", \"customer_id\", \"name\", \"_merge\"]])\n#   order_id  customer_id name     _merge\n# 0       o1            1  Ana       both\n# 1       o2            2  Ben       both\n# 2       o5            9  NaN  left_only   <- unmatched customer\n\nprint(wide)\n# month   Feb  Jan  Mar\n# region\n# North   135  120  150\n# South    80   90  110\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Predict the row count of inner, left and outer joins on a small example",
          "Spot and prevent a fan-out join with `validate`",
          "Turn a long table into a wide one with `pivot_table` and back with `melt`",
          "Explain when `pivot` raises an error and how to fix it"
        ]
      },
      {
        "id": "notebooks",
        "title": "Notebooks & reproducibility",
        "lead": "A Jupyter notebook mixes code, output and notes, which makes it perfect for exploring. Behind the page sits a **kernel**, a running Python process that remembers every variable from every cell you ran, in the order you ran them. The page shows the code; the kernel holds the truth. When the two drift apart, your numbers stop being reproducible.",
        "why_it_matters": "A number in a deck has to be reproducible next month by you or a colleague. A notebook that only works when cells run in one forgotten order produces numbers nobody can defend. \"Restart and run all\" is the cheapest audit you will ever run.",
        "key_ideas": [
          "The kernel remembers everything you ran, in the order you ran it, including deleted cells.",
          "Execution counts that jump or go backwards mean the page doesn't describe the state.",
          "Cells that modify data in place are not safe to rerun; derive new columns instead.",
          "\"Restart and run all\" before sharing is a fast reproducibility test.",
          "Pin the environment, use relative paths, keep raw data read-only and fix seeds."
        ],
        "pitfalls": [
          "Deleting a cell that defined a variable, which keeps working until the next restart.",
          "Sharing a notebook whose outputs came from an older version of the code.",
          "Hard-coding absolute file paths that only exist on your laptop.",
          "Overwriting the raw export with cleaned data, so you can never redo the cleaning."
        ],
        "subsections": [
          {
            "title": "Execution order is state",
            "content": "The number in `In [n]` next to a cell is the order it ran. If those numbers don't increase from top to bottom, the outputs on the page came from a history you can't see. A cell that changes data in place, such as adding VAT to a column, gives a different answer every time you rerun it.\n\nRun the cells below in any order you like. Rerun the VAT cell, run the total before the VAT, or print before computing anything, and watch the kernel's memory."
          },
          {
            "title": "Make it reproducible",
            "content": "Reproducible means someone else, on another day, gets the same numbers from the same inputs. Four habits get you most of the way, and a scripted \"restart and run all\" proves it.\n\n```python\n# first cell: everything the notebook depends on, in one place\nfrom pathlib import Path\nimport numpy as np\nimport pandas as pd\n\nDATA = Path(\"data/raw\")              # relative to the project, never your home folder\nVAT_RATE = 0.20\nrng = np.random.default_rng(42)      # fixed seed: the same sample every run\n\n# never modify a column in place twice: derive a new one instead\ndf = pd.read_csv(DATA / \"orders.csv\")\ndf = df.assign(amount_gross=df[\"amount\"] * (1 + VAT_RATE))   # safe to rerun\n\n# from a terminal: rerun the whole notebook in a fresh kernel\n#   pip freeze > requirements.txt\n#   jupyter nbconvert --to notebook --execute report.ipynb\n```\n\n#### Worked Example \u00b7 Why mutating in place breaks reproducibility\n\n```python\n# NON-IDEMPOTENT (dangerous if cell runs twice):\ndf[\"amount\"] *= 1.2\n# Run 1: $100 -> $120.00 | Run 2: $120 -> $144.00 (44% inflated!)\n\n# IDEMPOTENT (safe no matter how many times you run the cell):\ndf = df.assign(amount_gross=df[\"amount\"] * 1.2)\n# Run 1: amount_gross = $120.00 | Run 2: amount_gross = $120.00\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Read execution counts and say whether the outputs can be trusted",
          "Rewrite an in-place cell so it gives the same result when rerun",
          "Set up a first cell with imports, paths, constants and a seed",
          "Rerun a notebook from a fresh kernel from the command line"
        ]
      },
      {
        "id": "reusable-code",
        "title": "Writing reusable analysis code",
        "lead": "The first time you answer a question, a notebook cell is fine. The third time you copy that cell and change one word, you have three versions to keep in sync. Turning the repeated block into a **function** with parameters gives you one place to read, test and fix, and a report you can rerun on next week's file in seconds.",
        "why_it_matters": "Most analyst work is recurring: weekly KPIs, monthly reviews, the same cut for a new region. Reusable functions cut that work to a single call, and they make your numbers consistent because every report runs the same logic.",
        "key_ideas": [
          "Copy the code a second time? Make it a function the third time at the latest.",
          "Whatever differs between copies becomes a parameter, ideally with a sensible default.",
          "Functions should take a DataFrame and return a new one, without changing the input.",
          "A docstring and a tiny test document what the function promises.",
          "Move stable functions into a module that notebooks and scheduled jobs both import."
        ],
        "pitfalls": [
          "Functions that read global variables from the notebook instead of taking parameters.",
          "Mutating the input DataFrame inside a function, so calling it twice changes results.",
          "One giant function that loads, cleans, plots and emails; keep each step small.",
          "Abstracting too early: write it once plainly, refactor when the second copy appears."
        ],
        "subsections": [
          {
            "title": "Copy-paste versus a function",
            "content": "Look for the parts that change between copies: a region name, a threshold, a date range. Those become **parameters**. Everything else becomes the function body. A bug fixed in the body is fixed for every report at once.\n\nDrag the sliders. The left panel counts lines of code as you add reports; the right panel runs the function with your parameters on a small customer table."
          },
          {
            "title": "From notebook to module",
            "content": "Once functions settle, move them into a `.py` file and import them. The notebook shrinks to a short story of calls and charts, the functions can be tested, and a scheduler can run the same code without a notebook at all.\n\n```python\n# src/analysis.py\nimport pandas as pd\n\ndef revenue_report(df: pd.DataFrame, region: str, min_total: float = 100, top_n: int = 3) -> pd.DataFrame:\n    \"\"\"Top customers in one region by total paid revenue.\n\n    Customers below min_total are dropped. Returns columns customer, total.\n    \"\"\"\n    totals = (\n        df.loc[(df[\"region\"] == region) & (df[\"status\"] == \"paid\")]\n          .groupby(\"customer\", as_index=False)[\"amount\"].sum()\n          .rename(columns={\"amount\": \"total\"})\n    )\n    return (totals.loc[totals[\"total\"] >= min_total]\n                  .nlargest(top_n, \"total\")\n                  .reset_index(drop=True))\n\n# tests/test_analysis.py  (run with: pytest)\ndef test_min_total_is_inclusive():\n    df = pd.DataFrame({\"region\": [\"West\"] * 2, \"status\": [\"paid\"] * 2,\n                       \"customer\": [\"Ivy\", \"Jo\"], \"amount\": [100.0, 99.0]})\n    out = revenue_report(df, \"West\", min_total=100)\n    assert out[\"customer\"].tolist() == [\"Ivy\"]\n```\n\n#### Worked Example \u00b7 Calling the module function & running pytest\n\n```python\n# In notebook or Monday scheduled script:\nfrom src.analysis import revenue_report\ntop_west = revenue_report(orders_df, region=\"West\", min_total=100, top_n=2)\nprint(top_west)\n#   customer   total\n# 0      Ivy  480.00\n# 1     Liam  215.50\n\n# Terminal verification:\n# $ pytest\n# 1 passed in 0.14s\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Turn three copied blocks into one function with parameters and defaults",
          "Write a docstring that says what goes in and what comes out",
          "Write a pytest test on a three-row DataFrame",
          "Import your own module from a notebook and rerun a report on a new file"
        ]
      }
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
            "desc": "Minimum single-character insertions, deletions, or substitutions to transform s_1 to s_2.",
            "pronunciation": "\"Lev of s-one, s-two\" (Levenshtein edit distance)",
            "plain_english": "In simple terms: Minimum single-character insertions, deletions, or substitutions to transform s_1 to s_2."
          },
          {
            "sym": "|s_1|, |s_2|",
            "name": "String Lengths",
            "type": "\\mathbb{N}",
            "desc": "Character counts of candidate strings.",
            "pronunciation": "\"|s_1|, |s_2|\" (symbol variable)",
            "plain_english": "In simple terms: Character counts of candidate strings."
          }
        ],
        "explanation": "Standard metric for fuzzy string matching, entity deduplication, and customer name standardization.",
        "code": "similarity = 1.0 - (levenshtein_distance(s1, s2) / max(len(s1), len(s2)))",
        "spoken_reading": "String similarity between s sub 1 and s sub 2 equals 1 minus the Levenshtein edit distance of s sub 1 and s sub 2 divided by the maximum length of s sub 1 and s sub 2.",
        "step_by_step": [
          "Count minimum single-character insertions, deletions, or substitutions needed to turn string s_1 into s_2.",
          "Divide by the length of the longer string to normalize the distance between 0 and 1.",
          "Subtract from 1 so 1.0 means exact match and values above 0.85 catch near-duplicate typos."
        ],
        "intuition": "Standard metric for fuzzy string matching, entity deduplication, and customer name standardization."
      }
    ],
    "key_takeaways": [
      "Treat missing data systematically: MCAR (Missing Completely at Random), MAR (Missing at Random), or MNAR (Missing Not at Random).",
      "Enforce data contracts with Great Expectations or Pydantic to catch schema drift before ingestion."
    ],
    "deep_dive_topics": [
      {
        "id": "missing",
        "title": "Missing values",
        "lead": "A blank cell is a fact about how the data was collected. Before you fill or drop anything, ask *why* the value is missing, because the answer decides which fix keeps your averages honest and which one quietly bends them.",
        "why_it_matters": "Pandas, SQL and spreadsheets all skip blanks in `AVG` by default, so a column with 20% missing values silently becomes an average of the other 80%. If the missing rows are your biggest customers, every revenue-per-customer number you report will be too low.",
        "key_ideas": [
          "Measure blanks per column and per segment before choosing a fix.",
          "MCAR, MAR and MNAR describe why values are missing, and that decides which fix is safe.",
          "`AVG`, `mean()` and spreadsheet `AVERAGE` silently ignore blanks.",
          "Mean and median fills keep rows but shrink spread; group-wise fills use the column that explains the gap.",
          "A `was_missing` flag keeps the fix visible to anyone who uses the table later."
        ],
        "pitfalls": [
          "Filling with 0 when blank means \"unknown\", which drags averages down.",
          "Dropping rows without checking who gets dropped (often your biggest or newest customers).",
          "Treating the strings `\"N/A\"`, `\"-\"` or `\"\"` as real values instead of nulls.",
          "Filling before splitting train and test data for a model, which leaks information."
        ],
        "subsections": [
          {
            "title": "Three reasons a value goes missing",
            "content": "Statisticians name three patterns. **MCAR** (missing completely at random) means the gaps are pure accident, like a form that crashed now and then. **MAR** (missing at random) means the gaps depend on *another* column you can see, such as enterprise accounts that are invoiced offline. **MNAR** (missing not at random) means the gap depends on the hidden value itself, such as people with high incomes skipping the income field."
          },
          {
            "title": "Count before you fix",
            "content": "Always measure the damage per column first. A column with 0.3% blanks and one with 40% blanks need different treatment, and a sudden jump in blanks after a release is often a tracking bug, not customer behaviour.\n\n```python\nimport pandas as pd\n\ncustomers = pd.read_csv(\"crm_export.csv\")\n# share of missing values per column, worst first\nprint(customers.isna().mean().sort_values(ascending=False).round(3))\n\n# is missingness linked to another column? (MAR check)\nprint(customers[\"annual_spend\"].isna().groupby(customers[\"plan\"]).mean())\n\n# fill within each plan, and keep a flag so the fill stays visible\ncustomers[\"spend_was_missing\"] = customers[\"annual_spend\"].isna()\ncustomers[\"annual_spend\"] = customers[\"annual_spend\"].fillna(\n    customers.groupby(\"plan\")[\"annual_spend\"].transform(\"median\"))\n```\n\n```sql\n-- COUNT(col) skips NULLs, so the difference is the number of blanks\nSELECT plan,\n       COUNT(*)                       AS customers,\n       COUNT(*) - COUNT(annual_spend) AS missing_spend,\n       ROUND(AVG(annual_spend), 0)    AS avg_spend_known_only\nFROM crm_customers\nGROUP BY plan;\n```"
          },
          {
            "title": "Compare the strategies on one column",
            "content": "Below, 25 customers have a known true `annual_spend`, but the export lost 5 values. Three of the five are Enterprise accounts. Switch strategies and watch the mean, median and spread move compared with the truth, which you never get to see in real life."
          },
          {
            "title": "What each fill does to your numbers",
            "content": "Every fill trades one distortion for another. Mean and median fills keep row counts but pile values onto one number, which shrinks the spread and weakens correlations. Filling with 0 is right only when blank truly means zero, such as \"no refunds\".\n\n| Strategy | Use when | Cost |\n| :--- | :--- | :--- |\n| Drop rows | Few blanks (under ~5%) and MCAR | Smaller sample; biased if not MCAR |\n| Fill with 0 or a constant | Blank really means \"none\" | Wrong anywhere else |\n| Mean / median | Quick model input, MCAR | Shrinks spread, adds a spike |\n| Group median | MAR on a column you have | Needs enough rows per group |\n| Flag + fill | Missingness itself might matter | One more column to explain |\n| Leave null, report it | MNAR or a key business figure | Honest but less convenient |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Report the share of blanks per column and per segment in pandas and SQL",
          "Classify a missing-data situation as MCAR, MAR or MNAR and justify it",
          "Explain why mean imputation shrinks the standard deviation",
          "Fill a column with a group median and add a `was_missing` flag"
        ]
      },
      {
        "id": "duplicates",
        "title": "Duplicates & keys",
        "lead": "Every table should have a **grain**: a sentence that says what one row is, such as \"one row per customer\" or \"one row per order line\". The **key** is the column, or set of columns, that makes each row unique at that grain. Duplicates are rows that break the grain, and they inflate every count and sum built on top.",
        "why_it_matters": "A CRM where sales reps re-enter the same customer will report more customers than you have. Worse, joining orders to a customer table with duplicate keys multiplies order rows, so revenue doubles on the dashboard without anyone noticing.",
        "key_ideas": [
          "Write the grain of every table in one sentence, then test that the key is unique at that grain.",
          "Normalize text keys (trim, lowercase) before comparing them.",
          "Choose the survivor with an explicit rule such as latest `updated_at`, and log merged ids.",
          "A key that is too loose (name only) merges different people; one that is too strict (raw email) misses duplicates.",
          "Duplicate keys on the \"one\" side of a join silently multiply sums."
        ],
        "pitfalls": [
          "Running `SELECT DISTINCT *` and calling it deduplicated; fuzzy duplicates survive.",
          "Deduplicating on name alone, which merges different people with common names.",
          "Letting nulls match each other: two blank phone numbers are not the same phone.",
          "Keeping the first row in export order instead of a reproducible rule."
        ],
        "subsections": [
          {
            "title": "Exact duplicates and fuzzy duplicates",
            "content": "**Exact duplicates** are identical rows, usually from an export or load that ran twice. **Fuzzy duplicates** are the same real-world entity typed differently: `ANA.LOPEZ@mail.com` and `ana.lopez@mail.com `. To catch those you normalize the key first, then group, then keep one *survivor* per group with an explicit rule such as \"most recently updated\".\n\n```sql\n-- 1. Is customer_id really unique? Any row returned breaks the grain.\nSELECT customer_id, COUNT(*) AS n\nFROM crm_customers\nGROUP BY customer_id\nHAVING COUNT(*) > 1;\n\n-- 2. Keep one survivor per normalized email: the latest update wins\nWITH ranked AS (\n  SELECT *,\n         ROW_NUMBER() OVER (\n           PARTITION BY LOWER(TRIM(email))\n           ORDER BY updated_at DESC, customer_id\n         ) AS rn\n  FROM crm_customers\n)\nSELECT * FROM ranked WHERE rn = 1;\n```\n\n```python\ndf[\"email_key\"] = df[\"email\"].str.strip().str.lower()\nprint(df.duplicated(subset=\"email_key\").sum(), \"duplicate rows\")\n\nclean = (df.sort_values(\"updated_at\")\n           .drop_duplicates(subset=\"email_key\", keep=\"last\"))\nassert clean[\"email_key\"].is_unique\n```"
          },
          {
            "title": "Pick the key, see what collapses",
            "content": "Ten rows from the CRM describe six real people. Two different people are both called Alex Kim. Choose which columns form the key and whether to normalize text, then check which rows merge. The right key merges every true duplicate and never merges two different people."
          },
          {
            "title": "Duplicate keys multiply joins",
            "content": "A duplicate on the \"one\" side of a join turns every matching row on the \"many\" side into two. The query still runs, the totals just grow. Check key uniqueness before every join you did not build yourself."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "State the grain of a table and write a query that proves its key is unique",
          "Deduplicate with `ROW_NUMBER()` and a survivor rule",
          "Explain why a duplicate dimension key inflates revenue after a join",
          "Spot a false merge caused by a key that is too loose"
        ]
      },
      {
        "id": "outliers",
        "title": "Outliers",
        "lead": "An **outlier** is a value far from the rest. Some are errors (a price typed in cents, an age of 212) and should be fixed. Others are real and important (a B2B customer who orders 40 laptops) and should be kept. A rule can find candidates; only you can decide which kind each one is.",
        "why_it_matters": "In the example below, one order of 12,500 plus two large B2B orders push the average order value of forty orders to 519, while the median stays at 97. Report that mean and the business thinks customers spend five times what they do. Delete the B2B orders by reflex and you hide your most valuable segment.",
        "key_ideas": [
          "Outliers are either errors to fix or real extremes to keep; a rule cannot tell which.",
          "IQR fences use quartiles, so they are robust; z-scores use the mean and standard deviation, which outliers distort.",
          "Capping (winsorizing) limits influence without deleting rows, but changes the data, so say so.",
          "Report the median or a segment split when a few large values dominate the mean."
        ],
        "pitfalls": [
          "Dropping every value beyond 1.5 \u00d7 IQR on skewed data such as revenue, which removes your best customers.",
          "Trusting `|z| > 3` when one giant value has inflated the standard deviation (masking).",
          "Removing outliers until the result looks the way you expected.",
          "Silently capping values in a table that others will use for totals."
        ],
        "subsections": [
          {
            "title": "Two standard rules",
            "content": "The **IQR rule** flags values more than \\(k\\) interquartile ranges beyond the middle half of the data. It uses quartiles, so the outliers themselves barely move the fences. The **z-score rule** flags values many standard deviations from the mean. It is simple but fragile, because a huge outlier inflates the standard deviation and hides itself and its neighbours.\n\n\\[ \\text{fences} = \\big[\\,Q_1 - k\\cdot\\text{IQR},\\;\\; Q_3 + k\\cdot\\text{IQR}\\,\\big], \\qquad \\text{IQR} = Q_3 - Q_1, \\qquad z_i = \\frac{x_i - \\bar{x}}{s} \\]\nTukey's convention is \\(k = 1.5\\) for \"outlier\" and \\(k = 3\\) for \"far out\". A common z-score cut-off is \\(|z| > 3\\).\n\n```python\namt = orders[\"amount\"]\nq1, q3 = amt.quantile([0.25, 0.75])\niqr = q3 - q1\nlo, hi = q1 - 3 * iqr, q3 + 3 * iqr           # k = 3: \"far out\" only\n\norders[\"amount_outlier\"] = ~amt.between(lo, hi)\nprint(orders.loc[orders[\"amount_outlier\"], [\"order_id\", \"customer_id\", \"amount\"]])\n\n# robust summary that outliers barely move\nprint(amt.median(), amt.clip(lower=lo, upper=hi).mean())   # capped (winsorized) mean\n```\n\n```sql\nWITH q AS (\n  SELECT PERCENTILE_CONT(0.25) WITHIN GROUP (ORDER BY amount) AS q1,\n         PERCENTILE_CONT(0.75) WITHIN GROUP (ORDER BY amount) AS q3\n  FROM orders\n)\nSELECT o.order_id, o.amount\nFROM orders o CROSS JOIN q\nWHERE o.amount > q.q3 + 3 * (q.q3 - q.q1)\n   OR o.amount < q.q1 - 3 * (q.q3 - q.q1);\n```"
          },
          {
            "title": "Switch the rule, watch what gets caught",
            "content": "The 40 orders below include a suspected cents bug (12,500) and two genuine B2B orders. Try each rule and threshold. Notice that the z-score rule struggles: the 12,500 order inflates the standard deviation so much that the B2B orders look normal."
          },
          {
            "title": "Decide what each outlier is",
            "content": "Investigate every flagged value before acting. Look at the raw row, the customer and the source system. The decision then follows from what you found, not from the rule."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Compute IQR fences by hand from Q1 and Q3",
          "Explain masking and why z-scores fail on heavy-tailed data",
          "Choose between fixing, keeping, capping and segmenting for a flagged value",
          "Flag outliers in SQL with `PERCENTILE_CONT`"
        ]
      },
      {
        "id": "types-dates",
        "title": "Types, dates & parsing",
        "lead": "A CSV is just text. Until you **parse** each column into a real type (number, date, boolean, category), sums fail, sorts go alphabetical and dates compare as strings. Dates are the hardest: the same characters can mean two different days, and the same moment falls on different days in different time zones.",
        "why_it_matters": "Daily revenue, signups per week and \"orders on Black Friday\" all depend on which day a timestamp belongs to. Parse `03/04/2026` the wrong way and March becomes April. Ignore time zones and your daily totals disagree with finance's by every late-evening order.",
        "key_ideas": [
          "Parse every column into an explicit type and count the values that failed.",
          "Give date parsers the exact format; ambiguous dates parse wrongly without an error.",
          "Store timestamps in UTC with the source zone known; convert only for reporting.",
          "Decide which zone defines \"a day\" for each report and write it on the chart.",
          "Keep IDs, ZIP codes and phone numbers as text."
        ],
        "pitfalls": [
          "Using `errors=\"coerce\"` and never checking how many values became NaN or NaT.",
          "Treating naive timestamps from different systems as if they share a zone.",
          "Applying a fixed offset across a daylight-saving change instead of a named zone like `America/New_York`.",
          "Sorting dates stored as `DD/MM/YYYY` text, which sorts by day number."
        ],
        "subsections": [
          {
            "title": "One string, two dates",
            "content": "US systems usually write month first (`MM/DD/YYYY`); most of the rest of the world writes day first. For the first 12 days of every month both readings are valid, so a parser that guesses will not raise an error. Tell it the format explicitly, and store results in **ISO 8601** (`YYYY-MM-DD`), which has only one reading."
          },
          {
            "title": "Time zones move orders between days",
            "content": "A timestamp without a zone is a guess. Store event times in **UTC**, keep the source zone, and convert only when you report. Then decide, and write down, which zone defines \"a day\" for each report.\n\n```python\n# explicit format: never let the parser guess\norders[\"ordered_at\"] = (\n    pd.to_datetime(orders[\"ordered_at_raw\"], format=\"%m/%d/%Y %H:%M\", errors=\"coerce\")\n      .dt.tz_localize(\"America/New_York\")      # the zone the CRM wrote in\n      .dt.tz_convert(\"UTC\"))                    # store in UTC\nprint(orders[\"ordered_at\"].isna().sum(), \"rows failed to parse\")\n\n# \"$1,299.00\" and \"N/A\" to numbers; failures become NaN you can count\norders[\"amount\"] = pd.to_numeric(\n    orders[\"amount_raw\"].str.replace(r\"[$,]\", \"\", regex=True), errors=\"coerce\")\norders[\"zip\"] = orders[\"zip\"].astype(\"string\")  # keep leading zeros: \"02139\"\n```\n\n```sql\n-- PostgreSQL: parse text, attach the source zone, report by New York day\nSET TIME ZONE 'UTC';   -- so the ::timestamp cast keeps the wall-clock text\nSELECT (TO_TIMESTAMP(ordered_at_raw, 'MM/DD/YYYY HH24:MI')::timestamp\n          AT TIME ZONE 'America/New_York')            AS ordered_at_utc,\n       ((TO_TIMESTAMP(ordered_at_raw, 'MM/DD/YYYY HH24:MI')::timestamp\n          AT TIME ZONE 'America/New_York')\n          AT TIME ZONE 'America/New_York')::date      AS ny_day\nFROM raw_orders;\n```"
          },
          {
            "title": "Parse a messy export",
            "content": "Twelve order timestamps arrive as text. Finance counts orders per *UTC* day and says 5 orders landed on March 5. Choose the date order and the zone the CRM wrote in, and find the only combination that parses every row and matches finance."
          },
          {
            "title": "Other types that bite",
            "content": "| Raw value | Problem | Fix |\n| :--- | :--- | :--- |\n| `\"$1,299.00\"` | Text, so sums fail or concatenate | Strip symbols, `to_numeric`, count failures |\n| `\"N/A\"`, `\"-\"`, `\"\"` | Placeholder strings, not nulls | `na_values=[\u2026]` when reading |\n| `02139` \u2192 `2139` | ZIP or ID read as a number loses zeros | Read IDs and codes as text |\n| `\"yes\"`, `\"Y\"`, `1`, `TRUE` | Four spellings of one boolean | Map to true / false explicitly |\n| `45351` in Excel | A date stored as a serial number | Convert from the 1899-12-30 origin |\n| `1.299,00` | European decimal comma | Set `decimal=\",\"`, `thousands=\".\"` |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Parse a date column with an explicit format and count failures",
          "Convert local timestamps to UTC and back with named time zones",
          "Explain why the same order can fall on different days in two reports",
          "Turn currency strings into numbers without losing rows silently"
        ]
      },
      {
        "id": "text",
        "title": "Cleaning text & categories",
        "lead": "Free-text fields collect every variation people can type: `New York`, `new york`, `NYC`, `N.Y.` and ` New York ` with stray spaces. To a `GROUP BY` those are five different cities. Cleaning text means mapping every variant to one **canonical value** with rules you can review.",
        "why_it_matters": "Split categories change rankings. In the example below, the raw data says Los Angeles is the top city; after cleaning, New York has 76 customers against Los Angeles' 56. Any \"top regions\" slide built on raw text would have been wrong.",
        "key_ideas": [
          "Run cheap, safe steps first (trim, lowercase, punctuation), then the alias map.",
          "Keep the alias map as reviewed data, and report how many rows it changed.",
          "Fuzzy matching catches typos but can merge distinct values; always review its merges.",
          "Keep the raw column next to the clean one so anyone can audit the mapping."
        ],
        "pitfalls": [
          "Applying the alias map before lowercasing, so half the variants never match.",
          "Setting a loose fuzzy threshold that merges different entities (Newark into New York, Austria into Australia).",
          "Overwriting the raw column, which makes mistakes impossible to undo.",
          "Fixing variants by hand in a spreadsheet, so next month's export needs the same work again."
        ],
        "subsections": [
          {
            "title": "A pipeline of small, ordered steps",
            "content": "Apply cheap, safe steps first: trim spaces, lowercase, strip punctuation. Only then look values up in an **alias map**, a reviewed table from variant to canonical value. Order matters: an alias map keyed on `nyc` never matches `NYC` unless you lowercased first.\n\n```python\nALIASES = {\"ny\": \"new york\", \"nyc\": \"new york\",\n           \"la\": \"los angeles\", \"sf\": \"san francisco\"}\n\ncity = (df[\"city\"].str.strip()\n                  .str.lower()\n                  .str.replace(r\"[^\\w\\s]\", \"\", regex=True)   # drop . , - etc.\n                  .str.replace(r\"\\s+\", \" \", regex=True))     # collapse inner spaces\ndf[\"city_clean\"] = city.replace(ALIASES).str.title()\n\n# what is still unmapped? review the long tail by hand\nprint(df[\"city_clean\"].value_counts().tail(20))\n```\n\n```sql\n-- a reviewed mapping table beats a 200-line CASE statement\nSELECT COALESCE(m.canonical, INITCAP(c.city_norm)) AS city,\n       COUNT(*)                                     AS customers\nFROM (SELECT LOWER(TRIM(REGEXP_REPLACE(city, '[^A-Za-z ]', '', 'g'))) AS city_norm\n      FROM crm_customers) c\nLEFT JOIN city_aliases m ON m.variant = c.city_norm\nGROUP BY 1\nORDER BY customers DESC;\n```"
          },
          {
            "title": "Normalize a city column",
            "content": "Here are 188 customers whose city was typed by hand. Turn the steps on one at a time and watch the categories merge. The fuzzy-match slider merges near-identical spellings such as typos. Push it too far and it merges `Newark`, a different city, into New York."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Normalize a text column with trim, lowercase and a regex in pandas or SQL",
          "Build and maintain an alias table and join it in SQL",
          "Explain why the order of cleaning steps matters",
          "Spot a false merge caused by fuzzy matching"
        ]
      },
      {
        "id": "quality-checks",
        "title": "Data quality checks",
        "lead": "Cleaning once is not enough, because next week's export will bring new problems. **Data quality checks** are small automated tests that run every time the data loads. Each one states a rule the table must obey (\"`order_id` is unique\", \"shipped after ordered\") and returns the rows that break it.",
        "why_it_matters": "Stakeholders lose trust after one wrong number, and they rarely forgive it quickly. A check that fails before the dashboard refreshes turns \"why is revenue doubled?\" in a leadership meeting into a quiet alert you fix on Tuesday morning.",
        "key_ideas": [
          "A check is a rule plus a query that returns the rows breaking it; zero rows means pass.",
          "Start with unique and not-null on keys, then add validity, consistency, freshness and volume.",
          "Encode real business exceptions (refunds) so checks do not cry wolf.",
          "Run checks before publishing, quarantine failures and alert a named owner."
        ],
        "pitfalls": [
          "Writing checks so strict that they fail every day, until everyone ignores the alerts.",
          "Checking only the final dashboard numbers, which tells you something is wrong but not where.",
          "Deleting failing rows instead of quarantining them, which loses the evidence.",
          "Never adding a check after an incident, so the same bug returns."
        ],
        "subsections": [
          {
            "title": "Six kinds of check",
            "content": "Most useful checks fall into six families. Start with uniqueness and not-null on keys, because they catch the most damaging problems for the least effort, then add rules that encode business logic.\n\n```sql\n-- Each check returns the failing rows. Zero rows = pass.\n-- validity, with a business exception for refunds\nSELECT order_id, amount, status\nFROM orders\nWHERE amount < 0 AND status <> 'refunded';\n\n-- consistency between two columns\nSELECT order_id, ordered_at, shipped_at\nFROM orders\nWHERE shipped_at < ordered_at;          -- NULL shipped_at is not a failure\n```\n\n```yaml\n# dbt: the same rules as declarative tests (models/schema.yml)\nmodels:\n  - name: orders\n    columns:\n      - name: order_id\n        data_tests: [unique, not_null]\n      - name: customer_id\n        data_tests:\n          - not_null\n          - relationships: {to: ref('customers'), field: customer_id}\n      - name: status\n        data_tests:\n          - accepted_values: {values: ['paid', 'shipped', 'refunded', 'cancelled']}\n```"
          },
          {
            "title": "Run a checklist on a table",
            "content": "This 11-row orders table hides five planted problems across six rows. Row 9 is a legitimate refund with a negative amount. Turn checks on and off. A good set of checks catches every bad row and raises no false alarms."
          },
          {
            "title": "Checks as a gate",
            "content": "Run checks between loading and publishing. Errors block the publish and move failing rows to a **quarantine** table; warnings publish but alert the owner. Either way, someone named gets told."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Name the six check families and give an example rule for each",
          "Write a SQL check that returns failing rows for a cross-column rule",
          "Declare unique, not_null and accepted_values tests in dbt",
          "Design a gate that quarantines failures and alerts an owner"
        ]
      }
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
            "desc": "Measures strength and direction of linear relationship between variables x and y.",
            "pronunciation": "\"r\" (Rank or Return rate)",
            "plain_english": "In simple terms: Measures strength and direction of linear relationship between variables x and y."
          },
          {
            "sym": "\\bar{x}, \\bar{y}",
            "name": "Sample Means",
            "type": "\\mathbb{R}",
            "desc": "Center of respective variables.",
            "pronunciation": "\"x-bar, y-bar\" (sample means of x and y)",
            "plain_english": "In simple terms: Center of respective variables."
          }
        ],
        "explanation": "Measures linear co-movement. Anscombe's Quartet demonstrates that datasets with identical r can exhibit completely different non-linear structures.",
        "code": "r = df['x'].corr(df['y'])",
        "spoken_reading": "r equals the sum of x sub i minus x-bar times y sub i minus y-bar, divided by the square root of the sum of squared x deviations times the sum of squared y deviations.",
        "step_by_step": [
          "Center both variables around their means (x_i - x-bar and y_i - y-bar) and multiply paired deviations.",
          "Sum the cross-products in the numerator to capture whether x and y move together or opposite.",
          "Divide by the product of each variable's spread so r is bounded cleanly between -1 and +1."
        ],
        "intuition": "Measures linear co-movement. Anscombe's Quartet demonstrates that datasets with identical r can exhibit completely different non-linear structures."
      }
    ],
    "key_takeaways": [
      "Correlation does not imply causation; confounding variables and selection bias create spurious correlations.",
      "Plot distribution histograms and boxplots before running any statistical model."
    ],
    "deep_dive_topics": [
      {
        "id": "questions",
        "title": "Asking the right questions",
        "lead": "\"How are sales doing?\" has no answer you can check. \"What was net revenue from first-time customers in the last 4 weeks, compared with the 4 weeks before?\" does. EDA goes well or badly depending on how sharp the question is before you open the data.",
        "why_it_matters": "Stakeholders usually arrive with a worry, not a question. Turning that worry into something measurable is the most valuable thing you do all week. It stops you from making 40 charts that answer nothing and gives you a clear point at which the analysis is done.",
        "key_ideas": [
          "A sharp question names a metric, a population, a time window, a comparison and a decision.",
          "Split \"why did X move?\" into factors that multiply back to X, then check which factor moved.",
          "Agree on the question with the stakeholder before you query anything.",
          "A question that can only have one welcome answer is not a question."
        ],
        "pitfalls": [
          "Starting with \"let's see what the data says\" and producing charts nobody asked for.",
          "Comparing a number with nothing, so you cannot tell whether it is good or bad.",
          "Using a metric whose definition differs by team (\"revenue\" with or without refunds and tax).",
          "Framing the question to confirm what the requester already believes."
        ],
        "subsections": [
          {
            "title": "Climb the ladder from vague to measurable",
            "content": "A sharp question names five things: the **metric** (exactly which number), the **population** (whose rows count), the **time window**, a **comparison** (against what), and the **decision** the answer will feed. Each rung below adds one of them."
          },
          {
            "title": "Break \"why?\" into pieces you can measure",
            "content": "\"Why did revenue fall?\" is too big to answer directly, so split it into parts that multiply back together. Revenue is orders times average order value (AOV), and orders are sessions times conversion rate. Each leaf of the tree is a number you can pull from the data, and the leaf that moved tells you where to dig next.\n\nWatch the traps. \"Customer happiness\" is not in the `orders` table, \"our best customers\" has no definition, competitors' revenue is not data you hold, and \"to prove it worked\" decides the answer before you look."
          },
          {
            "title": "Vague versus sharp, side by side",
            "content": "| Vague request | Sharp version | What made it measurable |\n| :--- | :--- | :--- |\n| \"Is the new checkout working?\" | Did checkout conversion on mobile change in the 14 days after release vs the 14 days before? | Metric, segment, window, baseline |\n| \"Who are our best customers?\" | Which 10% of customers by 12-month net revenue, and what share of revenue do they bring? | Defined population and threshold |\n| \"Did the email campaign help?\" | Was 30-day repeat-purchase rate higher for emailed customers than the held-out group? | Metric, comparison group |\n| \"Why are support tickets up?\" | Which ticket categories grew most per 1,000 orders this month vs last month? | Normalized rate, breakdown |\n\nOnce the question is sharp, the first query almost writes itself:\n\n```sql\n-- Net revenue from first-time customers: last 4 weeks vs the 4 weeks before\nWITH first_orders AS (\n  SELECT customer_id, MIN(order_date) AS first_date\n  FROM orders\n  GROUP BY customer_id\n)\nSELECT\n  CASE WHEN o.order_date >= CURRENT_DATE - 28 THEN 'last_4w' ELSE 'prior_4w' END AS period,\n  SUM(o.order_value - o.refund_amount) AS net_revenue,\n  COUNT(*)                             AS orders\nFROM orders o\nJOIN first_orders f\n  ON f.customer_id = o.customer_id AND f.first_date = o.order_date\nWHERE o.order_date >= CURRENT_DATE - 56\n  AND o.order_date <  CURRENT_DATE\nGROUP BY 1\nORDER BY 1;\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Rewrite a vague request so it names metric, population, window, comparison and decision",
          "Draw a metric tree that splits revenue into orders, AOV, sessions and conversion",
          "Spot a leading question and restate it neutrally",
          "Write the first SQL query that answers a sharpened question"
        ]
      },
      {
        "id": "univariate",
        "title": "One variable at a time",
        "lead": "Before you relate columns to each other, look at each one alone. What values does it take, where is the middle, how spread out is it, and is anything impossible? A histogram of `order_value` answers more of these in one glance than any single number can.",
        "why_it_matters": "Most reporting mistakes start here: quoting a mean for skewed money data, missing a spike caused by a pricing rule, or not noticing negative quantities and test orders. Five minutes of univariate checks per column saves a retraction later.",
        "key_ideas": [
          "Look at the shape (histogram) before you trust any summary number.",
          "For skewed data, report the median and percentiles; the mean is pulled by the tail.",
          "Bin width changes what a histogram shows, so try several.",
          "Box-plot outliers are rows to investigate, not rows to delete.",
          "Every column type has its own checklist: ranges, nulls, distinct counts, odd spikes."
        ],
        "pitfalls": [
          "Reporting \"average order value\" from the mean without checking skew or a few huge orders.",
          "Using the default bin count and missing a spike or a second hump.",
          "Running `value_counts()` without `dropna=False`, so missing values disappear.",
          "Dropping every point beyond the 1.5 \u00d7 IQR fence as \"bad data\"."
        ],
        "subsections": [
          {
            "title": "Read the shape first",
            "content": "Order values are **right-skewed**: lots of small baskets and a long tail of big ones. In skewed data the mean is pulled toward the tail, so the median describes a \"typical\" order better. Shapes also carry business stories. The bump just above $50 here is customers topping up their basket to reach free shipping."
          },
          {
            "title": "A box plot in one line",
            "content": "A box plot squeezes the same column into five numbers: the quartiles Q1, median and Q3, plus whiskers. The box holds the middle 50% of orders, its width is the **interquartile range** (IQR = Q3 \u2212 Q1). Points beyond Q3 + 1.5 \u00d7 IQR are drawn one by one as possible outliers. These are rows to look at, not rows to delete.\n\nWide bins hide the free-shipping bump inside a big bar; very narrow bins turn the chart into noise. Try a few widths and keep the one that shows real features. Then add the bulk orders and watch the mean jump while the median hardly moves."
          },
          {
            "title": "What to check for each column type",
            "content": "| Column type | Look at | Red flags |\n| :--- | :--- | :--- |\n| Money, counts (skewed) | Histogram, median, P90/P99, max | Negatives, round-number spikes, $0 test orders |\n| Roughly symmetric numbers | Histogram, mean, standard deviation | Two humps (two populations mixed) |\n| Categories (channel, device) | Bar chart of counts, share of \"other\"/null | Typos, a category at 90%+, new labels |\n| Dates | Min, max, counts per day | Gaps, future dates, everything on the 1st |\n| IDs | Count vs distinct count | Duplicates where the grain should be unique |\n\n```python\nimport pandas as pd\nimport seaborn as sns\n\norders = pd.read_csv(\"orders.csv\", parse_dates=[\"order_date\"])\n\nv = orders[\"order_value\"]\nprint(v.describe(percentiles=[.1, .25, .5, .75, .9, .99]))\nprint(\"skew:\", round(v.skew(), 2))                # > 1 means strongly right-skewed\nprint(\"negative or zero:\", (v <= 0).sum())\n\nq1, q3 = v.quantile([.25, .75])\nfence = q3 + 1.5 * (q3 - q1)\nprint(orders.loc[v > fence].sort_values(\"order_value\").tail())   # inspect, don't drop\n\nprint(orders[\"channel\"].value_counts(dropna=False, normalize=True))\nsns.histplot(v[v < 200], binwidth=5)            # try several bin widths\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Explain why the mean of order values sits above the median",
          "Compute Q1, Q3, IQR and the outlier fence for a column",
          "Choose a histogram bin width that shows real structure",
          "Run a per-column profile in pandas, including nulls and distinct counts"
        ]
      },
      {
        "id": "bivariate",
        "title": "Relationships between variables",
        "lead": "Once each column makes sense, you ask how pairs of columns move together. Do customers with more sessions spend more? Do mobile orders have smaller baskets? The kind of chart and the summary number you use depend on what types the two columns are.",
        "why_it_matters": "Relationships are where hypotheses come from: \"discounts drive bigger baskets\", \"slow delivery hurts repeat purchases\". A single correlation coefficient can hide a curve, a cluster or one huge customer, so you plot first and quote numbers second.",
        "key_ideas": [
          "Column types choose the chart: scatter, grouped box plots, crosstab or line.",
          "Pearson \\(r\\) measures straight-line fit; Spearman \\(\\rho\\) measures any steady rank order.",
          "A curve can have \\(r \\approx 0\\), and one extreme point can create a large \\(r\\).",
          "Correlation is a lead for a hypothesis, not proof that one column causes the other."
        ],
        "pitfalls": [
          "Quoting a correlation without plotting the scatter.",
          "Reading \\(r = 0\\) as \"no relationship\" when the pattern is curved.",
          "Concluding causation: active customers spend more, but maybe big spenders browse more.",
          "Comparing raw counts in a crosstab instead of row or column percentages."
        ],
        "subsections": [
          {
            "title": "Match the chart to the pair of types",
            "content": "Two numbers call for a scatter plot. A category and a number call for side-by-side box plots or bars of the median. Two categories call for a crosstab, often shaded as a heat map. A date and a number call for a line, which is the next-but-one lesson."
          },
          {
            "title": "Correlation measures straight-line togetherness",
            "content": "The **Pearson correlation** \\(r\\) runs from \u22121 to +1 and measures how well a straight line fits the cloud. **Spearman's** \\(\\rho\\) is Pearson computed on ranks, so it captures any steadily rising or falling pattern and shrugs off extreme values.\n\n\\[ r = \\frac{\\sum_i (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum_i (x_i - \\bar{x})^2}\\,\\sqrt{\\sum_i (y_i - \\bar{y})^2}} \\]\nEach point contributes the product of its distances from the two means. One point far from both means can contribute more than all the others together.\n\nLower the true link to almost nothing, then add the whale. The trend line swings toward that one point and Pearson's \\(r\\) jumps, while Spearman's \\(\\rho\\), which only looks at ranks, barely moves.\n\n```python\ncust = (orders.groupby(\"customer_id\")\n             .agg(spend=(\"order_value\", \"sum\"), sessions=(\"sessions_30d\", \"max\")))\n\nprint(cust[[\"sessions\", \"spend\"]].corr(method=\"pearson\"))\nprint(cust[[\"sessions\", \"spend\"]].corr(method=\"spearman\"))   # rank-based, robust\n\nimport seaborn as sns\nsns.regplot(data=cust, x=\"sessions\", y=\"spend\", scatter_kws={\"alpha\": .4})\n\n# category x number: compare medians, not just means\nprint(orders.groupby(\"device\")[\"order_value\"].median())\n\n# category x category: row percentages\nprint(pd.crosstab(orders[\"channel\"], orders[\"device\"], normalize=\"index\").round(2))\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Pick the right chart for any pair of column types",
          "Explain when Pearson and Spearman disagree, and which to trust",
          "Show how one outlier changes r and the trend line",
          "Build a crosstab with row percentages in pandas"
        ]
      },
      {
        "id": "segmentation",
        "title": "Segmentation & cohorts",
        "lead": "An average over everyone hides the groups inside it. Split the orders by channel, device, region or customer type and the \"flat\" overall number often turns out to be one segment growing and another shrinking. A **cohort** is a special segment: customers grouped by when they started, followed over time.",
        "why_it_matters": "Nearly every useful finding is a segment finding: \"the drop is all mobile\", \"paid social brings low-value customers\", \"the March cohort retains better\". Segments also protect you from the classic trap where the overall comparison points the opposite way from every segment.",
        "key_ideas": [
          "Split, apply, combine: the same metric per segment, side by side, with sizes.",
          "A change in segment mix can move the total even when no segment changed.",
          "Simpson's paradox: the aggregate can point the opposite way from every segment.",
          "Cohorts group customers by start date so you compare them at the same age."
        ],
        "pitfalls": [
          "Reporting a segment's dramatic rate without its tiny sample size.",
          "Slicing by 30 dimensions until something looks significant by chance.",
          "Comparing an old cohort's lifetime total with a young cohort's total.",
          "Explaining a total change without checking whether the mix of segments shifted."
        ],
        "subsections": [
          {
            "title": "Split, apply, combine",
            "content": "Segmenting is three moves. **Split** the rows by a column, **apply** the same metric to each group, then **combine** the results into one table you can compare. Always keep each segment's size next to its rate, because a dramatic rate on 40 orders is mostly noise."
          },
          {
            "title": "Simpson's paradox: when the total lies",
            "content": "Suppose a new checkout (B) converts better than the old one (A) on mobile *and* on desktop. B can still look worse overall if more of B's traffic happens to be mobile, which converts lower for everyone. This is **Simpson's paradox**: a difference in segment *mix* flips the aggregate comparison. The cure is to compare within segments, or to weight both groups to the same mix.\n\nA always gets 10,000 visitors, half on mobile. B also gets 10,000, and the slider sets how many of them are on mobile. B wins on each device at every setting (2.4% vs 2.0% on mobile, 5.5% vs 5.0% on desktop). Push B's mobile share up and watch the overall bars."
          },
          {
            "title": "Cohorts: segments defined by a start date",
            "content": "A cohort table puts the signup month on each row and \"months since signup\" across the columns. Reading along a row shows how one cohort decays; reading down a column compares cohorts at the same age, which is fair. Mixing ages, for example comparing January's total repeat rate with April's, is not.\n\n```sql\n-- Cohort table: share of each signup month's customers who order N months later\nWITH firsts AS (\n  SELECT customer_id, DATE_TRUNC('month', MIN(order_date)) AS cohort\n  FROM orders GROUP BY customer_id\n), activity AS (\n  SELECT DISTINCT f.cohort, o.customer_id,\n         (EXTRACT(YEAR FROM AGE(DATE_TRUNC('month', o.order_date), f.cohort)) * 12\n          + EXTRACT(MONTH FROM AGE(DATE_TRUNC('month', o.order_date), f.cohort)))::int AS month_n\n  FROM orders o JOIN firsts f USING (customer_id)\n)\nSELECT cohort, month_n,\n       COUNT(*) * 100.0 / FIRST_VALUE(COUNT(*)) OVER (PARTITION BY cohort ORDER BY month_n) AS pct_active\nFROM activity\nGROUP BY cohort, month_n\nORDER BY cohort, month_n;\n```\n\n```python\n# Split-apply-combine in pandas, with segment sizes kept beside the rates\nseg = (orders.groupby(\"channel\")\n             .agg(orders=(\"order_id\", \"nunique\"), revenue=(\"order_value\", \"sum\"))\n             .assign(aov=lambda d: d.revenue / d.orders,\n                     share=lambda d: d.orders / d.orders.sum())\n             .sort_values(\"revenue\", ascending=False))\nprint(seg.round(2))\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Build a per-segment table with counts, rates and shares",
          "Construct a numeric example of Simpson's paradox and explain it",
          "Write a cohort retention query and read the triangle by row and by column",
          "Tell a mix effect apart from a within-segment change"
        ]
      },
      {
        "id": "time-patterns",
        "title": "Patterns over time",
        "lead": "Plot almost any business metric by day and you see a mix of things layered together: slow growth, a weekly rhythm, a holiday season, one-off spikes and random wobble. Before you call a change \"real\", you need to know which layer moved.",
        "why_it_matters": "\"Revenue is down 4% this month\" is the most common alarm you will field, and a large share of these alarms are the calendar: fewer weekend days, a holiday moving week, or a promo last year. Separating the layers keeps you from chasing ghosts.",
        "key_ideas": [
          "A daily series layers trend, weekly and yearly seasonality, and residual noise or events.",
          "A rolling window that is a multiple of 7 days removes the weekly cycle; other lengths leave some behind.",
          "Compare like with like: per day, weekday-aligned (364 days back) or weekday-adjusted.",
          "Smoothing adds lag, so use it to see trend, not to spot sudden breaks."
        ],
        "pitfalls": [
          "Comparing monthly totals of months with different lengths or weekend counts.",
          "Comparing this week with last week when last week held a promo or a holiday.",
          "Missing days in the data, so `rolling(7)` silently spans more than a week.",
          "Calling a single residual spike a new trend."
        ],
        "subsections": [
          {
            "title": "Pull the series apart",
            "content": "A daily series can be read as **trend** \u00d7 **seasonality** \u00d7 **residual**. Trend is the slow drift. Seasonality repeats on a fixed period: weekly for most stores, yearly for holidays. The residual is what is left, including spikes such as a promo day. For sales, the parts usually multiply: a Saturday is \"17% above a normal day\", whatever the level."
          },
          {
            "title": "Smooth away the week, compare like with like",
            "content": "A **7-day rolling average** contains exactly one of each weekday, so the weekly rhythm cancels out and the trend shows through. For month or year comparisons, align by weekday: compare with 364 days ago (52 weeks) rather than 365, and compare per day or per weekday-adjusted day rather than monthly totals.\n\nThe readout's \"weekday swing\" measures how much of the weekly zig-zag survives in the smoothed line. Try windows of 5, 6, 7 and 10 days. Only some window lengths cancel the cycle exactly. The cost of smoothing is lag: a 28-day average reacts to a real change weeks late.\n\n```python\ndaily = (orders.set_index(\"order_date\")\n               .resample(\"D\")[\"order_value\"].sum())        # one row per day, gaps filled with 0\n\nroll7 = daily.rolling(7).mean()                           # weekly cycle cancels out\n\ndow_index = daily.groupby(daily.index.dayofweek).mean() / daily.mean()\nadjusted = daily / daily.index.dayofweek.map(dow_index)   # weekday-adjusted series\n\nyoy = daily / daily.shift(364) - 1                        # same weekday, 52 weeks ago\n\nfrom statsmodels.tsa.seasonal import STL\nparts = STL(daily, period=7, robust=True).fit()           # trend, seasonal, resid\nparts.plot()\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Name the trend, seasonal and residual parts of a daily chart",
          "Explain why a 7-day rolling average removes the weekly cycle",
          "Adjust a month-over-month comparison for calendar effects",
          "Run an STL decomposition in statsmodels and read its panels"
        ]
      },
      {
        "id": "eda-workflow",
        "title": "An EDA workflow",
        "lead": "Good EDA looks creative but runs on a checklist. You agree the question, check that the table is what you think it is, profile each column, look at pairs, segments and time, and write every finding down with its evidence. The order matters: a segment comparison on a table full of duplicates is worse than no comparison.",
        "why_it_matters": "A repeatable workflow makes you fast on unfamiliar data and makes your work reviewable. When a stakeholder asks \"did you check for duplicates?\" you can point at the line in your findings log instead of re-running the notebook in a panic.",
        "key_ideas": [
          "Agree the question, then pass the quality gate (grain, duplicates, nulls, ranges) before exploring.",
          "Explore in widening circles: one column, pairs, segments, time.",
          "Log each finding with evidence, confidence and a next step as you go.",
          "Reuse a profiling function so every new table gets the same first look."
        ],
        "pitfalls": [
          "Jumping to segment charts before confirming one row means one order.",
          "Keeping findings in your head, then forgetting how you got a number.",
          "Exploring forever: stop when the agreed question is answered.",
          "Presenting every chart you made instead of the three that matter."
        ],
        "subsections": [
          {
            "title": "Seven steps, one loop",
            "content": "The first two steps are gates. Until you know the **grain** (what one row means: one order, one order line, one customer per day) and have checked duplicates, nulls and ranges, every later number is suspect. After that, explore freely, but log as you go.\n\nThe buttons are shuffled on purpose. Run a check before the ones it depends on and its finding is logged with a warning, because the number it produced cannot be trusted yet."
          },
          {
            "title": "Keep a findings log",
            "content": "Write each finding as one sentence plus its evidence, your confidence and what to do next. A log turns a wandering notebook into something a reviewer can check and a stakeholder can act on, and it becomes the outline of your write-up.\n\n```python\nimport pandas as pd\n\ndef profile(df: pd.DataFrame, key: str) -> pd.DataFrame:\n    \"\"\"One row per column: type, nulls, distinct values, min and max.\"\"\"\n    print(f\"rows={len(df):,}  distinct {key}={df[key].nunique():,}\")   # grain check\n    out = pd.DataFrame({\n        \"dtype\":    df.dtypes.astype(str),\n        \"null_pct\": df.isna().mean().mul(100).round(1),\n        \"distinct\": df.nunique(),\n        \"min\":      df.min(numeric_only=False),\n        \"max\":      df.max(numeric_only=False),\n    })\n    return out.sort_values(\"null_pct\", ascending=False)\n\norders = pd.read_csv(\"orders.csv\", parse_dates=[\"order_date\"])\nprint(profile(orders, key=\"order_id\"))\ndupes = orders[orders.duplicated(\"order_id\", keep=False)]\nprint(len(dupes), \"rows share an order_id\")\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "State the grain of a table and test it with a distinct count",
          "Run the seven steps on a new dataset in under an hour",
          "Write a findings log with evidence, confidence and next steps",
          "Write a reusable profiling function in pandas"
        ]
      }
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
            "desc": "1.0 indicates accurate visual representation; > 1.05 or < 0.95 indicates distortion.",
            "pronunciation": "\"Lie Factor\" (visual distortion ratio)",
            "plain_english": "In simple terms: 1.0 indicates accurate visual representation; > 1.05 or < 0.95 indicates distortion."
          }
        ],
        "explanation": "Eliminate non-essential chart junk (gratuitous 3D effects, heavy gridlines) to minimize cognitive load on executive readers.",
        "code": "# Best practice: start bar charts at zero; avoid pie charts with > 5 categories",
        "spoken_reading": "Data-ink ratio equals ink used to display data divided by total ink used to print the graphic; Lie Factor equals size of effect shown in graphic divided by size of effect in data.",
        "step_by_step": [
          "Strip redundant 3D effects, heavy gridlines, and decorative borders to push Data-Ink Ratio toward 1.0.",
          "Compare visual size change (for example, bar height ratio) to true numeric percentage change.",
          "Keep Lie Factor between 0.95 and 1.05 so charts never exaggerate small differences."
        ],
        "intuition": "Eliminate non-essential chart junk (gratuitous 3D effects, heavy gridlines) to minimize cognitive load on executive readers."
      }
    ],
    "key_takeaways": [
      "Position along a common scale is the most accurate visual perception channel (Cleveland & McGill).",
      "Use color intentionally for emphasis or categorical grouping; never use rainbow color maps for quantitative metrics."
    ],
    "deep_dive_topics": [
      {
        "id": "chart-choice",
        "title": "Choosing the right chart",
        "lead": "Selecting the wrong chart type distorts the message before the reader has even read a label. The business question you are answering dictates the visual structure you must use.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Core Chart Families & Their Purpose",
            "content": "- **Comparison across categories:** Horizontal bar chart or column chart sorted by value. Bars start at zero to maintain proportional fidelity.\n\n- **Change over continuous time:** Line chart with time on the horizontal axis. Emphasizes rate of change, trends, and turning points.\n\n- **Distribution & spread:** Histograms (for single variables), box plots, or violin plots (for comparing distributions across cohorts).\n\n- **Correlation & relationship:** Scatter plot with optional trend lines, highlighting clusters, outliers, and variance.\n\n- **Part-to-whole share:** Stacked 100% bar chart or waterfall chart. Avoid pie charts with more than 3 slices.\n\n#### The Multi-Slice Pie Chart Trap\n\nPie charts with 8 or 10 slices force readers to compare subtle angular differences between curved wedges. Converting that same data into a descending horizontal bar chart lets the reader instantly rank items from top to bottom and judge exact differences in length effortlessly.\n\n#### Worked Example \u00b7 Choosing the exact chart for common questions\n\n| Business Question | Best Chart Choice | Example Dataset |\n| :--- | :--- | :--- |\n| Which acquisition channel drove most Q3 revenue? | Horizontal Bar Chart (sorted) | Organic $420k, Paid $310k, Email $185k |\n| How did daily active users trend after launch? | Line Chart (continuous time) | Day 1\u2013Day 90 DAU with launch marker |\n| Are order values clustered or skewed? | Histogram + Box Plot | 90% of orders $15\u2013$60, 2% outliers > $400 |\n| Does higher ad spend lift signups? | Scatter Plot + trend line | Weekly ad spend ($k) vs new signups |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "perception",
        "title": "Perception & encoding",
        "lead": "Graphical perception is the visual decoding of quantitative information. Seminal research by William Cleveland and Robert McGill ranked visual encodings from most accurate to least accurate.",
        "why_it_matters": "Certain visual properties\u2014such as color hue, stroke thickness, and spatial position\u2014are processed by the human visual cortex in under 200 milliseconds before conscious focus occurs. Use a single pop of vibrant accent color against muted gray bars to guide the viewer's eye directly to the insight.",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "The Visual Encoding Hierarchy",
            "content": "- **Position along a common aligned scale** (e.g. standard bar chart, scatter plot) \u2014 *Highest accuracy*\n\n- **Position along non-aligned scales** (e.g. small multiples panels)\n\n- **Length / direction** (e.g. gauge lines, slope charts)\n\n- **Angle / slope** (e.g. pie chart wedges, radar charts)\n\n- **Area** (e.g. bubble charts, treemaps) \u2014 *Moderate error*\n\n- **Volume / 3D depth** (e.g. 3D rendered bars) \u2014 *Severe perceptual distortion*\n\n- **Color saturation & hue** \u2014 *Lowest accuracy for numbers; excellent for categories*\n\n#### Preattentive Attributes\n\nCertain visual properties\u2014such as color hue, stroke thickness, and spatial position\u2014are processed by the human visual cortex in under 200 milliseconds before conscious focus occurs. Use a single pop of vibrant accent color against muted gray bars to guide the viewer's eye directly to the insight.\n\n#### Worked Example \u00b7 Same data, 2 encodings (Color intensity vs Aligned Bar)\n\nSuppose 4 regions earned `West: $98k, North: $95k, East: $91k, South: $88k`. In a color-shaded map (heatmap), all four shades look nearly identical to the human eye. In a bar chart sorted by length from a zero baseline, the $10k gap between West and South jumps out immediately."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "color",
        "title": "Color & accessibility",
        "lead": "Color is one of the most powerful communication tools in analytics, but also the most frequently abused. Using color with purpose requires understanding palette types and designing for accessibility.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "The Three Palette Archetypes",
            "content": "- **Categorical (Qualitative):** Distinct hues with equal visual weight (e.g. blue, amber, teal) to distinguish unrelated groups like channels or operating systems.\n\n- **Sequential:** A single hue varying smoothly in lightness and saturation (e.g. light blue to dark blue) to encode ordered numerical values like population density or order frequency.\n\n- **Diverging:** Two contrasting hues meeting at a neutral, light midpoint (e.g. dark red to white/gray to dark teal) to display deviation from a baseline (such as net margin, budget variance, or growth rate).\n\n#### Color Vision Deficiency (CVD) Awareness\n\nRoughly 8% of men and 0.5% of women have red-green color blindness (deuteranomaly or protanomaly). Relying solely on pure red and pure green to indicate negative and positive ensures that 1 in 12 viewers cannot distinguish success from failure. Always pair color with secondary visual cues (icons like \u25b2 / \u25bc, direct text labels) or use accessible palettes like Viridis or ColorBrewer blue-orange.\n\n#### Worked Example \u00b7 Accessible palette mapping\n\n- **Categorical (Regions):** `[\"#2563EB\", \"#D97706\", \"#0D9488\", \"#64748B\"]` (distinct hues, safe for CVD).\n\n- **Sequential (Order Count 0 \u2192 500):** Light sky blue `#E0F2FE` \u2192 deep navy `#0369A1`.\n\n- **Diverging (YoY Growth -20% to +20%):** Rust orange `#C2410C` \u2192 neutral gray `#F1F5F9` \u2192 teal `#0F766E`, paired with `\u25bc -12%` and `\u25b2 +18%` labels."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "python-viz",
        "title": "Plotting in Python",
        "lead": "Python offers a rich ecosystem of visualization libraries. Modern analysts match the tool to the task: Matplotlib for granular layout control, Seaborn for statistical exploration, and Plotly for interactive web delivery.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "The Python Visualization Toolkit",
            "content": "- **Matplotlib:** The foundation of scientific plotting. Uses an object-oriented canvas (`Figure` and `Axes`) that grants pixel-perfect control over spine visibility, tick formatting, custom annotations, and publication figures.\n\n- **Seaborn:** High-level statistical library built on Matplotlib. Integrates seamlessly with Pandas DataFrames to plot confidence intervals, categorical facet grids, and regression distributions with single function calls.\n\n- **Plotly:** Declarative interactive plotting library rendering via WebGL/D3. Powers responsive hover tooltips, zoom/pan exploration, and interactive filtering in web applications and notebooks.\n\n```python\nimport matplotlib.pyplot as plt\nimport seaborn as sns\n\n# Clean, decluttered publication styling\nfig, ax = plt.subplots(figsize=(8, 4.5), dpi=150)\nsns.lineplot(data=df, x='month', y='mrr', hue='tier', ax=ax, palette='viridis')\n\n# Direct labeling and decluttering\nax.spines[['top', 'right']].set_visible(False)\nax.set_title(\"Enterprise MRR Grew 42% in H2\", fontsize=12, fontweight='bold', loc='left')\nplt.show()\n```\n\n#### Worked Example \u00b7 Interactive Plotly scatter chart with hover tooltip\n\n```python\nimport plotly.express as px\n\nfig = px.scatter(\n    customers_df,\n    x=\"tenure_months\", y=\"ltv_usd\", color=\"plan\",\n    hover_data=[\"customer_name\", \"churn_risk\"],\n    title=\"Enterprise customers with >12 months tenure drive 70% of LTV\"\n)\nfig.show()\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "misleading",
        "title": "Misleading charts",
        "lead": "Misleading visualizations can be intentional manipulation or accidental carelessness. A professional analyst maintains strict graphical integrity to preserve stakeholder trust.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Common Visualization Traps to Avoid",
            "content": "- **Truncated Bar Baselines:** Cutting the y-axis on a bar chart distorts visual proportions. If Company A has $100M and Company B has $105M, starting the y-axis at $95M makes Company B look three times larger.\n\n- **3D Perspective Distortion:** Tilting a pie or bar chart in 3D perspective foreshortens items in the background and magnifies slices in the foreground, corrupting human area perception.\n\n- **Dual-Axis Manipulation:** Pairing two unrelated metrics on separate left and right y-axes allows the author to arbitrarily scale and shift lines to imply causal correlation or false intersection points.\n\n- **Area Scaling of 1D Quantities:** Doubling the diameter of a circle quadruples its area (\\(A = \\pi r^2\\)), visually exaggerating a 2x change into a 4x perception.\n\n#### Worked Example \u00b7 Spotting a truncated bar axis distortion\n\nSuppose Q1 revenue is **$98M** and Q2 revenue is **$102M** (a modest **+4.1%** increase). If the bar chart y-axis starts at $96M, Q1's bar is 2 units tall and Q2's bar is 6 units tall\u2014making a +4% bump look like a **300% explosion**! Fix: always start bar baselines at `0`."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "chart-stories",
        "title": "Annotating & telling the story",
        "lead": "A chart without context is a puzzle the reader has to solve. Visual storytelling guides the viewer's attention directly to the insight through decluttering, direct labeling, and active headlines.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Principles of Visual Storytelling",
            "content": "- **The Active Headline:** Replace passive titles like *\"Revenue by Region Q1-Q4\"* with active takeaways: *\"West Region led annual growth (+24%) following store expansion\"*.\n\n- **Direct Labeling:** Eliminate disconnected legend boxes. Place category names and values directly at the end of lines or adjacent to bars to remove ocular gymnastics.\n\n- **Maximize the Data-Ink Ratio:** Remove heavy border boxes, saturated backgrounds, zebra striping, and redundant gridlines so the data itself is the highest-contrast element.\n\n- **Call Out the Inflection Point:** Use subtle callout lines or shaded background zones to explain why a line jumped or dipped (e.g. \"Pricing change launched on March 15th\").\n\n#### Worked Example \u00b7 Passive vs Active Headline Rewrite\n\n- **Passive (weak):** *\"Monthly Support Ticket Volume, Jan\u2013Dec 2026\"*\n\n- **Active (strong):** *\"Self-service help widget cut monthly billing tickets by 38% after its April rollout\"* \u2014 pairs an action-oriented title with an annotation arrow at `Apr 2026`.\n\nPut it together\n\nProjects for this area\n\nStarter\n\n#### Chart Redesign Challenge\n\nTake a cluttered, multi-colored 3D pie chart or truncated-axis chart. Redesign it as a clean, accessible, horizontal bar chart with direct labeling, sorted categories, and an active headline.\n\nIntermediate\n\n#### Interactive Cohort Heatmap\n\nBuild a Seaborn or Plotly cohort retention heatmap with custom diverging formatting. Ensure color choices pass WCAG AA accessibility standards for color blindness.\n\nStretch\n\n#### Executive Briefing Slide\n\nCreate an annotated multi-line trend graphic tracking product KPIs over 24 months. Add event callout markers, direct line labels, and an executive summary callout explaining root cause variance.\n\n#### You've mastered this area when you can\u2026"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Match the business question to the optimal visual chart family",
          "Apply Cleveland & McGill's hierarchy of perceptual encodings",
          "Select perceptually uniform, color-blind accessible sequential and diverging palettes",
          "Generate clean, publication-ready figures using Python visualization libraries",
          "Audit and eliminate deceptive chart mechanics (truncated bars, dual axes)",
          "Structure chart annotations and active headlines to communicate takeaways under 3 seconds"
        ]
      }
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
            "desc": "Mean monthly revenue generated per active subscription.",
            "pronunciation": "\"A-R-P-U\" (Average Revenue Per User)",
            "plain_english": "In simple terms: Mean monthly revenue generated per active subscription."
          },
          {
            "sym": "\\text{Churn Rate}",
            "name": "Monthly Customer Churn",
            "type": "[0, 1]",
            "desc": "Percentage of customers cancelling service each period.",
            "pronunciation": "\"Churn Rate\" (monthly attrition fraction)",
            "plain_english": "In simple terms: Percentage of customers cancelling service each period."
          },
          {
            "sym": "\\text{CAC}",
            "name": "Customer Acquisition Cost",
            "type": "\\$",
            "desc": "Total sales and marketing expenditure divided by new customers acquired.",
            "pronunciation": "\"C-A-C\" (Customer Acquisition Cost)",
            "plain_english": "In simple terms: Total sales and marketing expenditure divided by new customers acquired."
          }
        ],
        "explanation": "Core SaaS unit economics formula. An LTV:CAC ratio \\ge 3:1 indicates healthy, scalable customer acquisition unit economics.",
        "code": "ltv = (arpu * gross_margin) / churn_rate\nltv_cac = ltv / cac",
        "spoken_reading": "L-T-V equals A-R-P-U times gross margin percent divided by churn rate; healthy unit economics requires L-T-V divided by C-A-C to be at least 3 to 1.",
        "step_by_step": [
          "Multiply monthly revenue per user (ARPU) by gross margin percentage to get monthly profit contribution.",
          "Divide by monthly churn rate (which equals multiplying by expected customer lifespan 1 / churn).",
          "Divide LTV by Customer Acquisition Cost (CAC) to confirm acquisition spend pays back at least 3x."
        ],
        "intuition": "Core SaaS unit economics formula. An LTV:CAC ratio \\ge 3:1 indicates healthy, scalable customer acquisition unit economics."
      }
    ],
    "key_takeaways": [
      "Cohort retention analysis reveals true product-market fit better than aggregated vanity metric counts.",
      "Net Promoter Score (NPS) = % Promoters (9-10) - % Detractors (0-6)."
    ],
    "deep_dive_topics": [
      {
        "id": "metric-design",
        "title": "Designing good metrics",
        "lead": "A metric is a definition plus a query. \"Active users\" sounds obvious until two teams compute it and get 41,000 and 58,000, because one counts app opens and the other counts check-ins, one includes staff accounts and one uses a rolling seven days. Good metrics are written down so precisely that anyone with the data gets the same number.",
        "why_it_matters": "Most \"why don't these numbers match?\" tickets are definition problems, not math problems. When you own the definitions, you stop arguing about numbers and start discussing what they mean.",
        "key_ideas": [
          "A metric is unit + event + window + filters, written down with an owner and a source table.",
          "Test every metric: precise, measurable, actionable.",
          "Cumulative totals and raw counts flatter; rates per period reveal change.",
          "Pair a lagging outcome (revenue) with leading inputs (activation, weekly usage)."
        ],
        "pitfalls": [
          "Counting events and calling it users: one keen user with 40 check-ins becomes 40 \"active users\".",
          "Leaving the time zone or week start undefined, so two dashboards disagree at every boundary.",
          "Quietly changing a definition without versioning it, which creates a fake jump in the trend.",
          "Reporting a rate without its denominator, so nobody notices when the denominator shrinks."
        ],
        "subsections": [
          {
            "title": "The anatomy of a definition",
            "content": "Every count of people answers four questions: what one unit is (a user, an account, an order), which logged event qualifies, over which time window, and who is excluded. Leave any one out and two people will fill it in differently."
          },
          {
            "title": "Precise, measurable, actionable",
            "content": "Use three tests. **Precise**: the definition leaves no choices open. **Measurable**: the event is actually logged, at a grain and freshness you have. **Actionable**: when it moves, someone knows what to do. A metric that fails the third test is a **vanity metric**: it looks good on a slide but cannot guide a decision.\n\nThe app's events land in the warehouse once a night, so an hourly metric cannot be computed from it. Feelings are not logged at all. Those are measurability failures, and no amount of SQL fixes them."
          },
          {
            "title": "Pick the right kind of number",
            "content": "| Type | Example | Watch out for |\n| :--- | :--- | :--- |\n| Count | Weekly active subscribers | Grows with the user base; compare as a rate too |\n| Rate | Activation: first check-in within 7 days \u00f7 sign-ups | State the denominator and the window explicitly |\n| Average | Revenue per paying user (ARPPU) | A few big spenders drag it; show the median beside it |\n| Percentile | p90 time to first check-in | Cannot be averaged across days or segments |\n\nAlso label each metric **leading** or **lagging**. Revenue lags: by the time it falls, customers have already left. Activation and weekly check-ins lead: they move first and you can still act on them.\n\n```sql\n-- Weekly active subscribers: the written definition, as code\nSELECT\n  date_trunc('week', e.event_ts AT TIME ZONE 'UTC') AS week,   -- weeks start Monday\n  u.platform,\n  COUNT(DISTINCT e.user_id)                         AS weekly_active_subscribers\nFROM events e\nJOIN users u ON u.user_id = e.user_id\nWHERE e.event_name = 'checkin_completed'\n  AND u.is_test = FALSE\n  AND u.is_staff = FALSE\n  AND u.plan = 'paid'\nGROUP BY 1, 2\nORDER BY 1, 2;\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Write a full definition (unit, event, window, filters, owner) for \"active users\" in a product you know",
          "Explain why cumulative sign-ups is a vanity metric and name an actionable replacement",
          "Classify five metrics as leading or lagging",
          "Turn a written metric definition into a SQL query with COUNT(DISTINCT \u2026)"
        ]
      },
      {
        "id": "funnels",
        "title": "Funnels & conversion",
        "lead": "A funnel follows the same people through an ordered series of steps and asks what share makes it from each step to the next. It turns \"we need more customers\" into \"we lose 92% of visitors before they sign up\", which tells you where to look.",
        "why_it_matters": "Funnels are the most requested analysis in product and marketing teams. Getting the steps, the order and the conversion window right is what separates a funnel people trust from one that starts arguments.",
        "key_ideas": [
          "Step conversions multiply into overall conversion.",
          "Define the funnel by a cohort at step one, an order rule and a conversion window.",
          "Absolute drop-off shows where most people leave; relative lift shows where a fix pays most.",
          "Segment funnels by channel, platform and device before drawing conclusions."
        ],
        "pitfalls": [
          "Dividing this month's payments by this month's sign-ups, which mixes different cohorts.",
          "Counting events instead of distinct users at each step, so a step can exceed the one before it.",
          "Reading a recent cohort before its window has closed and seeing a fake drop.",
          "Optimizing the last step only, when most people leave at the first."
        ],
        "subsections": [
          {
            "title": "Step conversion and overall conversion",
            "content": "**Step conversion** is the share of people at one step who reach the next. **Overall conversion** is the share of the first step who reach the last, and it equals all the step rates multiplied together. Drop-off is simply one minus the step rate.\n\n\\[ \\text{step}_k = \\frac{n_{k+1}}{n_k}, \\qquad \\text{overall} = \\frac{n_{\\text{last}}}{n_1} = \\prod_k \\text{step}_k \\]\nExample: \\(0.08 \\times 0.50 \\times 0.40 \\times 0.50 = 0.008\\), so 0.8% of visitors end up paying."
          },
          {
            "title": "Order and conversion windows",
            "content": "A funnel needs two more decisions. Does order matter (must the trial come before the payment)? And how long does someone have to convert? A 14-day window means a payment on day 21 does not count for this cohort. Fix the cohort by its first step: \"September sign-ups who paid within 14 days\" is stable, while \"September payments divided by September sign-ups\" mixes different people.\n\nBecause the steps multiply, the same number of extra points is worth far more on a low rate. Moving 8% to 12% is a 50% lift; moving 50% to 54% is an 8% lift.\n\n```sql\n-- September sign-up cohort: trial and paid within 14 days, in order\nWITH steps AS (\n  SELECT\n    u.user_id,\n    MIN(e.event_ts) FILTER (WHERE e.event_name = 'trial_started') AS trial_ts,\n    MIN(e.event_ts) FILTER (WHERE e.event_name = 'first_payment') AS paid_ts\n  FROM users u\n  LEFT JOIN events e\n    ON  e.user_id  = u.user_id\n    AND e.event_ts >= u.signup_ts\n    AND e.event_ts <  u.signup_ts + INTERVAL '14 days'\n  WHERE u.signup_ts >= '2026-09-01' AND u.signup_ts < '2026-10-01'\n    AND NOT u.is_test\n  GROUP BY u.user_id\n)\nSELECT\n  COUNT(*)                                              AS signups,\n  COUNT(trial_ts)                                       AS trials,\n  COUNT(*) FILTER (WHERE paid_ts > trial_ts)            AS paid,\n  ROUND(100.0 * COUNT(trial_ts) / COUNT(*), 1)          AS signup_to_trial_pct,\n  ROUND(100.0 * COUNT(*) FILTER (WHERE paid_ts > trial_ts)\n        / NULLIF(COUNT(trial_ts), 0), 1)                AS trial_to_paid_pct\nFROM steps;\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Compute step and overall conversion from a table of step counts",
          "Write a cohort-based funnel query with a conversion window in SQL",
          "Explain which step improvement adds the most customers and why",
          "Spot a funnel that mixes cohorts or counts events instead of users"
        ]
      },
      {
        "id": "retention",
        "title": "Cohorts & retention",
        "lead": "A **cohort** is a group of users who started in the same period, such as everyone who first paid in January. Retention asks what share of that group is still active one, two or six months later. Tracking cohorts separately stops new arrivals from hiding the fact that old ones are leaving.",
        "why_it_matters": "Total active users can grow while every cohort decays, as long as marketing keeps pouring people in. Cohort tables show whether the product keeps people, which drives lifetime value and almost every growth forecast.",
        "key_ideas": [
          "Group users by start period and track each group separately.",
          "Rows show ageing, columns compare cohorts, diagonals show calendar events.",
          "The level where the curve flattens drives lifetime value more than the first drop.",
          "State whether retention is bounded, unbounded or paid."
        ],
        "pitfalls": [
          "Averaging recent cohorts with old ones for late months, where only the old cohorts have data.",
          "Calling growing total actives \"good retention\" while each cohort decays.",
          "Comparing cohorts of very different sizes or channel mixes as if they were alike.",
          "Mixing up monthly churn with annual churn: 5% a month is about 46% a year, not 60%."
        ],
        "subsections": [
          {
            "title": "Reading a cohort table",
            "content": "Each row is a cohort, each column is the age of the cohort in months, and each cell is the share still active. Read across a row to see one cohort age. Read down a column to compare cohorts at the same age. Read a diagonal to see one calendar month across all cohorts, which is where outages and seasonality show up."
          },
          {
            "title": "The shape of the curve",
            "content": "Plot one row as a line and look at where it ends. A curve that **flattens** means a core group finds lasting value. A curve that keeps **decaying toward zero** means every cohort eventually leaves, and growth depends on constant new acquisition. A **smile** means some users come back later, often after a new feature or a seasonal need."
          },
          {
            "title": "Pick a retention definition",
            "content": "| Definition | Counts a user at day or month N if\u2026 | Good for |\n| :--- | :--- | :--- |\n| N-day (bounded) | Active exactly in period N | Habit products used regularly |\n| Unbounded (rolling) | Active in period N or any later period | Irregular use, like travel or tax apps |\n| Subscription retention | Still paying at the start of period N | Paid plans; churn rate = 1 \u2212 retention per period |\n\n```python\nimport pandas as pd\n\n# payments: one row per user per paid month (user_id, paid_at)\np = payments.copy()\np[\"month_idx\"]  = p[\"paid_at\"].dt.year * 12 + p[\"paid_at\"].dt.month\np[\"cohort_idx\"] = p.groupby(\"user_id\")[\"month_idx\"].transform(\"min\")\np[\"age\"]        = p[\"month_idx\"] - p[\"cohort_idx\"]          # 0, 1, 2, ...\np[\"cohort\"]     = p.groupby(\"user_id\")[\"paid_at\"].transform(\"min\").dt.to_period(\"M\")\n\ncounts = (p.groupby([\"cohort\", \"age\"])[\"user_id\"].nunique()\n            .unstack(fill_value=0))\nretention = counts.div(counts[0], axis=0).round(3)          # divide by cohort size\nprint(retention.iloc[:, :7])\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Build a cohort retention table in pandas or SQL from an events or payments table",
          "Read rows, columns and diagonals of a cohort triangle and say what each shows",
          "Tell a flattening curve from a decaying one and explain what each means for growth",
          "Convert a monthly churn rate into a 12-month retention figure"
        ]
      },
      {
        "id": "unit-economics",
        "title": "Unit economics (CAC, LTV, margin)",
        "lead": "Unit economics asks one question about a single customer: do they earn back more than they cost to win and serve? If the answer is yes, growth makes money. If it is no, every new customer digs the hole deeper, however good the sign-up chart looks.",
        "why_it_matters": "Finance, marketing and leadership all quote CAC, LTV and payback, often computed three different ways. You are the person who can say exactly which spend, which customers and which margin went into each number.",
        "key_ideas": [
          "CAC = spend \u00f7 new customers; say whether it is blended, paid or per channel.",
          "Use margin, not revenue, in LTV and payback.",
          "LTV = monthly margin \u00f7 monthly churn when churn is steady; small churn changes swing it a lot.",
          "Payback with churn is longer than simple payback, and never comes if LTV is below CAC."
        ],
        "pitfalls": [
          "Computing LTV from revenue instead of margin, which inflates it by the cost of serving.",
          "Using blended CAC to defend a channel whose own CAC is far above LTV.",
          "Dividing this month's spend by this month's customers when sales cycles last months.",
          "Estimating churn from a young cohort, then projecting LTV years into the future."
        ],
        "subsections": [
          {
            "title": "The four numbers",
            "content": "**Customer acquisition cost (CAC)** is marketing and sales spend divided by new paying customers in the same period. **Contribution margin** per month is revenue per user (ARPU) times gross margin, the money left after the cost of serving them. **Lifetime value (LTV)** is that margin over the expected lifetime, which for a steady monthly churn rate is margin divided by churn. **Payback** is how many months of margin it takes to recover CAC.\n\n\\[ \\text{CAC} = \\frac{\\text{spend}}{\\text{new customers}}, \\quad m = \\text{ARPU} \\times \\text{GM}, \\quad \\text{LTV} = \\frac{m}{\\text{churn}}, \\quad \\text{payback} = \\frac{\\text{CAC}}{m} \\]\nExample: $30,000 spend \u00f7 200 customers = $150 CAC. $15 ARPU \u00d7 80% margin = $12 a month. With 6% monthly churn, LTV = $12 \u00f7 0.06 = $200, so LTV:CAC \u2248 1.3 and simple payback = 12.5 months."
          },
          {
            "title": "Blended CAC hides bad channels",
            "content": "**Blended CAC** divides all spend by all new customers, including the ones who arrived for free. **Paid CAC** leaves out organic customers. Per-channel CAC is where decisions get made, because one expensive channel can hide inside a healthy average.\n\nA common rule of thumb in subscription businesses is LTV:CAC of about 3 or more and payback within roughly 12 months. Treat both as conventions to discuss, not laws: a business with cheap capital can accept longer payback, and an LTV built on a guessed churn rate is only as good as that guess.\n\n```excel\nA                              B\n1    Marketing spend (month)        30000\n2    New paying customers           200\n3    ARPU per month                 15\n4    Gross margin                   80%\n5    Monthly churn                  6%\n7    CAC                            =B1/B2              \u2192 150\n8    Margin per customer per month  =B3*B4              \u2192 12\n9    LTV                            =B8/B5              \u2192 200\n10   LTV : CAC                      =B9/B7              \u2192 1.33\n11   Simple payback (months)        =B7/B8              \u2192 12.5\n12   Churn-adjusted payback         =IF(B9<=B7,\"never\",LN(1-B7/B9)/LN(1-B5))   \u2192 22.4\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Compute CAC, LTV, LTV:CAC and payback from spend, customers, ARPU, margin and churn",
          "Explain the difference between blended, paid and per-channel CAC",
          "Explain why churn-adjusted payback is longer than simple payback",
          "Build the unit-economics model in a spreadsheet with clearly labelled inputs"
        ]
      },
      {
        "id": "north-star",
        "title": "North star & guardrail metrics",
        "lead": "A **north star metric** is the single number that best captures the value customers get from the product, chosen so that growing it also grows the business. **Guardrail metrics** are the numbers you promise not to break while pushing it. Together they let a team move fast without winning the metric and losing the customer.",
        "why_it_matters": "Teams optimize what they are measured on. You often propose the north star, define its inputs and guardrails, and are the first to notice when a \"win\" is really a cost moved somewhere else.",
        "key_ideas": [
          "A north star measures delivered customer value and links to long-term revenue.",
          "Teams move input metrics; the north star summarizes them.",
          "Guardrails have explicit limits agreed before the push, not after.",
          "Any single target can be gamed; pair it with the cost it might shift."
        ],
        "pitfalls": [
          "Picking revenue as the north star, which lags and says little about customer value.",
          "Picking an activity count, like sessions, that can rise while value falls.",
          "Listing ten guardrails, so every change breaks one and the team ignores them all.",
          "Checking guardrails only at launch, when harm such as churn shows up weeks later."
        ],
        "subsections": [
          {
            "title": "Inputs above, guardrails below",
            "content": "A north star is usually a lagging outcome, so teams work on **input metrics** that drive it: how many people reach value, how often and how deeply they use it. Guardrails sit underneath and catch the side effects: unsubscribes, margin, support load, page speed."
          },
          {
            "title": "Goodhart's law in action",
            "content": "\"When a measure becomes a target, it ceases to be a good measure.\" Suppose the team is told to raise sessions per user and turns on daily push notifications. Sessions jump. Unsubscribes jump more, and a few weeks later the weekly active base starts to shrink. Without a guardrail on unsubscribes, the dashboard calls this a win for a month.\n\nThe model behind the demo is illustrative: each lever lifts the north star with diminishing or steady returns, and each one also pushes on a guardrail. Real responses come from experiments, which is the next area.\n\n| Business | Possible north star | Typical guardrails |\n| :--- | :--- | :--- |\n| Subscription habit app | Weekly subscribers completing a check-in | Unsubscribe rate, support tickets, refunds |\n| Online store | Orders delivered on time per week | Return rate, gross margin, delivery cost per order |\n| Two-sided marketplace | Completed transactions per week | Cancellation rate, complaints from either side |\n| B2B software | Weekly active teams using the core feature | Account churn, page load time, incidents |\n| Support team | Tickets resolved within the service level | Reopen rate, satisfaction score |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Propose a north star, three inputs and three guardrails for a product you use",
          "Explain Goodhart's law with a concrete metric example",
          "Tell a north star apart from a vanity metric and from a lagging financial metric"
        ]
      },
      {
        "id": "metric-trees",
        "title": "Metric trees & root-cause analysis",
        "lead": "A **metric tree** writes a top-line number as the product or sum of smaller numbers, and those as smaller numbers again. When revenue drops, you walk down the tree, following the branch that moved most, until you reach something specific enough to fix: \"Android checkout conversion fell after Tuesday's release.\"",
        "why_it_matters": "\"Revenue is down 12%, why?\" is one of the most common and most urgent questions you will get. A tree plus a fixed routine turns a stressful hunt into a structured answer within hours.",
        "key_ideas": [
          "Split metrics only by exact identities: \u00d7 for drivers, \u03a3 for segments.",
          "Follow the branch that explains the most change; log shares for products, plain shares for sums.",
          "Rule out data problems and known events before analysing behaviour.",
          "A root cause is specific, sized and timed: what changed, where, how much, since when."
        ],
        "pitfalls": [
          "Chasing the segment with the largest percentage change when it is too small to matter.",
          "Missing a mix shift: every segment is flat, but traffic moved toward a low-converting one, so the total fell.",
          "Stopping at \"conversion dropped\", which restates the problem instead of explaining it.",
          "Skipping the data check and spending a day explaining a broken pipeline."
        ],
        "subsections": [
          {
            "title": "Build the tree from identities",
            "content": "Each split must be an exact identity, so the children multiply or add back to the parent. Multiplicative splits break a number into drivers: revenue = orders \u00d7 average order value (AOV). Additive splits break it into segments: sessions = search + organic + email + social. This lesson uses an online store, the classic case."
          },
          {
            "title": "Attribute the change",
            "content": "For a product, the percentage changes do not add up, but their logarithms do. That gives each driver an exact share of the change. For a sum, each segment's share is just its own change divided by the total change.\n\n\\[ \\ln\\frac{R_1}{R_0} = \\ln\\frac{O_1}{O_0} + \\ln\\frac{A_1}{A_0}, \\qquad \\text{share}_{\\text{orders}} = \\frac{\\ln(O_1/O_0)}{\\ln(R_1/R_0)} \\]\nExample: revenue \u221211.7% (ln \u22120.124), orders \u221210.8% (ln \u22120.114), AOV \u22121.0% (ln \u22120.010). Orders explain 92% of the drop."
          },
          {
            "title": "A routine for root cause",
            "content": "```sql\n-- Which platform explains the change in orders between two weeks?\nWITH w AS (\n  SELECT\n    platform,\n    SUM(orders) FILTER (WHERE week = DATE '2026-11-09') AS prev,\n    SUM(orders) FILTER (WHERE week = DATE '2026-11-16') AS curr\n  FROM weekly_orders\n  GROUP BY platform\n)\nSELECT\n  platform, prev, curr,\n  curr - prev                                                    AS change,\n  ROUND(100.0 * (curr - prev) / SUM(curr - prev) OVER (), 1)     AS pct_of_total_change\nFROM w\nORDER BY change;\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Draw a three-level metric tree for revenue of a store or a subscription app",
          "Attribute a revenue change to orders and AOV with log shares",
          "Run the five-step routine on a described drop and name what you check first",
          "Explain a mix shift with a two-segment numeric example"
        ]
      }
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
            "desc": "Observed sample averages of KPI.",
            "pronunciation": "\"x-bar one, x-bar two\" (group sample means)",
            "plain_english": "In simple terms: Observed sample averages of KPI."
          },
          {
            "sym": "s_1^2, s_2^2",
            "name": "Sample Variances",
            "type": "\\mathbb{R}^+",
            "desc": "Dispersion in each experiment variant.",
            "pronunciation": "\"s_1^2, s_2^2\" (symbol variable)",
            "plain_english": "In simple terms: Dispersion in each experiment variant."
          },
          {
            "sym": "n",
            "name": "Required Sample Size per Variant",
            "type": "\\mathbb{N}",
            "desc": "Sample size required to detect Minimum Detectable Effect \\Delta at power 1-\\beta and significance \\alpha.",
            "pronunciation": "\"n\" (symbol variable)",
            "plain_english": "In simple terms: Sample size required to detect Minimum Detectable Effect \\Delta at power 1-\\beta and significance \\alpha."
          },
          {
            "sym": "\\Delta",
            "name": "Minimum Detectable Effect (MDE)",
            "type": "\\mathbb{R}^+",
            "desc": "Smallest percentage lift that the business cares to detect reliably.",
            "pronunciation": "\"Delta\" (pronounced DEL-tuh)",
            "plain_english": "In simple terms: Smallest percentage lift that the business cares to detect reliably."
          }
        ],
        "explanation": "Determines whether observed differences in conversion rate or revenue are statistically significant or attributable to chance.",
        "code": "t_stat, p_val = stats.ttest_ind(treatment, control)",
        "spoken_reading": "t equals x-bar sub 1 minus x-bar sub 2, divided by the square root of s sub 1 squared over n sub 1 plus s sub 2 squared over n sub 2.",
        "step_by_step": [
          "Compute the observed lift between variant mean x-bar_1 and control mean x-bar_2.",
          "Estimate combined standard error from both groups' sample variances and sample sizes.",
          "Divide lift by standard error to convert raw difference into signal-to-noise t-units."
        ],
        "intuition": "Determines whether observed differences in conversion rate or revenue are statistically significant or attributable to chance."
      }
    ],
    "key_takeaways": [
      "Never stop an A/B test early upon seeing p < 0.05 without pre-committed sample size calculations (peeking problem).",
      "Verify randomization integrity via Sample Ratio Mismatch (SRM) chi-square goodness of fit testing."
    ],
    "deep_dive_topics": [
      {
        "id": "design",
        "title": "Experiment design",
        "lead": "An A/B test randomly splits people into a **control** group (A, today's pricing page) and a **treatment** group (B, the new page). Because a coin flip decides who sees what, the two groups are alike in every way except the page. So if B converts more often than A by more than chance allows, the page caused it.",
        "why_it_matters": "Before/after comparisons are polluted by seasonality, marketing pushes and price changes. Randomization is the only design that removes all of those at once. Analysts are usually the ones who write the test plan, pick the metric and unit, and get blamed when the result can't be trusted.",
        "key_ideas": [
          "Randomization makes the groups alike in everything except the change, so the difference in outcomes is causal.",
          "Hash the user id with the experiment name for a split that is random, sticky and independent across tests.",
          "Write the hypothesis, primary metric, guardrails, unit, size and decision rule before launch.",
          "Randomize at the level you analyse; for visible changes that means the user."
        ],
        "pitfalls": [
          "Randomizing page views but analysing users, so many users saw both versions and the standard errors are wrong.",
          "Counting everyone who was assigned, including people who never reached the pricing page, which dilutes the effect.",
          "Picking the primary metric after seeing which one moved.",
          "Reusing the same bucket split for every experiment, so the same users are always in treatment."
        ],
        "subsections": [
          {
            "title": "How a user lands in a group",
            "content": "Assignment must be random *and* sticky: the same person should see the same page every time. The standard trick is to hash the user id together with the experiment name into a number from 0 to 99, then send buckets 0 to 49 to A and 50 to 99 to B. Hashing is deterministic, so no lookup table is needed, and adding the experiment name makes each test's split independent of the others.\n\n```python\nimport hashlib\n\ndef bucket(user_id: str, experiment: str, buckets: int = 100) -> int:\n    # same inputs always give the same bucket; the experiment name decorrelates tests\n    digest = hashlib.sha256(f\"{experiment}:{user_id}\".encode()).hexdigest()\n    return int(digest[:8], 16) % buckets\n\ndef variant(user_id: str) -> str:\n    return \"A\" if bucket(user_id, \"pricing-v2\") < 50 else \"B\"\n\nprint(variant(\"u_10482\"), variant(\"u_10482\"))   # identical on every call\n```"
          },
          {
            "title": "Write the plan before you launch",
            "content": "A test plan fixes the decisions that are tempting to change once data arrives. Write it down, share it, and treat it as a contract. The plan below is the one this area uses.\n\n| Decision | Pricing page test (example) | Why it is fixed in advance |\n| :--- | :--- | :--- |\n| Hypothesis | Showing annual savings up front raises paid sign-ups | Says what should move and why |\n| Primary metric | Share of pricing-page visitors who start a paid plan within 7 days | One metric decides; the rest inform |\n| Guardrails | Refund rate, support tickets, page load time | Catches wins that cause harm elsewhere |\n| Unit | Logged-in user, 50/50 split | Matches how the metric is counted |\n| Size and duration | MDE and power give n; run whole weeks | Stops you ending when it looks good |\n| Decision rule | Ship if the 95% CI excludes 0 and no guardrail degrades | Removes post-hoc storytelling |"
          },
          {
            "title": "Choosing the randomization unit",
            "content": "The **randomization unit** is the thing the coin is flipped for: a user, a session or a single page view. Smaller units give you more units and faster tests, but a returning visitor may then see both pages, which confuses them and blurs the effect. As a rule, randomize at the level you analyse: if the metric is \"share of users who pay\", flip the coin per user.\n\nEach row is one of 2,000 simulated users and each square one visit. Logged-out visitors are tracked by a cookie, so a *cookie reset* (cleared cookies, a new device) makes the same person look like a new user who gets a fresh coin flip. That is why tests on logged-in users are cleaner.\n\n| Unit | Consistent experience | Sample size | Use when |\n| :--- | :--- | :--- | :--- |\n| User (account id) | Yes | Smallest | Visible changes, pricing, anything users remember |\n| Cookie / device | Mostly, until cookies reset | Small | Logged-out traffic such as landing pages |\n| Session | Within a visit only | Larger | Invisible changes measured per session, such as search ranking |\n| Page view | No | Largest | Back-end changes users cannot notice, such as latency tweaks |\n\n```sql\n-- sanity check after launch: nobody should appear in both variants\nSELECT COUNT(*) AS users_in_both\nFROM (\n  SELECT user_id\n  FROM experiment_exposures\n  WHERE experiment = 'pricing-v2'\n  GROUP BY user_id\n  HAVING COUNT(DISTINCT variant) > 1\n) t;\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Write a one-page test plan with hypothesis, primary metric, guardrails, unit and decision rule",
          "Explain why hashing user id plus experiment name gives a sticky, independent split",
          "Choose between user, session and page-view randomization for a given change",
          "Query exposure logs to find users who landed in both variants"
        ]
      },
      {
        "id": "power",
        "title": "Power & sample size",
        "lead": "Small effects hide in noise. If the new pricing page lifts conversion from 4.0% to 4.4%, a test with a few thousand users will usually miss it. **Power** is the probability that your test detects an effect of a given size when it is really there. You choose the size of effect worth detecting, and the maths tells you how many users that takes.",
        "why_it_matters": "Stakeholders always ask \"how long do we need to run it?\". An underpowered test wastes weeks and ends with \"no significant difference\", which people then misread as \"no effect\". Sizing the test up front is the analyst's job, and it often kills a test idea before it wastes anyone's traffic.",
        "key_ideas": [
          "Power is the chance a test detects an effect of the MDE size when it is real; 80% is the usual target.",
          "Sample size depends on baseline rate, MDE, \u03b1 and power, and grows with the inverse square of the MDE.",
          "Choose the MDE from the business decision: the smallest lift that would change what you do.",
          "Duration = total users needed \u00f7 eligible daily traffic, rounded up to whole weeks."
        ],
        "pitfalls": [
          "Mixing relative and absolute MDE: 10% of 4% is 0.4 pp, not 10 pp.",
          "Using all site traffic in the duration estimate instead of only users who reach the pricing page.",
          "Reading \"not significant\" from an underpowered test as proof that the change does nothing.",
          "Running until the planned n and then extending \"a bit longer\" because the result is close."
        ],
        "subsections": [
          {
            "title": "Four numbers in, one number out",
            "content": "- **Baseline rate** \\(p_1\\): today's conversion, here 4.0%.\n\n- **Minimum detectable effect (MDE)**: the smallest lift worth acting on. A 10% relative MDE means 4.0% \u2192 4.4%, an absolute change of 0.4 percentage points (pp).\n\n- **Significance level** \\(\\alpha\\): the false-positive rate you accept, usually 0.05.\n\n- **Power** \\(1-\\beta\\): the chance of detecting a true MDE-sized effect, usually 0.8.\n\n\\[ n_{\\text{per variant}} \\approx \\frac{\\left(z_{1-\\alpha/2} + z_{1-\\beta}\\right)^2 \\,\\big[p_1(1-p_1) + p_2(1-p_2)\\big]}{(p_2 - p_1)^2} \\]\nWith \\(\\alpha = 0.05\\) and power 0.8, \\((1.96 + 0.84)^2 \\approx 7.85\\). For 4.0% \u2192 4.4%: \\(7.85 \\times (0.0384 + 0.0421) / 0.004^2 \\approx 39{,}500\\) users per variant."
          },
          {
            "title": "The MDE drives everything",
            "content": "Sample size grows with the inverse square of the effect. Halving the MDE means four times the users, so the most important conversation is \"what lift would change our decision?\", not \"what lift do we hope for?\". At 5,000 pricing-page visitors a day, a 10% relative MDE needs about 79,000 users, roughly 16 days. A 5% MDE needs about 309,000, roughly two months.\n\nTraffic is split 50/50, so each variant gets half the daily visitors. Round the duration up to whole weeks: weekday and weekend visitors behave differently, and a test that covers only some weekdays over-represents them.\n\n```python\nfrom statsmodels.stats.proportion import proportion_effectsize\nfrom statsmodels.stats.power import NormalIndPower\n\np1, p2 = 0.040, 0.044                       # baseline and baseline + 10% relative MDE\nh = proportion_effectsize(p2, p1)           # Cohen's h (arcsine transform)\nn = NormalIndPower().solve_power(effect_size=h, alpha=0.05, power=0.8,\n                                 ratio=1.0, alternative=\"two-sided\")\nprint(round(n))                             # about 39,450 users per variant\n\ndaily_visitors = 5_000\ndays = 2 * n / daily_visitors               # about 15.8, so plan 3 full weeks\n```\n\n#### To need fewer users\n\nAccept a larger MDE, test a bigger change, pick a metric with less variance (conversion rather than revenue per user), or use variance reduction such as CUPED, which adjusts for each user's pre-experiment behaviour.\n\n#### What does not help\n\nLowering power to 50% just to finish sooner. You then miss half of all real wins, and the wins you do catch overstate the true effect."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Compute users per variant for a conversion test by hand with the formula",
          "Convert between relative and absolute MDE without mistakes",
          "Turn a sample size into a duration in whole weeks from eligible daily traffic",
          "Explain what power is and why an underpowered \"no difference\" is not evidence of no effect"
        ]
      },
      {
        "id": "reading-results",
        "title": "Reading results",
        "lead": "The test has run its planned three weeks. Control converted 1,600 of 40,000 users (4.00%) and the new page 1,760 of 40,000 (4.40%). The headline is not \"B won\". It is an estimate with uncertainty: **+0.40 percentage points, 95% CI +0.12 to +0.68 pp, p = 0.005**. Read the interval first and the p-value second.",
        "why_it_matters": "Your write-up decides whether a feature ships. Reporting only \"significant, +10%\" hides how unsure you are and invites people to bank the point estimate. Reporting the interval lets a product manager see the worst plausible case before committing.",
        "key_ideas": [
          "Report the difference, its 95% confidence interval and the p-value, in absolute and relative terms.",
          "The p-value is the chance of a difference this large if the change did nothing; it is not the chance B is better.",
          "Statistical significance (CI excludes 0) and practical significance (CI clears the smallest worthwhile lift) are separate questions.",
          "Check guardrail metrics before shipping a primary-metric win."
        ],
        "pitfalls": [
          "Saying \"p = 0.005 means a 99.5% chance the new page is better\".",
          "Banking the point estimate (+10%) in a forecast when the interval runs from +3% to +17%.",
          "Calling a wide, zero-crossing interval \"no effect\" instead of \"inconclusive\".",
          "Running a t-test on per-page-view rows when users were randomized, which overstates the sample size."
        ],
        "subsections": [
          {
            "title": "The confidence interval for a difference",
            "content": "Each conversion rate has a standard error that shrinks with the square root of its sample size. The standard error of the difference combines both, and the 95% interval is the difference plus or minus 1.96 of those standard errors.\n\n\\[ \\hat d = \\hat p_B - \\hat p_A, \\qquad SE = \\sqrt{\\frac{\\hat p_A(1-\\hat p_A)}{n_A} + \\frac{\\hat p_B(1-\\hat p_B)}{n_B}}, \\qquad \\text{95\\% CI} = \\hat d \\pm 1.96\\, SE \\]\nHere \\(SE = \\sqrt{0.04 \\cdot 0.96/40{,}000 + 0.044 \\cdot 0.956/40{,}000} \\approx 0.00142\\), so the CI is \\(0.40 \\pm 0.28\\) pp. In relative terms that is a lift of about 10%, plausibly anywhere from 3% to 17%."
          },
          {
            "title": "What the p-value says",
            "content": "The **p-value** is the probability of seeing a difference at least this large if the new page truly did nothing. To compute it, pool both groups to estimate the shared rate under \"no effect\", divide the observed difference by that standard error to get \\(z\\), and read the two tails of the normal curve beyond \\(\\pm z\\).\n\nKeep the rates at 4.0% and 4.4% and move only the sample size. The point estimate never changes, but the interval shrinks with \\(\\sqrt{n}\\) until it clears zero. Significance is a statement about your evidence, not about the size of the effect.\n\n```sql\n-- per-variant counts for the primary metric (users exposed to the pricing page)\nSELECT e.variant,\n       COUNT(*)                                        AS users,\n       COUNT(*) FILTER (WHERE s.first_paid_at >= e.exposed_at\n                          AND s.first_paid_at <  e.exposed_at + INTERVAL '7 days') AS converters\nFROM (\n  SELECT user_id, MIN(variant) AS variant, MIN(exposed_at) AS exposed_at\n  FROM experiment_exposures\n  WHERE experiment = 'pricing-v2'\n  GROUP BY user_id                 -- one row per user (users in both variants already excluded)\n) e\nLEFT JOIN subscriptions s ON s.user_id = e.user_id   -- one row per user: first_paid_at\nGROUP BY e.variant;\n```\n\n```python\nfrom statsmodels.stats.proportion import proportions_ztest, confint_proportions_2indep\n\nconv  = [1760, 1600]                 # B, A\nusers = [40000, 40000]\n\nz, p = proportions_ztest(conv, users)                 # pooled z test, two-sided\nlo, hi = confint_proportions_2indep(conv[0], users[0], conv[1], users[1],\n                                    compare=\"diff\", method=\"wald\")\nprint(f\"z={z:.2f}  p={p:.4f}  diff CI=[{lo*100:+.2f}, {hi*100:+.2f}] pp\")\n# z=2.82  p=0.0048  diff CI=[+0.12, +0.68] pp\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Compute the difference, SE and 95% CI for two conversion rates by hand",
          "State correctly what a p-value of 0.03 does and does not mean",
          "Classify a result as clear win, small, inconclusive, flat or harmful from its interval",
          "Produce per-variant counts in SQL and the test in statsmodels"
        ]
      },
      {
        "id": "pitfalls",
        "title": "Pitfalls: peeking, SRM & novelty",
        "lead": "Most wrong experiment conclusions come from three traps. **Peeking**: checking the p-value every day and stopping the first time it dips below 0.05. **Sample ratio mismatch (SRM)**: the split you asked for is not the split you got, which means something in the pipeline is broken. **Novelty**: users react to anything new, so the first week's lift fades.",
        "why_it_matters": "Dashboards make it easy for anyone to watch a test live, and someone will ask \"it's significant now, can we ship?\". These checks are where analysts protect the company from shipping noise. SRM in particular is a fast, mechanical check that catches bugs nobody else will notice.",
        "key_ideas": [
          "Decide the sample size in advance and read once, or use a sequential method built for repeated looks.",
          "Ten naive peeks turn a 5% false-positive rate into roughly 19%.",
          "Run a chi-square SRM check on every test; at p < 0.001, debug before reading metrics.",
          "Plot lift by day to spot novelty or primacy, and run whole weeks."
        ],
        "pitfalls": [
          "Stopping a test early because it \"reached significance\" on a dashboard.",
          "Dismissing a 50.6/49.4 split as \"close enough\" on 100,000 users.",
          "Fixing an SRM by down-sampling the bigger group, which keeps the bias.",
          "Shipping on a week-one lift for a change returning users will notice."
        ],
        "subsections": [
          {
            "title": "Peeking inflates false positives",
            "content": "A p-value is only valid for one look at a sample size fixed in advance. The z-statistic of an A/A test (two identical pages) wanders like a random walk as data accumulates. Look once and it lands beyond \u00b11.96 only 5% of the time. Look every day and stop at the first crossing, and you get many chances to catch a random excursion.\n\nEvery simulated test compares two identical pages, so every \"win\" is a false positive. With one look you get about 5%. With ten looks and the naive rule, about one test in five declares a winner. A **sequential design** raises the bar at each look so the overall false-positive rate stays at 5%; the Pocock boundary uses one constant bar, and many experimentation platforms offer always-valid p-values built on the same idea.\n\n| Equally spaced looks, stop at first p < 0.05 | 1 | 2 | 5 | 10 | 20 |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n| Chance an A/A test \"wins\" | 5% | 8% | 14% | 19% | 25% |\n\n```python\nimport numpy as np\n\nrng = np.random.default_rng(0)\nsims, looks = 10_000, 10\n# A/A test: equal batches of data per look; z at look k = (sum of k N(0,1) increments) / sqrt(k)\nz = rng.standard_normal((sims, looks)).cumsum(axis=1) / np.sqrt(np.arange(1, looks + 1))\n\nprint(\"one planned look:\", (np.abs(z[:, -1]) > 1.96).mean())        # about 0.05\nprint(\"peek at every look:\", (np.abs(z) > 1.96).any(axis=1).mean())  # about 0.19\n```"
          },
          {
            "title": "Sample ratio mismatch: the split is a health check",
            "content": "If you asked for 50/50 and got 50.6/49.4 across 100,000 users, that is not bad luck. A **chi-square goodness-of-fit test** compares observed counts with the expected split. When p is below 0.001, stop reading the metrics: some users were lost or added unevenly, and the groups are no longer comparable.\n\n\\[ \\chi^2 = \\sum_{g \\in \\{A,B\\}} \\frac{(O_g - E_g)^2}{E_g}, \\qquad \\text{df} = 1 \\]\n\\(O_g\\) observed users in group \\(g\\), \\(E_g\\) expected users from the planned split. For 50,412 vs 49,183 users: \\(\\chi^2 \\approx 15.2\\), \\(p \\approx 0.0001\\). That is an SRM.\n\n```python\nfrom scipy.stats import chisquare\n\nobserved = [50_412, 49_183]                         # users logged in A, B\ntotal = sum(observed)\nstat, p = chisquare(observed, f_exp=[total / 2, total / 2])\nprint(f\"chi2={stat:.1f}  p={p:.1e}\")                # chi2=15.2  p=9.8e-05\nif p < 0.001:\n    print(\"SRM: debug assignment and logging before reading any metric\")\n```"
          },
          {
            "title": "Novelty and primacy effects",
            "content": "Returning users notice a redesigned page and click around out of curiosity (**novelty**), or resist it because they liked the old one (**primacy**). Both fade. Plot the daily lift: if it slides steadily, the first week overstates (or understates) the long-run effect. Run long enough to see it flatten, or compare new users only, who have no old habit to break."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Explain with a random-walk picture why daily peeking inflates false positives",
          "Run a chi-square SRM check and list three causes of SRM",
          "Simulate A/A tests in numpy to measure a stopping rule's false-positive rate",
          "Spot a novelty effect in a daily-lift chart and say how long to run"
        ]
      },
      {
        "id": "multiple-testing",
        "title": "Multiple tests & segments",
        "lead": "The pricing test came back flat overall, so someone slices it by 20 countries and finds that \"the new page wins in Canada, p = 0.03\". With 20 independent looks at a 5% false-positive rate, you expect one such win from noise alone, and the chance of at least one is 64%. Every extra metric, segment or variant is another ticket in that lottery.",
        "why_it_matters": "Segment deep-dives and dashboards with 30 metrics are part of every test readout. Knowing how to correct for multiple comparisons, and when a segment result is a hypothesis rather than a finding, keeps you from shipping a feature for a \"winning\" segment that was never real.",
        "key_ideas": [
          "Each extra metric, segment or variant is another chance for a false positive: FWER = 1 \u2212 (1 \u2212 \u03b1)m.",
          "Bonferroni (\u03b1/m) controls the chance of any false positive; it is strict.",
          "Benjamini\u2013Hochberg controls the share of false discoveries and keeps more power.",
          "Pre-register a primary metric and key segments; treat the rest as hypotheses to retest."
        ],
        "pitfalls": [
          "Slicing a flat test until some segment is significant, then shipping for that segment.",
          "Correcting for the 3 segments you report but not the 40 you looked at.",
          "Reading many tiny segments as precise: each has a fraction of the users, so its interval is much wider."
        ],
        "subsections": [
          {
            "title": "The family-wise error rate",
            "content": "Run \\(m\\) independent tests at \\(\\alpha = 0.05\\) when nothing is real, and the probability that at least one comes out significant (the **family-wise error rate**, FWER) grows quickly.\n\n\\[ \\text{FWER} = 1 - (1-\\alpha)^m \\qquad\\Rightarrow\\qquad m = 20:\\; 1 - 0.95^{20} \\approx 0.64 \\]\nAssumes independent tests and no real effects. Correlated metrics inflate it less, but still a lot."
          },
          {
            "title": "Two ways to correct",
            "content": "**Bonferroni** controls the FWER by testing each hypothesis at \\(\\alpha/m\\): with 20 segments a segment needs p < 0.0025. It is simple and strict, so it also misses real effects. **Benjamini\u2013Hochberg (BH)** controls the **false discovery rate** instead, the expected share of your \"wins\" that are false. Sort the p-values, compare the \\(i\\)-th smallest with \\(\\tfrac{i}{m}q\\), and reject every hypothesis up to the largest \\(i\\) that passes.\n\nBars show \\(-\\log_{10} p\\), so taller means smaller p. Segments that truly differ are marked with a ring. Without a correction, null segments regularly cross the line. Bonferroni rarely lets a null through but can miss real effects; BH usually keeps more real ones while letting few nulls through.\n\n```python\nimport pandas as pd\nfrom statsmodels.stats.proportion import proportions_ztest\nfrom statsmodels.stats.multitest import multipletests\n\nrows = []\nfor country, g in users.groupby(\"country\"):          # one row per user: variant, converted\n    agg = g.groupby(\"variant\")[\"converted\"].agg([\"sum\", \"count\"]).loc[[\"B\", \"A\"]]\n    z, p = proportions_ztest(agg[\"sum\"], agg[\"count\"])\n    rows.append({\"country\": country, \"p\": p})\nseg = pd.DataFrame(rows)\n\nseg[\"bonferroni\"] = multipletests(seg[\"p\"], alpha=0.05, method=\"bonferroni\")[0]\nseg[\"bh\"]         = multipletests(seg[\"p\"], alpha=0.05, method=\"fdr_bh\")[0]\nprint(seg.sort_values(\"p\").head())\n```\n\n#### Plan it\n\nName one primary metric and at most a few pre-registered segments (for example new vs returning users). Those get the full \u03b1; everything else is exploration.\n\n#### Explore it\n\nUnplanned segment wins are hypotheses. Correct them with BH, report them as \"worth a follow-up test\", and confirm in a new experiment before acting."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Compute the family-wise error rate for m independent tests",
          "Apply Bonferroni and Benjamini\u2013Hochberg by hand to ten p-values",
          "Explain the difference between controlling FWER and FDR",
          "Run per-segment tests and corrections with statsmodels"
        ]
      },
      {
        "id": "causal",
        "title": "When you can't randomize",
        "lead": "Some changes cannot be A/B tested. A legal review means the new pricing page can only launch in Germany. A TV campaign reaches everyone in a region. A price change must apply to all customers at once. You can still estimate the effect, but you need a **comparison group** that shows what would have happened without the change, and an assumption that makes that comparison fair.",
        "why_it_matters": "\"Did the launch work?\" is asked about far more changes than ever get an A/B test. A plain before/after chart mixes the launch with seasonality, marketing and everything else that changed that month. Quasi-experimental methods are how analysts give a defensible answer anyway, and say clearly how much weaker it is.",
        "key_ideas": [
          "Without randomization you need a comparison group and an assumption that makes it a fair counterfactual.",
          "DiD = treated change \u2212 control change; it removes shocks both groups share, such as seasonality.",
          "Parallel pre-trends are the assumption to check, by plotting the weeks before launch.",
          "Quasi-experiments give weaker evidence than A/B tests; state the assumption next to the estimate."
        ],
        "pitfalls": [
          "Reporting a before/after change as the effect of a launch.",
          "Choosing a control group that was hit by its own change in the same period.",
          "Skipping the pre-period plot, so a pre-existing trend gets credited to the launch.",
          "Trusting tiny standard errors when there are only two markets."
        ],
        "subsections": [
          {
            "title": "Difference-in-differences",
            "content": "Germany (treated) got the new page in March; France (control) kept the old one. Germany's conversion rose from 3.6% to 4.4%, but France also rose, from 4.0% to 4.3%, because spring is a stronger season. **Difference-in-differences (DiD)** subtracts the control's change from the treated group's change, removing everything both markets shared.\n\n\\[ \\widehat{\\text{DiD}} = (\\bar y_{T,\\text{post}} - \\bar y_{T,\\text{pre}}) - (\\bar y_{C,\\text{post}} - \\bar y_{C,\\text{pre}}) = (4.4 - 3.6) - (4.3 - 4.0) = +0.5 \\text{ pp} \\]\nThe naive before/after in Germany says +0.8 pp. 0.3 pp of that was the season, which France reveals."
          },
          {
            "title": "The assumption: parallel trends",
            "content": "DiD only works if, without the launch, both groups would have moved by the same amount. You cannot test that directly for the post period, but you can check the weeks before launch: if the lines were already diverging, the estimate absorbs that divergence as fake effect.\n\nThe lab is noise-free so you can see each bias on its own. The shared seasonal change fools the naive before/after estimate but cancels out in DiD. An extra pre-trend in the treated market is exactly what DiD cannot remove.\n\n```sql\n-- the 2 x 2 table behind a DiD estimate\nSELECT country,\n       CASE WHEN visited_at >= DATE '2026-03-02' THEN 'post' ELSE 'pre' END AS period,\n       ROUND(AVG(converted::int) * 100, 2) AS conv_pct,\n       COUNT(*) AS visitors\nFROM pricing_page_visits\nWHERE country IN ('DE', 'FR')\n  AND visited_at >= DATE '2026-02-02' AND visited_at < DATE '2026-03-30'\nGROUP BY 1, 2\nORDER BY 1, 2;\n```\n\n```python\nimport statsmodels.formula.api as smf\n\n# one row per visit: converted (0/1), treated (DE = 1), post (after launch = 1)\nmodel = smf.ols(\"converted ~ treated * post\", data=visits).fit(cov_type=\"HC1\")\nprint(model.params[\"treated:post\"])          # the DiD estimate, about 0.005 (0.5 pp)\nprint(model.conf_int().loc[\"treated:post\"])\n# with only two markets, these standard errors are optimistic: say so in the write-up\n```"
          },
          {
            "title": "Other designs worth knowing",
            "content": "| Design | Idea | Key assumption | Example |\n| :--- | :--- | :--- | :--- |\n| Before/after | Compare the same group over time | Nothing else changed (rarely true) | Sign-ups the week after launch |\n| Difference-in-differences | Subtract a control group's change | Parallel trends | Launch in one country |\n| Synthetic control | Build the control as a weighted mix of many untreated units | The mix tracks the treated unit before launch | A regional campaign |\n| Regression discontinuity | Compare units just above and below a cut-off | Nothing else jumps at the cut-off | Free shipping over $50 |\n| Interrupted time series | Forecast the pre-trend forward and compare | The trend would have continued | A site-wide price change |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Compute a DiD estimate from a 2 \u00d7 2 table of means",
          "Check and explain the parallel-trends assumption with a pre-period chart",
          "Fit a DiD regression with an interaction term and read its coefficient",
          "Pick a quasi-experimental design for a launch you cannot randomize"
        ]
      }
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
            "desc": "Expected change in outcome y for a one-unit change in driver x.",
            "pronunciation": "\"beta\" (pronounced BAY-tuh)",
            "plain_english": "In simple terms: Expected change in outcome y for a one-unit change in driver x."
          },
          {
            "sym": "R^2",
            "name": "Coefficient of Determination",
            "type": "[0, 1]",
            "desc": "Proportion of total outcome variance explained by the regression model.",
            "pronunciation": "\"R^2\" (symbol variable)",
            "plain_english": "In simple terms: Proportion of total outcome variance explained by the regression model."
          }
        ],
        "explanation": "OLS minimizes the sum of squared vertical residuals between actual observations and the fitted regression plane.",
        "code": "model = sm.OLS(y, sm.add_constant(X)).fit()\nprint(model.summary())",
        "spoken_reading": "Beta-hat sub 1 equals covariance of x and y divided by variance of x; R-squared equals 1 minus residual sum of squares divided by total sum of squares.",
        "step_by_step": [
          "Choose slope beta-hat_1 and intercept to minimize the sum of squared vertical residuals.",
          "Compare model prediction errors (SS_res) against predicting only the flat average (SS_tot).",
          "Read R^2 as the fraction of outcome variation explained by the model features."
        ],
        "intuition": "OLS minimizes the sum of squared vertical residuals between actual observations and the fitted regression plane."
      }
    ],
    "key_takeaways": [
      "Variance Inflation Factor (VIF) > 5 indicates severe multicollinearity among independent predictors.",
      "Heteroskedasticity (non-constant residual variance) invalidates standard error t-tests; use robust Huber-White standard errors."
    ],
    "deep_dive_topics": [
      {
        "id": "linear",
        "title": "Linear regression",
        "lead": "Linear regression draws the straight line through a cloud of points that makes the vertical misses as small as possible. For the store's orders it answers questions like \"how much bigger is an order, on average, for each extra item in the basket?\" with one number you can read in dollars.",
        "why_it_matters": "Most \"what drives X?\" questions (order value, support handle time, campaign revenue) start with a regression. It gives a size for each driver, a measure of uncertainty and a baseline forecast, and every fancier model you meet later is judged against it.",
        "key_ideas": [
          "OLS picks the coefficients that minimize the sum of squared residuals.",
          "The slope is the average change in \\(\\hat{y}\\) per one-unit change in \\(x\\); the line passes through \\((\\bar{x}, \\bar{y})\\).",
          "R\u00b2 is the share of variation around the mean that the model explains.",
          "Squared errors make OLS sensitive to outliers and extreme points."
        ],
        "pitfalls": [
          "Reading a high R\u00b2 as proof that the model is right or that \\(x\\) causes \\(y\\).",
          "Interpreting the intercept when \\(x = 0\\) never happens (no order has zero items).",
          "Predicting far outside the range of \\(x\\) you fitted on.",
          "Never plotting the data, so one extreme order silently drives the slope."
        ],
        "subsections": [
          {
            "title": "The line and its misses",
            "content": "The model is \\(\\hat{y} = \\beta_0 + \\beta_1 x\\): an **intercept** \\(\\beta_0\\) (the prediction when \\(x = 0\\)) plus a **slope** \\(\\beta_1\\) (the change in \\(\\hat{y}\\) per one-unit change in \\(x\\)). For each order, the **residual** \\(e_i = y_i - \\hat{y}_i\\) is how far the real value sits above or below the line.\n\nOrdinary least squares (OLS) picks the one line that minimizes the **sum of squared errors** (SSE). Squaring makes misses above and below count the same and punishes big misses much more than small ones.\n\n\\[ \\hat{\\beta}_1 = \\frac{\\sum_i (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_i (x_i - \\bar{x})^2}, \\qquad \\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x} \\]\nThe slope is the covariance of \\(x\\) and \\(y\\) divided by the variance of \\(x\\). The line always passes through the point of means \\((\\bar{x}, \\bar{y})\\), here (4.5 items, $67.13).\n\nMove your line with the sliders and watch your SSE. Then drag a point: drag the 8-item order down to $20 and the least-squares line tilts hard, because one big squared miss outweighs many small ones. That sensitivity is why outliers deserve a look before you trust a slope."
          },
          {
            "title": "How good is the fit? R\u00b2",
            "content": "Compare the line to the laziest model, which predicts the mean order value for everyone. Its total squared miss is the **total sum of squares** (SST). The line removes part of it (SSR, the explained part) and leaves the rest as SSE. \\(R^2\\) is the share removed.\n\n\\[ R^2 = 1 - \\frac{\\text{SSE}}{\\text{SST}} = 1 - \\frac{\\sum (y_i - \\hat{y}_i)^2}{\\sum (y_i - \\bar{y})^2} \\]\nWith one predictor, \\(R^2\\) equals the squared correlation \\(r^2\\). It says how much variation the line accounts for, not whether the line is the right shape or whether \\(x\\) causes \\(y\\)."
          },
          {
            "title": "More than one predictor",
            "content": "**Multiple regression** adds predictors: \\(\\hat{y} = \\beta_0 + \\beta_1 x_1 + \\dots + \\beta_p x_p\\). The fitting rule stays the same (minimize SSE), and in matrix form the solution is \\(\\hat{\\beta} = (X^\\top X)^{-1} X^\\top y\\). Software does this for you. Your job is choosing the columns and reading the output.\n\n```python\nimport pandas as pd\nimport statsmodels.formula.api as smf\n\norders = pd.read_csv(\"orders.csv\")   # order_id, order_value, items, discount_pct, tenure_months, device\n\nmodel = smf.ols(\"order_value ~ items\", data=orders).fit()\nprint(model.params)        # Intercept and slope (12.43 and 12.15 on the 8-order example)\nprint(model.rsquared)      # share of variance explained\n\norders[\"fitted\"] = model.fittedvalues\norders[\"resid\"] = model.resid          # y minus y-hat, used for diagnostics in 10.3\n\n# multiple regression: same call, more columns\nmulti = smf.ols(\"order_value ~ items + discount_pct + tenure_months\", data=orders).fit()\nprint(multi.summary())\n```\n\n```sql\n-- PostgreSQL has least-squares aggregates built in (one predictor only)\nSELECT regr_slope(order_value, items)     AS slope,\n       regr_intercept(order_value, items) AS intercept,\n       regr_r2(order_value, items)        AS r_squared,\n       regr_count(order_value, items)     AS n\nFROM orders\nWHERE order_date >= DATE '2026-01-01';\n```\n\n#### Explaining\n\nYou care about the coefficients: \"an extra item adds about $12\". You need sensible controls, honest standard errors and residual checks (10.2, 10.3).\n\n#### Predicting\n\nYou care about error on new orders: \"forecast next month's basket size\". You judge the model on held-out data, not on R\u00b2 (10.5, 10.6)."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Compute a slope and intercept by hand for five points",
          "Explain what a residual is and why OLS squares it",
          "Compute R\u00b2 from SSE and SST and say what it does not tell you",
          "Fit a regression with statsmodels and with PostgreSQL's regr_ functions"
        ]
      },
      {
        "id": "interpreting",
        "title": "Interpreting coefficients",
        "lead": "A coefficient is the change in the predicted outcome for a one-unit change in one predictor, *holding the other predictors in the model fixed*. Three things decide what that sentence really says: the units of each variable, which controls are in the model, and whether you logged anything.",
        "why_it_matters": "Stakeholders will quote your coefficient in a meeting. \"Discounts lower order value by $0.49 a point\" and \"discounts raise it by $0.37\" can both come from the same table, depending on the controls. Reading coefficients correctly is the difference between a useful answer and a confident wrong one.",
        "key_ideas": [
          "A coefficient is a \"one more unit, others held fixed\" comparison, in the units of \\(y\\) per unit of \\(x\\).",
          "Adding or dropping a correlated control can change a coefficient's size and even its sign.",
          "Log outcome: \\(e^{\\beta} - 1\\) is the percentage change. Log-log: \\(\\beta\\) is an elasticity.",
          "Dummy coefficients are differences from the reference category.",
          "Report the confidence interval, not just the point estimate or the p-value."
        ],
        "pitfalls": [
          "Saying \"discounts cause bigger orders\" from an observational regression.",
          "Comparing raw coefficient sizes across predictors measured in different units.",
          "Controlling for a mediator and then concluding the treatment \"has no effect\".",
          "Using \\(100\\beta\\%\\) for a large log coefficient (0.7 is +101%, not +70%)."
        ],
        "subsections": [
          {
            "title": "Reading a regression table",
            "content": "Here is a fit on 500 example orders with four predictors. Each row is one coefficient with its **standard error** (how much it would wobble across samples), a p-value and a 95% confidence interval. The interval is the most useful column: it gives a plausible range for the effect in real units."
          },
          {
            "title": "Controls change the answer",
            "content": "Regress order value on discount alone and you get **\u2212$0.49 per discount point**. It looks like discounts shrink baskets. The trouble is that discount codes mostly go to new customers, and new customers spend less anyway. Tenure is a **confounder**: it drives both who gets a discount and how much they spend.\n\nAdd tenure and basket size as controls and the coefficient flips to **+$0.37**. Now it compares orders from customers with the same tenure, items and device. This is called **omitted variable bias**: leave out a variable that affects the outcome and is correlated with your predictor, and the predictor absorbs its effect.\n\nControls are not free. Never control for something your predictor causes (a **mediator**, such as \"items added after seeing the discount banner\"), because that removes part of the effect you want to measure. And even a well-controlled coefficient is an association. To know what a discount *causes*, you run an experiment (Area 09)."
          },
          {
            "title": "Units and log transforms",
            "content": "Order values are right-skewed and effects are often proportional: an extra item adds more to a $200 basket than to a $20 one. Taking logs turns those proportional effects into straight lines and lets you read coefficients as percentages.\n\n| Model | Read \\(\\beta\\) as | Example (500 orders, with controls) |\n| :--- | :--- | :--- |\n| level-level: \\(y \\sim x\\) | +1 unit of \\(x\\) \u2192 \\(+\\beta\\) units of \\(y\\) | +1 item \u2192 +$9.68 |\n| log-level: \\(\\ln y \\sim x\\) | +1 unit of \\(x\\) \u2192 about \\(100\\beta\\%\\) change in \\(y\\) (exactly \\(e^{\\beta}-1\\)) | \\(\\beta = 0.145\\): +1 item \u2192 +15.6% |\n| level-log: \\(y \\sim \\ln x\\) | +1% in \\(x\\) \u2192 \\(+\\beta/100\\) units of \\(y\\) | \\(\\beta = 24.8\\): +1% items \u2192 +$0.25 |\n| log-log: \\(\\ln y \\sim \\ln x\\) | +1% in \\(x\\) \u2192 \\(+\\beta\\%\\) in \\(y\\) (an **elasticity**) | \\(\\beta = 0.39\\): +10% items \u2192 about +3.9% |\n| dummy: \\(y \\sim\\) C(device) | difference from the reference level | mobile vs desktop: \u2212$6.98 |\n\n\\[ \\ln(\\text{value}) = \\beta_0 + \\beta_1\\,\\text{items} + \\dots \\quad\\Rightarrow\\quad \\frac{\\text{value}(\\text{items}+1)}{\\text{value}(\\text{items})} = e^{\\beta_1} \\]\nWith \\(\\beta_1 = 0.145\\), \\(e^{0.145} = 1.156\\): one more item multiplies the expected order value by 1.156, a 15.6% increase. The \"\\(100\\beta\\%\\)\" shortcut works only for small \\(\\beta\\) (below about 0.1).\n\nStart with discount and no controls, then add controls one at a time. Which single control moves the discount coefficient most? Then switch the outcome to log and read the same effect as a percentage.\n\n```python\nimport numpy as np\nimport statsmodels.formula.api as smf\n\nlevel = smf.ols(\"order_value ~ items + discount_pct + tenure_months + C(device)\",\n                data=orders).fit()\nprint(level.params[\"discount_pct\"], level.conf_int().loc[\"discount_pct\"].values)\n\n# log outcome: coefficients become (approximate) percentage effects\nlogm = smf.ols(\"np.log(order_value) ~ items + discount_pct + tenure_months + C(device)\",\n               data=orders).fit()\npct = (np.exp(logm.params) - 1) * 100        # exact % change per one-unit increase\nprint(pct.round(1))                           # items \u2248 15.6, discount_pct \u2248 0.6 in the example\n\n# log-log: the items coefficient is an elasticity\nelastic = smf.ols(\"np.log(order_value) ~ np.log(items) + tenure_months\", data=orders).fit()\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Translate a coefficient and its interval into one plain sentence with units",
          "Explain omitted variable bias with a confounder from your own data",
          "Convert log-level and log-log coefficients into percentage effects",
          "Name the reference level of a categorical predictor and read its dummies"
        ]
      },
      {
        "id": "diagnostics",
        "title": "Assumptions & diagnostics",
        "lead": "OLS will fit a line to anything. Whether the coefficients, intervals and p-values mean what they claim depends on a few assumptions about the residuals. The quickest way to check them is to plot the residuals and look for any pattern at all.",
        "why_it_matters": "A curved relationship fitted with a straight line gives wrong effects at both ends. Uneven spread makes your confidence intervals too narrow, so you report \"significant\" drivers that are not. Five minutes of residual plots before you present saves the awkward follow-up meeting.",
        "key_ideas": [
          "Plot residuals against fitted values for every model; a shapeless band is the goal.",
          "A curve means the model's shape is wrong: transform or add terms.",
          "A funnel means unequal variance: log the outcome or use robust standard errors.",
          "High-leverage points can tilt the line; Cook's distance finds them.",
          "Correlated predictors inflate standard errors; check VIF."
        ],
        "pitfalls": [
          "Checking whether the raw outcome is normal. The assumption is about the residuals.",
          "Deleting outliers to improve R\u00b2 without finding out what they are.",
          "Treating many orders from the same customer as independent rows.",
          "Dropping a predictor because its p-value rose when a correlated one was added."
        ],
        "subsections": [
          {
            "title": "What the model assumes",
            "content": "A useful memory aid is **LINE**. Each assumption fails in a recognisable way, and most failures show up in one plot: residuals against fitted values. A healthy plot is a shapeless horizontal band around zero.\n\n| Assumption | What goes wrong if it fails | How to check | Usual fix |\n| :--- | :--- | :--- | :--- |\n| **L**inearity | Biased coefficients and predictions | Curve in residuals vs fitted | Transform, add \\(x^2\\) or splines |\n| **I**ndependence | Standard errors too small | Residuals over time; repeated customers | Clustered SEs, time-series models |\n| **N**ormal errors | Small-sample intervals off (large n is forgiving) | Q-Q plot of residuals | Log the outcome, bootstrap |\n| **E**qual variance | Intervals too narrow or too wide | Funnel in residuals vs fitted | Log the outcome, robust (HC3) SEs |\n\nThe readout measures two things: the *spread ratio* (residual size in the top third of fitted values divided by the bottom third; near 1 is healthy) and a *curvature score* (how much of the residual variation a U-shape explains; near 0 is healthy). Try each fix on each dataset. Robust standard errors change the uncertainty, not the picture."
          },
          {
            "title": "Influential points",
            "content": "Not every odd point matters equally. A point with an unusual \\(x\\) value has high **leverage**: it sits at the end of the seesaw and can tilt the whole line. **Cook's distance** combines leverage and residual size into one number per row. A common rule of thumb flags points above \\(4/n\\)."
          },
          {
            "title": "Multicollinearity",
            "content": "When two predictors move together (items and basket weight, say), the model cannot tell their effects apart. Predictions stay fine, but the individual coefficients get huge standard errors and can flip sign between samples. The **variance inflation factor** measures it: regress predictor \\(j\\) on the others and compute \\(\\text{VIF}_j = 1/(1-R_j^2)\\). Values above about 5 to 10 deserve attention.\n\n```python\nimport statsmodels.formula.api as smf\nfrom statsmodels.stats.diagnostic import het_breuschpagan\nfrom statsmodels.stats.outliers_influence import variance_inflation_factor\nimport matplotlib.pyplot as plt\n\nm = smf.ols(\"order_value ~ items + discount_pct + tenure_months\", data=orders).fit()\n\nplt.scatter(m.fittedvalues, m.resid, s=8); plt.axhline(0, color=\"grey\")   # look first\nlm_stat, lm_p, f_stat, f_p = het_breuschpagan(m.resid, m.model.exog)    # small p: unequal variance\n\ncooks = m.get_influence().cooks_distance[0]\nprint(orders.loc[cooks > 4 / len(orders), [\"order_id\", \"items\", \"order_value\"]])\n\nX = m.model.exog                                     # includes the intercept column\nprint([variance_inflation_factor(X, i) for i in range(1, X.shape[1])])\n\nrobust = m.get_robustcov_results(cov_type=\"HC3\")      # same coefficients, honest SEs\nprint(robust.summary())\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Diagnose a funnel, a curve and an outlier from residual plots",
          "Pick a fix for each LINE assumption failure",
          "Find influential rows with Cook's distance and explain them",
          "Compute VIFs and explain what a VIF of 8 means"
        ]
      },
      {
        "id": "logistic",
        "title": "Logistic regression",
        "lead": "When the outcome is yes or no (did the session end in a purchase, did the customer churn, was the order returned), you want a probability between 0 and 1. Logistic regression fits a straight line on the **log-odds** scale and bends it through an S-shaped curve so every prediction stays a valid probability.",
        "why_it_matters": "Conversion, churn, repeat purchase and fraud flags are all binary. Logistic regression gives you a probability per customer, an odds ratio per driver that stakeholders can understand, and a model you can explain line by line, which is why it remains the default before any machine learning.",
        "key_ideas": [
          "Logistic regression is a linear model for the log-odds, squashed into a probability by the sigmoid.",
          "\\(e^{\\beta}\\) is the odds ratio: the multiplier on the odds for one more unit of \\(x\\).",
          "The same odds ratio moves probabilities by different amounts depending on the starting point.",
          "Coefficients are fitted by maximum likelihood (minimum log loss), not least squares.",
          "The threshold is a business decision applied after the model, trading precision for recall."
        ],
        "pitfalls": [
          "Reading an odds ratio of 1.33 as \"33% more likely\". It is 33% higher odds.",
          "Fitting ordinary linear regression to a 0/1 outcome and reporting probabilities above 1.",
          "Judging the model by accuracy when only 3% of sessions convert.",
          "Using 0.5 as the threshold without asking what false positives and false negatives cost."
        ],
        "subsections": [
          {
            "title": "Why not a straight line?",
            "content": "Here are 80 example store sessions: pages viewed against whether the visitor bought (1) or not (0). A straight line through 0/1 data (a **linear probability model**) eventually predicts probabilities below 0 or above 1. The logistic curve flattens out at both ends instead.\n\n\\[ \\ln\\frac{p}{1-p} = \\beta_0 + \\beta_1 x \\quad\\Longleftrightarrow\\quad p = \\frac{1}{1 + e^{-(\\beta_0 + \\beta_1 x)}} \\]\n\\(p/(1-p)\\) is the **odds**. The model is linear in the log-odds, so each extra unit of \\(x\\) adds \\(\\beta_1\\) to the log-odds and multiplies the odds by \\(e^{\\beta_1}\\), the **odds ratio**."
          },
          {
            "title": "Three scales for the same prediction",
            "content": "Coefficients live on the log-odds scale, which nobody thinks in. Convert them. With \\(\\beta_1 = 0.288\\), each extra page multiplies the odds of buying by \\(e^{0.288} = 1.33\\), a 33% increase in the *odds*. That is not a 33% increase in probability: how much the probability moves depends on where you start.\n\nMove \\(\\beta_1\\) and watch the odds ratio. Press *Fit* to let the computer find the coefficients with the lowest log loss, the average of \\(-\\ln p\\) for buyers and \\(-\\ln(1-p)\\) for non-buyers. Then slide the threshold: it does not change the model, only which sessions you act on."
          },
          {
            "title": "From probabilities to decisions",
            "content": "To act (send a coupon, flag for review) you pick a **threshold**. Above it you predict \"yes\". Lowering it catches more real buyers (higher **recall**) at the cost of more false alarms (lower **precision**). The right threshold depends on what each mistake costs, not on 0.5 by default. Area 12 covers ROC curves and calibration in depth.\n\n```python\nimport numpy as np\nimport statsmodels.formula.api as smf\n\n# sessions: one row per visit, purchased is 0/1\nlogit = smf.logit(\"purchased ~ pages_viewed + C(device)\", data=sessions).fit()\nprint(logit.summary())\n\nodds_ratios = np.exp(logit.params)              # pages_viewed \u2248 1.33 in the example\nci = np.exp(logit.conf_int())                   # interval for each odds ratio\n\nsessions[\"p_buy\"] = logit.predict(sessions)     # probabilities, always in (0, 1)\nsessions[\"flag\"] = sessions[\"p_buy\"] >= 0.3    # threshold chosen from costs\n\n# average marginal effect: change in probability per extra page, in points\nprint(logit.get_margeff().summary())\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Convert a probability to odds and log-odds and back",
          "Turn a logistic coefficient into an odds ratio and a plain-language sentence",
          "Compute a predicted probability by hand from \\(\\beta_0\\), \\(\\beta_1\\) and \\(x\\)",
          "Choose a threshold from the costs of each type of mistake"
        ]
      },
      {
        "id": "model-features",
        "title": "Features, interactions & overfitting",
        "lead": "A regression only knows the columns you give it. Turning categories into dummies, letting one effect depend on another and adding curves all make the model more flexible. Past a point, extra flexibility starts fitting noise, and the model gets worse on orders it has not seen.",
        "why_it_matters": "\"Do discounts work better on mobile?\" is an interaction question. \"Does spend level off for loyal customers?\" is a curve question. Knowing how to encode both, and how to tell a real pattern from an overfit one, is most of the craft in applied regression.",
        "key_ideas": [
          "Categorical predictors enter as \\(k-1\\) dummy columns; coefficients compare to the reference level.",
          "An interaction term lets one predictor's effect depend on another; its coefficient is the difference in slopes.",
          "Polynomials, logs and splines let a linear model fit curves.",
          "Training error always falls with flexibility; validation error shows when you start overfitting.",
          "Regularization (ridge, lasso) trades a little bias for much less variance."
        ],
        "pitfalls": [
          "Reading a main-effect coefficient as \"the\" effect when an interaction is in the model.",
          "Adding a high-degree polynomial because it raises R\u00b2.",
          "Choosing features or the degree on the same data you report performance on.",
          "Encoding categories as integers (desktop = 1, mobile = 2, tablet = 3), which invents an order."
        ],
        "subsections": [
          {
            "title": "Categories become dummy columns",
            "content": "A text column such as `device` cannot enter a formula directly. **One-hot** (dummy) encoding makes one 0/1 column per category and leaves one category out as the **reference**. Each dummy coefficient is then the difference from that reference. Keep all \\(k\\) dummies plus an intercept and the columns become perfectly collinear (the \"dummy variable trap\")."
          },
          {
            "title": "Interactions: when one effect depends on another",
            "content": "Without an interaction, the model forces the discount effect to be the same on every device. Adding the product term `discount_pct \u00d7 is_mobile` lets each device have its own slope. The interaction coefficient is the *difference* between the two slopes.\n\n\\[ \\widehat{\\text{value}} = \\beta_0 + \\beta_1\\,\\text{disc} + \\beta_2\\,\\text{mobile} + \\beta_3\\,(\\text{disc} \\times \\text{mobile}) \\]\nDesktop slope: \\(\\beta_1\\). Mobile slope: \\(\\beta_1 + \\beta_3\\). With an interaction in the model, \\(\\beta_1\\) alone no longer means \"the\" discount effect."
          },
          {
            "title": "Curves and the overfitting trap",
            "content": "Spend often rises quickly for new customers and levels off. A straight line in tenure misses that bend; adding \\(\\text{tenure}^2\\) (a polynomial term), a log or a spline captures it. Each added term gives the model more freedom. Training error always falls as you add terms, but error on new data falls, bottoms out, then climbs. That climb is **overfitting**: the model memorises noise.\n\nTraining customers (filled) fit the curve; validation customers (hollow) are held back to judge it. Raise the degree and watch the two error curves on the right split apart. The degree you want is where *validation* error is lowest, not training error."
          },
          {
            "title": "Taming flexibility",
            "content": "Three habits keep models honest. Hold out data (or cross-validate) and judge every change on it. Add terms because the residuals or the business logic ask for them, not because they are available. And when you have many predictors, use **regularization**: ridge regression shrinks all coefficients toward zero, and lasso can set weak ones exactly to zero.\n\n```python\nimport numpy as np\nimport statsmodels.formula.api as smf\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures, StandardScaler\nfrom sklearn.linear_model import LinearRegression, RidgeCV\nfrom sklearn.model_selection import cross_val_score\n\n# dummies, an interaction and a curve, all in one formula\nm = smf.ols(\"order_value ~ discount_pct * C(device, Treatment('desktop'))\"\n            \" + tenure_months + I(tenure_months ** 2)\", data=orders).fit()\n\n# pick the polynomial degree by cross-validated error, not training error\nX, y = orders[[\"tenure_months\"]], orders[\"order_value\"]\nfor degree in range(1, 7):\n    pipe = make_pipeline(PolynomialFeatures(degree), StandardScaler(), LinearRegression())\n    rmse = -cross_val_score(pipe, X, y, cv=5, scoring=\"neg_root_mean_squared_error\").mean()\n    print(degree, round(rmse, 2))\n\n# many features: let ridge shrink them, with the penalty chosen by CV\nridge = make_pipeline(StandardScaler(), RidgeCV(alphas=np.logspace(-3, 3, 13)))\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Encode a categorical column and name its reference level",
          "Fit an interaction and state each group's slope from the coefficients",
          "Explain overfitting using a train vs validation error curve",
          "Choose a polynomial degree or ridge penalty by cross-validation"
        ]
      },
      {
        "id": "model-comparison",
        "title": "Comparing models",
        "lead": "You rarely have one model; you have five candidates with different features. Raw R\u00b2 cannot choose between them, because adding any column, even a column of random numbers, never lowers it. You need measures that charge a price for complexity or test the model on rows it did not see.",
        "why_it_matters": "The model you present becomes \"the\" answer about what drives order value. Picking it by R\u00b2 rewards whoever added the most columns. Adjusted R\u00b2, AIC and cross-validation give you a defensible reason to prefer the simpler model, and a number to show when someone asks \"why not add X?\"",
        "key_ideas": [
          "R\u00b2 never decreases when you add predictors, so it cannot choose between models.",
          "Adjusted R\u00b2, AIC and BIC penalise extra coefficients; compare them only across models fitted to the same rows.",
          "Cross-validation estimates error on unseen data directly and works for any model.",
          "Prefer the simplest model that is within noise of the best score.",
          "For explanation, check that key coefficients are stable across sensible specifications."
        ],
        "pitfalls": [
          "Comparing AIC between a model of order value and a model of log order value.",
          "Comparing models fitted on different rows because one dropped missing values.",
          "Using random folds on time-ordered data, which leaks the future into training.",
          "Reporting the cross-validated score of the model you picked as if it were an untouched test score."
        ],
        "subsections": [
          {
            "title": "Penalise complexity: adjusted R\u00b2, AIC, BIC",
            "content": "**Adjusted R\u00b2** only rises when a new predictor improves the fit by more than chance alone would. **AIC** and **BIC** trade fit (via SSE) against the number of coefficients \\(k\\); lower is better, and only differences between models fitted to the same rows mean anything. BIC charges more per coefficient, so it prefers smaller models.\n\n\\[ R^2_{\\text{adj}} = 1 - (1 - R^2)\\,\\frac{n-1}{n-p-1}, \\qquad \\text{AIC} = n \\ln\\frac{\\text{SSE}}{n} + 2k, \\qquad \\text{BIC} = n \\ln\\frac{\\text{SSE}}{n} + k \\ln n \\]\n\\(n\\) rows, \\(p\\) predictors, \\(k = p + 1\\) coefficients including the intercept. The AIC and BIC shown are for linear regression with normal errors, up to a constant that cancels when you compare models. A rule of thumb: an AIC gap under 2 is a near tie."
          },
          {
            "title": "Test on unseen rows: cross-validation",
            "content": "**k-fold cross-validation** splits the rows into \\(k\\) groups. Each group takes one turn as the validation set while the model is fitted on the other \\(k-1\\), and you average the \\(k\\) errors. Every row is used for validation exactly once, so the estimate is steadier than one train/test split, and it measures what you care about when predicting: error on new orders, in dollars.\n\nEach track spans the worst to best value over all 256 possible feature sets, with the better end on the right. Add the three noise columns to a good model: the R\u00b2 dot nudges right while the other three slide left. Can you find the single best model by cross-validated error?"
          },
          {
            "title": "Which measure when?",
            "content": "| Measure | Rewards | Use it when | Watch out |\n| :--- | :--- | :--- | :--- |\n| R\u00b2 | Fit only | Describing one model | Never use it to choose between models of different size |\n| Adjusted R\u00b2 | Fit, light penalty | Quick check of nested linear models | Still in-sample; weak penalty |\n| AIC | Fit vs \\(2k\\) | Choosing among models on the same rows, aiming to predict | Only differences matter; same \\(y\\) and rows |\n| BIC | Fit vs \\(k \\ln n\\) | You want the smallest adequate explanatory model | Can underfit when effects are many and small |\n| Cross-validated error | Prediction on unseen rows | Prediction is the goal; any model type | Time-ordered data needs time-based folds |\n\nFor explanation, also ask whether the coefficients you care about are stable across reasonable models. If the discount effect is +$0.37 in every sensible specification, you can say so with confidence; if it swings with each choice, report that too. Keep a final test set untouched until the very end so the number you present was not used to choose the model.\n\n```python\nimport statsmodels.formula.api as smf\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import KFold, cross_val_score\n\nspecs = {\n    \"A\": \"order_value ~ items + tenure_months + discount_pct + C(device)\",\n    \"B\": \"order_value ~ items + I(items ** 2) + tenure_months + discount_pct + C(device)\",\n    \"E\": \"order_value ~ items + I(items ** 2) + tenure_months + discount_pct + C(device)\"\n         \" + day_of_month + zip_digit + email_opens\",\n}\nfor name, f in specs.items():\n    m = smf.ols(f, data=orders).fit()\n    print(name, round(m.rsquared, 4), round(m.rsquared_adj, 4), round(m.aic, 1), round(m.bic, 1))\n\n# 5-fold cross-validated RMSE for the same feature sets\ncv = KFold(n_splits=5, shuffle=True, random_state=0)\norders[\"items_sq\"] = orders[\"items\"] ** 2\norders[\"is_mobile\"] = (orders[\"device\"] == \"mobile\").astype(int)\ncols_b = [\"items\", \"items_sq\", \"tenure_months\", \"discount_pct\", \"is_mobile\"]\nrmse_b = -cross_val_score(LinearRegression(), orders[cols_b], orders[\"order_value\"],\n                          cv=cv, scoring=\"neg_root_mean_squared_error\").mean()\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Explain why R\u00b2 cannot choose between nested models",
          "Compute adjusted R\u00b2 from R\u00b2, n and p",
          "Compare models with AIC and know when the comparison is invalid",
          "Run k-fold cross-validation and pick the simplest model within noise of the best"
        ]
      }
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
            "desc": "Predicted metric for next time step.",
            "pronunciation": "\"y-hat sub t plus 1\" (next-step forecast)",
            "plain_english": "In simple terms: Predicted metric for next time step."
          },
          {
            "sym": "\\alpha",
            "name": "Smoothing Factor",
            "type": "[0, 1]",
            "desc": "Weight assigned to most recent observation versus historical estimate.",
            "pronunciation": "\"alpha\" (pronounced AL-fuh)",
            "plain_english": "In simple terms: Weight assigned to most recent observation versus historical estimate."
          },
          {
            "sym": "\\text{MAPE}",
            "name": "Mean Absolute Percentage Error",
            "type": "\\%",
            "desc": "Percentage error metric commonly reported to executive stakeholders.",
            "pronunciation": "\"M-A-P-E\" (Mean Absolute Percentage Error)",
            "plain_english": "In simple terms: Percentage error metric commonly reported to executive stakeholders."
          }
        ],
        "explanation": "Exponential smoothing assigns exponentially decaying weights to historical observations. Holt-Winters extends this with explicit trend and seasonal terms.",
        "code": "mape = np.mean(np.abs((y_true - y_pred) / y_true)) * 100",
        "spoken_reading": "y-hat sub t plus 1 equals alpha times actual y sub t plus 1 minus alpha times prior forecast y-hat sub t; M-A-P-E equals 100 percent over n times the sum of absolute y minus y-hat divided by y.",
        "step_by_step": [
          "Blend the newest observation y_t (weighted by alpha) with the previous forecast y-hat_t (weighted by 1 - alpha).",
          "Compare out-of-sample forecasts against actuals to measure absolute errors.",
          "Note: switch to WAPE if actual values contain zeros, since MAPE divides by y_t."
        ],
        "intuition": "Exponential smoothing assigns exponentially decaying weights to historical observations. Holt-Winters extends this with explicit trend and seasonal terms."
      }
    ],
    "key_takeaways": [
      "Check for stationarity using the Augmented Dickey-Fuller (ADF) test before fitting ARIMA models.",
      "Always use temporal out-of-time splits (train on past, test on future) rather than random cross-validation to prevent temporal data leakage."
    ],
    "deep_dive_topics": [
      {
        "id": "ts-components",
        "title": "Trend, seasonality & noise",
        "lead": "A raw time series graph is a composite of multiple distinct behavioral forces. Decomposing the series isolates underlying momentum from calendar cycles and random noise.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "The Classical Decomposition Framework",
            "content": "A time series \\(Y_t\\) can be decomposed into:\n\n- **Trend-Cycle (\\(T_t\\)):** The long-term progression or direction of the series over multiple years, reflecting organic growth, adoption, or decline.\n\n- **Seasonality (\\(S_t\\)):** Repeating fluctuations influenced by calendar factors with a known, fixed period (e.g. daily day-of-week dips on weekends, annual holiday retail spikes in Q4).\n\n- **Residual / Noise (\\(R_t\\)):** Irregular, unpredictable random variations remaining after removing trend and seasonality."
          },
          {
            "title": "Additive vs Multiplicative Models",
            "content": "- **Additive:** \\(Y_t = T_t + S_t + R_t\\). Used when seasonal swings remain roughly constant in magnitude regardless of whether the trend is high or low.\n\n- **Multiplicative:** \\(Y_t = T_t \\times S_t \\times R_t\\). Used when the amplitude of seasonal fluctuations grows proportionally as the overall level of the series rises.\n\n#### Worked Example \u00b7 Choosing Additive vs Multiplicative in retail sales\n\n- **Additive example:** Ice cream sales always jump by **+$500/day** in July whether base sales are $2,000 or $5,000 \u2192 \\(Y_t = T_t + 500\\).\n\n- **Multiplicative example:** E-commerce sales always jump **+40%** in November: when trend is $100k, holiday boost is +$40k; when trend doubles to $200k, boost doubles to +$80k \u2192 \\(Y_t = T_t \\times 1.40\\).\n\n```python\nfrom statsmodels.tsa.seasonal import STL\nres = STL(daily_sales, period=7).fit()   # period=7 for weekly seasonality\nres.trend.head(3)                         # long-term direction without day-of-week noise\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "smoothing",
        "title": "Moving averages & smoothing",
        "lead": "Smoothing techniques average out short-term volatility to reveal underlying momentum and generate straightforward, responsive baseline forecasts.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Moving Averages",
            "content": "A simple moving average calculates the arithmetic mean of the last \\(k\\) periods. While effective for filtering noise, simple moving averages give equal weight to events yesterday and events 30 days ago, lagging behind rapid trend shifts."
          },
          {
            "title": "Exponential Smoothing Family",
            "content": "- **Simple Exponential Smoothing (SES):** Assigns exponentially decreasing weights to past observations via smoothing parameter \\(\\alpha \\in [0, 1]\\): $$\\hat{y}_{t+1} = \\alpha y_t + (1 - \\alpha)\\hat{y}_t$$\n\n- **Holt's Linear Trend:** Adds a slope equation with parameter \\(\\beta\\) to model ongoing linear growth or decline.\n\n- **Holt-Winters Triple Smoothing:** Extends Holt's model with a seasonal equation parameter \\(\\gamma\\), updating level, trend, and repeating seasonal patterns simultaneously.\n\n#### Worked Example \u00b7 Computing Simple Exponential Smoothing (\\(\\alpha = 0.3\\))\n\nSuppose previous forecast \\(\\hat{y}_t = 100\\) and actual sales today come in at \\(y_t = 130\\). With \\(\\alpha = 0.3\\):\n\n$$\\hat{y}_{t+1} = 0.3(130) + 0.7(100) = 39 + 70 = \\mathbf{109}$$\n\nHigher \\(\\alpha\\) (e.g. 0.7) reacts fast to spikes; lower \\(\\alpha\\) (e.g. 0.1) keeps the forecast smooth."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "baselines",
        "title": "Baseline forecasts",
        "lead": "Before training machine learning algorithms or tuning ARIMA hyperparameters, you must evaluate simple heuristic baselines. If a complex model cannot comfortably beat a seasonal na\u00efve baseline, deploying it is an expensive operational liability.",
        "why_it_matters": "Always compute the Mean Absolute Scaled Error (MASE). MASE divides your model's MAE by the MAE of a simple seasonal na\u00efve baseline. If \\(\\text{MASE} \\ge 1.0\\), your model performs *worse* than simply repeating last year's numbers!",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Essential Baseline Methods",
            "content": "- **Na\u00efve Forecast (Persistence):** Assumes the next period will equal the most recent period: \\(\\hat{y}_{t+h} = y_t\\). Extremely effective for financial random walks.\n\n- **Seasonal Na\u00efve:** Sets the forecast equal to the value from the identical season of the previous cycle: \\(\\hat{y}_{t+h} = y_{t+h-m}\\) (e.g. this Tuesday will equal last Tuesday).\n\n- **Drift Method:** Extrapolates the average historical change over time from the beginning to the end of the observed history.\n\n#### The Benchmark Discipline\n\nAlways compute the Mean Absolute Scaled Error (MASE). MASE divides your model's MAE by the MAE of a simple seasonal na\u00efve baseline. If \\(\\text{MASE} \\ge 1.0\\), your model performs *worse* than simply repeating last year's numbers!\n\n#### Worked Example \u00b7 Seasonal Na\u00efve & MASE check on weekly traffic\n\nLast Tuesday had **1,240 visits**. Seasonal Na\u00efve simply predicts **1,240 visits** for this Tuesday. If actual traffic is 1,300, Seasonal Na\u00efve error is 60. If your ML model has MAE = 45 visits, \\(\\text{MASE} = 45 / 60 = \\mathbf{0.75}\\) (25% better than baseline \u2014 worth keeping!)."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "arima-ets",
        "title": "ETS & ARIMA",
        "lead": "ARIMA and ETS are the twin pillars of classical statistical forecasting. They describe autocorrelation structures in stationary series to produce mathematically rigorous forecasts with prediction intervals.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Stationarity and Differencing",
            "content": "ARIMA models require the series to be **stationary**: its mean, variance, and autocovariance must remain constant over time. Non-stationary trends are eliminated through differencing (\\(y'_t = y_t - y_{t-1}\\))."
          },
          {
            "title": "The Anatomy of ARIMA(p, d, q)",
            "content": "- **\\(p\\) (Autoregressive - AR):** Regresses the variable against its own past lag values: \\(\\phi_1 y_{t-1} + \\dots + \\phi_p y_{t-p}\\).\n\n- **\\(d\\) (Integrated - I):** The order of differencing applied to make the series stationary.\n\n- **\\(q\\) (Moving Average - MA):** Regresses against past forecast residual errors: \\(\\theta_1 \\epsilon_{t-1} + \\dots + \\theta_q \\epsilon_{t-q}\\).\n\nFor seasonal data, **SARIMA\\((p,d,q)(P,D,Q)_m\\)** incorporates seasonal lag terms matching the cycle length \\(m\\).\n\n#### Worked Example \u00b7 Differencing & fitting ARIMA(1, 1, 1) in Python\n\nSuppose monthly sales rise steadily: `[100, 108, 117, 125]`. First-order differencing (\\(d = 1\\)) produces `[+8, +9, +8]`\u2014now stationary around +8.3/month!\n\n```python\nfrom statsmodels.tsa.arima.model import ARIMA\nfit = ARIMA(monthly_sales, order=(1, 1, 1)).fit()\nprint(fit.forecast(steps=3))   # predicts next 3 months with 95% confidence bounds\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "forecast-eval",
        "title": "Backtesting & forecast error",
        "lead": "Evaluating a time series model requires forward rolling cross-validation (backtesting). Measuring forecast accuracy across multiple test horizons ensures your models remain dependable when deployed.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Core Error Metrics",
            "content": "- **MAE (Mean Absolute Error):** \\(\\frac{1}{n}\\sum |y_t - \\hat{y}_t|\\). Intuitive and directly expressed in business units (e.g. \u00b1$150).\n\n- **RMSE (Root Mean Squared Error):** \\(\\sqrt{\\frac{1}{n}\\sum (y_t - \\hat{y}_t)^2}\\). Squares errors before averaging, penalizing catastrophic forecast misses heavily.\n\n- **MAPE (Mean Absolute Percentage Error):** \\(\\frac{1}{n}\\sum \\left|\\frac{y_t - \\hat{y}_t}{y_t}\\right|\\). Expressed as a percentage, but explodes when actuals are near zero.\n\n- **WAPE (Weighted Absolute Percentage Error):** \\(\\frac{\\sum |y_t - \\hat{y}_t|}{\\sum y_t}\\). Stable across intermittent demand and zero values.\n\n#### Data Leakage via Shuffling\n\nNever apply standard scikit-learn `train_test_split(shuffle=True)` to time series. Shuffling allows models to peek at tomorrow's data to predict yesterday, yielding unrealistically perfect accuracy that collapses in production.\n\n#### Worked Example \u00b7 Comparing MAE, RMSE, MAPE, and WAPE\n\nSuppose actual daily orders over 3 days are `[100, 0, 100]` and forecasts are `[90, 5, 115]` (errors: 10, 5, 15):\n\n- **MAE:** \\((10 + 5 + 15) / 3 = \\mathbf{10.0\\text{ orders}}\\).\n\n- **RMSE:** \\(\\sqrt{(100 + 25 + 225) / 3} = \\sqrt{116.7} = \\mathbf{10.8\\text{ orders}}\\).\n\n- **MAPE:** Undefined! Day 2 has actual = `0`, causing division by zero (`5 / 0 = inf`).\n\n- **WAPE:** \\((10 + 5 + 15) / (100 + 0 + 100) = 30 / 200 = \\mathbf{15.0\\%}\\) (completely safe around zeros!)."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "anomalies",
        "title": "Anomaly detection",
        "lead": "Anomalies are unexpected events that deviate significantly from expected temporal behavior. Effective monitoring separates genuine system outages from normal seasonal variations.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Dynamic Bounds vs Static Thresholds",
            "content": "Static thresholds (e.g. \"alert if traffic drops below 5,000 requests/sec\") fail because normal traffic is lower at 3:00 AM than at 2:00 PM. Dynamic anomaly detection models expected value \\(\\hat{y}_t\\) and constructs confidence bands:\n\n$$\\text{Alert if } y_t \\notin \\left[\\hat{y}_t - 3\\sigma_t, \\; \\hat{y}_t + 3\\sigma_t\\right]$$"
          },
          {
            "title": "Decomposition-Based Anomaly Detection",
            "content": "By fitting an STL decomposition, you remove predictable weekly seasonality and long-term trend. Outlier detection is then performed on the isolated **residuals** \\(R_t\\), catching subtle percentage drops during peak hours that static alerts completely miss.\n\n#### Worked Example \u00b7 Dynamic 3-sigma residual alert\n\nOn a typical Tuesday afternoon, expected checkout volume is \\(\\hat{y}_t = 10{,}000\\) orders with residual SD \\(\\sigma_t = 300\\). Alert range is \\([9{,}100,\\; 10{,}900]\\). If volume drops to `8,400` during a payment outage, a static alert (< 5,000 for 3 AM safety) stays silent\u2014while the dynamic 3-sigma rule triggers an instant alert (`8,400 < 9,100`)!\n\nPut it together\n\nProjects for this area\n\nStarter\n\n#### Classical Decomposition\n\nLoad 3 years of daily web traffic or sales data. Decompose it into trend, day-of-week seasonality, and residuals. Identify historical dates with the largest residual spikes.\n\nIntermediate\n\n#### Rolling Backtest Benchmark\n\nImplement a forward-chaining rolling backtest in Python. Compare Holt-Winters, Auto-ARIMA, and a Seasonal Na\u00efve baseline across 12 forward-week horizons using MAE and WAPE.\n\nStretch\n\n#### Automated Anomaly Alerting Engine\n\nBuild an anomaly detector with dynamic rolling prediction intervals that ingests hourly transaction logs, filters out day-of-week patterns, and sends simulated alerts for statistical drops.\n\n#### You've mastered this area when you can\u2026"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Decompose a time series into trend, seasonal cycles, and residuals",
          "Select between additive and multiplicative seasonal structures",
          "Benchmark advanced models against naive and seasonal naive baselines",
          "Difference non-stationary series and interpret ACF/PACF autocorrelation plots",
          "Validate forecasts using temporal rolling cross-validation without lookahead bias",
          "Construct dynamic anomaly detection bounds over seasonal residuals"
        ]
      }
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
            "desc": "Linear combination of weighted features plus bias.",
            "pronunciation": "\"w^T x + b\" (symbol variable)",
            "plain_english": "In simple terms: Linear combination of weighted features plus bias."
          },
          {
            "sym": "\\sigma(z)",
            "name": "Sigmoid Logistic Function",
            "type": "\\mathbb{R} \\to (0, 1)",
            "desc": "S-shaped curve mapping arbitrary real values to bounded probabilities.",
            "pronunciation": "\"sigma\" (pronounced SIG-muh)",
            "plain_english": "In simple terms: S-shaped curve mapping arbitrary real values to bounded probabilities."
          }
        ],
        "explanation": "Transforms linear feature combinations into valid probabilities for binary classification (e.g. churn vs retain).",
        "code": "prob = 1.0 / (1.0 + np.exp(-(np.dot(w, x) + b)))",
        "spoken_reading": "Probability y equals 1 given x equals sigma of z, which equals 1 divided by 1 plus e to the minus w transpose x plus b.",
        "step_by_step": [
          "Compute the linear score z = w^T x + b across all weighted input features.",
          "Pass z through the S-shaped sigmoid function 1 / (1 + e^-z) to squash any real number strictly between 0 and 1.",
          "Apply a business probability threshold (such as 0.50 or cost-tuned cutoff) to output class labels."
        ],
        "intuition": "Transforms linear feature combinations into valid probabilities for binary classification (e.g. churn vs retain)."
      }
    ],
    "key_takeaways": [
      "ROC-AUC measures ranking discrimination capability invariant to decision classification threshold.",
      "SHAP (SHapley Additive exPlanations) values provide local feature attribution explaining why a model made a specific prediction."
    ],
    "deep_dive_topics": [
      {
        "id": "ml-basics",
        "title": "How ML differs from analysis",
        "lead": "Analysis answers a question once: what happened, and why. Machine learning builds a function that answers the same narrow question again and again, one row at a time, for cases where nobody knows the answer yet. \"Why did churn rise in March?\" is analysis. \"Which of today's 50,000 subscribers will cancel in the next 30 days?\" is a prediction problem, and that is where ML earns its place.",
        "why_it_matters": "Stakeholders ask for \"a model\" when they need a pivot table, and ask for \"a report\" when they need a score in the CRM. Framing the question correctly is the most valuable ML skill you can bring, and it is mostly an analyst's skill.",
        "key_ideas": [
          "Analysis answers a question once for people; ML builds a function that scores every new row for a process.",
          "Describe and explain questions need SQL, charts, tests or regression. Predict and segment questions may need ML.",
          "A supervised training table has one row per entity per snapshot, features from before the snapshot and a label from after it.",
          "A prediction is not an explanation: a model can rank churners well without telling you what causes churn."
        ],
        "pitfalls": [
          "Building a churn model when the stakeholder really wanted to know why churn went up.",
          "Using features computed on the export day, after the outcome already happened.",
          "Treating a model's most important feature as the cause of the outcome."
        ],
        "subsections": [
          {
            "title": "Two different jobs",
            "content": "An analysis ends with a person reading a number and deciding something. A model ends with a column of scores that a process uses every week, often without a person reading each one. That changes what \"good\" means: an analysis has to be correct and convincing, a model has to keep being right on rows it has never seen."
          },
          {
            "title": "Four kinds of question",
            "content": "Most business questions fall into one of four shapes. Only two of them usually call for ML, and even those often start as plain analysis.\n\n| Shape | Example | Usual tool | Output |\n| :--- | :--- | :--- | :--- |\n| Describe | How many subscribers cancelled last month? | SQL, pivot table | A number or chart |\n| Explain | Did the price rise cause more cancellations? | A/B test, regression, cohort comparison | An effect with an interval |\n| Predict | Which subscribers will cancel next month? | Classifier (supervised ML) | A score per row |\n| Segment | What natural groups of listeners do we have? | Clustering (unsupervised ML) | A group label per row |"
          },
          {
            "title": "The shape of a training table",
            "content": "A supervised model learns from a table with one row per thing you want to score, a set of **features** (inputs) and a **label** (the outcome). For churn, a row is one subscriber on one snapshot date. Features look backwards from that date; the label looks forwards.\n\nBuild this table in SQL with one rule: a feature may only use events before the snapshot date. Then stack several monthly snapshots so the model sees many examples of people who did and did not cancel.\n\n```sql\n-- one row per active subscriber per monthly snapshot (PostgreSQL)\nWITH snapshots AS (\n  SELECT s.subscriber_id, d::date AS snapshot_date\n  FROM subscribers AS s\n  CROSS JOIN generate_series(DATE '2026-02-01', DATE '2026-06-01', INTERVAL '1 month') AS d\n  WHERE s.signup_date < d\n    AND (s.cancel_date IS NULL OR s.cancel_date >= d)          -- still active that day\n)\nSELECT\n  sn.subscriber_id,\n  sn.snapshot_date,\n  sn.snapshot_date - s.signup_date                              AS tenure_days,\n  (SELECT COUNT(*) FROM sessions AS x\n    WHERE x.subscriber_id = sn.subscriber_id\n      AND x.started_at >= sn.snapshot_date - INTERVAL '30 days'\n      AND x.started_at <  sn.snapshot_date)                    AS sessions_30d,\n  (SELECT COUNT(*) FROM tickets AS t\n    WHERE t.subscriber_id = sn.subscriber_id\n      AND t.created_at >= sn.snapshot_date - INTERVAL '90 days'\n      AND t.created_at <  sn.snapshot_date)                    AS tickets_90d,\n  s.plan,                                                       -- use a plan-history table if plans change\n  CASE WHEN s.cancel_date < sn.snapshot_date + INTERVAL '30 days'\n       THEN 1 ELSE 0 END                                        AS churned_30d  -- label looks forward\nFROM snapshots AS sn\nJOIN subscribers AS s USING (subscriber_id);\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Sort a business question into describe, explain, predict or segment and name the tool",
          "Define the row, features and label for a churn model in one sentence each",
          "Write SQL that builds point-in-time features for monthly snapshots",
          "Spot a leaky feature in a list of candidate columns"
        ]
      },
      {
        "id": "classification",
        "title": "Classification",
        "lead": "A classifier predicts which category a row belongs to: will this subscriber cancel (yes or no), which plan will this trial user pick. Under the hood it outputs a probability, and you choose the cut-off that turns probabilities into actions. That cut-off is a business decision, not a property of the model.",
        "why_it_matters": "Churn, lead scoring, fraud flags and \"likely to upgrade\" lists are all binary classifiers. You will be asked to build them, or to judge someone else's, and the questions that matter are about thresholds, base rates and costs.",
        "key_ideas": [
          "A classifier outputs a probability; the threshold that turns it into an action is your choice.",
          "Precision is about wasted actions, recall is about missed cases. Moving the threshold trades one for the other.",
          "Set the threshold from costs and values, or from capacity (flag the top N).",
          "Start with logistic regression and keep a more complex model only if it wins on later data."
        ],
        "pitfalls": [
          "Leaving the threshold at 0.5 because it is the default.",
          "Reporting accuracy when only 4% to 20% of rows are positive.",
          "Splitting snapshots randomly, so the same subscriber's neighbouring months land in both train and validation."
        ],
        "subsections": [
          {
            "title": "From rows to a risk score",
            "content": "The model reads one subscriber's features and returns \\(P(\\text{churn})\\), a number between 0 and 1. A **threshold** turns it into a decision: at or above it, the subscriber gets a retention offer."
          },
          {
            "title": "Start simple, then try trees",
            "content": "**Logistic regression** (area 10) is the right first model: fast, stable and easy to explain. **Gradient-boosted trees** (scikit-learn's `HistGradientBoostingClassifier`, LightGBM, XGBoost) are the usual next step for tabular data because they capture thresholds and interactions on their own. Keep the boosted model only if it beats the logistic baseline on a later month.\n\n```python\nimport pandas as pd\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.ensemble import HistGradientBoostingClassifier\nfrom sklearn.metrics import roc_auc_score\n\ndf = pd.read_parquet(\"churn_snapshots.parquet\")       # the SQL table from 12.1\nnum = [\"tenure_days\", \"sessions_30d\", \"tickets_90d\"]\ncat = [\"plan\"]\n\n# split by time: learn from older snapshots, validate on the newest\ntrain = df[df[\"snapshot_date\"] < \"2026-05-01\"]\nvalid = df[df[\"snapshot_date\"] == \"2026-05-01\"]\nX_tr, y_tr = train[num + cat], train[\"churned_30d\"]\nX_va, y_va = valid[num + cat], valid[\"churned_30d\"]\n\nonehot = OneHotEncoder(handle_unknown=\"ignore\", sparse_output=False)\nlogit = make_pipeline(\n    ColumnTransformer([(\"num\", StandardScaler(), num), (\"cat\", onehot, cat)]),\n    LogisticRegression(max_iter=1000))\ngbm = make_pipeline(\n    ColumnTransformer([(\"cat\", onehot, cat)], remainder=\"passthrough\"),\n    HistGradientBoostingClassifier(max_depth=4, learning_rate=0.05, early_stopping=True))\n\nfor name, model in [(\"logistic\", logit), (\"boosting\", gbm)]:\n    model.fit(X_tr, y_tr)\n    p = model.predict_proba(X_va)[:, 1]                # P(churn) per row\n    print(name, \"ROC-AUC\", round(roc_auc_score(y_va, p), 3))\n```"
          },
          {
            "title": "Choosing the threshold",
            "content": "Each flagged subscriber is either a churner you caught (true positive, TP) or a false alarm (false positive, FP). Each subscriber you leave alone is a missed churner (false negative, FN) or a correct \"no action\" (true negative, TN). Two ratios summarise the trade-off.\n\n\\[ \\text{precision} = \\frac{TP}{TP+FP} \\qquad \\text{recall} = \\frac{TP}{TP+FN} \\]\nPrecision: of the people you flagged, how many were going to cancel. Recall: of the people who were going to cancel, how many you flagged.\n\nLowering the threshold flags more people: recall rises, precision falls, and offer costs grow. Often the threshold is set by capacity instead, such as \"the retention team can call 300 people a week\", in which case you flag the top 300 scores."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Compute precision, recall and accuracy from a confusion matrix",
          "Pick a threshold from the cost of an offer and the value of a saved customer",
          "Fit a logistic regression and a boosted-tree pipeline in scikit-learn",
          "Explain why \"nobody churns\" can have high accuracy"
        ]
      },
      {
        "id": "clustering",
        "title": "Clustering & segmentation",
        "lead": "Clustering groups rows that look alike when you have no label to predict. Give it each subscriber's usage and spend, and it returns a segment number per subscriber. The algorithm finds the groups; you decide whether they mean anything and what to call them.",
        "why_it_matters": "Segmentation feeds marketing, pricing and product decisions: who gets which email, which plan to promote, which users to interview. A clean, well-named segmentation that people actually use is one of the most visible things an analyst can ship.",
        "key_ideas": [
          "k-means alternates assign and update steps until no point changes cluster; inertia falls every round.",
          "Standardize features first, or the feature with the largest numbers decides the clusters.",
          "Different random starts can end in different groupings; run several (`n_init`) and keep the lowest inertia.",
          "Choose \\(k\\) with the elbow, silhouette and, above all, whether the segments are usable.",
          "Profile segments with metrics that were not used to build them, such as churn."
        ],
        "pitfalls": [
          "Clustering raw dollars next to counts without scaling.",
          "Treating clusters as real, fixed \"types\" of customer rather than a useful summary that shifts over time.",
          "Picking k by inertia alone; it always decreases as k grows.",
          "Feeding dozens of loosely related columns in, so no segment has a clear story."
        ],
        "subsections": [
          {
            "title": "How k-means works",
            "content": "**k-means** is the workhorse. You choose the number of groups \\(k\\). It drops \\(k\\) centres, assigns every point to its nearest centre, moves each centre to the mean of its points, and repeats until no point changes group. Each round lowers the **inertia**: the sum of squared distances from points to their centres.\n\n\\[ \\text{inertia} = \\sum_{i=1}^{n} \\lVert x_i - \\mu_{c(i)} \\rVert^2 \\]\n\\(\\mu_{c(i)}\\) is the centre of the cluster that point \\(x_i\\) is assigned to. Lower is tighter, but inertia always falls as \\(k\\) grows, so it cannot pick \\(k\\) on its own."
          },
          {
            "title": "Scale before you cluster",
            "content": "k-means measures plain distance, so a feature with bigger numbers dominates. Monthly spend in dollars spreads over tens of units while sessions per week spreads over a few, so in raw units two subscribers 6 sessions apart look closer than two subscribers $19 apart. Standardizing each feature (subtract the mean, divide by the standard deviation) lets both count.\n\nNow run k-means yourself. The points are 88 subscribers from four behaviour groups, and the algorithm works on standardized values. Step through assign and update, watch inertia fall, and try different \\(k\\) and starting points."
          },
          {
            "title": "Choosing k and naming segments",
            "content": "Plot the best inertia for each \\(k\\) and look for the **elbow**, where adding a cluster stops helping much. The **silhouette score** (from -1 to 1) measures how much closer points are to their own cluster than to the next one. Both are guides; the final test is whether each segment is big enough to act on and different enough to treat differently.\n\n```python\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\n\nfeats = [\"sessions_per_week\", \"monthly_spend\", \"tenure_months\"]\nX = StandardScaler().fit_transform(subs[feats])      # z-scores: every feature counts\n\nfor k in range(2, 8):\n    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)\n    print(k, round(km.inertia_, 1), round(silhouette_score(X, km.labels_), 3))\n\nkm = KMeans(n_clusters=4, n_init=10, random_state=0).fit(X)\nsubs[\"segment\"] = km.labels_\n\n# profile in original units; churn was NOT used to build the clusters\nprofile = subs.groupby(\"segment\").agg(\n    subscribers=(\"subscriber_id\", \"size\"),\n    sessions=(\"sessions_per_week\", \"median\"),\n    spend=(\"monthly_spend\", \"median\"),\n    churn_rate=(\"churned_30d\", \"mean\"))\nprofile[\"share\"] = profile[\"subscribers\"] / len(subs)\nprint(profile.round(2))\n```\n\nThen name each segment by what it does, and check that the names survive a re-run with a different random seed and next month's data.\n\n| Segment (example) | Share | Sessions/wk | Spend | 30-day churn | Possible action |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n| Committed regulars | 31% | 11 | $30 | 1.5% | Early access, referral asks |\n| Engaged on a budget | 24% | 8 | $10 | 2.9% | Upgrade offers |\n| Light bargain users | 27% | 2 | $9 | 6.8% | Onboarding nudges |\n| Fading premium | 18% | 2.5 | $28 | 7.4% | Retention outreach first |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Run one assign and one update step of k-means by hand on six points",
          "Explain why features must be standardized before k-means",
          "Choose k from an elbow chart and a silhouette score, and justify it in business terms",
          "Profile and name segments with a pandas groupby"
        ]
      },
      {
        "id": "model-eval",
        "title": "Evaluating models",
        "lead": "A model is good if it beats a simple alternative on data it has never seen, at the operating point you will actually use. That needs three things: a split that mimics the future, a baseline to beat, and metrics that match the decision, usually how well the model ranks the riskiest customers.",
        "why_it_matters": "You will often review a model someone else built. Asking \"how was it split, what baseline did it beat, and what is precision in the top 10%?\" catches most overstated results in a few minutes.",
        "key_ideas": [
          "Validate on later months than you train on; open the final test month once.",
          "Beat two baselines: random targeting (the base rate) and the current business rule.",
          "ROC-AUC ignores how rare churn is; PR-AUC and precision at top N do not.",
          "Lift at the top decile is the metric stakeholders understand fastest.",
          "Every metric has an error bar; small differences on one test month are noise."
        ],
        "pitfalls": [
          "Random train/test splits on monthly snapshots of the same customers.",
          "Reporting ROC-AUC 0.85 on a 2% churn problem without the precision you will get in practice.",
          "Tuning on the test month and then reporting the test score as if it were fresh.",
          "No baseline, so nobody knows whether 0.80 is good."
        ],
        "subsections": [
          {
            "title": "Test the way you will use it",
            "content": "A churn model trained in June will score July's subscribers. So validate on months that come after the training months, never on a random sample of rows. A random split lets the same subscriber's May and June snapshots land on both sides, and the score comes out too optimistic.\n\nAlways put a **baseline** next to the model: the churn rate itself (what random targeting achieves), and the rule the team uses today, such as \"no sessions in 14 days or a failed payment\". If the model barely beats the rule, the rule may be the better product: cheaper, clearer and easier to trust."
          },
          {
            "title": "Ranking metrics: ROC, PR and lift",
            "content": "Most churn campaigns contact the top N scores, so what matters is ranking. **ROC-AUC** is the chance that a random churner scores higher than a random stayer (0.5 is random, 1.0 is perfect). The **precision\u2013recall curve** and its summary, **PR-AUC** (average precision), focus on the positive class and fall when positives are rare. **Lift** answers the stakeholder question directly.\n\n\\[ \\text{lift}_{\\text{top }10\\%} = \\frac{\\text{churn rate among the top 10\\% of scores}}{\\text{overall churn rate}} \\]\nExample: if 20% of all subscribers churn and 70% of the riskiest 10% churn, lift is 3.5: contacting that group finds 3.5 times as many churners as contacting 10% at random.\n\nIn the demo, the scores of churners and stayers are two overlapping bell curves. Make the model better or worse, and change how common churn is. Notice which numbers move with the churn rate and which do not."
          },
          {
            "title": "Calibration and error bars",
            "content": "If people will read the score as a probability (\"73% likely to cancel\"), check **calibration**: among subscribers scored around 0.7, roughly 70% should churn. And treat every metric as an estimate. With 400 churners in the test month, a precision of 0.40 in the top 1,000 has a 95% interval of about \u00b10.03 (\\(1.96\\sqrt{0.4 \\cdot 0.6 / 1000}\\)), so a 0.01 improvement is noise.\n\n```python\nimport pandas as pd\nfrom sklearn.metrics import roc_auc_score, average_precision_score\nfrom sklearn.calibration import calibration_curve\n\np = gbm.predict_proba(X_te)[:, 1]                   # June: the untouched test month\nprint(\"ROC-AUC\", round(roc_auc_score(y_te, p), 3),\n      \"PR-AUC\", round(average_precision_score(y_te, p), 3),\n      \"base rate\", round(y_te.mean(), 3))\n\n# baseline: the rule the retention team already uses\nrule = (X_te[\"sessions_30d\"] < 3) | (X_te[\"tickets_90d\"] >= 3)\nprint(\"rule flags\", int(rule.sum()), \"precision\", round(y_te[rule].mean(), 3))\n\n# lift by decile (decile 1 = highest scores)\nt = pd.DataFrame({\"y\": y_te.to_numpy(), \"p\": p})\nt[\"decile\"] = pd.qcut(t[\"p\"].rank(method=\"first\", ascending=False), 10, labels=range(1, 11))\nlift = t.groupby(\"decile\", observed=True)[\"y\"].agg(rows=\"size\", churn_rate=\"mean\")\nlift[\"lift\"] = lift[\"churn_rate\"] / t[\"y\"].mean()\nprint(lift.round(2))\n\n# calibration: predicted vs observed churn in 10 bins\nobserved, predicted = calibration_curve(y_te, p, n_bins=10)\n```\n\n| Metric | Answers | Watch out |\n| :--- | :--- | :--- |\n| Accuracy | Share of all rows classified correctly | Misleading when one class is rare |\n| Precision / recall at the operating point | How many flags are right, how many churners you catch | Depends on the threshold or top-N you choose |\n| ROC-AUC | How well scores rank churners above stayers | Looks fine even when positives are very rare |\n| PR-AUC (average precision) | Ranking quality focused on the positive class | Compare it to the base rate, not to 0.5 |\n| Lift / gains at top N | How much better than random targeting | Easy for stakeholders; state the N |\n| Calibration | Whether 0.7 really means 70% | Needed only if you use scores as probabilities |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Set up a rolling, month-based validation for a churn model",
          "Compute lift by decile in pandas and explain it to a marketer",
          "Explain why ROC-AUC stays the same while PR-AUC falls as churn becomes rarer",
          "Compare a model to the business's current rule on the same test month"
        ]
      },
      {
        "id": "explainability",
        "title": "Explaining predictions",
        "lead": "A score of 0.93 is hard to act on by itself. People want to know what drives the model overall, and why this particular subscriber scored so high. Global explanations rank features across all rows; local explanations split one prediction into the contribution of each feature.",
        "why_it_matters": "Explanations decide whether a model gets used. A retention agent who sees \"failed payment, 3 support tickets\" next to a score knows to fix the card and apologise, rather than send a generic discount. Explanations are also your best tool for spotting leakage and bias.",
        "key_ideas": [
          "Global explanations rank features across all rows; local explanations break down one prediction.",
          "Permutation importance: shuffle a column, re-score, measure the drop. Use validation data.",
          "SHAP-style contributions add up from the average prediction to this row's prediction.",
          "Explanations describe the model, not cause and effect; test actions with experiments.",
          "A single feature doing most of the work is a prompt to check for leakage."
        ],
        "pitfalls": [
          "Telling stakeholders \"tickets cause churn\" because tickets have a large contribution.",
          "Computing importance on training data, where an overfit model looks like it relies on noise.",
          "Comparing raw logistic coefficients across features measured in different units."
        ],
        "subsections": [
          {
            "title": "Global: what drives the model overall",
            "content": "**Permutation importance** is model-agnostic and easy to explain. Shuffle one column in the validation data, which breaks its link to the label, and re-score. The bigger the drop in your metric, the more the model relied on that column."
          },
          {
            "title": "Local: why this subscriber",
            "content": "**SHAP values** split one prediction into additive pieces: start from the model's average output and add one contribution per feature until you reach this row's prediction. For a logistic regression the pieces are exact and simple: each feature contributes its coefficient times (its value minus the average value), in log-odds. For tree models, the `shap` library's `TreeExplainer` computes the same kind of breakdown.\n\nThe demo uses a small logistic model (example coefficients) so the contributions are exact. Change the subscriber and watch which bars flip from pushing risk up to pushing it down."
          },
          {
            "title": "What explanations cannot tell you",
            "content": "A contribution says how the *model* uses a feature, not what would happen if you changed it in the real world. Support tickets push risk up, but closing tickets faster will not necessarily cut churn: tickets may simply be a symptom of a broken product. To learn what an action does, run an experiment (area 09). Also watch correlated features: if `sessions_30d` and `sessions_7d` both exist, importance gets split between them and each can look minor.\n\n```python\nimport pandas as pd\nfrom sklearn.inspection import permutation_importance\n\n# global: how much does each column matter on the validation month?\nr = permutation_importance(gbm, X_va, y_va, scoring=\"average_precision\",\n                           n_repeats=10, random_state=0)\nimp = pd.Series(r.importances_mean, index=X_va.columns).sort_values(ascending=False)\nprint(imp.round(3))\n\n# local, exact for the logistic pipeline from 12.2: coef * (value - average)\nprep, clf = logit[0], logit[-1]\nZ_tr = prep.transform(X_tr)\nz_row = prep.transform(X_va.iloc[[0]])[0]\ncontrib = pd.Series(clf.coef_[0] * (z_row - Z_tr.mean(axis=0)),\n                    index=prep.get_feature_names_out())\nbase = clf.intercept_[0] + clf.coef_[0] @ Z_tr.mean(axis=0)   # average log-odds\nprint(round(base, 2), contrib.sort_values(key=abs, ascending=False).round(2))\n\n# the same breakdown with the shap library, drawn as a waterfall\nimport shap\nexplainer = shap.LinearExplainer(clf, Z_tr)\nsv = explainer(prep.transform(X_va))\nshap.plots.waterfall(sv[0])\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Explain permutation importance in two sentences to a non-technical colleague",
          "Read a waterfall chart and name the top two reasons for one prediction",
          "Compute a logistic model's contribution for one feature by hand",
          "Explain why a large contribution does not prove that changing the feature changes the outcome"
        ]
      },
      {
        "id": "when-not-ml",
        "title": "When not to use ML",
        "lead": "Most questions an analyst gets are better answered with a query, a chart or an experiment. A model is worth its upkeep only when you need a fresh prediction for many rows, again and again, someone will act on it, you have enough labelled history, and a simple rule cannot do nearly as well.",
        "why_it_matters": "Saying \"a rule gets 90% of the value this week\" is often the most useful thing you can say. It ships faster, everyone understands it, and it becomes the baseline any later model must beat.",
        "key_ideas": [
          "ML fits repeated, per-row predictions that someone acts on, with enough labelled history.",
          "Explain and \"did it work?\" questions need analysis or experiments, not a classifier.",
          "A measured SQL rule is the first baseline and often the final answer.",
          "Models carry ongoing costs: pipelines, retraining, monitoring and explanation."
        ],
        "pitfalls": [
          "Building the model before anyone has agreed what action a high score triggers.",
          "Skipping the rule baseline, so a model's 28% precision has nothing to be compared with.",
          "Using a predictive model to answer a causal question like \"does the discount work?\"."
        ],
        "subsections": [
          {
            "title": "A quick decision path",
            "content": "Ask four questions in order. Each \"no\" sends you to a simpler tool."
          },
          {
            "title": "Start with a rule, then climb only if it pays",
            "content": "For churn, a two-condition rule often captures much of the value. Write it in SQL, measure its precision on last month's data, and make it the baseline. Each step up the ladder below adds a little precision and a lot of upkeep.\n\n```sql\n-- baseline rule: flag low usage or a failed payment\nSELECT subscriber_id\nFROM subscriber_features\nWHERE snapshot_date = DATE '2026-07-01'\n  AND (sessions_30d < 3 OR payment_failed_30d);\n\n-- how good was the same rule last month? (labels are known by now)\nSELECT AVG(churned_30d::numeric) AS precision, COUNT(*) AS flagged\nFROM subscriber_features\nWHERE snapshot_date = DATE '2026-06-01'\n  AND (sessions_30d < 3 OR payment_failed_30d);\n```\n\n| Situation | Better choice | Why |\n| :--- | :--- | :--- |\n| \"Why did sign-ups drop in May?\" | Funnel and segment analysis | A one-off explanation, not a per-row prediction |\n| \"Does the new onboarding increase retention?\" | A/B test | Causal question; a model only finds associations |\n| 40 churn events in total | Rules plus label collection | Too few examples to learn from or to evaluate |\n| Scores nobody has a process to use | Nothing yet | An unused model is pure cost |\n| Regulated or high-stakes decisions | Transparent rules or a simple model, with review | You must be able to explain and audit every decision |"
          },
          {
            "title": "The hidden costs of a model",
            "content": "A model is a product, not a notebook. It needs a feature pipeline that runs on schedule, retraining as behaviour drifts, monitoring for broken inputs, and someone to answer \"why did this customer get flagged?\". It can also change the data it learns from: once the team contacts every high-risk subscriber, next year's labels reflect the campaign, not natural churn. Use the helper to test a project idea."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Walk a stakeholder request through the four-question decision path",
          "Write and measure a SQL rule baseline for a churn campaign",
          "List the ongoing costs a model adds compared with a rule",
          "Explain why a causal question needs an experiment rather than a classifier"
        ]
      }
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
            "desc": "Contains numerical additive measures (e.g., revenue, quantity) and dimension foreign keys.",
            "pronunciation": "\"Fact Table\" (event measurements)",
            "plain_english": "In simple terms: Contains numerical additive measures (e.g., revenue, quantity) and dimension foreign keys."
          },
          {
            "sym": "\\text{Dimension Table}",
            "name": "Contextual Attributes Table",
            "type": "\\text{Relation}",
            "desc": "Contains descriptive context (e.g., customer name, product category, date attributes).",
            "pronunciation": "\"Dimension Table\" (descriptive entities)",
            "plain_english": "In simple terms: Contains descriptive context (e.g., customer name, product category, date attributes)."
          }
        ],
        "explanation": "Star schemas optimize analytical query performance in columnar cloud data warehouses (Snowflake, BigQuery) by minimizing complex table join paths.",
        "code": "-- Fact: fact_orders (order_id, customer_fk, date_fk, amount)\n-- Dim: dim_customers (customer_pk, name, segment)",
        "spoken_reading": "Fact table joins to dimension table many-to-one where fact foreign key equals dimension primary key.",
        "step_by_step": [
          "Store measurable business events (orders, clicks, invoices) in the central fact table.",
          "Store descriptive attributes (customer name, product category, calendar date) in surrounding dimension tables.",
          "Join on clean surrogate keys in a strict N-to-1 relationship so totals never fan out."
        ],
        "intuition": "Star schemas optimize analytical query performance in columnar cloud data warehouses (Snowflake, BigQuery) by minimizing complex table join paths."
      }
    ],
    "key_takeaways": [
      "Slowly Changing Dimensions (SCD Type 2) track historical attribute changes using valid_from and valid_to timestamps.",
      "Avoid chasm traps and fan traps by pre-aggregating facts at differing granularities before joining."
    ],
    "deep_dive_topics": [
      {
        "id": "dashboard-design",
        "title": "Dashboard design",
        "lead": "A good dashboard answers three to five recurring questions for one audience, in the order they ask them. People read a screen from the top left, so the most important number goes there, the trend that explains it comes next, and the detail table goes last. Design is mostly deciding what to leave out.",
        "why_it_matters": "Dashboards are often the most visible thing an analyst builds. A cluttered page with 20 charts gets opened once and then ignored, and the questions come back to your inbox as ad hoc requests. A focused page answers them before anyone asks.",
        "key_ideas": [
          "Write the audience, the decision and three to five questions before you build anything.",
          "One visual per question; delete charts that answer nothing on the list.",
          "Top left holds the headline KPI with its comparison, then trend, then breakdown, then detail.",
          "A number without context (target, last year, last week) can't tell anyone whether to act.",
          "Use colour to flag the exception, not to decorate every bar."
        ],
        "pitfalls": [
          "Building one dashboard for every audience, so nobody finds their three numbers.",
          "Putting a large detail table or a slicer wall in the most valuable top-left spot.",
          "Showing KPIs without a comparison, or with a different date range from the charts below them.",
          "Using a different colour for every category, so the one problem area doesn't stand out."
        ],
        "subsections": [
          {
            "title": "Start from the decision",
            "content": "Before you open the BI tool, write down who will use the page, when, and what they will decide. \"Sales leads, Monday morning, decide where to push this week\" leads to three questions, and each question picks its own visual."
          },
          {
            "title": "Reading order and hierarchy",
            "content": "Eye-tracking studies of screens show a \"Z\" or \"F\" scan: top left first, then across, then down. Put headline KPIs (key performance indicators) in a top row with their comparison (vs target, vs last year), then the trend, then breakdowns, and keep detail tables at the bottom or behind a drill-through.\n\nYou can also click one tile and then another to swap them. The score counts how many pairs of tiles appear in the right order: KPIs before the trend, the trend before the breakdown, and the breakdown before the detail table. Slots read left to right, top row first."
          },
          {
            "title": "Pick the visual for the question",
            "content": "| Question | Good visual | Avoid |\n| :--- | :--- | :--- |\n| Are we on target? | KPI tile with target and delta, or a bullet chart | Gauges and donuts that use a lot of space for one number |\n| Which way is it going? | Line chart at the grain people manage (week, month) | Daily noise when decisions are weekly |\n| Which category is biggest or lagging? | Sorted horizontal bar chart | Pie charts with more than three or four slices |\n| How has the mix shifted? | 100% stacked bars or small multiples | Several pies side by side |\n| Which exact orders? | Table with conditional formatting, at the bottom or drill-through | A 500-row table at the top of the page |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Write the audience, decision and three questions for a dashboard you use",
          "Sketch a layout that puts KPIs, trend, breakdown and detail in reading order",
          "Pick the right visual for \"on target?\", \"trend?\", \"where?\" and \"which records?\"",
          "Critique an existing dashboard and name two charts to remove"
        ]
      },
      {
        "id": "bi-modeling",
        "title": "Data models for BI",
        "lead": "BI tools work best on a **star schema**: one fact table of events (order lines) in the middle, and dimension tables (date, product, customer, store) around it that describe those events. Every relationship runs one-to-many from a dimension to the fact table, and filters flow the same way, from the dimension you slice by down to the facts you add up.",
        "why_it_matters": "Most \"the dashboard is wrong\" bugs are model bugs: a duplicated key, a missing relationship or two tables at different grains. Measures stay short and fast on a clean star, and become fragile workarounds on a flat export.",
        "key_ideas": [
          "A star schema puts one fact table at a stated grain in the middle and dimensions around it.",
          "Relationships go one-to-many from dimension to fact, and filters flow the same way.",
          "Dimension keys must be unique; a duplicate turns the relationship many-to-many and inflates totals.",
          "Never join two facts at different grains into one table; relate both to shared dimensions.",
          "Use a proper date table so time intelligence (last year, year to date) works."
        ],
        "pitfalls": [
          "Importing one wide flat export and building every measure around its duplicates.",
          "Leaving a dimension unrelated, so a slicer on it shows the same total on every row.",
          "Setting relationships to filter in both directions \"to make it work\", which creates ambiguous paths and slow models.",
          "Joining orders to shipments or returns before loading, which double counts revenue."
        ],
        "subsections": [
          {
            "title": "Facts and dimensions",
            "content": "A **fact table** holds one row per event at a stated **grain** (\"one row per order line\") with keys and numbers you add up. A **dimension table** holds one row per thing (product, customer, day) with the text attributes you group and filter by. The key in each dimension must be unique."
          },
          {
            "title": "Relationships and filter direction",
            "content": "In Power BI you draw relationships in the model view; in Tableau you relate logical tables; in Looker you declare joins in an Explore. In all three, the \"one\" side must have unique keys. If a dimension key repeats, the tool either refuses the relationship, treats it as many-to-many, or (in a SQL join) silently multiplies fact rows.\n\nThe fact table has 8 order lines worth 880 in total. `dim_product` was loaded twice for product P3, once with a stale category. Watch what an unrelated dimension does (in Power BI every row shows the grand total, because nothing filters the facts) and what a duplicated key does (rows add up to more than the total)."
          },
          {
            "title": "Grain: one row per what?",
            "content": "Trouble starts when you join two tables at different grains. Orders have one row per order; shipments have one row per parcel. Join them and an order sent in two parcels appears twice, so its revenue is counted twice. Keep each fact table at one grain and relate both to shared dimensions instead.\n\n```sql\n-- 1. Check that a dimension key is unique before you relate it\nSELECT product_key, COUNT(*) AS n\nFROM dim_product\nGROUP BY product_key\nHAVING COUNT(*) > 1;          -- must return zero rows\n\n-- 2. Check that the fact table really has the grain you claim\nSELECT order_id, line_number, COUNT(*) AS n\nFROM fct_sales\nGROUP BY order_id, line_number\nHAVING COUNT(*) > 1;\n\n-- 3. A star query: slice facts by dimension attributes\nSELECT p.category, s.region, SUM(f.net_amount) AS revenue\nFROM fct_sales f\nJOIN dim_product p ON p.product_key = f.product_key\nJOIN dim_store   s ON s.store_key   = f.store_key\nGROUP BY p.category, s.region;\n```\n\n| Table | One row per | Columns | Size |\n| :--- | :--- | :--- | :--- |\n| Fact | Event at a fixed grain (order line, page view) | Foreign keys, numeric measures | Long: millions of rows |\n| Dimension | Thing (product, customer, day) | Unique key, descriptive text | Short and wide |\n| Date dimension | Calendar day | Week, month, fiscal period, holiday flags | About 365 rows per year |\n| Flat export | Mixed: whatever the query produced | Everything | Avoid as a BI model |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "State the grain of a fact table in one sentence",
          "Sketch a star schema for an online store with four dimensions",
          "Write SQL that proves a dimension key is unique",
          "Explain why a join across two grains double counts, and how to fix it"
        ]
      },
      {
        "id": "calculations",
        "title": "Measures & calculations",
        "lead": "A **calculated column** is computed once per row when the data refreshes and is stored like any other column. A **measure** is computed at query time, separately for every cell of every visual, using only the rows that cell's filters leave. Most BI logic belongs in measures, because the same formula then gives the right answer for a region, a week or the grand total.",
        "why_it_matters": "Ratios such as margin, conversion and average order value are where dashboards go quietly wrong. If you average a per-row ratio instead of dividing two sums, the total row is wrong and nobody notices until finance does.",
        "key_ideas": [
          "A measure is evaluated per cell in that cell's filter context; a calculated column is stored per row.",
          "Build ratios as one sum divided by another so every level, including totals, is correct.",
          "`CALCULATE` modifies filter context; `ALL` removes a filter for a denominator.",
          "Tableau's `FIXED` LOD computes at a level you choose, independent of the view.",
          "Define each business metric once, in the model, and reuse it everywhere."
        ],
        "pitfalls": [
          "Averaging a per-row ratio column instead of dividing two sums.",
          "Using calculated columns for numbers that should be measures, which bloats the model and breaks totals.",
          "Using `/` instead of `DIVIDE` and showing errors or infinity when the denominator is zero.",
          "Copying the same \"Revenue\" logic into five reports with small differences in refund handling."
        ],
        "subsections": [
          {
            "title": "Filter context",
            "content": "Every cell in a visual has a **filter context**: the combination of row and column headers, slicers and page filters that applies to it. The engine keeps the fact rows that match, then evaluates the measure on those rows. The total row has fewer filters, so it sees more rows."
          },
          {
            "title": "Ratio of sums, not average of ratios",
            "content": "Margin for a group is total profit divided by total revenue. If you store a per-order margin column and average it, a $10 order counts as much as a $1,000 order. The two answers can differ a lot.\n\nThe left table is the model: 8 sales rows and a stored `MarginPct` column (profit / amount per row). The right table is the visual. Compare the total row of the two margin formulas, and work out why `ALL(Region)` behaves differently when the rows are channels."
          },
          {
            "title": "The same idea in three tools",
            "content": "```dax\n-- Power BI (DAX) measures\nRevenue      = SUM ( Sales[NetAmount] )\nOrders       = DISTINCTCOUNT ( Sales[OrderID] )\nAOV          = DIVIDE ( [Revenue], [Orders] )        -- ratio of sums, safe divide\nMargin %     = DIVIDE ( SUM ( Sales[Profit] ), [Revenue] )\nRevenue LY   = CALCULATE ( [Revenue], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )\nYoY %        = DIVIDE ( [Revenue] - [Revenue LY], [Revenue LY] )\n-- CALCULATE changes the filter context; ALL removes the Region filter\n% of regions = DIVIDE ( [Revenue], CALCULATE ( [Revenue], ALL ( Sales[Region] ) ) )\n```\n\n```tableau\n// Tableau calculated fields\n// Margin % (aggregate calculation: evaluated per mark, like a measure)\nSUM([Profit]) / SUM([Sales])\n\n// First order date per customer, whatever is in the view (LOD expression)\n{ FIXED [Customer ID] : MIN([Order Date]) }\n\n// New vs returning revenue: compare each order to the customer's first order\nIF [Order Date] = { FIXED [Customer ID] : MIN([Order Date]) }\nTHEN \"New\" ELSE \"Returning\" END\n```\n\n| | Calculated column | Measure |\n| :--- | :--- | :--- |\n| Computed | At refresh, once per row | At query time, once per visual cell |\n| Stored | Yes: uses memory and file size | No: just a formula |\n| Sees | The current row | All rows left by the filter context |\n| Use for | Attributes to slice by (price band, age group) | Totals, ratios, time comparisons |\n| Tableau / Looker | Row-level calculated field / dimension | Aggregate calculation / `measure:` in LookML |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Explain filter context using one cell of a matrix visual",
          "Show with numbers why an average of ratios differs from a ratio of sums",
          "Write DAX measures for revenue, AOV, last year and share of total",
          "Decide whether a new calculation should be a column or a measure"
        ]
      },
      {
        "id": "interactivity",
        "title": "Filters & interactivity",
        "lead": "Interactivity lets one page serve many questions: pick a region, click a bar, drill from month to week. Every interaction is just a filter added to some visuals' filter context. Your job is to decide which visuals each filter should reach, and to make the current filters obvious on screen.",
        "why_it_matters": "A slicer that silently filters the company target tile, or a hidden page filter that excludes refunds, produces numbers that look right and aren't. Clear filter scopes are what make a self-service dashboard trustworthy.",
        "key_ideas": [
          "Every interaction is a filter added to some visuals' filter context.",
          "Filters nest: report, page, visual; slicers are page filters that viewers control.",
          "Cross-filter redraws with only the selection; cross-highlight shades it inside the full total.",
          "Turn interactions off, or remove filters in the measure, for tiles that must show company-wide numbers.",
          "Always show the active filters, and keep detail tables on drill-through pages."
        ],
        "pitfalls": [
          "Leaving the default \"everything filters everything\", so a target or benchmark tile changes with the slicer.",
          "Hiding important page filters that viewers can't see.",
          "Adding ten slicers so the page becomes a query builder and nobody can reproduce a number.",
          "Forgetting that a selection persists when the report is saved or shared."
        ],
        "subsections": [
          {
            "title": "Where a filter lives",
            "content": "Filters nest. A **report filter** applies to every page, a **page filter** to every visual on one page, and a **visual filter** to one chart. A **slicer** is a page filter that viewers control. Tableau has the same layers as data source, context and dimension filters; Looker uses dashboard filters wired to each tile."
          },
          {
            "title": "Cross-filter or cross-highlight",
            "content": "Clicking a mark in one visual filters the others on the page. Power BI offers two styles per pair of visuals: **filter** (other charts redraw with only the selected data) and **highlight** (other charts keep their full bars and shade the selected part). You can also switch an interaction off for a visual that must ignore it.\n\nBy default every filter reaches every visual, which is also the default in most BI tools. You can click the product bars to cross-filter. The company target tile compares revenue with a company-wide target of $320k, so think about which filters should reach it."
          },
          {
            "title": "Drill-down, drill-through and clear state",
            "content": "**Drill-down** moves along a hierarchy inside one visual (year \u2192 month \u2192 week). **Drill-through** jumps to a detail page carrying the clicked value as a filter, which is where the order table belongs. Whatever you add, show the active filters in a title, and give people a reset button.\n\n```dax\n-- Dynamic title so viewers always see the active region\nPage title =\n\"Weekly sales \u00b7 \" & SELECTEDVALUE ( Store[Region], \"All regions\" )\n\n-- A tile that should ignore the region slicer: remove that filter inside the measure\nCompany revenue = CALCULATE ( [Revenue], ALL ( Store[Region] ) )\nCompany vs target = DIVIDE ( [Company revenue], [Company target] )\n```\n\n| Tool | Scope | Use it for |\n| :--- | :--- | :--- |\n| Report or page filter | All pages or one page, set by the author | Fixed rules: exclude test orders, current year |\n| Slicer / dashboard filter | Visuals you wire it to, set by viewers | Region, channel, date range |\n| Cross-filter / highlight | Other visuals on the page | Exploring \"where does this come from?\" |\n| Drill-down | Inside one visual | Year \u2192 month \u2192 week |\n| Drill-through | A detail page with the clicked value | Order-level tables, customer profiles |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Name the filters acting on a given visual, from report level down",
          "Explain when to use cross-filter versus cross-highlight",
          "Make one tile ignore a slicer, both through interactions and through a measure",
          "Add a drill-through page for order detail and a dynamic title"
        ]
      },
      {
        "id": "bi-performance",
        "title": "Performance & refresh",
        "lead": "Every BI tool makes the same trade. You can copy the data into the tool's own compressed store and refresh it on a schedule (fast pages, data as old as the last refresh), or you can send live SQL to the warehouse for every visual (fresh data, slower pages, more warehouse cost). Power BI calls these **Import** and **DirectQuery**; Tableau calls them **extract** and **live**.",
        "why_it_matters": "People abandon a page that takes ten seconds to load, and they stop trusting one that shows Tuesday's numbers on Thursday. Picking the storage mode, the refresh schedule and the number of visuals is part of the analyst's job, not an afterthought for IT.",
        "key_ideas": [
          "Import is fast and stale between refreshes; DirectQuery is fresh, slower and costs warehouse compute on every view.",
          "The worst data age is the longest gap between refreshes, plus refresh time.",
          "Incremental refresh reloads only recent partitions, which makes frequent refreshes possible on big tables.",
          "Fewer visuals and pre-aggregated tables speed up both modes.",
          "Schedule the BI refresh after the upstream pipeline, not before it."
        ],
        "pitfalls": [
          "Choosing DirectQuery for \"real-time\" when the warehouse itself only loads once a night.",
          "Refreshing at 05:00 when the pipeline finishes at 06:00, so the dashboard is a day behind all day.",
          "Importing every column of a wide table, including IDs and free text nobody filters on.",
          "Putting 25 visuals on one page and blaming the tool for the load time."
        ],
        "subsections": [
          {
            "title": "Import versus DirectQuery",
            "content": "In Import mode the refresh runs a few big queries, compresses the result column by column and keeps it in memory, so each visual answers in milliseconds. In DirectQuery mode nothing is stored; each visual on each page view becomes a SQL query, so speed depends on the warehouse and the number of visuals."
          },
          {
            "title": "How old can the data get?",
            "content": "With Import, data age climbs until the next refresh, then drops. The worst moment is just before a refresh, so the schedule matters more than the count: two refreshes at 06:00 and 14:00 still leave 16 hours between them overnight. Schedule refreshes right after the upstream pipeline finishes, not at a round hour.\n\nThe cost model is illustrative but has the right shape. A full refresh re-reads every row (about 0.4 minutes per million here), while **incremental refresh** reloads only recent partitions. DirectQuery runs about four visual queries at a time, and each query slows down as the table grows."
          },
          {
            "title": "Make it faster",
            "content": "Most slow dashboards have too many visuals or a model that is too big. Remove columns nobody uses, pre-aggregate in the warehouse, and keep high-cardinality columns such as order IDs out of the model unless a drill-through needs them.\n\n```sql\n-- A daily aggregate for the dashboard: 200M order lines become ~70k rows\nCREATE TABLE marts.agg_sales_daily AS\nSELECT\n    order_date,\n    store_key,\n    product_category,\n    COUNT(DISTINCT order_id) AS orders,\n    SUM(net_amount)          AS revenue,\n    SUM(profit)              AS profit\nFROM marts.fct_sales\nGROUP BY order_date, store_key, product_category;\n-- Point the KPI and trend visuals at this table; keep fct_sales for drill-through.\n-- Store revenue and profit, not margin %, so margin can be rebuilt as a ratio of sums.\n```\n\n| Tool | Stored copy | Live queries | Middle ground |\n| :--- | :--- | :--- | :--- |\n| Power BI | Import (scheduled or incremental refresh) | DirectQuery | Composite models, aggregation tables |\n| Tableau | Extract (.hyper), scheduled refresh | Live connection | Incremental extracts |\n| Looker | None: it always generates SQL | Every query | Query caching, persistent derived tables, aggregate awareness |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Explain the trade-off between Import and DirectQuery in two sentences",
          "Compute the worst-case data age for a given refresh schedule",
          "Design an aggregate table that serves the KPI and trend visuals",
          "List three changes that would cut a slow page's load time"
        ]
      },
      {
        "id": "adoption",
        "title": "Driving adoption",
        "lead": "A dashboard creates value only when someone uses it to decide something. Treat it like a product: know who it is for, launch it where those people already meet, measure who comes back, and fix or retire what nobody uses. Adoption is a funnel, and most people drop out after the first look.",
        "why_it_matters": "Usage data tells you whether your work changed anything. It also protects your time: a report with two viewers a month is a candidate to retire, and a page the sales team opens every Monday deserves your next improvement.",
        "key_ideas": [
          "Adoption is a funnel: aware, opened, returned, weekly active, used in decisions.",
          "The first visit is easy to win; the second depends on trust and habit.",
          "Numbers that match finance and one certified definition per metric build trust.",
          "Launch inside an existing routine, such as a weekly meeting or a scheduled email.",
          "Retire the old report, or people will keep using it."
        ],
        "pitfalls": [
          "Announcing a dashboard once by email and calling it launched.",
          "Leaving the old spreadsheet running, so two versions of revenue compete.",
          "Answering every request by adding another chart until the page serves nobody.",
          "Never looking at usage logs, so dead reports pile up for years."
        ],
        "subsections": [
          {
            "title": "The adoption funnel",
            "content": "Count people at each stage: in the audience, opened it once, came back the next week, and use it weekly. The biggest drop is usually between the first visit and the second, which is about trust and habit more than design.\n\nEach change moves one or two stages of the funnel (the effects are illustrative). Notice which changes help people find the page, which help them come back, and which one makes things worse."
          },
          {
            "title": "Measure it like a product",
            "content": "Power BI, Tableau and Looker all log who viewed what and when. Pull those logs into the warehouse and track weekly active viewers and the week-2 return rate, the same way you would for an app.\n\n```sql\n-- report_views(user_id, report_id, viewed_at): one row per page view\nWITH weekly AS (\n    SELECT DISTINCT user_id, DATE_TRUNC('week', viewed_at) AS week\n    FROM report_views\n    WHERE report_id = 'weekly-sales'\n),\nfirst_seen AS (\n    SELECT user_id, MIN(week) AS first_week\n    FROM weekly\n    GROUP BY user_id\n)\nSELECT\n    f.first_week,\n    COUNT(*)                                   AS new_viewers,\n    COUNT(w.user_id)                           AS back_next_week,\n    ROUND(100.0 * COUNT(w.user_id) / COUNT(*), 1) AS return_pct\nFROM first_seen f\nLEFT JOIN weekly w\n       ON w.user_id = f.user_id\n      AND w.week = f.first_week + INTERVAL '7 days'\nGROUP BY f.first_week\nORDER BY f.first_week;\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Draw the adoption funnel for a dashboard you own, with real counts",
          "Write SQL for weekly active viewers and week-2 return rate from a view log",
          "Plan a launch that fits into an existing meeting or email",
          "Decide which of your reports to retire based on usage"
        ]
      }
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
            "desc": "Constructs Directed Acyclic Graph (DAG) dependency and handles environment schema interpolation.",
            "pronunciation": "\"ref function\" (dbt model dependency macro)",
            "plain_english": "In simple terms: Constructs Directed Acyclic Graph (DAG) dependency and handles environment schema interpolation."
          }
        ],
        "explanation": "dbt automates pipeline lineage, executing models in topological dependency order and enforcing data quality tests.",
        "code": "-- models/marts/fct_revenue.sql\nSELECT * FROM {{ ref('stg_payments') }} WHERE status = 'success'",
        "spoken_reading": "Model staging orders feeds downstream mart orders via dbt's ref macro, building a directed acyclic graph.",
        "step_by_step": [
          "Replace hardcoded warehouse schema names with {{ ref('upstream_model') }}.",
          "dbt parses all ref() calls into a Directed Acyclic Graph (DAG) of model dependencies.",
          "Execution runs parent staging models first, tests data assertions, then updates downstream marts."
        ],
        "intuition": "dbt automates pipeline lineage, executing models in topological dependency order and enforcing data quality tests."
      }
    ],
    "key_takeaways": [
      "Implement automated primary key uniqueness and not-null tests on every dbt staging and mart model.",
      "Incremental models process only new or updated records (via timestamp filters), cutting cloud warehouse spend."
    ],
    "deep_dive_topics": [
      {
        "id": "warehouses",
        "title": "Data warehouses",
        "lead": "Your app's database is tuned to read and write one order at a time, thousands of times a second. Analysis does the opposite: it reads millions of orders at once to answer \"revenue by month\". A **data warehouse** is a database built for that second job. It stores data by column, splits big tables into partitions and charges you for the data your queries touch.",
        "why_it_matters": "Almost every analyst query runs in a warehouse such as Snowflake, BigQuery, Redshift or Databricks. How you write the query decides whether it reads 200 MB or 700 GB, which is the difference between a 2-second answer and a costly, slow one. Running heavy queries on the production app database can also slow the app down for customers.",
        "key_ideas": [
          "OLTP databases serve the app one row at a time; OLAP warehouses scan many rows for analysis.",
          "Columnar storage reads only the columns a query names, and those columns compress well.",
          "Partition pruning skips whole chunks when you filter on the partition column.",
          "Query cost follows bytes read or compute time, not rows returned."
        ],
        "pitfalls": [
          "Running `SELECT *` \"just to look\" at a billion-row table, then adding `LIMIT` and expecting a cheap query.",
          "Wrapping the partition column in a function the engine can't prune on, or filtering on a different date column.",
          "Pointing heavy reports at the production app database instead of the warehouse or a read replica."
        ],
        "subsections": [
          {
            "title": "OLTP versus OLAP",
            "content": "The app database is an **OLTP** system (online transaction processing): short queries such as `UPDATE orders SET status = 'paid' WHERE order_id = 1042`. The warehouse is an **OLAP** system (online analytical processing): long scans such as `SUM(amount) GROUP BY month`. The biggest design difference is how rows sit on disk."
          },
          {
            "title": "Columnar storage and compression",
            "content": "Because one column holds values of one type, often repeated, it compresses well: a `status` column with five distinct values shrinks to a fraction of a byte per row. So a columnar scan reads only the columns you name, and those columns are small. `SELECT *` throws that advantage away.\n\nThe example table holds two years of orders at 2 million rows a day (1.46 billion rows). Column widths and compression ratios are illustrative. Try the query \"revenue per day for the last 30 days\": it only needs `order_date` and `amount`."
          },
          {
            "title": "Partitions and clustering",
            "content": "A **partition** splits a table into separate chunks by a column, usually a date. When your `WHERE` clause filters on that column, the engine skips every partition that cannot match. This is called **partition pruning**. **Clustering** (or sort keys) orders rows inside each partition so the engine can also skip blocks whose min and max values rule them out.\n\n```sql\n-- BigQuery syntax: partition by day, cluster by customer inside each day\nCREATE TABLE analytics.orders\nPARTITION BY DATE(created_at)\nCLUSTER BY customer_id AS\nSELECT * FROM raw.orders;\n\n-- Good: names two columns and filters on the partition column\nSELECT DATE(created_at) AS order_date, SUM(amount) AS revenue\nFROM analytics.orders\nWHERE created_at >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)\nGROUP BY order_date;\n\n-- Costly: every column, every partition. LIMIT does not reduce the scan.\nSELECT * FROM analytics.orders LIMIT 10;\n```"
          },
          {
            "title": "Storage and compute are separate",
            "content": "Modern cloud warehouses keep data in cheap object storage and spin up compute only while queries run. You pay for storage and for compute (or bytes scanned), so the cost of a query depends on how much it reads, not on how many rows it returns.\n\n| Engine | How you pay for queries | How it skips data |\n| :--- | :--- | :--- |\n| Snowflake | Compute time of a \"virtual warehouse\" (credits) | Automatic micro-partitions, optional clustering keys |\n| BigQuery | Bytes scanned (on-demand) or reserved capacity | Partitioned and clustered tables |\n| Redshift | Provisioned nodes or serverless compute | Sort keys and zone maps |\n| Databricks SQL | Compute time of a SQL warehouse | Delta tables: partitions, data skipping, clustering |\n| PostgreSQL | Your own server | Indexes; row store, fine up to modest sizes |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Explain why summing one column is cheap in a column store and costly in a row store",
          "Rewrite a `SELECT *` query so it names only the columns it needs and prunes partitions",
          "Estimate how many bytes a query scans from rows, column widths and the date range",
          "Find where your warehouse shows bytes scanned or compute used for a query"
        ]
      },
      {
        "id": "elt",
        "title": "ETL & ELT pipelines",
        "lead": "A pipeline copies data from where it is created (the app database, a payments provider, a CRM) to where you analyse it. It does three things: **extract** the data, **load** it into the warehouse and **transform** it into clean tables. The order of the last two letters is the big design choice.",
        "why_it_matters": "When a number looks wrong, the cause is often in the pipeline: a load that ran twice, a late update that was never picked up, or business logic buried in an extraction script nobody can read. With ELT, most of that logic becomes SQL in the warehouse, which you can read and change yourself.",
        "key_ideas": [
          "ELT loads a raw copy first and transforms it in the warehouse with SQL; ETL transforms before loading.",
          "Keeping raw data lets you rebuild any table when business logic changes.",
          "Incremental loads use a high-water mark; a lookback window catches late-arriving rows.",
          "Every load should be idempotent: upsert by key or replace whole partitions."
        ],
        "pitfalls": [
          "Appending with plain `INSERT`, so a retried job duplicates rows.",
          "Trusting `updated_at` without checking that every code path in the app actually sets it.",
          "Forgetting hard deletes: a timestamp-based incremental load never sees rows that were removed.",
          "Extracting from the primary app database at peak hours instead of a replica."
        ],
        "subsections": [
          {
            "title": "ETL versus ELT",
            "content": "**ETL** transforms data on the way in, so the warehouse only ever sees finished tables. **ELT** loads a raw, untouched copy first and transforms it later with SQL inside the warehouse. Cheap cloud storage and fast warehouses made ELT the default for analytics, because the raw copy lets you rebuild any table without going back to the source.\n\nThe example `orders` table has 18 million rows. Each night about 140,000 rows are new or changed, and a few thousand updates arrive late, committed after the previous load had already read past them. Lookback only applies to incremental loads."
          },
          {
            "title": "Full versus incremental extraction",
            "content": "A **full** load copies the whole table every night: simple, always correct, and slow once tables grow. An **incremental** load copies only rows changed since the last run, using a **high-water mark** such as the largest `updated_at` already loaded. Re-reading a few days behind the mark (a **lookback window**) catches rows that were committed late. Change data capture (CDC) tools read the database's change log instead and see every insert, update and delete.\n\n```python\n# Incremental extract with a lookback window (pandas + SQLAlchemy)\nimport pandas as pd\nfrom sqlalchemy import create_engine, text\n\nsrc = create_engine(\"postgresql://readonly@app-replica/shop\")   # read replica, not the primary\nwh = create_engine(\"postgresql://loader@warehouse/analytics\")\n\nwith wh.connect() as c:\n    mark = c.execute(text(\"SELECT max(updated_at) FROM raw.orders\")).scalar()\n\nsince = mark - pd.Timedelta(days=3)                               # lookback for late commits\nchanges = pd.read_sql(text(\"SELECT * FROM orders WHERE updated_at > :since\"),\n                      src, params={\"since\": since})\nchanges[\"_loaded_at\"] = pd.Timestamp.now(tz=\"UTC\")\nchanges.to_sql(\"orders_changes\", wh, schema=\"raw\", if_exists=\"replace\", index=False)\n```"
          },
          {
            "title": "Make every load idempotent",
            "content": "A load is **idempotent** when running it twice gives the same result as running it once. Pipelines get retried and re-run all the time, so an `INSERT` that appends the same rows again will quietly double your revenue. Upsert by the primary key with `MERGE`, or delete and replace the whole date range you are reloading.\n\n```sql\n-- Upsert the night's changes: safe to run twice\nMERGE INTO raw.orders AS t\nUSING raw.orders_changes AS s\n  ON t.order_id = s.order_id\nWHEN MATCHED THEN UPDATE SET\n  status = s.status, amount = s.amount, updated_at = s.updated_at, _loaded_at = s._loaded_at\nWHEN NOT MATCHED THEN INSERT (order_id, customer_id, status, amount, updated_at, _loaded_at)\n  VALUES (s.order_id, s.customer_id, s.status, s.amount, s.updated_at, s._loaded_at);\n```\n\n| Extraction pattern | How it finds new data | Good for | Watch out for |\n| :--- | :--- | :--- | :--- |\n| Full copy | Reads the whole table | Small tables, lookups | Runtime and source load grow with the table |\n| Incremental by timestamp | `updated_at` > high-water mark | Large tables with a reliable `updated_at` | Late commits, hard deletes are invisible |\n| Change data capture | Reads the database change log | Large, busy tables; deletes matter | More setup, needs log access |\n| SaaS connector | Vendor API, managed by an EL tool | Stripe, CRM, ad platforms | API limits, schema changes upstream |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Draw ETL and ELT for the same source and say what a logic change costs in each",
          "Write an incremental extract with a high-water mark and a lookback window",
          "Explain why a load must be idempotent and make one with `MERGE`",
          "Pick full, incremental or CDC extraction for a given table and justify it"
        ]
      },
      {
        "id": "dimensional",
        "title": "Dimensional modeling",
        "lead": "App tables are shaped for the app: dozens of small, normalized tables joined in complicated ways. **Dimensional modeling**, popularized by Ralph Kimball, reshapes them for questions. Business events go into **fact tables** (one row per order line, with amounts you can add up) and the context you slice by goes into **dimension tables** (customer, product, date). Drawn out, it looks like a star.",
        "why_it_matters": "A good star schema makes most questions a single join and a `GROUP BY`, and BI tools such as Power BI and Looker expect it. Knowing a table's grain stops you from double counting, and knowing how a dimension tracks history tells you whether last year's revenue by region will change when a customer moves.",
        "key_ideas": [
          "Declare the grain of every fact table before choosing its columns.",
          "Facts hold additive measures and keys; dimensions hold descriptive attributes.",
          "Surrogate keys decouple the warehouse from source ids and make Type 2 history possible.",
          "Type 1 restates history with current values; Type 2 preserves the values at the time of each fact."
        ],
        "pitfalls": [
          "Mixing grains in one fact table, such as order headers and order lines, then summing and double counting.",
          "Joining a Type 2 dimension on the natural `customer_id` alone, which multiplies every fact by the number of versions.",
          "Summing a periodic snapshot measure (such as account balance) across days."
        ],
        "subsections": [
          {
            "title": "Facts, dimensions and grain",
            "content": "Start by declaring the **grain**: exactly what one row of the fact table means. \"One row per order line\" is a grain; \"orders and some returns\" is not. The fact holds numeric **measures** and foreign keys. Each dimension holds descriptive attributes and a **surrogate key**, a warehouse-generated id that stays stable even if the source id changes.\n\n```sql\n-- One fact, three dimensions, one GROUP BY\nSELECT d.month, p.category, SUM(f.amount) AS revenue\nFROM fct_orders AS f\nJOIN dim_date    AS d ON f.date_key   = d.date_key\nJOIN dim_product AS p ON f.product_sk = p.product_sk\nJOIN dim_channel AS c ON f.channel_key = c.channel_key\nWHERE c.channel = 'app'\nGROUP BY d.month, p.category\nORDER BY d.month, revenue DESC;\n```"
          },
          {
            "title": "Three kinds of fact table",
            "content": "| Fact type | One row per | Example | Typical measures |\n| :--- | :--- | :--- | :--- |\n| Transaction | Event | `fct_orders`: each order line | amount, quantity |\n| Periodic snapshot | Entity per period | `fct_subscriptions_daily`: each subscription each day | MRR, seats (not additive over time) |\n| Accumulating snapshot | Process instance, updated as it moves | `fct_order_fulfilment`: ordered, packed, shipped dates | days between milestones |"
          },
          {
            "title": "Slowly changing dimensions",
            "content": "Dimension attributes change: customers move, products change category. A **slowly changing dimension** (SCD) policy says what happens. **Type 1** overwrites the old value, so history is restated with today's attributes. **Type 2** closes the old row and adds a new one with its own surrogate key and validity dates, so each fact keeps the attributes that were true when it happened. (Type 0 never changes the value; Type 3 keeps a \"previous value\" column.)\n\nTwo customers in Leeds place orders, then Ana moves to Bristol and orders again. Watch what the \"revenue by city\" report says about January under each policy.\n\n```sql\n-- Type 2: the fact stored the surrogate key that was current at load time\nSELECT c.city, SUM(f.amount) AS revenue\nFROM fct_orders f\nJOIN dim_customer c ON f.customer_sk = c.customer_sk      -- historical city\nGROUP BY c.city;\n\n-- Same dimension, but report everyone by where they live today\nSELECT cur.city, SUM(f.amount) AS revenue\nFROM fct_orders f\nJOIN dim_customer hist ON f.customer_sk = hist.customer_sk\nJOIN dim_customer cur  ON cur.customer_id = hist.customer_id AND cur.is_current\nGROUP BY cur.city;\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "State the grain of a fact table in one sentence and list its measures and keys",
          "Sketch a star schema for an online store's orders",
          "Predict how a report changes when a customer moves under SCD Type 1 and Type 2",
          "Write the join to a Type 2 dimension that avoids fan-out"
        ]
      },
      {
        "id": "dbt",
        "title": "dbt & analytics engineering",
        "lead": "**dbt** (data build tool) turns the \"T\" of ELT into a software project. Each table is a `.sql` file containing one `SELECT`. dbt wraps it in the right `CREATE TABLE` or `CREATE VIEW`, works out the build order from the `ref()` calls between files, runs tests and generates documentation. **Analytics engineering** is the job of building these models with software habits: version control, code review and automated tests.",
        "why_it_matters": "dbt is plain SQL, so it is often the first piece of the data stack an analyst owns. Moving a metric definition out of twenty dashboards and into one tested dbt model is how a team stops arguing about whose revenue number is right.",
        "key_ideas": [
          "A dbt model is a SELECT statement; dbt handles the DDL, the order and the environment.",
          "`ref()` and `source()` resolve table names and build the DAG at the same time.",
          "Staging cleans, intermediate combines, marts serve BI.",
          "Graph selectors such as `model+` rebuild exactly the affected part of the project."
        ],
        "pitfalls": [
          "Hard-coding `analytics.prod.stg_orders` instead of using `ref()`, which breaks lineage and dev environments.",
          "Putting business logic in staging models, so the same rule is repeated in several marts.",
          "Changing a model and building only that model, leaving downstream tables stale.",
          "Making a large fact incremental without a `unique_key` or lookback, so updates duplicate or go missing."
        ],
        "subsections": [
          {
            "title": "A model is a SELECT",
            "content": "A staging model reads a raw table through `source()`, renames and casts columns, and does nothing else. Later models read earlier ones through `ref()`. The `config()` block sets how the result is stored.\n\n```sql\n-- models/staging/stg_orders.sql\nselect\n    id                         as order_id,\n    user_id                    as customer_id,\n    lower(trim(status))        as status,\n    amount_cents / 100.0       as amount,\n    created_at::date           as order_date,\n    updated_at\nfrom {{ source('app', 'orders') }}\n\n-- models/marts/fct_orders.sql\n{{ config(materialized='incremental', unique_key='order_id') }}\n\nselect o.order_id, o.customer_id, o.order_date, o.status, p.amount_paid\nfrom {{ ref('stg_orders') }} as o\nleft join {{ ref('int_order_payments') }} as p using (order_id)\n{% if is_incremental() %}\n  -- only rows changed since the last build, with a 3-day lookback\n  where o.updated_at > (select max(updated_at) - interval '3 days' from {{ this }})\n{% endif %}\n```"
          },
          {
            "title": "ref() builds the DAG",
            "content": "When dbt compiles a model, `ref('stg_orders')` becomes the real table name for the current environment (your dev schema or production). It also records an edge in a **DAG** (directed acyclic graph) of models. That graph is how dbt knows to build `stg_orders` before `fct_orders`, and it is the lineage graph in the generated docs."
          },
          {
            "title": "Layers: staging, intermediate, marts",
            "content": "Most dbt projects follow three layers. **Staging** models map one-to-one to source tables and only clean them. **Intermediate** models combine and reshape. **Marts** are the facts and dimensions that BI tools and analysts query.\n\nClick any model in the graph (or pick it from the list). The `+` after a name selects everything downstream, and a `+` before it selects everything upstream. Build times are illustrative."
          },
          {
            "title": "Materializations",
            "content": "| Materialization | What dbt creates | Use for |\n| :--- | :--- | :--- |\n| `view` | A view; the query runs whenever someone reads it | Staging models, light logic |\n| `table` | A table rebuilt in full on every run | Marts that are read often |\n| `incremental` | A table where each run only inserts or merges new rows | Large event and order facts |\n| `ephemeral` | Nothing; the SQL is inlined as a CTE where it's referenced | Small reusable steps |"
          },
          {
            "title": "The analytics engineering workflow",
            "content": "You develop in your own schema, open a pull request, and continuous integration builds only the models you changed plus everything downstream. Production runs the whole project on a schedule.\n\n```bash\ndbt build --select stg_orders              # build and test one model\ndbt build --select stg_orders+             # ...and everything downstream of it\ndbt build --select +fct_orders             # fct_orders and everything it depends on\ndbt build --select state:modified+ --state prod-artifacts/   # CI: only what this PR changed\ndbt source freshness                       # are the raw tables up to date?\ndbt docs generate && dbt docs serve        # browse docs and the lineage graph\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Write a staging model with `source()` and a mart with `ref()`",
          "Predict which models `stg_orders+` and `+fct_orders` select in a given DAG",
          "Choose a materialization for a model and explain the trade-off",
          "Configure an incremental model with a unique key and a lookback filter"
        ]
      },
      {
        "id": "orchestration",
        "title": "Scheduling & orchestration",
        "lead": "A pipeline is several steps that must run in order: extract three sources, build the dbt models, refresh the dashboard. An **orchestrator** such as Airflow, Dagster or Prefect runs those steps on a schedule, starts each one only when the steps it depends on have succeeded, retries failures and alerts someone when it gives up.",
        "why_it_matters": "When the 9 a.m. dashboard shows yesterday's numbers, the answer is in the orchestrator: which task failed, whether it retried, and what was skipped because of it. Reading a run, re-running a task and asking for a backfill are everyday analyst skills.",
        "key_ideas": [
          "Orchestrators run tasks by dependency, not by guessed clock times.",
          "Retries fix transient failures; persistent failures need a code or data fix.",
          "A failed task blocks its downstream tasks (`upstream_failed`), so bad data does not spread.",
          "Runs process a logical date, which makes idempotent backfills possible."
        ],
        "pitfalls": [
          "Chaining jobs by start time (\"dbt at 06:00 should be late enough\").",
          "Setting many retries with long delays, so a real failure is discovered after the deadline.",
          "Using `now()` inside tasks instead of the run's logical date, which breaks backfills.",
          "No alert on failure, so the first person to notice is the stakeholder."
        ],
        "subsections": [
          {
            "title": "From cron times to dependencies",
            "content": "The simplest schedule is a set of **cron** jobs at fixed times: extract at 05:00, dbt at 06:00, dashboard at 06:30. It works until the extract runs long one morning and dbt starts on half-loaded data. An orchestrator replaces guessed start times with explicit **dependencies**, a DAG of tasks.\n\n```python\n# Airflow 2.x style; Airflow 3 moves these imports to airflow.sdk and the standard provider\nfrom datetime import datetime, timedelta\nfrom airflow import DAG\nfrom airflow.operators.bash import BashOperator\n\nwith DAG(\n    dag_id=\"morning_analytics\",\n    schedule=\"0 5 * * *\",                  # 05:00 every day\n    start_date=datetime(2026, 1, 1),\n    catchup=False,\n    default_args={\"retries\": 2, \"retry_delay\": timedelta(minutes=10)},\n) as dag:\n    extract = [BashOperator(task_id=f\"extract_{s}\",\n                            bash_command=f\"python extract.py {s} {{{{ ds }}}}\")\n               for s in (\"orders\", \"payments\", \"crm\")]\n    dbt_build = BashOperator(task_id=\"dbt_build\", bash_command=\"dbt build --target prod\")\n    refresh = BashOperator(task_id=\"refresh_dashboard\", bash_command=\"python refresh_bi.py\")\n\n    extract >> dbt_build >> refresh          # all extracts, then dbt, then the dashboard\n```"
          },
          {
            "title": "Task states, retries and alerts",
            "content": "Every task run moves through states. A failure with retries left waits `retry_delay` and runs again, which fixes **transient** problems such as a timeout. A **persistent** problem, such as a renamed column, fails every attempt. When a task finally fails, its downstream tasks are marked `upstream_failed` and never run, which is exactly what you want: no partial data reaches the dashboard.\n\nThe run starts at 05:00 and the sales team opens the dashboard at 07:00. A payments timeout lasts the full 15-minute task, and each retry waits the retry delay first. Durations are illustrative."
          },
          {
            "title": "Backfills and idempotent tasks",
            "content": "Each run processes a **logical date** (Airflow's `{{ ds }}`), not \"whatever time it is now\". That lets you **backfill**: re-run last Tuesday after fixing a bug and get exactly Tuesday's data. It only works if each task is idempotent, as in 14.2: running it twice for the same date replaces that date's data instead of appending.\n\n| Option | What it is | Fits when |\n| :--- | :--- | :--- |\n| cron | Fixed start times on one machine | One or two independent scripts |\n| Airflow | Python DAGs of tasks, large ecosystem of operators | Many sources and teams, existing data platform |\n| Dagster | Orchestrates data assets (tables) rather than tasks | dbt-heavy projects that want lineage and asset checks |\n| Prefect | Python functions turned into flows | Python-first teams wanting light setup |\n| dbt platform jobs | Scheduled `dbt build` runs | Loading is handled by a managed EL tool |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Read a failed run and name the root task and the tasks it blocked",
          "Choose retries and a retry delay that fit a deadline",
          "Write a three-step Airflow DAG with a daily schedule and dependencies",
          "Explain what a backfill does and why it needs idempotent tasks"
        ]
      },
      {
        "id": "data-testing",
        "title": "Data quality & testing",
        "lead": "Code tests check that logic is right. **Data tests** check that the data itself is right, every time it loads: no duplicate order ids, no orders without a customer, only known status values, and a load that actually happened today. Each test is a query that looks for bad rows. Zero rows means pass.",
        "why_it_matters": "Trust in a dashboard takes months to build and one wrong number to lose. A failed test at 05:30 that you fix before anyone looks is far cheaper than a sales director spotting doubled revenue in a meeting. Tests also document what \"correct\" means for each table.",
        "key_ideas": [
          "A data test is a query for bad rows; zero rows means pass.",
          "unique, not_null, accepted_values, relationships and freshness catch most incidents.",
          "Test each layer for the problems that start there.",
          "Severity decides what a failure does: `error` blocks, `warn` alerts."
        ],
        "pitfalls": [
          "Testing only the final mart, so you learn something broke but not where.",
          "Setting everything to `warn` until the alert channel is noise nobody reads.",
          "No freshness check, so a stopped load shows stale data that passes every other test.",
          "Fixing a failing test by deleting it instead of fixing the data or the logic."
        ],
        "subsections": [
          {
            "title": "Four tests that catch most problems",
            "content": "Most real incidents are caught by a handful of generic tests. **unique** and **not_null** on primary keys catch duplicate loads and broken joins. **accepted_values** catches typos and new categories the app introduced without telling you. **freshness** catches the silent killer: a load that stopped, leaving yesterday's data on display.\n\n```yaml\n# models/staging/_stg_app.yml  (dbt 1.8+ uses data_tests; older versions use tests)\nsources:\n  - name: app\n    schema: raw\n    loaded_at_field: _loaded_at\n    freshness:\n      warn_after: {count: 12, period: hour}\n      error_after: {count: 24, period: hour}\n    tables:\n      - name: orders\n\nmodels:\n  - name: stg_orders\n    columns:\n      - name: order_id\n        data_tests: [unique, not_null]\n      - name: customer_id\n        data_tests:\n          - not_null\n          - relationships:\n              to: ref('stg_customers')\n              field: customer_id\n      - name: status\n        data_tests:\n          - accepted_values:\n              values: ['pending', 'paid', 'shipped', 'refunded']\n              config:\n                severity: warn          # alert, but don't stop the run\n```\n\nUntick a problem to \"fix\" it upstream, or change a test's severity. A failing test with severity `error` stops the build, so the dashboard keeps yesterday's good data. A failing `warn` test lets the build publish and posts an alert."
          },
          {
            "title": "Where to test, and what a failure does",
            "content": "Test at every layer, but test different things. Check **freshness** on sources before spending compute on stale data. Check keys and accepted values in **staging**, where problems are closest to their cause. Check **relationships** and business rules (row counts, revenue within a sane range) in **marts**. Choose a severity per test: `error` for anything that would make a number wrong, `warn` for things a human should look at.\n\n```sql\n-- Roughly what dbt runs for the unique test on stg_orders.order_id.\n-- The test passes when this returns zero rows.\nselect order_id, count(*) as n_records\nfrom analytics.stg_orders\nwhere order_id is not null\ngroup by order_id\nhaving count(*) > 1;\n```"
          },
          {
            "title": "Dimensions of data quality",
            "content": "| Dimension | Question | Example test |\n| :--- | :--- | :--- |\n| Completeness | Is anything missing? | `not_null`, row count vs yesterday |\n| Uniqueness | Is anything counted twice? | `unique` on the grain |\n| Validity | Are values allowed? | `accepted_values`, amount >= 0 |\n| Consistency | Do tables agree? | `relationships`, mart total equals source total |\n| Timeliness | Is it up to date? | source `freshness` |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Write unique, not_null, accepted_values and relationships tests in a dbt YAML file",
          "Configure source freshness with warn and error thresholds",
          "Write the SQL a unique test runs and explain why zero rows means pass",
          "Decide which tests should block a run and which should only warn"
        ]
      }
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
            "desc": "Lead with the core conclusion and financial impact before diving into methodology.",
            "pronunciation": "\"B-L-U-F\" (Bottom Line Up Front)",
            "plain_english": "In simple terms: Lead with the core conclusion and financial impact before diving into methodology."
          }
        ],
        "explanation": "Executive leaders make decisions on high-level recommendations first. Supporting data is structured hierarchically to back up the primary thesis.",
        "code": "# Executive Slide Structure:\n# Headline: 'Expand into Region X to capture $4.2M ARR in Q3'\n# Body: Three concise metric callout charts validating the claim",
        "spoken_reading": "Executive memo flows Bottom Line Up Front: Recommendation first, supported by Situation, Complication, and Resolution.",
        "step_by_step": [
          "Lead with the answer and recommended business decision in the first sentence (BLUF).",
          "Briefly state the agreed baseline context (Situation) and what changed or broke (Complication).",
          "Back up the recommendation with 2 to 3 scannable data proofs and next actions (Resolution)."
        ],
        "intuition": "Executive leaders make decisions on high-level recommendations first. Supporting data is structured hierarchically to back up the primary thesis."
      }
    ],
    "key_takeaways": [
      "Every chart headline should state a complete business insight, not just a description (e.g. 'Retention fell 12% in Q2 due to onboarding friction' vs 'Q2 Retention').",
      "Eliminate unnecessary metric decimal precision when presenting to C-suite stakeholders (e.g., '$14.2M' vs '$14,198,241.18')."
    ],
    "deep_dive_topics": [
      {
        "id": "framing",
        "title": "Framing the question",
        "lead": "Most requests arrive as a topic: \"can you look into churn?\" A topic has no finish line, so the analysis grows until someone loses interest. Framing turns the topic into a question with a finish line: the decision it informs, who makes it, the metric that settles it, the result that would change the choice, and the date the answer is needed by.",
        "why_it_matters": "Unframed work is the main reason good analysis goes unused. Ten minutes of framing at intake tells you which tables matter, how precise the answer must be, and when \"good enough\" arrives. It also gives you a polite way to push back on requests that no decision depends on.",
        "key_ideas": [
          "A framed question names a decision, an owner, a metric, a threshold and a deadline.",
          "Ask \"what will you do differently?\" first; every other choice follows from the decision.",
          "The metric and threshold must fit the decision, and the threshold is set before you look.",
          "A MECE hypothesis tree turns the question into a list of testable queries.",
          "Always keep a \"measurement changed\" branch in the tree."
        ],
        "pitfalls": [
          "Starting the query before anyone has named the decision, then answering the wrong question very precisely.",
          "Accepting \"understand X better\" as a goal. It has no finish line.",
          "Choosing the threshold after seeing the results, which lets everyone read the finding their own way.",
          "Building a hypothesis tree with overlapping branches, so the same query \"confirms\" two causes."
        ],
        "subsections": [
          {
            "title": "From topic to decision",
            "content": "Ask the requester one question first: *what will you do differently depending on the answer?* If nothing would change, the request is curiosity, which is fine, but it gets a smaller budget. If something would change, you now know the **decision**, and the rest follows from it.\n\nThe metric must be one that can move the decision. Total monthly churn cannot tell you whether to change the promo; churn of promo signups compared with full-price signups can. The threshold says in advance which result means \"act\", so nobody reinterprets the finding afterwards to fit what they already believed.\n\nA decision such as \"understand churn better\" scores nothing: it has no finish line. Notice that the metric and threshold only count when they match the decision you picked. A churn-risk score is a fine metric for deciding who gets a retention call and a useless one for deciding about the promo."
          },
          {
            "title": "Break the question into a hypothesis tree",
            "content": "Once the question is framed, split \"why did churn rise?\" into branches that do not overlap and together cover every explanation. Consultants call this **MECE** (mutually exclusive, collectively exhaustive). Each leaf is a hypothesis you can test with one query, so the tree doubles as your work plan.\n\nAlways include a \"measurement changed\" branch. A new tracking event, a redefined \"active customer\" or a pipeline bug can move a metric as easily as customers can."
          },
          {
            "title": "Intake questions to ask every time",
            "content": "| Ask | Why | Example answer |\n| :--- | :--- | :--- |\n| What will you do differently based on the answer? | Finds the decision | Change the promo, or not |\n| Who makes that call, and who else must agree? | Finds the owner and the stakeholders | VP of Growth; Finance signs off on discounts |\n| When is the decision made? | Sets the deadline and the precision you can afford | Planning meeting on 20 Oct |\n| What result would make you act? | Sets the threshold before you see the data | Promo churn more than 1.5\u00d7 full price |\n| What have you already tried or ruled out? | Avoids redoing work | Ops already checked delivery times |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Rewrite a vague request as a framed question with decision, owner, metric, threshold and deadline",
          "Explain why a metric can be accurate and still useless for a given decision",
          "Draw a MECE hypothesis tree for a metric change, including a measurement branch",
          "Run a five-question intake conversation with a requester"
        ]
      },
      {
        "id": "exec-summary",
        "title": "Executive summaries",
        "lead": "You did the work in order: background, data, method, findings, answer. Your reader wants it in the opposite order. An executive summary leads with the answer, follows with the two or three facts that justify it, and ends with what you need from the reader. This is called **BLUF**, bottom line up front.",
        "why_it_matters": "Senior readers skim. Many will read your first two sentences and stop, often on a phone between meetings. If the answer is in sentence six, most of them never see it, and the decision gets made without your analysis.",
        "key_ideas": [
          "BLUF: put the recommendation in the first sentence.",
          "The pyramid: one main point, a few supporting arguments, evidence underneath.",
          "Recommendation, evidence, impact, risk, ask: five sentences cover most decisions.",
          "Method goes last or in an appendix; it serves the checkers, not the deciders.",
          "Specific numbers beat adjectives: \"14% vs 6%\" instead of \"much higher\"."
        ],
        "pitfalls": [
          "Opening with \"We analysed 18 months of data using\u2026\" instead of the answer.",
          "Listing findings without saying what to do about them.",
          "Hedging every sentence until the reader cannot tell what you recommend.",
          "Forgetting the ask, so the reader agrees and nothing happens."
        ],
        "subsections": [
          {
            "title": "Flip the order: the pyramid",
            "content": "Barbara Minto's **pyramid principle** puts the single main point at the top. Under it sit a few supporting arguments, and under each argument sits its evidence. The reader can stop at any level and still leave with the right conclusion.\n\nThe chronological version feels natural to write because it mirrors your memory of the project. It makes the reader relive your three weeks before learning what you found."
          },
          {
            "title": "Five sentences that carry the decision",
            "content": "A reliable shape for a summary is five sentences: the **recommendation**, the **evidence** behind it, the expected **impact**, the main **risk**, and the **ask** (what you need, from whom, by when). Method details go last or into the appendix. A reader who wants to check your work will keep reading; a reader who only needs the answer can stop after one line.\n\nThe bars show a typical skim pattern: each extra sentence loses some readers (an illustrative curve, not a measured one). Wherever the recommendation sits, only the readers who get that far see it. Move it to the top and every reader leaves with the answer."
          },
          {
            "title": "Count the cost of burying the lead",
            "content": "Even with made-up numbers, the shape is the point. Attention drops fast after the first lines, so the expected number of readers who learn your conclusion depends mostly on where you put it.\n\n```markdown\n<!-- Five-sentence executive summary template -->\n**Recommendation:** Cap the first-box promo at 30% off and require a second box, starting with the 1 Nov campaign.\n**Why:** Promo signups churn 14% in month 2 vs 6% for full price, and promo share of signups rose from 20% to 45%.\n**Impact:** Monthly churn should fall from 7.4% to about 6.6% (range 6.4% to 6.9%).\n**Risk:** Signups may drop 10 to 15% with the smaller discount, so we propose a 4-week test first.\n**Ask:** Approve the test by 20 Oct so results arrive before the campaign.\n\n<!-- Method, data sources and caveats go below, or in the appendix -->\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Rewrite a chronological summary into BLUF order",
          "Draw the pyramid for one of your analyses: answer, arguments, evidence",
          "Write a five-sentence summary with recommendation, evidence, impact, risk and ask",
          "Explain why method details belong at the end"
        ]
      },
      {
        "id": "presenting",
        "title": "Presenting insights",
        "lead": "A slide titled \"Churn by acquisition offer\" tells the audience what the chart is about and leaves them to work out what it means. A slide titled \"Promo signups churn 2.3\u00d7 faster than full-price signups\" tells them what to see. The chart then becomes evidence for a sentence, and everyone in the room reads it the same way.",
        "why_it_matters": "In a meeting you get a few minutes and a lot of competing opinions. If each slide makes one claim in its title, the discussion stays on your conclusion instead of on what the axes mean, and people who only flip through the deck later still get the message.",
        "key_ideas": [
          "One slide, one message, stated in an action title with a number.",
          "Colour the evidence and grey out the context.",
          "Annotate the key number on the chart, using the title's words.",
          "Plan the talk backwards from the ask; keep the main deck to a few slides.",
          "An appendix lets you answer detailed questions without making everyone sit through them."
        ],
        "pitfalls": [
          "Topic titles that leave each person in the room to draw a different conclusion.",
          "Showing every chart you made because each one cost you effort.",
          "Reading the slide aloud instead of saying what it means.",
          "Running out of time before the ask, so the meeting ends without a decision."
        ],
        "subsections": [
          {
            "title": "Anatomy of a slide that lands",
            "content": "Each slide carries one message. The **action title** (also called a takeaway title or headline) states it as a full sentence with a number. The chart shows the evidence, with the series that matters in colour and everything else in grey. An annotation puts the key number where the eye lands, and a footnote gives the source and definitions so nobody has to ask.\n\nType a title and watch the checks: a verb, a number, the segment the chart is about, a comparison, and a length that fits on one or two lines. When your title names the promo segment, the chart greys out the other bars, because the title has told the audience where to look."
          },
          {
            "title": "Three slides in three minutes",
            "content": "For a decision meeting, plan the talk backwards from the ask. Twenty seconds of context, a minute on the one insight, a minute on the recommendation and its impact, and the last forty seconds on what you need and by when. Everything else goes into an appendix you open only when someone asks."
          },
          {
            "title": "Topic titles versus takeaway titles",
            "content": "| Topic title (what it is about) | Takeaway title (what it means) |\n| :--- | :--- |\n| Churn by acquisition offer | Promo signups churn 2.3\u00d7 faster than full-price signups |\n| Weekly orders, North region | North orders fell 12% the week free shipping ended |\n| Support tickets by hour | Monday 9\u201311am gets 30% of weekly tickets with 15% of staff |\n| Campaign results | Email beat paid social on cost per order, $8 vs $21 |\n\n```python\nimport matplotlib.pyplot as plt\n\noffers = [\"Full price\", \"Referral\", \"30% off\", \"60% off box 1\"]\nchurn  = [6.0, 7.1, 8.9, 14.0]                      # month-2 churn, % (example data)\ncolors = [\"#B8B0A6\"] * 3 + [\"#C2541B\"]             # grey context, one accent bar\n\nfig, ax = plt.subplots(figsize=(8, 3.6))\nax.barh(offers, churn, color=colors)\nax.set_title(\"Promo signups churn 2.3\u00d7 faster than full-price signups\",\n             loc=\"left\", fontsize=13, fontweight=\"bold\")\nax.annotate(\"14.0%: 2.3\u00d7 full price\", xy=(14.0, 3), xytext=(9.5, 2.4),\n            arrowprops={\"arrowstyle\": \"->\"}, color=\"#C2541B\")\nfor side in [\"top\", \"right\"]:\n    ax.spines[side].set_visible(False)\nax.set_xlabel(\"Month-2 churn (%)\")\nfig.text(0.01, 0.01, \"Source: subscriptions table; churn = cancelled before box 3\", fontsize=8)\nfig.tight_layout()\nfig.savefig(\"slide1.png\", dpi=200)\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Rewrite a topic title as a takeaway title with a verb, a number and a comparison",
          "Restyle a chart so only the series that supports the title is coloured",
          "Plan a three-slide, three-minute talk backwards from the ask",
          "Pass the \"titles only\" test on one of your own decks"
        ]
      },
      {
        "id": "analysis-docs",
        "title": "Writing analysis docs",
        "lead": "Slides are for the meeting; the analysis doc is for everything after it. A good doc lets three different readers get what they need: the executive reads the first paragraph, the manager reads the findings, and a peer analyst checks the method and reruns the queries. One document serves all three if you put things in the right order.",
        "why_it_matters": "Six months from now someone will ask why the promo changed. The doc is the answer. It also protects you: when your numbers are questioned, a doc with definitions, sources and queries lets anyone check them in minutes instead of reopening the whole project.",
        "key_ideas": [
          "Order the doc by reader: TL;DR and question first, findings and recommendation next, method and queries last.",
          "Limitations belong in the main body because they change how much to trust the result.",
          "Every number links to a query, a data date and a written definition.",
          "Exploratory charts are part of the work, not the doc; keep them in the appendix or drop them."
        ],
        "pitfalls": [
          "A doc that reads like a lab notebook: everything you tried, in the order you tried it.",
          "Undefined metrics, so two readers compute \"churn\" two ways and disagree.",
          "Screenshots of numbers with no query behind them.",
          "Hiding the limitations in an appendix nobody opens."
        ],
        "subsections": [
          {
            "title": "Layer the doc by reader",
            "content": "Put the **TL;DR** (too long; didn't read: a three-to-five sentence summary) and the question at the top. Findings and the recommendation follow, each finding stated as a sentence with its chart. **Limitations** stay in the main body because they change how much weight the reader should give the result. Method details, full queries and the twenty exploratory charts you made along the way go to the appendix.\n\nEach section has a place: *Top*, *Body*, *Appendix* or *Omit*. The default outline is the order the work happened in, with method first and the queries pasted into the body. Fix it so the reader reaches the answer in seconds and the main doc reads in under eight minutes, without dropping anything a reviewer needs."
          },
          {
            "title": "Make every number traceable",
            "content": "Every number in the doc should lead back to a query or notebook a peer can rerun. Link each chart to the query that produced it, state the date the data was pulled, and write the metric definition next to the first use. \"Churn\" alone is ambiguous; \"cancelled before the third box\" is not.\n\n```sql\n-- churn_by_offer.sql  (appendix A, figure 2)\n-- Question: month-2 churn by acquisition offer, signups Jan 2025 to Jun 2026\n-- Definition: churned = cancelled before the third box was shipped\n-- Data pulled: 2026-10-06 from analytics.subscriptions\nSELECT\n    acquisition_offer,\n    COUNT(*)                                             AS signups,\n    AVG(CASE WHEN boxes_shipped < 3 AND cancelled_at IS NOT NULL\n             THEN 1.0 ELSE 0.0 END)                       AS month2_churn\nFROM analytics.subscriptions\nWHERE signup_date >= DATE '2025-01-01'\n  AND signup_date <  DATE '2026-07-01'\nGROUP BY acquisition_offer\nORDER BY month2_churn DESC;\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Outline an analysis doc that serves an executive, a manager and a peer reviewer",
          "Write a query header with question, definition and data date",
          "Trace any number in your doc back to the query and data that produced it",
          "Decide which charts belong in the body and which in the appendix"
        ]
      },
      {
        "id": "stakeholders",
        "title": "Working with stakeholders",
        "lead": "A **stakeholder** is anyone who can affect your analysis or is affected by its result. The VP who asked, the CFO who signs off on discounts, and the campaign manager whose promo is about to be cut all react differently to the same finding. Knowing who they are, what they care about and when to talk to them decides whether your recommendation survives the meeting.",
        "why_it_matters": "Analyses rarely fail in the query. They fail when a senior person sees a surprising number for the first time in a group meeting and spends the hour questioning it, or when the person whose work looks bad hears it in public. Both are avoidable with a little planning.",
        "key_ideas": [
          "Map stakeholders by influence and interest; the quadrant sets how you engage.",
          "Involve the decision owner from framing onwards, not just at the readout.",
          "Pre-wire: show key people the finding one-to-one before the group meeting.",
          "Tell people whose work looks bad early and privately, and invite them into the fix.",
          "Agree who is accountable for the decision at kickoff."
        ],
        "pitfalls": [
          "Disappearing for three weeks and returning with a finished deck nobody asked to see early.",
          "Sending a high-influence, low-interest executive a 20-page doc instead of three sentences.",
          "Letting the loudest person in the meeting redefine the question halfway through.",
          "Treating disagreement as an attack. It usually points to a definition or an assumption you can check together."
        ],
        "subsections": [
          {
            "title": "Map influence against interest",
            "content": "Place each stakeholder on two axes: **influence** (how much they can change the decision) and **interest** (how much they care about the outcome). The quadrant tells you how to engage. High influence and high interest: manage closely, involve them from framing onwards. High influence, low interest: keep satisfied with short, conclusion-first updates. Low influence, high interest: keep informed. Low on both: monitor and send the final doc.\n\nAll five stakeholders start on the centre lines, which means \"not yet thought about\". Read each profile, then move the person into the quadrant that matches it. A point sitting exactly on a line counts as undecided."
          },
          {
            "title": "Pre-wire: no surprises in the meeting",
            "content": "Before the decision meeting, walk the key people through the finding one at a time. The CFO sees the impact estimate and raises her question about the revenue risk in private, so you can add the answer to the deck. The campaign manager hears that her promo is the cause from you, early, and can help design the fix. By the time the group meets, nobody hears the main number for the first time."
          },
          {
            "title": "Who does what: a RACI for the decision",
            "content": "A **RACI** chart lists who is Responsible for the work, who is Accountable for the decision (exactly one person), who is Consulted before it and who is Informed after it. Agreeing it at kickoff prevents the late \"why wasn't I asked?\" that reopens a decision.\n\n| Task | Analyst | VP of Growth | CFO | Campaign manager |\n| :--- | :--- | :--- | :--- | :--- |\n| Frame the question | R | A | I | C |\n| Run the analysis | R, A | I | I | C |\n| Decide on the promo | C | A | C | C |\n| Run the 4-week test | R (measure) | A | I | R (launch) |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Place the stakeholders of a real project on an influence and interest map",
          "Plan a cadence with kickoff, check-in, pre-wires, decision and follow-up",
          "Write a RACI with exactly one accountable person per decision",
          "Handle pushback on a number by asking for the expected value and its reasoning"
        ]
      },
      {
        "id": "recommendations",
        "title": "Making recommendations",
        "lead": "A finding says what is true. A recommendation says what to do about it, how much it should help, how sure you are, and what happens next. Analysts who stop at findings leave the hardest step to someone with less context. Analysts who recommend, with honest uncertainty, become the people decision makers call first.",
        "why_it_matters": "Decision makers rarely lack data; they lack a clear option with its trade-offs spelled out. A recommendation with an impact range, a confidence level and a dated next step can be approved in one meeting. A list of findings usually produces a request for more analysis.",
        "key_ideas": [
          "A recommendation states the action, impact range, confidence, risk, alternatives and next step.",
          "Compare options by their ranges; a range that crosses zero is a gamble.",
          "Reversible decisions can move faster; hard-to-reverse ones need more confidence or a test.",
          "Say in advance what result would change your mind.",
          "Every next step needs an owner and a date."
        ],
        "pitfalls": [
          "Presenting findings and waiting for someone else to say what they mean.",
          "A single impact number with false precision, such as \"+$38,412 a month\".",
          "Overclaiming causality from an observational pattern.",
          "Ending with \"let me know your thoughts\" instead of a specific ask."
        ],
        "subsections": [
          {
            "title": "The parts of a recommendation",
            "content": "State the action first. Give the expected impact as a **range**, not a single number, because a point estimate hides how uncertain you are. Say your confidence in plain words and what it rests on. Name the main risk and the alternatives you rejected. End with the next step, an owner and a date, plus the result that would make you change your mind."
          },
          {
            "title": "Compare options by range, not by point",
            "content": "Put every serious option on the same scale with its plausible range. An option with a higher best guess can still be the riskier choice if its range crosses zero. Removing the promo entirely might add more revenue, or it might lose some; capping it is smaller but positive across the whole range."
          },
          {
            "title": "Match the action to confidence and reversibility",
            "content": "How sure you need to be depends on how easy the decision is to undo. A reversible change with a positive expected value can roll out with a holdout group and a review date. A change that is hard to reverse, such as a price announced publicly, deserves a test first when confidence is only medium. Low confidence means gather more evidence before recommending anything.\n\nThe expected annual value is confidence \u00d7 midpoint impact \u00d7 12 months, minus the one-off cost (example figures). Watch how the verdict changes when you untick \"easy to reverse\" at the same confidence, and how a cheap option can still be a bad recommendation when its expected value is below its cost.\n\n| Confidence | Typical evidence | How to say it |\n| :--- | :--- | :--- |\n| High | Randomized test, or a large effect replicated across cohorts | \"We expect\u2026\", \"The test showed\u2026\" |\n| Medium | Strong observational pattern, plausible mechanism, no test yet | \"The evidence points to\u2026; a test would confirm it\" |\n| Low | Small sample, one cohort, or a pattern with obvious confounders | \"An early signal suggests\u2026; we need X before deciding\" |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Write a recommendation with action, impact range, confidence, risk, alternatives and next step",
          "Compare two options by their ranges and explain which is the safer bet",
          "Choose between \"do it\", \"roll out with a holdout\" and \"test first\" from confidence and reversibility",
          "Match confidence wording to the strength of your evidence"
        ]
      }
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
            "desc": "Statistical correctness, clean data, and valid assumptions.",
            "pronunciation": "\"Analysis Quality\" (rigor & accuracy)",
            "plain_english": "In simple terms: Statistical correctness, clean data, and valid assumptions."
          },
          {
            "sym": "\\text{Stakeholder Alignment}",
            "name": "Executive Buy-In",
            "type": "[0, 1]",
            "desc": "Ensuring decision-makers understand and trust the recommendation.",
            "pronunciation": "\"Stakeholder Alignment\" (decision relevance)",
            "plain_english": "In simple terms: Ensuring decision-makers understand and trust the recommendation."
          },
          {
            "sym": "\\text{Execution Velocity}",
            "name": "Operational Implementation",
            "type": "[0, 1]",
            "desc": "Speed at which business takes concrete action.",
            "pronunciation": "\"Execution Velocity\" (timely delivery)",
            "plain_english": "In simple terms: Speed at which business takes concrete action."
          }
        ],
        "explanation": "A mathematically flawless analysis delivers zero business value if stakeholders do not act on its findings. Multiplicative factors highlight that alignment is as critical as analytical rigor.",
        "code": "impact = methodology_score * alignment_score * execution_speed",
        "spoken_reading": "Business impact equals analysis quality times stakeholder alignment times execution velocity.",
        "step_by_step": [
          "Ensure technical rigor (clean grain, verified metrics, honest uncertainty bounds).",
          "Align with stakeholders early on which decision the analysis unlocks.",
          "Deliver concise, actionable output fast enough to influence the decision before the window closes."
        ],
        "intuition": "A mathematically flawless analysis delivers zero business value if stakeholders do not act on its findings. Multiplicative factors highlight that alignment is as critical as analytical rigor."
      }
    ],
    "key_takeaways": [
      "Frame every analytics request around the decision it informs: 'What decision will you make differently based on this number?'",
      "Maintain an end-to-end portfolio demonstrating causal business lift, clean code, and executive presentation decks."
    ],
    "deep_dive_topics": [
      {
        "id": "ai-assistants",
        "title": "AI assistants for analysis",
        "lead": "Modern LLMs can draft complex SQL queries, Pandas wrangling transformations, and visualization scripts in seconds. However, LLMs are statistical language models\u2014they do not run queries against your database or understand the business context unless you give it to them. The key to high-leverage AI-assisted analysis is treating the assistant as a fast junior drafter whose work you systematically verify before trusting.",
        "why_it_matters": "Never run LLM code blindly in production. Follow the four-point check:\n\n- **Grain check:** Does the output row count match your mathematical expectation, or did a join cause a fan-out?\n\n- **Invariants check:** Do the totals match known financial or transactional baselines?\n\n- **Nulls & edge cases:** How does the query handle zero denominators, missing foreign keys, or partial date ranges?\n\n- **Semantic alignment:** Does the definition in the SQL match what the business actually measures (e.g. booked vs realized revenue)?",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "Prompting for Accurate SQL & Analysis",
            "content": "To get production-grade output, provide the model with four critical inputs:\n\n- **Exact DDL & Types:** Include column names, primary/foreign keys, and data types.\n\n- **Target Dialect:** Specify Postgres, Snowflake, BigQuery, or MySQL to avoid incompatible syntax.\n\n- **Explicit Metric Logic:** Spell out business rules (e.g., \"active user = completed at least 1 session in the last rolling 28 days excluding staff emails\").\n\n- **Expected Output Grain:** State exactly what one row of output should represent (e.g., \"one row per user per month\").\n\n#### The Silent Hallucination Trap\n\nThe most dangerous errors made by AI assistants are not syntax errors\u2014which throw database exceptions\u2014but *silent semantic errors*. A query that uses `COUNT(column)` instead of `COUNT(DISTINCT column)`, or an `INNER JOIN` that quietly drops null values, will run cleanly without warnings while giving decision-makers inaccurate numbers.\n\n#### Worked Example \u00b7 A well-scoped SQL prompt & verification check\n\n```sql\n-- Prompt given to AI: \"Postgres SQL. Table: sessions(user_id INT, started_at TIMESTAMP, is_staff BOOL).\n-- Definition: active user = >=1 non-staff session in last 28 days. Output grain: 1 row per day.\"\n\nSELECT\n  DATE(started_at)        AS activity_date,\n  COUNT(DISTINCT user_id) AS active_users   -- verify: DISTINCT prevents multi-session inflation\nFROM sessions\nWHERE is_staff = FALSE\n  AND started_at >= CURRENT_DATE - INTERVAL '28 days'\nGROUP BY 1;\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "automation",
        "title": "Automating reports",
        "lead": "Every organization has manual reports: spreadsheets refreshed by hand, numbers copied into slide decks, or CSVs emailed every Monday morning. Automating these workflows returns hours to your week and removes human copy-paste errors. But automation also introduces technical debt if built without proper guardrails.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "When to Automate (The ROI Equation)",
            "content": "Before writing an automated pipeline, evaluate the time trade-off:\n\n$$\\text{Net Time Saved} = (\\text{Frequency} \\times \\text{Manual Duration}) - (\\text{Build Time} + \\text{Maintenance Over Time})$$\n\nIf a report runs once a quarter and takes 20 minutes, spending 30 hours engineering an end-to-end Airflow pipeline is a negative return. If a daily report takes 45 minutes of manual wrangling, automation pays for itself in less than two months."
          },
          {
            "title": "Engineering Resilient Pipelines",
            "content": "- **Parameterization:** Never hardcode static date strings. Pass execution dates as dynamic arguments so pipelines can backfill missed days seamlessly.\n\n- **Idempotency:** Running the script multiple times for the same day must produce the exact same outcome without duplicating rows.\n\n- **Fail Loudly:** If an upstream API returns empty data or an unexpected schema, the job should abort immediately and alert the team via Slack/email, rather than broadcasting blank reports to leadership.\n\n- **Secret Management:** Store database credentials and API keys in environment variables or cloud secrets managers, never in version-controlled scripts.\n\n#### Worked Example \u00b7 Parameterized, fail-loudly Python weekly job\n\n```python\nimport os, sys, pandas as pd\n\nrun_date = sys.argv[1]                      # e.g. \"2026-12-01\" passed by scheduler\ndb_url   = os.environ[\"ANALYTICS_DB_URL\"]   # secret from env, never hardcoded\n\ndf = pd.read_sql(f\"SELECT * FROM orders WHERE order_date = '{run_date}'\", db_url)\nassert len(df) > 0, f\"ALERT: 0 orders returned for {run_date} \u2014 aborting email!\"\n```"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "ethics-privacy",
        "title": "Ethics, privacy & bias",
        "lead": "Behind every row in an analytical warehouse is a human being. As an analyst, you have unprecedented access to user actions, location histories, purchase habits, and communications. Handling this data responsibly requires understanding privacy frameworks, anonymization limits, and algorithmic fairness.",
        "why_it_matters": "A dataset satisfies **k-anonymity** if any individual's combination of quasi-identifying attributes is identical to at least \\(k - 1\\) other individuals in the dataset. Common techniques include generalising values (replacing exact age with 10-year brackets) and suppressing rare categories.",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "PII and Quasi-Identifiers",
            "content": "Data privacy distinguishes between two classes of identifiers:\n\n- **Direct PII (Personally Identifiable Information):** Explicit identifiers like full names, government IDs, email addresses, and phone numbers.\n\n- **Quasi-Identifiers:** Demographic or behavioral fields that seem harmless in isolation\u2014such as 5-digit ZIP code, birthdate, and gender. Groundbreaking research showed that **87% of the US population can be uniquely identified** by the combination of ZIP code, gender, and date of birth alone."
          },
          {
            "title": "Preserving Privacy: k-Anonymity & Differential Privacy",
            "content": "#### k-Anonymity Principle\n\nA dataset satisfies **k-anonymity** if any individual's combination of quasi-identifying attributes is identical to at least \\(k - 1\\) other individuals in the dataset. Common techniques include generalising values (replacing exact age with 10-year brackets) and suppressing rare categories."
          },
          {
            "title": "Spotting and Mitigating Algorithmic Bias",
            "content": "Data models and analytics reflect historical human behavior. If historical decisions were biased against certain groups, an automated credit-scoring or resume-ranking model will learn and amplify those inequities. Analysts must check for *proxy discrimination* (e.g. using postal code or university as a proxy for ethnicity) and conduct disparate impact evaluations across demographic cohorts.\n\n#### Worked Example \u00b7 Applying k-anonymity (k = 3) before sharing a table\n\n| Raw (Unsafe \u2014 Unique Re-identification) | Anonymized (3-Anonymous Shareable) |\n| :--- | :--- |\n| ZIP `10027` \u00b7 Age `34` \u00b7 Salary `$142,000` | ZIP `100**` \u00b7 Age `30\u201339` \u00b7 Salary `$142,000` |\n| ZIP `10029` \u00b7 Age `37` \u00b7 Salary `$118,000` | ZIP `100**` \u00b7 Age `30\u201339` \u00b7 Salary `$118,000` |\n| ZIP `10025` \u00b7 Age `31` \u00b7 Salary `$126,000` | ZIP `100**` \u00b7 Age `30\u201339` \u00b7 Salary `$126,000` |"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "portfolio",
        "title": "Building a portfolio",
        "lead": "A strong portfolio is the fastest way to stand out to hiring managers and technical recruiters. Most generic portfolios fail because they replicate toy tutorials (like predicting Titanic survival or classifying iris flowers). A compelling portfolio showcases original curiosity, clean code, business empathy, and communicative clarity.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "The Anatomy of a Standout Project",
            "content": "- **Real Business Problem:** Frame the project around a clear decision (e.g., \"Optimizing retention for a subscription gym platform\" or \"Analyzing supply chain delivery bottlenecks\").\n\n- **Original or Scraped Data:** Work with messy, authentic data from public APIs, government portals, or web scraping rather than perfectly pre-cleaned Kaggle benchmarks.\n\n- **Reproducible Codebase:** Provide clean, commented SQL, notebooks, or dbt models with a clear setup guide.\n\n- **Insight-First README:** Hiring managers spend less than 90 seconds on a repository. Place headline insights, charts, and actionable recommendations at the very top of your README before technical implementation details.\n\n#### Proprietary Data Warning\n\nNever share proprietary schemas, business secrets, or customer data from past employers in your public portfolio. Doing so violates legal NDAs and signals poor professional ethics. Use public datasets, mock synthetic data, or anonymize details completely."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "interviews",
        "title": "Interviews & case studies",
        "lead": "Analytics interview processes typically assess three pillars: technical SQL/coding ability, analytical product intuition, and behavioral communication. Excelling requires structuring your reasoning out loud and demonstrating commercial maturity.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "The Live SQL Technical Screen",
            "content": "During technical screens, interviewers evaluate your thought process more than raw typing speed:\n\n- **Clarify Assumptions:** Ask about duplicate rows, handling NULLs, timezone conventions, and what grain is expected.\n\n- **Break Down Complex Logic:** Use Common Table Expressions (CTEs) to separate data filtering, window calculations, and final aggregations into readable steps.\n\n- **Test Your Query:** Before declaring you are finished, step through edge cases out loud (e.g. \"If a user has zero purchases, our LEFT JOIN ensures they still appear with 0 spend\")."
          },
          {
            "title": "The Metric-Drop Root Cause Framework",
            "content": "When asked: *\"DAU dropped 10% week-over-week. What do you do?\"*, follow a structured diagnostic ladder:\n\n- **Clarify & Verify:** Is the drop real or a data pipeline artifact (broken tracking tag, delayed ETL)? Was it a sudden drop on one day or a gradual decline?\n\n- **External Factors:** Were there holidays, server outages, competitor launches, or changes in tracking regulations (e.g. iOS update)?\n\n- **Internal Dimensions:** Segment the metric by platform (iOS vs Android), geography, user cohort (new vs returning), and app version to isolate the change.\n\n- **Formulate & Test Hypotheses:** Identify the root cause and propose actionable remediation steps with expected recovery timelines.\n\n#### Worked Example \u00b7 Structured answer to \"Checkout conversion fell 15% yesterday\"\n\n- **Verify Data:** Confirm order volume dropped in payment gateway Stripe too (rules out broken analytics pixel).\n\n- **Segment by Device & Version:** Conversion held steady on Desktop (3.2%) and Android (2.8%), but dropped from 2.9% to 0.4% on **iOS Safari**.\n\n- **Hypothesis & Action:** Yesterday's Apple Pay SDK deploy broke the iOS checkout button \u2014 page mobile engineering to roll back release `v4.12`."
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": []
      },
      {
        "id": "career-paths",
        "title": "Career paths",
        "lead": "Data analytics is a broad foundation that opens doors to multiple specialized disciplines. Understanding the different career paths allows you to intentionally cultivate the skills that match your natural interests and strengths.",
        "why_it_matters": "",
        "key_ideas": [],
        "pitfalls": [],
        "subsections": [
          {
            "title": "The Archetypes of Analytics",
            "content": "- **Analytics Engineer:** Bridges the gap between data engineering and business analysis. Builds robust warehouse transformations, automated testing (dbt tests), and documentation.\n\n- **Product Data Analyst:** Embedded in product teams to design experiments, optimize conversion funnels, evaluate feature retention, and steer roadmap prioritization.\n\n- **BI Architect:** Focuses on enterprise semantic layers, dashboard governance, performance optimization, and self-service analytics enablement.\n\n- **Data Scientist:** Applies statistical modeling, customer churn prediction, clustering, and recommendation engines to production data workflows.\n\n- **Staff / Lead Analyst:** Multiplies the impact of entire teams. Shapes company-wide data culture, coaches junior peers, and partners with C-suite leadership on strategic investments.\n\nPut it together\n\nProjects for this area\n\nStarter\n\n#### AI-assisted query, verified\n\nAsk an AI assistant to write three queries against a public dataset you know well. For each, write down the context you gave, the checks you ran (row counts, a hand-computed total, edge cases) and every bug you found. Publish the log as a short write-up.\n\nIntermediate\n\n#### Automate a weekly report\n\nPick a report you or a friend builds by hand. Rebuild it as a parameterized script with sanity checks that fail loudly, schedule it, and measure the hours saved against the hours spent. Remove or mask any personal data before the output leaves your machine.\n\nStretch\n\n#### A portfolio piece that gets interviews\n\nChoose a real dataset and a business question. Deliver a repository with a README that leads with the answer, reproducible SQL or notebooks, a short privacy and bias note, and a three-slide summary. Then do a mock interview where you present it in five minutes.\n\n#### You've mastered this area when you can\u2026"
          }
        ],
        "bullet_points": [],
        "code_examples": [],
        "key_takeaways": [
          "Prompt an AI assistant with schema, dialect, definitions and output shape, then verify its query before trusting it",
          "Decide whether automating a report pays back, and build it with checks that fail loudly",
          "Spot direct and quasi-identifiers in a dataset and share it with minimal personal data",
          "Show a portfolio project a hiring manager can understand in two minutes",
          "Solve a timed SQL question and structure a metric-drop case out loud",
          "Name the skills you would add for your preferred next role"
        ]
      }
    ]
  }
];
