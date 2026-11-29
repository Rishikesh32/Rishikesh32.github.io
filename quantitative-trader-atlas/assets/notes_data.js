/* Quantitative Trader Atlas — Comprehensive Chapter-wise Notes & Formulas */
window.ATLAS_NOTES = [
  {
    "id": "math-foundations",
    "num": 1,
    "title": "Mathematical & Probabilistic Foundations",
    "mental_model": "Probability spaces formalize market uncertainty; Martingales model fair games where future conditional expectation equals current price.",
    "formulas": [
      {
        "name": "Discrete & Continuous Martingale Property",
        "tex": "\\mathbb{E}[M_{t} \\mid \\mathcal{F}_s] = M_s \\quad (\\forall s \\le t)",
        "characters": [
          {
            "sym": "M_t",
            "name": "Stochastic Process State",
            "type": "\\mathbb{R}",
            "desc": "Value of financial variable (e.g., discounted asset price) at future time t."
          },
          {
            "sym": "\\mathcal{F}_s",
            "name": "Filtration / Information History",
            "type": "\\sigma\\text{-algebra}",
            "desc": "Complete history of all observable market prices and events up to time s."
          },
          {
            "sym": "\\mathbb{E}[\\cdot \\mid \\mathcal{F}_s]",
            "name": "Conditional Expectation Operator",
            "type": "\\text{Operator}",
            "desc": "Best statistical prediction of future state given current information \\mathcal{F}_s."
          }
        ],
        "explanation": "Fundamental to arbitrage-free asset pricing. Under an equivalent martingale measure (risk-neutral pricing), discounted tradable asset prices are martingales, preventing riskless free lunches.",
        "code": "# In a Martingale, expected price tomorrow given today's info equals today's price\nassert np.isclose(expected_future_price, current_price, atol=1e-3)"
      }
    ],
    "key_takeaways": [
      "Principal Component Analysis (PCA) decomposes the cross-sectional asset covariance matrix into orthogonal factors: Market, Yield Curve Twist/Butterfly, and idiosyncratic noise.",
      "Monte Carlo variance reduction (Antithetic Variates, Control Variates) speeds up simulation convergence from \\mathcal{O}(1/\\sqrt{N}) without extra compute."
    ]
  },
  {
    "id": "stochastic-calculus",
    "num": 2,
    "title": "Stochastic Calculus & Asset Dynamics",
    "mental_model": "Assets evolve under continuous stochastic differential equations; It\u00f4's Lemma provides the chain rule for functions of random diffusion processes.",
    "formulas": [
      {
        "name": "It\u00f4's Lemma (1D SDE Chain Rule)",
        "tex": "df(S_t, t) = \\left( \\frac{\\partial f}{\\partial t} + \\mu S_t \\frac{\\partial f}{\\partial S} + \\frac{1}{2} \\sigma^2 S_t^2 \\frac{\\partial^2 f}{\\partial S^2} \\right) dt + \\sigma S_t \\frac{\\partial f}{\\partial S} dW_t",
        "characters": [
          {
            "sym": "f(S_t, t)",
            "name": "Derivative Contract Price Function",
            "type": "\\mathbb{R}",
            "desc": "Contingent claim value depending on underlying asset price S_t and time t."
          },
          {
            "sym": "\\mu",
            "name": "Asset Drift Parameter",
            "type": "\\mathbb{R}",
            "desc": "Instantaneous expected return rate."
          },
          {
            "sym": "\\sigma",
            "name": "Asset Volatility",
            "type": "\\mathbb{R}^+",
            "desc": "Standard deviation of asset returns (diffusion intensity)."
          },
          {
            "sym": "W_t",
            "name": "Standard Brownian Motion / Wiener Process",
            "type": "\\mathbb{R}",
            "desc": "Continuous Gaussian process with independent increments: dW_t \\sim \\mathcal{N}(0, dt)."
          },
          {
            "sym": "\\frac{1}{2} \\sigma^2 S_t^2 \\frac{\\partial^2 f}{\\partial S^2}",
            "name": "It\u00f4 Convexity / Gamma Correction Term",
            "type": "\\mathbb{R}",
            "desc": "Second-order term arising from non-zero quadratic variation (dW_t)^2 = dt."
          }
        ],
        "explanation": "Because Brownian motion paths are nowhere differentiable with quadratic variation (dW_t)^2 = dt, standard calculus chain rule fails. It\u00f4's lemma adds the second-order curvature term \\frac{1}{2} \\sigma^2 \\frac{\\partial^2 f}{\\partial S^2} dt, explaining option Gamma and time decay.",
        "code": "# It\u00f4 correction in log price: d(ln S) = (mu - 0.5 * sigma**2) dt + sigma dW\nlog_returns = (mu - 0.5 * sigma**2) * dt + sigma * np.sqrt(dt) * np.random.randn(N)"
      },
      {
        "name": "Ornstein-Uhlenbeck Mean-Reverting Process",
        "tex": "dX_t = \\theta (\\mu - X_t) dt + \\sigma dW_t, \\quad \\tau_{1/2} = \\frac{\\ln 2}{\\theta}",
        "characters": [
          {
            "sym": "X_t",
            "name": "Spread / Residual State",
            "type": "\\mathbb{R}",
            "desc": "Cointegrated spread value in statistical arbitrage."
          },
          {
            "sym": "\\theta",
            "name": "Speed of Mean Reversion",
            "type": "\\mathbb{R}^+",
            "desc": "Elasticity rate pulling the process back toward long-term equilibrium."
          },
          {
            "sym": "\\mu",
            "name": "Equilibrium Mean Spread",
            "type": "\\mathbb{R}",
            "desc": "Long-term anchor level of spread."
          },
          {
            "sym": "\\tau_{1/2}",
            "name": "Half-Life of Mean Reversion",
            "type": "\\text{Time}",
            "desc": "Expected time for spread to revert halfway back to equilibrium."
          }
        ],
        "explanation": "Fundamental model for pairs trading and mean-reverting statistical arbitrage. If half-life \\tau_{1/2} is too long, capital is tied up; if too short, transaction costs dominate profits.",
        "code": "half_life = np.log(2) / theta"
      }
    ],
    "key_takeaways": [
      "Geometric Brownian Motion dS_t = \\mu S_t dt + \\sigma S_t dW_t guarantees stock prices remain strictly non-negative.",
      "Feynman-Kac Theorem establishes an exact duality between solving parabolic partial differential equations (PDEs) and computing conditional expectations of SDEs."
    ]
  },
  {
    "id": "time-series-econometrics",
    "num": 3,
    "title": "Time Series Econometrics & Cointegration",
    "mental_model": "Financial price series are non-stationary; cointegration identifies stationary linear combinations of integrated processes for statistical arbitrage.",
    "formulas": [
      {
        "name": "Engle-Granger Two-Step Cointegration Test",
        "tex": "y_t = \\beta x_t + \\epsilon_t; \\quad \\Delta \\epsilon_t = \\rho \\epsilon_{t-1} + \\sum_{i=1}^p \\gamma_i \\Delta \\epsilon_{t-i} + u_t",
        "characters": [
          {
            "sym": "y_t, x_t",
            "name": "Asset Price Series",
            "type": "I(1)",
            "desc": "Non-stationary unit-root price series."
          },
          {
            "sym": "\\beta",
            "name": "Cointegrating Hedge Ratio",
            "type": "\\mathbb{R}",
            "desc": "Optimal share multiplier such that spread \\epsilon_t = y_t - \\beta x_t is stationary I(0)."
          },
          {
            "sym": "\\rho",
            "name": "ADF Test Statistic Coefficient",
            "type": "\\mathbb{R}",
            "desc": "If \\rho < 0 is statistically significant (critical value < -3.4), the residual spread is stationary."
          }
        ],
        "explanation": "Two assets can wander non-stationarily over time while their linear combination stays bound to a long-term stationary equilibrium, providing the mathematical foundation of pairs trading.",
        "code": "model = sm.OLS(y, x).fit()\nspread = y - model.params[0] * x\nadf_result = stattools.adfuller(spread)"
      },
      {
        "name": "GARCH(1,1) Conditional Volatility Model",
        "tex": "\\sigma_t^2 = \\omega + \\alpha \\epsilon_{t-1}^2 + \\beta \\sigma_{t-1}^2, \\quad \\text{Stationarity Constraint: } \\alpha + \\beta < 1",
        "characters": [
          {
            "sym": "\\sigma_t^2",
            "name": "Conditional Variance",
            "type": "\\mathbb{R}^+",
            "desc": "Model estimated volatility for time period t."
          },
          {
            "sym": "\\omega",
            "name": "Long-Term Baseline Variance Weight",
            "type": "\\mathbb{R}^+",
            "desc": "Constant baseline: V_L = \\omega / (1 - \\alpha - \\beta)."
          },
          {
            "sym": "\\alpha",
            "name": "ARCH Reaction Parameter",
            "type": "[0, 1)",
            "desc": "Sensitivity to yesterday's unexpected return shock \\epsilon_{t-1}^2."
          },
          {
            "sym": "\\beta",
            "name": "GARCH Persistence Parameter",
            "type": "[0, 1)",
            "desc": "Persistence of volatility clustering from yesterday's forecast \\sigma_{t-1}^2."
          }
        ],
        "explanation": "Captures the stylized empirical fact that volatility clusters in financial markets: large return shocks are followed by large shocks of either sign.",
        "code": "garch_var = omega + alpha * (prev_return ** 2) + beta * prev_var"
      }
    ],
    "key_takeaways": [
      "Never run linear regression directly on raw prices without checking for spurious correlation (Granger-Newbold theorem).",
      "Fractional differentiation d \\in (0.3, 0.7) achieves stationarity while preserving memory and long-term signal capacity."
    ]
  },
  {
    "id": "market-microstructure",
    "num": 4,
    "title": "Market Microstructure & Limit Order Books",
    "mental_model": "Liquidity is an endogenous balance between limit and market orders; order book imbalance forecasts high-frequency price impact.",
    "formulas": [
      {
        "name": "Order Book Imbalance (OBI)",
        "tex": "\\text{OBI}_t = \\frac{V_t^b - V_t^a}{V_t^b + V_t^a} \\in [-1, +1]",
        "characters": [
          {
            "sym": "V_t^b",
            "name": "Top-of-Book Bid Volume",
            "type": "\\mathbb{N}",
            "desc": "Total shares available at current best bid price P^b."
          },
          {
            "sym": "V_t^a",
            "name": "Top-of-Book Ask Volume",
            "type": "\\mathbb{N}",
            "desc": "Total shares available at current best ask price P^a."
          },
          {
            "sym": "\\text{OBI}",
            "name": "Normalized Imbalance Metric",
            "type": "[-1, 1]",
            "desc": "+1 indicates extreme buying pressure (heavy bid queue); -1 indicates extreme selling pressure."
          }
        ],
        "explanation": "OBI is the primary high-frequency predictor of next-tick mid-price movement. If OBI > 0.6, the probability of the mid-price ticking upward within 10-100ms is statistically dominant.",
        "code": "obi = (bid_vol - ask_vol) / (bid_vol + ask_vol)"
      },
      {
        "name": "Volume-Weighted Average Price (VWAP)",
        "tex": "\\text{VWAP} = \\frac{\\sum_{i=1}^n P_i \\cdot V_i}{\\sum_{i=1}^n V_i}",
        "characters": [
          {
            "sym": "P_i",
            "name": "Execution Price of Trade i",
            "type": "\\$",
            "desc": "Actual transaction price recorded on tape."
          },
          {
            "sym": "V_i",
            "name": "Executed Volume of Trade i",
            "type": "\\mathbb{N}",
            "desc": "Number of shares executed in trade i."
          }
        ],
        "explanation": "The institutional benchmark execution standard. Institutional trading desks aim to execute large block orders below market VWAP when buying and above VWAP when selling.",
        "code": "vwap = np.sum(prices * volumes) / np.sum(volumes)"
      }
    ],
    "key_takeaways": [
      "Kyle's Lambda \\lambda = \\text{Cov}(\\Delta P, Q) / \\text{Var}(Q) quantifies permanent price impact per unit of executed order flow.",
      "Adverse selection occurs when limit orders are picked off by informed traders right before adverse price shifts."
    ]
  },
  {
    "id": "derivatives-pricing",
    "num": 5,
    "title": "Derivatives Pricing & The Greeks",
    "mental_model": "Options are priced via dynamic delta-hedging under risk-neutral probability; the Greeks quantify portfolio sensitivities to underlying dimensions.",
    "formulas": [
      {
        "name": "Black-Scholes-Merton European Call Formula",
        "tex": "C = S_0 N(d_1) - K e^{-rT} N(d_2); \\quad d_1 = \\frac{\\ln(S_0/K) + (r + \\frac{1}{2}\\sigma^2)T}{\\sigma \\sqrt{T}}, \\quad d_2 = d_1 - \\sigma \\sqrt{T}",
        "characters": [
          {
            "sym": "S_0",
            "name": "Current Underlying Spot Price",
            "type": "\\$",
            "desc": "Market price of underlying asset."
          },
          {
            "sym": "K",
            "name": "Option Strike Price",
            "type": "\\$",
            "desc": "Contractual exercise price at expiration."
          },
          {
            "sym": "r",
            "name": "Risk-Free Interest Rate",
            "type": "\\mathbb{R}^+",
            "desc": "Continuously compounded risk-free rate."
          },
          {
            "sym": "T",
            "name": "Time to Expiration",
            "type": "\\text{Years}",
            "desc": "Remaining contractual tenure in annualized years."
          },
          {
            "sym": "\\sigma",
            "name": "Implied Volatility",
            "type": "\\mathbb{R}^+",
            "desc": "Annualized standard deviation of underlying log returns."
          },
          {
            "sym": "N(\\cdot)",
            "name": "Standard Normal CDF",
            "type": "\\mathbb{R} \\to [0, 1]",
            "desc": "Cumulative distribution function of standard Gaussian \\mathcal{N}(0, 1)."
          },
          {
            "sym": "N(d_1)",
            "name": "Option Delta",
            "type": "[0, 1]",
            "desc": "Hedge ratio \\Delta = \\partial C / \\partial S representing shares of stock needed to replicate option."
          }
        ],
        "explanation": "Calculates the fair theoretical value of a European option by replicating its payout through continuous delta-hedging in the underlying stock and cash bond.",
        "code": "d1 = (np.log(S/K) + (r + 0.5 * sigma**2) * T) / (sigma * np.sqrt(T))\nd2 = d1 - sigma * np.sqrt(T)\ncall_price = S * norm.cdf(d1) - K * np.exp(-r * T) * norm.cdf(d2)"
      },
      {
        "name": "The Fundamental Greeks",
        "tex": "\\Delta = \\frac{\\partial V}{\\partial S}, \\quad \\Gamma = \\frac{\\partial^2 V}{\\partial S^2}, \\quad \\Theta = \\frac{\\partial V}{\\partial t}, \\quad \\mathcal{V} = \\frac{\\partial V}{\\partial \\sigma}",
        "characters": [
          {
            "sym": "\\Delta",
            "name": "Delta",
            "type": "\\mathbb{R}",
            "desc": "Price sensitivity: change in option value per $1 move in underlying asset."
          },
          {
            "sym": "\\Gamma",
            "name": "Gamma",
            "type": "\\mathbb{R}",
            "desc": "Curvature: rate of change of Delta per $1 move in underlying (hedging slippage risk)."
          },
          {
            "sym": "\\Theta",
            "name": "Theta",
            "type": "\\$/\\text{day}",
            "desc": "Time decay: daily loss of option value as expiration approaches."
          },
          {
            "sym": "\\mathcal{V}",
            "name": "Vega",
            "type": "\\$/\\%\\text{vol}",
            "desc": "Volatility sensitivity: change in option value per 1% change in implied volatility."
          }
        ],
        "explanation": "Quant options desks trade volatility surfaces by neutralizing Delta (\\Delta = 0) and managing Gamma-Theta trade-offs (selling time decay while hedging large moves).",
        "code": "delta = norm.cdf(d1)\ngamma = norm.pdf(d1) / (S * sigma * np.sqrt(T))\nvega = S * norm.pdf(d1) * np.sqrt(T)"
      }
    ],
    "key_takeaways": [
      "Put-Call Parity C - P = S - K e^{-rT} guarantees that synthetic calls and puts price identically to prevent riskless conversion/reversal arbitrage.",
      "Volatility Smile and Surface reflect market pricing of tail risk and jump risk, invalidating the constant volatility assumption."
    ]
  },
  {
    "id": "alpha-research-factor-investing",
    "num": 6,
    "title": "Alpha Research & Factor Investing",
    "mental_model": "Deconstruct cross-sectional returns into systematic factor betas and idiosyncratic alpha; Information Coefficient measures predictive edge.",
    "formulas": [
      {
        "name": "Fama-French 3-Factor Asset Pricing Model",
        "tex": "R_{i, t} - R_{f, t} = \\alpha_i + \\beta_{i, M} (R_{M, t} - R_{f, t}) + \\beta_{i, \\text{SMB}} \\text{SMB}_t + \\beta_{i, \\text{HML}} \\text{HML}_t + \\epsilon_{i, t}",
        "characters": [
          {
            "sym": "R_{i, t} - R_{f, t}",
            "name": "Asset Excess Return",
            "type": "\\mathbb{R}",
            "desc": "Return of asset i above risk-free rate."
          },
          {
            "sym": "\\alpha_i",
            "name": "Jensen's Alpha",
            "type": "\\mathbb{R}",
            "desc": "True manager skill or proprietary edge unexplained by factor risk exposures."
          },
          {
            "sym": "\\text{SMB}",
            "name": "Small Minus Big Factor",
            "type": "\\mathbb{R}",
            "desc": "Size premium: excess returns of small-cap stocks over large-cap stocks."
          },
          {
            "sym": "\\text{HML}",
            "name": "High Minus Low Factor",
            "type": "\\mathbb{R}",
            "desc": "Value premium: excess returns of value stocks (high book-to-market) over growth stocks."
          }
        ],
        "explanation": "Separates lucky factor exposure from true alpha. A strategy that generates 15% returns purely by being long high-beta growth stocks has zero alpha.",
        "code": "model = sm.OLS(excess_returns, sm.add_constant(factors)).fit()\nalpha, betas = model.params[0], model.params[1:]"
      },
      {
        "name": "Fundamental Law of Active Management (Grinold)",
        "tex": "\\text{IR} \\approx \\text{IC} \\times \\sqrt{\\text{BR}}",
        "characters": [
          {
            "sym": "\\text{IR}",
            "name": "Information Ratio",
            "type": "\\mathbb{R}^+",
            "desc": "Active risk-adjusted return: \\text{IR} = \\alpha / \\omega_\\epsilon (benchmark is typically > 0.5 good, > 1.0 exceptional)."
          },
          {
            "sym": "\\text{IC}",
            "name": "Information Coefficient",
            "type": "[-1, 1]",
            "desc": "Correlation between model forecasts and realized returns: \\text{IC} = \\text{corr}(\\hat{r}, r) (typically 0.03 - 0.08 in quant funds)."
          },
          {
            "sym": "\\text{BR}",
            "name": "Breadth of Strategy",
            "type": "\\mathbb{N}",
            "desc": "Number of independent trading bets made per year across universe."
          }
        ],
        "explanation": "Shows that a quant fund with a modest predictive edge (IC = 0.05) can achieve an elite Information Ratio (IR > 2.0) by scaling bet breadth BR across thousands of stocks and frequent rebalancing.",
        "code": "ir = ic * math.sqrt(breadth)"
      }
    ],
    "key_takeaways": [
      "Rank IC (Spearman rank correlation) is preferred over Pearson correlation because it is robust against non-normal outlier returns.",
      "Quant factors decay rapidly over time; continuous factor discovery and feature turnover are required to maintain alpha."
    ]
  },
  {
    "id": "statistical-arbitrage",
    "num": 7,
    "title": "Statistical Arbitrage & Pairs Trading",
    "mental_model": "Pairs and cross-asset baskets mean-revert around dynamic equilibrium spreads; Kalman filtering adapts hedge ratios in real time.",
    "formulas": [
      {
        "name": "Normalized Spread Z-Score",
        "tex": "Z_t = \\frac{S_t - \\mu_S(t)}{\\sigma_S(t)}, \\quad S_t = \\ln(P_A(t)) - \\beta_t \\ln(P_B(t))",
        "characters": [
          {
            "sym": "S_t",
            "name": "Cointegrated Price Spread",
            "type": "\\mathbb{R}",
            "desc": "Linear combination of log asset prices."
          },
          {
            "sym": "\\beta_t",
            "name": "Dynamic Hedge Ratio",
            "type": "\\mathbb{R}",
            "desc": "Optimal hedge multiplier estimated via Kalman Filter or rolling OLS."
          },
          {
            "sym": "\\mu_S, \\sigma_S",
            "name": "Rolling Spread Mean and Volatility",
            "type": "\\mathbb{R}, \\mathbb{R}^+",
            "desc": "Moving window statistics (e.g. 20-day or 60-day window)."
          },
          {
            "sym": "Z_t",
            "name": "Standardized Signal Z-Score",
            "type": "\\mathbb{R}",
            "desc": "Trading trigger: Short spread if Z > +2.0, Long spread if Z < -2.0, Exit when Z crosses 0."
          }
        ],
        "explanation": "Normalizes stationary spread deviations into units of standard deviation, providing a systematic trigger for long-short mean-reverting positions.",
        "code": "spread = np.log(p_a) - beta * np.log(p_b)\nz_score = (spread - spread.rolling(30).mean()) / spread.rolling(30).std()"
      }
    ],
    "key_takeaways": [
      "Kalman Filter state space models update the hedge ratio \\beta_t on every tick as new prices arrive.",
      "Stat arb risk management requires strict stop-losses: cointegration relationships can break permanently due to mergers, defaults, or structural industry changes."
    ]
  },
  {
    "id": "machine-learning-finance",
    "num": 8,
    "title": "Machine Learning in Quantitative Finance",
    "mental_model": "Financial time-series possess non-stationary distributions and low signal-to-noise ratios. Standard cross-validation causes lookahead leakage; purged K-fold cross-validation, feature importance via MDA/MDI, and fractional differentiation preserve memory while achieving stationarity.",
    "formulas": [
      {
        "name": "Fractional Differentiation Operator (Hosking / Marcos L\u00f3pez de Prado)",
        "tex": "(1 - L)^d = \\sum_{k=0}^{\\infty} (-1)^k \\binom{d}{k} L^k = 1 - d L + \\frac{d(d-1)}{2!} L^2 - \\frac{d(d-1)(d-2)}{3!} L^3 + \\dots",
        "characters": [
          {
            "sym": "d",
            "name": "Fractional Order of Differentiation",
            "type": "\\mathbb{R} \\in [0, 1]",
            "desc": "Real-valued power that achieves ADF stationarity while retaining maximum long-range price memory."
          },
          {
            "sym": "L",
            "name": "Lag / Backshift Operator",
            "type": "Operator",
            "desc": "Time-lag operator where L^k X_t = X_{t-k}."
          },
          {
            "sym": "w_k",
            "name": "Binomial Convolution Weight",
            "type": "\\mathbb{R}",
            "desc": "Memory weight sequence w_k = -w_{k-1} \\frac{d - k + 1}{k} decaying asymptotically toward 0."
          }
        ],
        "intuition": "Integer differencing (d=1) produces returns but eliminates all price level memory, destroying multi-week regime predictability. Fractional differencing finds the minimum d* where the series passes an ADF unit-root stationarity test while preserving >80% correlation with original prices."
      },
      {
        "name": "Purged and Embargoed Cross-Validation Span",
        "tex": "\\text{Train}_k = \\{t \\mid t < \\min(T_{j, \\text{start}}) - h \\} \\cup \\{t \\mid t > \\max(T_{j, \\text{end}}) + h_e \\}",
        "characters": [
          {
            "sym": "T_{j, \\text{start}}, T_{j, \\text{end}}",
            "name": "Test Fold Event Horizon",
            "type": "[t_0, t_1]",
            "desc": "Timestamp interval across which test labels are computed via the triple-barrier method."
          },
          {
            "sym": "h",
            "name": "Purge Window",
            "type": "\\tau > 0",
            "desc": "Buffer time removed before test fold to eliminate overlapping label serial correlation."
          },
          {
            "sym": "h_e",
            "name": "Embargo Window",
            "type": "\\tau_e > 0",
            "desc": "Buffer period removed after test fold to neutralize auto-regressive feature leakage."
          }
        ],
        "intuition": "Standard scikit-learn K-fold fails catastrophically on financial data because labels spanning multiple bars share information across test and training sets. Purging deletes training bars whose label windows overlap test samples; embargoing drops training bars immediately following test samples."
      }
    ]
  },
  {
    "id": "portfolio-optimization",
    "num": 9,
    "title": "Portfolio Optimization & Risk Allocation",
    "mental_model": "Markowitz mean-variance optimization constructs efficient frontiers; risk parity equalizes risk contributions across asset classes.",
    "formulas": [
      {
        "name": "Markowitz Mean-Variance Portfolio Optimization",
        "tex": "\\min_w \\frac{1}{2} w^T \\Sigma w - \\lambda w^T \\mu \\quad \\text{s.t.} \\quad \\mathbf{1}^T w = 1, \\quad w \\ge 0",
        "characters": [
          {
            "sym": "w",
            "name": "Portfolio Asset Weight Vector",
            "type": "\\mathbb{R}^N",
            "desc": "Fraction of capital allocated to each of N assets."
          },
          {
            "sym": "\\Sigma",
            "name": "Asset Covariance Matrix",
            "type": "\\mathbb{R}^{N \\times N}",
            "desc": "Pairwise covariance \\text{Cov}(R_i, R_j) capturing asset risk and diversification interactions."
          },
          {
            "sym": "\\mu",
            "name": "Expected Asset Return Vector",
            "type": "\\mathbb{R}^N",
            "desc": "Forecasted alpha or expected return per asset."
          },
          {
            "sym": "\\lambda",
            "name": "Risk Aversion Parameter",
            "type": "\\mathbb{R}^+",
            "desc": "Investor trade-off coefficient balancing return against volatility."
          }
        ],
        "explanation": "Calculates weights along the efficient frontier that maximize return for a target volatility. Unconstrained sample covariance optimization is prone to extreme, unstable weights ('error maximization'); Ledoit-Wolf shrinkage matrix estimation stabilizes results.",
        "code": "def portfolio_vol(w, Sigma): return np.sqrt(w.T @ Sigma @ w)"
      },
      {
        "name": "Sharpe Ratio",
        "tex": "\\text{SR} = \\frac{\\mathbb{E}[R_p - R_f]}{\\sigma_p} = \\frac{\\mu_p - R_f}{\\sqrt{w^T \\Sigma w}}",
        "characters": [
          {
            "sym": "\\mu_p",
            "name": "Annualized Expected Portfolio Return",
            "type": "\\mathbb{R}",
            "desc": "Total return of the strategy."
          },
          {
            "sym": "R_f",
            "name": "Risk-Free Benchmark Return",
            "type": "\\mathbb{R}",
            "desc": "Yield on cash / short-term US Treasury bills."
          },
          {
            "sym": "\\sigma_p",
            "name": "Annualized Portfolio Volatility",
            "type": "\\mathbb{R}^+",
            "desc": "Standard deviation of portfolio returns."
          }
        ],
        "explanation": "The benchmark risk-adjusted performance metric in finance. Annualized Sharpe > 1.5 indicates a robust quantitative strategy.",
        "code": "sharpe = np.sqrt(252) * (daily_returns.mean() - rf_daily) / daily_returns.std()"
      }
    ],
    "key_takeaways": [
      "Risk Parity allocates weights inversely proportional to volatility so that each asset contributes equally to total portfolio risk.",
      "Black-Litterman model blends CAPM market equilibrium priors with subjective quant alpha views, eliminating wild corner allocations."
    ]
  },
  {
    "id": "risk-management",
    "num": 10,
    "title": "Risk Management & Capital Allocation",
    "mental_model": "Quantify tail losses using Value at Risk (VaR) and Expected Shortfall; optimize bet sizing via the Kelly Criterion.",
    "formulas": [
      {
        "name": "Value at Risk (VaR) and Expected Shortfall (CVaR)",
        "tex": "\\text{VaR}_\\alpha = -\\inf \\{ x : P(L > x) \\le 1 - \\alpha \\}, \\quad \\text{ES}_\\alpha = \\mathbb{E}[L \\mid L \\ge \\text{VaR}_\\alpha]",
        "characters": [
          {
            "sym": "\\alpha",
            "name": "Confidence Level",
            "type": "[0, 1]",
            "desc": "Probability threshold (typically 95% or 99%)."
          },
          {
            "sym": "L",
            "name": "Portfolio Loss Random Variable",
            "type": "\\mathbb{R}",
            "desc": "Dollar or percentage loss over horizon \\Delta t."
          },
          {
            "sym": "\\text{VaR}_\\alpha",
            "name": "Value at Risk",
            "type": "\\$",
            "desc": "Maximum loss expected at confidence level \\alpha (e.g. 1-day 99% VaR = $1.2M)."
          },
          {
            "sym": "\\text{ES}_\\alpha",
            "name": "Expected Shortfall / Conditional VaR",
            "type": "\\$",
            "desc": "Average loss expected when catastrophic tail loss exceeds VaR."
          }
        ],
        "explanation": "Expected Shortfall (CVaR) is a coherent risk measure that satisfies sub-additivity: \\text{ES}(A + B) \\le \\text{ES}(A) + \\text{ES}(B), properly penalizing fat-tailed tail risk.",
        "code": "var_99 = np.percentile(losses, 99)\ncvar_99 = losses[losses >= var_99].mean()"
      },
      {
        "name": "Kelly Criterion Optimal Leverage",
        "tex": "f^* = \\frac{p \\cdot b - q}{b} = \\frac{p(b + 1) - 1}{b}",
        "characters": [
          {
            "sym": "f^*",
            "name": "Optimal Capital Fraction to Bet",
            "type": "[0, 1]",
            "desc": "Fraction of fund equity allocated to the trade."
          },
          {
            "sym": "p",
            "name": "Win Probability",
            "type": "[0, 1]",
            "desc": "Probability of positive trade outcome."
          },
          {
            "sym": "q",
            "name": "Loss Probability",
            "type": "[0, 1]",
            "desc": "Probability of losing: q = 1 - p."
          },
          {
            "sym": "b",
            "name": "Odds Ratio / Win-Loss Payout",
            "type": "\\mathbb{R}^+",
            "desc": "Ratio of average win size to average loss size: b = \\text{Win} / \\text{Loss}."
          }
        ],
        "explanation": "Maximizes long-term geometric compound wealth growth. Full Kelly is notoriously volatile; professional quant desks trade 'Half-Kelly' (0.5 f^*) to protect against model parameter estimation error.",
        "code": "f_kelly = (p * b - (1 - p)) / b\nf_safe = 0.5 * f_kelly # Half Kelly"
      }
    ],
    "key_takeaways": [
      "Maximum Drawdown (MDD) is the primary constraint of real-world fund survival; leverage must be reduced dynamically as drawdown increases.",
      "Historical stress-testing evaluates portfolio survival against historical shocks: 1987 Black Monday, 2008 Lehman collapse, 2020 Covid liquidity freeze."
    ]
  },
  {
    "id": "backtesting-simulation",
    "num": 11,
    "title": "Backtesting Architecture & Simulation",
    "mental_model": "Simulate historical trading without lookahead bias, survivorship bias, or unrealistically optimistic slippage assumptions.",
    "formulas": [
      {
        "name": "Deflated Sharpe Ratio (DSR - Bailey & de Prado)",
        "tex": "\\text{DSR} = \\Phi\\left( \\frac{(\\text{SR} - \\text{SR}_0) \\sqrt{T-1}}{\\sqrt{1 - \\gamma_3 \\text{SR} + \\frac{\\gamma_4 - 1}{4}\\text{SR}^2}} \\right)",
        "characters": [
          {
            "sym": "\\text{SR}",
            "name": "Observed Backtest Sharpe Ratio",
            "type": "\\mathbb{R}",
            "desc": "Best Sharpe ratio found across parameter trials."
          },
          {
            "sym": "\\text{SR}_0",
            "name": "Expected Maximum Sharpe under Null",
            "type": "\\mathbb{R}",
            "desc": "Sharpe expected purely by chance after N independent parameter searches: \\text{SR}_0 \\approx \\sqrt{2 \\ln N}."
          },
          {
            "sym": "\\gamma_3, \\gamma_4",
            "name": "Skewness and Kurtosis",
            "type": "\\mathbb{R}",
            "desc": "Higher moments of return distribution capturing non-normality."
          },
          {
            "sym": "T",
            "name": "Sample Observation Length",
            "type": "\\mathbb{N}",
            "desc": "Number of periods in backtest."
          }
        ],
        "explanation": "Adjusts for multiple testing / data snooping. If you test 1,000 backtests, one will achieve a Sharpe of 2.0 purely by random luck. DSR calculates the probability that the strategy is genuinely non-random.",
        "code": "# Bailey & Lopez de Prado Deflated Sharpe Ratio calculation\nz_stat = (sr - expected_max_sr) * np.sqrt(T - 1) / denom\ndsr = norm.cdf(z_stat)"
      }
    ],
    "key_takeaways": [
      "Survivorship bias inflates returns by 2-5% annually if delisted and bankrupt companies are omitted from historical price universes.",
      "Event-driven backtesting simulates discrete order book fills, exchange queue latency, and non-instantaneous market impact."
    ]
  },
  {
    "id": "high-frequency-trading",
    "num": 12,
    "title": "High-Frequency Trading & Market Making",
    "mental_model": "Market makers provide liquidity by quoting symmetric bid/ask spreads; optimal reservation prices manage inventory risk.",
    "formulas": [
      {
        "name": "Avellaneda-Stoikov Optimal Market Making Reservation Price",
        "tex": "r(s, q, t) = s - q \\gamma \\sigma^2 (T - t), \\quad \\delta^a + \\delta^b = \\gamma \\sigma^2 (T - t) + \\frac{2}{\\gamma} \\ln\\left(1 + \\frac{\\gamma}{\\kappa}\\right)",
        "characters": [
          {
            "sym": "r",
            "name": "Reservation / Indifference Price",
            "type": "\\$",
            "desc": "Personal valuation of asset adjusted for current inventory risk."
          },
          {
            "sym": "s",
            "name": "Current Market Mid-Price",
            "type": "\\$",
            "desc": "Unbiased mid-point price (P^a + P^b)/2."
          },
          {
            "sym": "q",
            "name": "Current Net Inventory",
            "type": "\\mathbb{Z}",
            "desc": "Number of shares currently held (q > 0: long inventory, q < 0: short inventory)."
          },
          {
            "sym": "\\gamma",
            "name": "Inventory Risk Aversion Parameter",
            "type": "\\mathbb{R}^+",
            "desc": "Disutility cost of holding inventory risk over time."
          },
          {
            "sym": "\\sigma",
            "name": "Asset Volatility",
            "type": "\\mathbb{R}^+",
            "desc": "Diffusion volatility of underlying price."
          },
          {
            "sym": "T - t",
            "name": "Time Remaining in Trading Day",
            "type": "\\text{Time}",
            "desc": "Horizon until market close."
          },
          {
            "sym": "\\delta^a, \\delta^b",
            "name": "Optimal Ask and Bid Spread Offsets",
            "type": "\\$",
            "desc": "Distance from reservation price at which to place limit orders."
          }
        ],
        "explanation": "If a market maker accumulates long inventory (q > 0), the reservation price drops below mid-price: they lower their bid to discourage buys and lower their ask to aggressively dump inventory.",
        "code": "reservation_price = mid_price - inventory * gamma * (vol ** 2) * time_left"
      }
    ],
    "key_takeaways": [
      "Co-location within the exchange data center (e.g. Mahwah for NYSE, Secaucus for BATS) cuts latency to sub-microsecond regimes.",
      "Queue priority models estimate fill probabilities based on limit order position ahead in the book."
    ]
  },
  {
    "id": "crypto-defi-quant",
    "num": 13,
    "title": "Crypto & DeFi Quantitative Trading",
    "mental_model": "Automated Market Makers (AMMs) enforce constant product bonding curves; on-chain arbitrage exploits funding rates and mempool MEV.",
    "formulas": [
      {
        "name": "Uniswap Constant Product AMM Invariant & Impermanent Loss",
        "tex": "x \\cdot y = k, \\quad \\text{IL}(k_{\\text{ratio}}) = \\frac{2 \\sqrt{k_{\\text{ratio}}}}{1 + k_{\\text{ratio}}} - 1",
        "characters": [
          {
            "sym": "x, y",
            "name": "Token Pool Reserves",
            "type": "\\mathbb{R}^+",
            "desc": "Quantity of token X and token Y locked in liquidity pool smart contract."
          },
          {
            "sym": "k",
            "name": "Constant Invariant",
            "type": "\\mathbb{R}^+",
            "desc": "Product invariant conserved across swap executions."
          },
          {
            "sym": "k_{\\text{ratio}}",
            "name": "Relative Price Ratio",
            "type": "\\mathbb{R}^+",
            "desc": "Price divergence: P_{\\text{new}} / P_{\\text{initial}}."
          },
          {
            "sym": "\\text{IL}",
            "name": "Impermanent Loss",
            "type": "\\le 0",
            "desc": "Opportunity loss incurred by LP compared to simply holding tokens in wallet."
          }
        ],
        "explanation": "As the price of token X increases externally, arbitrageurs drain token X from the pool until the pool price matches external markets, creating impermanent loss for liquidity providers.",
        "code": "il = (2 * np.sqrt(price_ratio)) / (1 + price_ratio) - 1.0"
      }
    ],
    "key_takeaways": [
      "Cash-and-carry funding rate arbitrage captures annualized 10-30% yields by holding spot and shorting perpetual futures when funding is positive.",
      "Maximal Extractable Value (MEV) searchers front-run and sandwich transactions via private builder relays (Flashbots)."
    ]
  },
  {
    "id": "execution-algorithms",
    "num": 14,
    "title": "Execution Algorithms & Slippage Control",
    "mental_model": "Optimal execution schedules balance temporary market impact against timing risk and price volatility.",
    "formulas": [
      {
        "name": "Almgren-Chriss Optimal Execution Trajectory",
        "tex": "x_j = \\frac{\\sinh(\\kappa (T - t_j))}{\\sinh(\\kappa T)} X, \\quad \\kappa \\approx \\sqrt{\\frac{\\lambda \\sigma^2}{\\eta}}",
        "characters": [
          {
            "sym": "X",
            "name": "Total Block Order Size",
            "type": "\\mathbb{N}",
            "desc": "Total shares to liquidate by deadline T."
          },
          {
            "sym": "x_j",
            "name": "Remaining Inventory at Step j",
            "type": "\\mathbb{N}",
            "desc": "Planned liquidation curve over time."
          },
          {
            "sym": "\\lambda",
            "name": "Risk Aversion Penalty",
            "type": "\\mathbb{R}^+",
            "desc": "Urgency: high \\lambda penalizes holding inventory volatility risk."
          },
          {
            "sym": "\\sigma",
            "name": "Asset Price Volatility",
            "type": "\\mathbb{R}^+",
            "desc": "Market price volatility over execution horizon."
          },
          {
            "sym": "\\eta",
            "name": "Temporary Market Impact Parameter",
            "type": "\\mathbb{R}^+",
            "desc": "Cost coefficient penalizing high trading speed: \\text{Cost} \\propto \\eta v^2."
          }
        ],
        "explanation": "Calculates the mathematically optimal trading rate trading off market impact (which favors trading slowly) against timing volatility risk (which favors trading immediately).",
        "code": "kappa = np.sqrt(risk_aversion * (vol**2) / temp_impact)\nremaining_shares = (np.sinh(kappa * (T - t)) / np.sinh(kappa * T)) * total_shares"
      }
    ],
    "key_takeaways": [
      "Implementation Shortfall = (Average Executed Price - Benchmark Arrival Price) \\times Volume.",
      "TWAP (Time-Weighted Average Price) slices orders evenly across time; VWAP slices orders in proportion to historical volume curves."
    ]
  },
  {
    "id": "quant-tech-stack",
    "num": 15,
    "title": "Quantitative Tech Stack & Infrastructure",
    "mental_model": "Low latency infrastructure executes in C++; cache line alignment and lock-free ring buffers eliminate jitter.",
    "formulas": [
      {
        "name": "CPU Cache Line Alignment & False Sharing Prevention",
        "tex": "\\text{Offset} = \\text{Address} \\pmod{64} = 0 \\quad \\Longleftrightarrow \\quad \\text{alignas}(64) \\text{ struct QueueNode}",
        "characters": [
          {
            "sym": "64",
            "name": "x86 Cache Line Size",
            "type": "\\text{Bytes}",
            "desc": "Standard memory transfer chunk moved into L1/L2/L3 cache hierarchies."
          }
        ],
        "explanation": "When two threads update independent variables sharing the same 64-byte cache line, the CPU hardware coherence protocol invalidates both caches ('false sharing'), increasing latency by 100x.",
        "code": "struct alignas(64) OrderBookEntry {\n    uint64_t order_id;\n    uint32_t price;\n    uint32_t qty;\n};"
      }
    ],
    "key_takeaways": [
      "Lock-free single-producer single-consumer (SPSC) ring buffers pass tick messages without blocking OS mutexes.",
      "Kernel bypass networking (Solarflare OpenOnload, DPDK) reads Ethernet packets directly into user space memory, bypassing Linux network stack overhead."
    ]
  },
  {
    "id": "career-interview-prep",
    "num": 16,
    "title": "Career & Quant Interview Drills",
    "mental_model": "Quant interviewers test conditional probability, martingale stopping theorems, mental math shortcuts, and option replication.",
    "formulas": [
      {
        "name": "Expected Value & Linearity of Expectation",
        "tex": "\\mathbb{E}[X + Y] = \\mathbb{E}[X] + \\mathbb{E}[Y], \\quad \\mathbb{E}[X] = \\sum_{x} x \\cdot P(X = x)",
        "characters": [
          {
            "sym": "\\mathbb{E}[\\cdot]",
            "name": "Expectation Operator",
            "type": "\\mathbb{R}",
            "desc": "Probability-weighted mean outcome."
          },
          {
            "sym": "X, Y",
            "name": "Random Variables",
            "type": "\\mathbb{R}",
            "desc": "Linearity holds regardless of whether X and Y are independent."
          }
        ],
        "explanation": "Core mental tool in market-making dice and card brainteasers. Allows decomposing complex probabilistic games into simple additive components.",
        "code": "ev = sum(outcome * prob for outcome, prob in outcomes)"
      }
    ],
    "key_takeaways": [
      "Wald's Identity and the Optional Stopping Theorem calculate expected steps in random walk absorbing boundary problems.",
      "Market-making interview questions test quick spread quoting: 'Market on the sum of two dice? (Bid 6.5, Ask 7.5)'."
    ]
  },
  {
    "id": "llms-alternative-data",
    "num": 17,
    "title": "LLMs & Alternative Data in Alpha",
    "mental_model": "Natural language earnings calls, regulatory filings, and satellite imagery provide unstructured alpha signals before market consensus.",
    "formulas": [
      {
        "name": "Standardized Unexpected Earnings (SUE) Sentiment Alpha",
        "tex": "\\text{SUE}_i = \\frac{\\text{Actual EPS}_i - \\mathbb{E}[\\text{EPS}_i]}{\\sigma_{\\text{Forecasts}}}, \\quad \\text{Signal}_i = \\alpha_1 \\text{SUE}_i + \\alpha_2 \\text{NLP\\_Score}_i",
        "characters": [
          {
            "sym": "\\text{SUE}",
            "name": "Standardized Unexpected Earnings",
            "type": "\\mathbb{R}",
            "desc": "Earnings surprise normalized by analyst dispersion."
          },
          {
            "sym": "\\text{NLP\\_Score}",
            "name": "Earnings Transcript Sentiment Score",
            "type": "[-1, 1]",
            "desc": "LLM extracted tone and evasiveness metric."
          }
        ],
        "explanation": "Combines hard numerical earnings surprises with soft linguistic tone extracted by fine-tuned financial LLMs to exploit post-earnings announcement drift (PEAD).",
        "code": "alpha_signal = w1 * sue_score + w2 * llm_sentiment"
      }
    ],
    "key_takeaways": [
      "Evasive language and linguistic obfuscation in CEO Q&A transcripts strongly correlate with subsequent quarterly underperformance.",
      "Alternative data requires rigorous point-in-time alignment to prevent lookahead bias from revisions."
    ]
  },
  {
    "id": "autonomous-agents-copilots",
    "num": 18,
    "title": "Autonomous Quant Agents & Copilots",
    "mental_model": "Multi-agent systems automate end-to-end alpha discovery, hypothesis formulation, backtest sanity verification, and portfolio stress testing.",
    "formulas": [
      {
        "name": "Automated Agentic Risk Veto Boundary",
        "tex": "\\text{Execute Trade} = \\begin{cases} 1 & \\text{if } \\text{Agent}_{\\text{Alpha}}(s) = \\text{BUY} \\land \\text{VaR}(s) < \\text{Limit} \\land \\text{Liquidity} > L_{\\min} \\\\ 0 & \\text{otherwise (Vetoed)} \\end{cases}",
        "characters": [
          {
            "sym": "\\text{Agent}_{\\text{Alpha}}",
            "name": "Autonomous Alpha Agent",
            "type": "\\text{Signal}",
            "desc": "LLM/ML model proposing dynamic trade position."
          },
          {
            "sym": "\\text{Limit}",
            "name": "Hard Deterministic Risk Bound",
            "type": "\\$",
            "desc": "Firm-wide risk parameter enforced independently by code."
          }
        ],
        "explanation": "Autonomous trading agents must be sandboxed by deterministic, un-bypassable risk management circuits that prevent rogue trades or catastrophic hallucinated orders.",
        "code": "if alpha_agent.propose() == 'BUY' and check_risk_limits(trade):\n    execute(trade)\nelse:\n    reject_and_log()"
      }
    ],
    "key_takeaways": [
      "Use specialist subagents: one generates novel alpha hypotheses, a second writes backtests, and a third plays devil's advocate to find data leaks.",
      "Always enforce strict human escalation gates for structural parameter shifts."
    ]
  }
];
