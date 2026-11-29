/* AI Engineer Atlas — Comprehensive Chapter-wise Notes & Formulas */
window.ATLAS_NOTES = [
  {
    "id": "foundations",
    "num": 1,
    "title": "Foundations: Math, Code & Systems",
    "mental_model": "Linear algebra maps high-dimensional vectors; calculus powers backpropagation; clean software engineering makes models reproducible.",
    "formulas": [
      {
        "name": "Gradient Descent Parameter Update",
        "tex": "\\theta_{t+1} = \\theta_t - \\eta \\nabla_\\theta \\mathcal{L}(\\theta_t)",
        "characters": [
          {
            "sym": "\\theta_t",
            "name": "Model Parameters / Weights",
            "type": "\\mathbb{R}^d",
            "desc": "Vector of all trainable weights and biases at step t."
          },
          {
            "sym": "\\eta",
            "name": "Learning Rate",
            "type": "\\mathbb{R}^+",
            "desc": "Step size hyperparameter governing convergence speed."
          },
          {
            "sym": "\\nabla_\\theta \\mathcal{L}",
            "name": "Gradient Vector",
            "type": "\\mathbb{R}^d",
            "desc": "Direction of steepest ascent on the scalar loss surface."
          }
        ],
        "explanation": "Iteratively steps parameters in the direction opposite to the gradient to reach a local or global loss minimum. Learning rate schedules (cosine annealing, warmup) prevent divergence.",
        "code": "theta = theta - lr * grad"
      },
      {
        "name": "Bayes' Theorem",
        "tex": "P(A|B) = \\frac{P(B|A) P(A)}{P(B)} = \\frac{P(B|A) P(A)}{\\sum_i P(B|A_i) P(A_i)}",
        "characters": [
          {
            "sym": "P(A|B)",
            "name": "Posterior Probability",
            "type": "[0, 1]",
            "desc": "Probability of hypothesis A given observed evidence B."
          },
          {
            "sym": "P(B|A)",
            "name": "Likelihood",
            "type": "[0, 1]",
            "desc": "Probability of observing evidence B given hypothesis A is true."
          },
          {
            "sym": "P(A)",
            "name": "Prior Probability",
            "type": "[0, 1]",
            "desc": "Initial degree of belief in hypothesis A before observing evidence."
          },
          {
            "sym": "P(B)",
            "name": "Marginal Evidence",
            "type": "[0, 1]",
            "desc": "Total probability of observing evidence B across all possible states."
          }
        ],
        "explanation": "Fundamental framework for reasoning under uncertainty, Bayesian inference, and prompt perplexity evaluations.",
        "code": "posterior = (likelihood * prior) / evidence"
      }
    ],
    "key_takeaways": [
      "Matrix multiplication complexity is \\mathcal{O}(N^3) naively, \\mathcal{O}(N^{2.81}) via Strassen; GPU Tensor Cores execute fused multiply-add (FMA) in parallel.",
      "Write production Python with strict type hinting, pydantic schemas, and containerized Docker environments."
    ]
  },
  {
    "id": "data",
    "num": 2,
    "title": "Data Skills: Pipelines, Formats & Quality",
    "mental_model": "High quality data dictates model capability limits; reproducible pipelines version datasets alongside code.",
    "formulas": [
      {
        "name": "SQL Window Partition Growth Calculation",
        "tex": "\\Delta\\% = \\frac{V_t - V_{t-1}}{V_{t-1}} \\times 100\\%",
        "characters": [
          {
            "sym": "V_t",
            "name": "Current Period Value",
            "type": "\\mathbb{R}",
            "desc": "Metric value in current time partition."
          },
          {
            "sym": "V_{t-1}",
            "name": "Lagged Prior Value",
            "type": "\\mathbb{R}",
            "desc": "Value accessed via SQL LAG() function: LAG(val, 1) OVER (PARTITION BY id ORDER BY date)."
          }
        ],
        "explanation": "Window functions compute analytics over partitioned row slices without collapsing records like GROUP BY.",
        "code": "SELECT id, date, (val - LAG(val, 1) OVER (PARTITION BY id ORDER BY date)) / LAG(val, 1) OVER (PARTITION BY id ORDER BY date) * 100 AS growth_pct FROM table"
      }
    ],
    "key_takeaways": [
      "Use columnar Parquet formats with Snappy/Zstd compression instead of raw CSV/JSON to reduce disk IO and query costs by 80%.",
      "Synthetic data generation requires strict diversity filtering and deduplication to avoid mode collapse during downstream fine-tuning."
    ]
  },
  {
    "id": "classical-ml",
    "num": 3,
    "title": "Classical Machine Learning",
    "mental_model": "Linear models, trees, and ensembles establish strong empirical baselines; bias-variance decomposition guides model complexity choices.",
    "formulas": [
      {
        "name": "Ridge vs. Lasso Regularization Loss",
        "tex": "\\mathcal{L}_{\\text{Ridge}} = \\text{MSE} + \\lambda \\sum_{j=1}^p w_j^2, \\quad \\mathcal{L}_{\\text{Lasso}} = \\text{MSE} + \\lambda \\sum_{j=1}^p |w_j|",
        "characters": [
          {
            "sym": "\\text{MSE}",
            "name": "Mean Squared Error",
            "type": "\\mathbb{R}^+",
            "desc": "\\frac{1}{n} \\sum (y_i - \\hat{y}_i)^2 empirical fit."
          },
          {
            "sym": "\\lambda",
            "name": "Regularization Strength",
            "type": "\\mathbb{R}^+",
            "desc": "Hyperparameter penalizing weight magnitude."
          },
          {
            "sym": "w_j",
            "name": "Feature Weight",
            "type": "\\mathbb{R}",
            "desc": "Coefficient assigned to input feature j."
          }
        ],
        "explanation": "L1 (Lasso) produces sparse weight vectors by driving non-salient weights exactly to zero, performing automatic feature selection. L2 (Ridge) shrinks weights smoothly, handling multicollinear features.",
        "code": "loss = mse + l1_lambda * torch.sum(torch.abs(w))"
      },
      {
        "name": "Classification F1-Score Harmonic Mean",
        "tex": "F_1 = 2 \\times \\frac{\\text{Precision} \\times \\text{Recall}}{\\text{Precision} + \\text{Recall}} = \\frac{2 \\text{TP}}{2 \\text{TP} + \\text{FP} + \\text{FN}}",
        "characters": [
          {
            "sym": "\\text{TP}",
            "name": "True Positives",
            "type": "\\mathbb{N}",
            "desc": "Correct positive predictions."
          },
          {
            "sym": "\\text{FP}",
            "name": "False Positives",
            "type": "\\mathbb{N}",
            "desc": "Negative samples incorrectly predicted as positive (Type I error)."
          },
          {
            "sym": "\\text{FN}",
            "name": "False Negatives",
            "type": "\\mathbb{N}",
            "desc": "Positive samples missed by the model (Type II error)."
          }
        ],
        "explanation": "Harmonic mean penalizes extreme imbalances between precision and recall, making it the primary metric for imbalanced classification tasks.",
        "code": "f1 = 2 * (p * r) / (p + r + 1e-8)"
      }
    ],
    "key_takeaways": [
      "Always build an XGBoost/LightGBM baseline before training deep neural networks on tabular data.",
      "Cross-validation prevents data leakage across train/validation boundaries."
    ]
  },
  {
    "id": "deep-learning",
    "num": 4,
    "title": "Deep Learning: PyTorch & Optimization",
    "mental_model": "Multi-layer perceptrons compose non-linear activation functions; the chain rule backpropagates scalar loss into parameter updates.",
    "formulas": [
      {
        "name": "Backpropagation Layer-wise Chain Rule",
        "tex": "\\delta^{(l)} = \\left( (W^{(l+1)})^T \\delta^{(l+1)} \\right) \\odot \\sigma'(z^{(l)}), \\quad \\frac{\\partial \\mathcal{L}}{\\partial W^{(l)}} = \\delta^{(l)} (a^{(l-1)})^T",
        "characters": [
          {
            "sym": "\\delta^{(l)}",
            "name": "Layer Error Vector",
            "type": "\\mathbb{R}^{d_l}",
            "desc": "Gradient of scalar loss with respect to pre-activation: \\partial \\mathcal{L} / \\partial z^{(l)}."
          },
          {
            "sym": "W^{(l)}",
            "name": "Weight Matrix at Layer l",
            "type": "\\mathbb{R}^{d_l \\times d_{l-1}}",
            "desc": "Trainable connection weights."
          },
          {
            "sym": "\\sigma'",
            "name": "Activation Derivative",
            "type": "\\mathbb{R} \\to \\mathbb{R}",
            "desc": "Derivative of non-linearity (e.g., ReLU derivative is 1 if z > 0 else 0)."
          },
          {
            "sym": "\\odot",
            "name": "Hadamard Product",
            "type": "\\text{Operator}",
            "desc": "Element-wise multiplication."
          }
        ],
        "explanation": "Errors flow backward from the final loss to early layers. Vanishing or exploding gradients occur when repeated matrix multiplications shrink or amplify gradient norms.",
        "code": "delta = (W_next.T @ delta_next) * sigma_prime(z)\ngrad_W = delta @ a_prev.T"
      },
      {
        "name": "Adam Optimizer State Updates",
        "tex": "m_t = \\beta_1 m_{t-1} + (1-\\beta_1)g_t, \\quad v_t = \\beta_2 v_{t-1} + (1-\\beta_2)g_t^2; \\quad \\hat{m}_t = \\frac{m_t}{1-\\beta_1^t}, \\quad \\hat{v}_t = \\frac{v_t}{1-\\beta_2^t}; \\quad \\theta_t = \\theta_{t-1} - \\frac{\\eta}{\\sqrt{\\hat{v}_t} + \\epsilon} \\hat{m}_t",
        "characters": [
          {
            "sym": "m_t",
            "name": "First Moment Vector",
            "type": "\\mathbb{R}^d",
            "desc": "Exponentially decaying average of past gradients (momentum)."
          },
          {
            "sym": "v_t",
            "name": "Second Moment Vector",
            "type": "\\mathbb{R}^d",
            "desc": "Exponentially decaying average of past squared gradients (adaptive learning rate)."
          },
          {
            "sym": "\\beta_1, \\beta_2",
            "name": "Decay Rates",
            "type": "[0, 1]",
            "desc": "Momentum coefficients (typically \\beta_1 = 0.9, \\beta_2 = 0.999)."
          },
          {
            "sym": "\\hat{m}_t, \\hat{v}_t",
            "name": "Bias-Corrected Moments",
            "type": "\\mathbb{R}^d",
            "desc": "Corrects for initialization bias toward zero during early training steps."
          }
        ],
        "explanation": "Adam adapts individual learning rates per parameter, scaling down updates for frequently occurring features and stepping aggressively on rare gradients.",
        "code": "m = beta1 * m + (1 - beta1) * grad\nv = beta2 * v + (1 - beta2) * (grad ** 2)\ntheta -= lr * (m / (1 - beta1**t)) / (torch.sqrt(v / (1 - beta2**t)) + eps)"
      }
    ],
    "key_takeaways": [
      "Use LayerNorm or RMSNorm to stabilize hidden activation variances across deep stacks.",
      "Mixed-precision training (FP16 / BF16) with gradient scaling doubles GPU throughput and halves activation memory."
    ]
  },
  {
    "id": "transformers-llms",
    "num": 5,
    "title": "Transformers & Large Language Models",
    "mental_model": "Causal self-attention models conditional token likelihoods; pretraining, instruction tuning, and reasoning alignment produce general reasoning engines.",
    "formulas": [
      {
        "name": "Scaled Dot-Product Attention",
        "tex": "\\text{Attention}(Q, K, V) = \\text{softmax}\\left( \\frac{QK^T}{\\sqrt{d_k}} + M \\right) V",
        "characters": [
          {
            "sym": "Q",
            "name": "Query Matrix",
            "type": "\\mathbb{R}^{N \\times d_k}",
            "desc": "Token representations querying relevance across the context window."
          },
          {
            "sym": "K",
            "name": "Key Matrix",
            "type": "\\mathbb{R}^{M \\times d_k}",
            "desc": "Target representations advertising content."
          },
          {
            "sym": "V",
            "name": "Value Matrix",
            "type": "\\mathbb{R}^{M \\times d_v}",
            "desc": "Content aggregated into downstream token embeddings."
          },
          {
            "sym": "\\sqrt{d_k}",
            "name": "Scaling Factor",
            "type": "\\mathbb{R}^+",
            "desc": "Prevents large dot-product magnitudes from pushing softmax into vanishing gradient regimes."
          }
        ],
        "explanation": "Computes soft content-addressable memory lookup across sequences, enabling tokens to aggregate relevant information regardless of position.",
        "code": "attn = torch.softmax((Q @ K.T) / math.sqrt(d_k) + mask, dim=-1) @ V"
      },
      {
        "name": "Language Model Perplexity",
        "tex": "\\text{PPL} = \\exp\\left( -\\frac{1}{N} \\sum_{i=1}^N \\log P(x_i | x_{< i}) \\right) = \\exp(\\text{Cross-Entropy Loss})",
        "characters": [
          {
            "sym": "N",
            "name": "Sequence Length",
            "type": "\\mathbb{N}",
            "desc": "Total tokens evaluated in test text."
          },
          {
            "sym": "P(x_i | x_{< i})",
            "name": "Next-Token Conditional Probability",
            "type": "[0, 1]",
            "desc": "Model predicted probability of ground-truth token given prefix history."
          }
        ],
        "explanation": "Perplexity measures the effective branching factor of the model. A perplexity of 10 means the model is as uncertain as picking uniformly from 10 candidate words.",
        "code": "ppl = torch.exp(loss.mean())"
      },
      {
        "name": "Rotary Position Embedding (RoPE - Su et al.)",
        "tex": "R_{\\Theta, m}^d = \\text{diag}\\left( R_{\\theta_1, m}, R_{\\theta_2, m}, \\dots, R_{\\theta_{d/2}, m} \\right), \\quad R_{\\theta_i, m} = \\begin{pmatrix} \\cos m\\theta_i & -\\sin m\\theta_i \\\\ \\sin m\\theta_i & \\cos m\\theta_i \\end{pmatrix}",
        "characters": [
          {
            "sym": "m",
            "name": "Token Position Index",
            "type": "m \\in \\mathbb{N}",
            "desc": "Discrete temporal position of token within sequence."
          },
          {
            "sym": "\\theta_i",
            "name": "Base Frequency Scale",
            "type": "\\mathbb{R}",
            "desc": "Wavelength defined as \\theta_i = 10000^{-2(i-1)/d}."
          },
          {
            "sym": "R_{\\Theta, m}^d",
            "name": "Orthogonal Rotation Matrix",
            "type": "\\mathbb{R}^{d \\times d}",
            "desc": "Block-diagonal rotation preserving inner products: \\langle R_m q, R_n k \\rangle = g(q, k, m-n)."
          }
        ],
        "intuition": "RoPE injects relative positional distance into queries and keys via complex 2D planar rotations. The scalar product depends only on the relative offset (m - n), enabling natural generalization to longer context windows."
      }
    ],
    "key_takeaways": [
      "RoPE encodes relative distance natively in attention head coordinate spaces.",
      "Mixture of Experts (MoE) routes each token through top-k sparse sub-networks, scaling parameter capacity without scaling compute."
    ]
  },
  {
    "id": "llm-apis",
    "num": 6,
    "title": "Building with LLM APIs",
    "mental_model": "Production API usage requires deterministic schema constraints, streaming token handling, and robust retry backoff circuits.",
    "formulas": [
      {
        "name": "Exponential Backoff with Full Jitter",
        "tex": "t_{\\text{wait}} = \\text{rand}(0, \\min(t_{\\max}, t_{\\text{base}} \\times 2^{\\text{retry}}))",
        "characters": [
          {
            "sym": "t_{\\text{wait}}",
            "name": "Sleep Duration",
            "type": "\\text{Seconds}",
            "desc": "Delay interval before re-attempting failed API request."
          },
          {
            "sym": "t_{\\text{base}}",
            "name": "Base Backoff Time",
            "type": "\\text{Seconds}",
            "desc": "Initial delay factor (e.g. 1.0 second)."
          },
          {
            "sym": "t_{\\max}",
            "name": "Maximum Ceiling Delay",
            "type": "\\text{Seconds}",
            "desc": "Upper cap on backoff delay (e.g. 60 seconds)."
          },
          {
            "sym": "\\text{rand}",
            "name": "Uniform Random Function",
            "type": "[0, \\dots]",
            "desc": "Prevents the 'thundering herd' problem when thousands of concurrent clients retry simultaneously."
          }
        ],
        "explanation": "Guarantees graceful recovery from HTTP 429 rate limits and 503 provider outages by de-synchronizing retry spikes.",
        "code": "delay = random.uniform(0, min(max_delay, base * (2 ** attempt)))"
      }
    ],
    "key_takeaways": [
      "Use Pydantic schemas with constrained JSON-mode decoding to guarantee type safety in downstream backend code.",
      "Stream tokens via Server-Sent Events (SSE) to maintain low Time To First Token (TTFT) perception."
    ]
  },
  {
    "id": "rag",
    "num": 7,
    "title": "Retrieval-Augmented Generation (RAG)",
    "mental_model": "Ground model generation in authoritative external documents; hybrid retrieval and cross-encoder reranking eliminate hallucinations.",
    "formulas": [
      {
        "name": "Cosine Similarity",
        "tex": "\\text{sim}(u, v) = \\frac{u \\cdot v}{\\|u\\|_2 \\|v\\|_2} = \\frac{\\sum_{i=1}^d u_i v_i}{\\sqrt{\\sum u_i^2} \\sqrt{\\sum v_i^2}}",
        "characters": [
          {
            "sym": "u, v",
            "name": "Dense Embedding Vectors",
            "type": "\\mathbb{R}^d",
            "desc": "Normalized vector representations of user query and document chunk."
          },
          {
            "sym": "\\|u\\|_2",
            "name": "L2 Euclidean Norm",
            "type": "\\mathbb{R}^+",
            "desc": "Vector length; when embeddings are pre-normalized to unit norm, cosine similarity simplifies to pure dot product u \\cdot v."
          }
        ],
        "explanation": "Measures the cosine of the angle between two semantic vectors, invariant to text length.",
        "code": "sim = np.dot(u, v) / (np.linalg.norm(u) * np.linalg.norm(v))"
      },
      {
        "name": "Reciprocal Rank Fusion (RRF)",
        "tex": "\\text{RRF}(d) = \\sum_{m \\in \\mathcal{M}} \\frac{1}{k + r_m(d)}",
        "characters": [
          {
            "sym": "r_m(d)",
            "name": "Rank Position in Engine m",
            "type": "\\mathbb{N}",
            "desc": "Rank of document in search engine m (1-indexed)."
          },
          {
            "sym": "k",
            "name": "Damping Constant",
            "type": "\\mathbb{R}^+",
            "desc": "Regularizer (typically k=60) balancing sparse and dense rankings."
          }
        ],
        "explanation": "Fuses BM25 keyword rankings with dense vector embeddings into a single unified candidate ranking.",
        "code": "score = sum(1.0 / (60 + r) for r in ranks)"
      }
    ],
    "key_takeaways": [
      "Semantic chunking with parent-document retrieval preserves both small embedding precision and large context generation completeness.",
      "Cross-encoder rerankers (Cohere, BGE) score the full query-document cross-attention matrix to discard irrelevant retrieved chunks."
    ]
  },
  {
    "id": "agents",
    "num": 8,
    "title": "AI Agents & Autonomous Loops",
    "mental_model": "Agents observe environments, formulate action plans, and invoke tools across multi-step execution loops; MCP standardizes capabilities.",
    "formulas": [
      {
        "name": "Exponential Memory Decay Function",
        "tex": "M(t) = M_0 \\cdot e^{-\\lambda (t - t_0)}",
        "characters": [
          {
            "sym": "M(t)",
            "name": "Memory Retention Weight",
            "type": "[0, 1]",
            "desc": "Current salience or relevance of stored memory node."
          },
          {
            "sym": "M_0",
            "name": "Initial Memory Importance",
            "type": "[0, 1]",
            "desc": "Salience assigned when memory was created."
          },
          {
            "sym": "\\lambda",
            "name": "Decay Rate Coefficient",
            "type": "\\mathbb{R}^+",
            "desc": "Half-life factor modeling forgetfulness over time."
          },
          {
            "sym": "t - t_0",
            "name": "Elapsed Time / Turns",
            "type": "\\mathbb{N}",
            "desc": "Time elapsed since memory observation or last access."
          }
        ],
        "explanation": "Used in episodic memory architectures (MemGPT, Generative Agents) to score which historical interactions to include in the context window.",
        "code": "salience = initial_importance * math.exp(-decay_lambda * elapsed_turns)"
      }
    ],
    "key_takeaways": [
      "ReAct (Reason + Act) prompts guide models to decompose complex objectives into verifiable intermediate steps.",
      "Model Context Protocol (MCP) decouples LLM applications from specific tool implementations using standard JSON-RPC contracts."
    ]
  },
  {
    "id": "fine-tuning",
    "num": 9,
    "title": "Fine-Tuning & Model Adaptation",
    "mental_model": "Adapt weights when prompt engineering and RAG fail on style, latency, or niche domain tasks; LoRA parameterizes updates via low-rank decomposition.",
    "formulas": [
      {
        "name": "Low-Rank Adaptation (LoRA) Forward Pass",
        "tex": "h = W_0 x + \\Delta W x = W_0 x + \\frac{\\alpha}{r} B A x",
        "characters": [
          {
            "sym": "W_0",
            "name": "Frozen Base Weight Matrix",
            "type": "\\mathbb{R}^{d \\times k}",
            "desc": "Pre-trained model parameters held frozen during training."
          },
          {
            "sym": "B",
            "name": "Up-Projection LoRA Matrix",
            "type": "\\mathbb{R}^{d \\times r}",
            "desc": "Trainable adapter matrix initialized to zeros."
          },
          {
            "sym": "A",
            "name": "Down-Projection LoRA Matrix",
            "type": "\\mathbb{R}^{r \\times k}",
            "desc": "Trainable adapter matrix initialized with Gaussian random weights."
          },
          {
            "sym": "r",
            "name": "Adapter Rank",
            "type": "\\mathbb{N}",
            "desc": "Bottleneck dimension (typically r \\in \\{8, 16, 64\\})."
          },
          {
            "sym": "\\alpha",
            "name": "LoRA Scaling Hyperparameter",
            "type": "\\mathbb{R}^+",
            "desc": "Constant scaling factor (typically 2r) stabilizing training."
          }
        ],
        "explanation": "By constraining parameter updates \\Delta W to low rank r \\ll \\min(d, k), LoRA reduces trainable parameter counts by 99% with zero added inference latency after merging.",
        "code": "output = F.linear(x, W_0) + (alpha / r) * (x @ A.T @ B.T)"
      },
      {
        "name": "Direct Preference Optimization (DPO Loss - Rafailov et al.)",
        "tex": "\\mathcal{L}_{\\text{DPO}}(\\pi_\\theta; \\pi_{\\text{ref}}) = -\\mathbb{E}_{(x, y_w, y_l)} \\left[ \\log \\sigma \\left( \\beta \\log \\frac{\\pi_\\theta(y_w \\mid x)}{\\pi_{\\text{ref}}(y_w \\mid x)} - \\beta \\log \\frac{\\pi_\\theta(y_l \\mid x)}{\\pi_{\\text{ref}}(y_l \\mid x)} \\right) \\right]",
        "characters": [
          {
            "sym": "\\pi_\\theta",
            "name": "Parameterized Policy Model",
            "type": "\\mathcal{P}(\\mathcal{Y} \\mid \\mathcal{X})",
            "desc": "Active language model being fine-tuned on preference pairs."
          },
          {
            "sym": "\\pi_{\\text{ref}}",
            "name": "Frozen Reference Model",
            "type": "\\mathcal{P}(\\mathcal{Y} \\mid \\mathcal{X})",
            "desc": "Anchor model penalizing excessive KL drift away from original distribution."
          },
          {
            "sym": "y_w, y_l",
            "name": "Winning and Losing Trajectories",
            "type": "y \\in \\mathcal{Y}",
            "desc": "Human or AI judge preferred (win) vs dispreferred (lose) completions."
          },
          {
            "sym": "\\beta",
            "name": "Implicit Reward Regularization",
            "type": "\\mathbb{R}^+",
            "desc": "Hyperparameter controlling strength of KL divergence constraint."
          }
        ],
        "intuition": "DPO algebraically solves for the optimal policy under the Bradley-Terry preference model, entirely eliminating the need to train a separate reward model or sample trajectories during training via unstable PPO loops."
      }
    ],
    "key_takeaways": [
      "QLoRA quantizes base model weights to 4-bit NormalFloat (NF4) while maintaining 16-bit LoRA adapters in GPU memory.",
      "Use SFT to teach models output formats and tone; use preference tuning (DPO/GRPO) to align decision boundaries."
    ]
  },
  {
    "id": "evaluation",
    "num": 10,
    "title": "Evaluation, Benchmarks & Evals",
    "mental_model": "You cannot improve what you cannot measure; combine deterministic unit tests with calibrated LLM-as-a-judge rubrics.",
    "formulas": [
      {
        "name": "RAG Triad: Context Relevance & Faithfulness",
        "tex": "\\text{Faithfulness} = \\frac{|\\text{Claims in Output Grounded in Context}|}{|\\text{Total Claims Made in Output}|}",
        "characters": [
          {
            "sym": "\\text{Faithfulness}",
            "name": "Hallucination Metric",
            "type": "[0, 1]",
            "desc": "Measures whether the generation contains unsupported assertions."
          },
          {
            "sym": "\\text{Claims}",
            "name": "Atomic Statements",
            "type": "\\mathbb{N}",
            "desc": "Individual verifiable facts extracted from model response."
          }
        ],
        "explanation": "Core evaluation metric in Ragas / TruLens. Isolates whether errors arise from retrieval failures or model hallucinations.",
        "code": "faithfulness_score = grounded_claims / total_claims"
      }
    ],
    "key_takeaways": [
      "Build a golden dataset of 100-200 real edge cases before shipping prompts or models to production.",
      "Run automated eval suites in CI/CD pull request gates to catch regression drift before deployment."
    ]
  },
  {
    "id": "inference",
    "num": 11,
    "title": "Inference Engineering & Speed",
    "mental_model": "Autoregressive generation is memory-bandwidth bounded; continuous batching, prefix caching, and speculative decoding saturate GPU throughput.",
    "formulas": [
      {
        "name": "KV Cache Per-Token Memory Calculation",
        "tex": "\\text{Bytes / Token} = 2 \\times n_{\\text{layers}} \\times n_{\\text{heads\\_kv}} \\times d_{\\text{head}} \\times p",
        "characters": [
          {
            "sym": "2",
            "name": "Key and Value Factor",
            "type": "\\mathbb{N}",
            "desc": "Stores separate Key and Value representations."
          },
          {
            "sym": "n_{\\text{layers}}",
            "name": "Number of Layers",
            "type": "\\mathbb{N}",
            "desc": "Total depth of model."
          },
          {
            "sym": "n_{\\text{heads\\_kv}}",
            "name": "KV Heads",
            "type": "\\mathbb{N}",
            "desc": "Number of key/value heads (GQA reduces this)."
          },
          {
            "sym": "d_{\\text{head}}",
            "name": "Head Channel Size",
            "type": "\\mathbb{N}",
            "desc": "Dimensionality per attention head (e.g. 128)."
          },
          {
            "sym": "p",
            "name": "Precision Bytes",
            "type": "\\mathbb{N}",
            "desc": "FP16 = 2 bytes, FP8 = 1 byte."
          }
        ],
        "explanation": "Allows engineers to calculate exact GPU VRAM headroom needed for concurrency.",
        "code": "bytes_per_token = 2 * layers * kv_heads * d_head * precision"
      },
      {
        "name": "PagedAttention Block-Partitioned Query Attention (vLLM)",
        "tex": "A_{i, j} = \\frac{\\exp(q_i \\cdot K_j[\\text{block}(j)]^T / \\sqrt{d_k})}{\\sum_{l=1}^{N} \\exp(q_i \\cdot K_l[\\text{block}(l)]^T / \\sqrt{d_k})}, \\quad \\text{block}(j) = \\text{BlockTable}[\\lfloor j / B \\rfloor]",
        "characters": [
          {
            "sym": "B",
            "name": "Page Block Size",
            "type": "B \\in \\mathbb{N}",
            "desc": "Number of token key-value pairs stored in each non-contiguous physical page (e.g. 16 or 32)."
          },
          {
            "sym": "\\text{BlockTable}",
            "name": "Virtual Memory Block Table",
            "type": "\\text{Array}[\\mathbb{N}]",
            "desc": "OS-style translation mapping logical token positions to physical GPU DRAM page addresses."
          },
          {
            "sym": "K_j[\\text{block}(j)]",
            "name": "Paged Key Vector",
            "type": "\\mathbb{R}^{d_k}",
            "desc": "Key representation fetched from non-contiguous DRAM page buffer."
          }
        ],
        "intuition": "Traditional serving allocates static contiguous memory for maximum context length, wasting 60-80% of GPU VRAM due to internal/external fragmentation. PagedAttention mirrors OS virtual memory, dynamically allocating physical pages on demand to push GPU memory waste below 4%."
      }
    ],
    "key_takeaways": [
      "PagedAttention eliminates internal memory fragmentation, increasing concurrency by 2-4x.",
      "Speculative decoding uses a small draft model to generate candidate tokens in parallel verified by the large target model in a single forward pass."
    ]
  },
  {
    "id": "production",
    "num": 12,
    "title": "Production & LLMOps",
    "mental_model": "Operating production AI requires continuous observability, canary deployments, and automated fallback breakers.",
    "formulas": [
      {
        "name": "Population Stability Index (PSI) Drift Metric",
        "tex": "\\text{PSI} = \\sum_{i=1}^B \\left( \\text{Actual}_i - \\text{Expected}_i \\right) \\times \\ln\\left( \\frac{\\text{Actual}_i}{\\text{Expected}_i} \\right)",
        "characters": [
          {
            "sym": "\\text{Actual}_i",
            "name": "Production Distribution Share",
            "type": "[0, 1]",
            "desc": "Fraction of inference observations in bin i."
          },
          {
            "sym": "\\text{Expected}_i",
            "name": "Baseline Distribution Share",
            "type": "[0, 1]",
            "desc": "Fraction of baseline training/eval samples in bin i."
          },
          {
            "sym": "\\text{PSI}",
            "name": "Stability Index",
            "type": "\\mathbb{R}^+",
            "desc": "< 0.1: No change; 0.1-0.2: Moderate shift; > 0.2: Significant drift requiring retraining."
          }
        ],
        "explanation": "Standard statistical metric to detect data drift and concept drift in model inputs and predicted outputs over time.",
        "code": "psi = np.sum((act - exp) * np.log((act + 1e-5) / (exp + 1e-5)))"
      },
      {
        "name": "PagedAttention Block-Partitioned Query Attention (vLLM)",
        "tex": "A_{i, j} = \\frac{\\exp(q_i \\cdot K_j[\\text{block}(j)]^T / \\sqrt{d_k})}{\\sum_{l=1}^{N} \\exp(q_i \\cdot K_l[\\text{block}(l)]^T / \\sqrt{d_k})}, \\quad \\text{block}(j) = \\text{BlockTable}[\\lfloor j / B \\rfloor]",
        "characters": [
          {
            "sym": "B",
            "name": "Page Block Size",
            "type": "B \\in \\mathbb{N}",
            "desc": "Number of token key-value pairs stored in each non-contiguous physical page (e.g. 16 or 32)."
          },
          {
            "sym": "\\text{BlockTable}",
            "name": "Virtual Memory Block Table",
            "type": "\\text{Array}[\\mathbb{N}]",
            "desc": "OS-style translation mapping logical token positions to physical GPU DRAM page addresses."
          },
          {
            "sym": "K_j[\\text{block}(j)]",
            "name": "Paged Key Vector",
            "type": "\\mathbb{R}^{d_k}",
            "desc": "Key representation fetched from non-contiguous DRAM page buffer."
          }
        ],
        "intuition": "Traditional serving allocates static contiguous memory for maximum context length, wasting 60-80% of GPU VRAM due to internal/external fragmentation. PagedAttention mirrors OS virtual memory, dynamically allocating physical pages on demand to push GPU memory waste below 4%."
      }
    ],
    "key_takeaways": [
      "Log traces using OpenInference standards to link user sessions, prompt versions, and token usage.",
      "Use shadow deployments to evaluate new model versions against live production traffic before cutover."
    ]
  },
  {
    "id": "system-design",
    "num": 13,
    "title": "AI System Design & Architecture",
    "mental_model": "Architect around constraints: quality, latency, cost, and availability; design resilient multi-tier fallback chains.",
    "formulas": [
      {
        "name": "Effective Blended Serving Cost with Cache",
        "tex": "C_{\\text{eff}} = h \\cdot C_{\\text{cache}} + (1 - h) \\cdot C_{\\text{model}}",
        "characters": [
          {
            "sym": "h",
            "name": "Semantic Cache Hit Rate",
            "type": "[0, 1]",
            "desc": "Proportion of requests answered directly by cache."
          },
          {
            "sym": "C_{\\text{cache}}",
            "name": "Cache Lookup Cost",
            "type": "\\$/\\text{req}",
            "desc": "Redis/vector lookup cost (typically < $0.0001)."
          },
          {
            "sym": "C_{\\text{model}}",
            "name": "Model Inference Cost",
            "type": "\\$/\\text{req}",
            "desc": "Full inference cost per call."
          }
        ],
        "explanation": "Demonstrates why semantic caching provides the highest ROI optimization for high-volume conversational applications.",
        "code": "effective_cost = hit_rate * cost_cache + (1 - hit_rate) * cost_model"
      }
    ],
    "key_takeaways": [
      "Place a rate-limiting and circuit-breaking reverse proxy between frontend clients and upstream LLM providers.",
      "Use asynchronous worker queues (Celery, Temporal) for tasks requiring more than 3 seconds of execution time."
    ]
  },
  {
    "id": "safety-security",
    "num": 14,
    "title": "Safety, Security & Guardrails",
    "mental_model": "Treat all user inputs as untrusted data; enforce guardrails before and after model invocation to defend against injection and data leaks.",
    "formulas": [
      {
        "name": "Dual-Classifier Guardrail Voting Threshold",
        "tex": "\\text{Allow}(x) = \\mathbb{I}\\left( P_{\\text{tox}}(x) < \\tau_{\\text{tox}} \\land P_{\\text{inj}}(x) < \\tau_{\\text{inj}} \\right)",
        "characters": [
          {
            "sym": "P_{\\text{tox}}",
            "name": "Toxicity Score",
            "type": "[0, 1]",
            "desc": "Classifier probability of toxic/unsafe content (Llama Guard)."
          },
          {
            "sym": "P_{\\text{inj}}",
            "name": "Injection Probability",
            "type": "[0, 1]",
            "desc": "Classifier probability of jailbreak or instruction override attack."
          }
        ],
        "explanation": "Guarantees that input payloads pass both content moderation and prompt injection classifiers before entering the model execution context.",
        "code": "allow = tox_score < 0.05 and inj_score < 0.10"
      }
    ],
    "key_takeaways": [
      "Never interpolate raw user input directly into system prompts without delimiter isolation (e.g. XML tags).",
      "Anonymize Personally Identifiable Information (PII) before logging prompts or sending payloads to third-party APIs."
    ]
  },
  {
    "id": "specializations",
    "num": 15,
    "title": "Specializations: Vision, Audio & Generative Media",
    "mental_model": "Modalities share unified transformer representation spaces; patches and audio spectrograms project into token vectors.",
    "formulas": [
      {
        "name": "Vision Transformer (ViT) Patch Linear Projection",
        "tex": "z_0 = \\left[ x_{\\text{class}}; x_p^1 E; x_p^2 E; \\dots; x_p^N E \\right] + E_{\\text{pos}}, \\quad E \\in \\mathbb{R}^{(P^2 C) \\times D}",
        "characters": [
          {
            "sym": "x_p^i",
            "name": "Image Patch i",
            "type": "\\mathbb{R}^{P^2 C}",
            "desc": "Flattened 2D image patch of size P \\times P with C color channels."
          },
          {
            "sym": "E",
            "name": "Patch Embedding Projection",
            "type": "\\mathbb{R}^{(P^2 C) \\times D}",
            "desc": "Trainable linear projection mapping pixels into transformer hidden dimension D."
          },
          {
            "sym": "E_{\\text{pos}}",
            "name": "1D Learnable Position Embedding",
            "type": "\\mathbb{R}^{(N+1) \\times D}",
            "desc": "Positional representations preserving 2D spatial arrangement."
          }
        ],
        "explanation": "ViT treats an image as a sequence of 16x16 pixel words, allowing standard transformer attention to operate directly on visual data.",
        "code": "patches = img.unfold(2, P, P).unfold(3, P, P)\ntokens = linear_proj(patches.flatten(start_dim=2)) + pos_emb"
      }
    ],
    "key_takeaways": [
      "Whisper converts audio log-mel spectrograms into text via encoder-decoder sequence-to-sequence attention.",
      "Diffusion models generate images by reversing a forward Gaussian noise process via learned score matching."
    ]
  },
  {
    "id": "professional",
    "num": 16,
    "title": "Professional Skills & Career Engineering",
    "mental_model": "Great AI engineers bridge academic research and production reality; master paper reading, technical writing, and trade-off defense.",
    "formulas": [
      {
        "name": "Three-Pass Research Paper Reading Framework",
        "tex": "\\text{Depth} = \\text{Pass}_1(\\text{Title, Abstract, Figures}) \\to \\text{Pass}_2(\\text{Method, Results}) \\to \\text{Pass}_3(\\text{Re-implementation})",
        "characters": [
          {
            "sym": "\\text{Pass}_1",
            "name": "First Pass (5-10 min)",
            "type": "\\text{Survey}",
            "desc": "Understand main claim, problem category, and key diagrams."
          },
          {
            "sym": "\\text{Pass}_2",
            "name": "Second Pass (30-60 min)",
            "type": "\\text{Mechanics}",
            "desc": "Inspect mathematical formulations, assumptions, and failure modes."
          },
          {
            "sym": "\\text{Pass}_3",
            "name": "Third Pass (several hours)",
            "type": "\\text{Synthesis}",
            "desc": "Reconstruct and verify key algorithms from scratch in code."
          }
        ],
        "explanation": "Systematic method used by top research engineers to quickly extract actionable insights from ArXiv preprints without getting bogged down in notation.",
        "code": "# Pass 1: Read abstract + look at Figure 1 & Table 1\n# Pass 2: Grasp equations and baseline comparisons\n# Pass 3: Implement algorithm in PyTorch"
      }
    ],
    "key_takeaways": [
      "Write Technical RFCs (Request for Comments) with clear alternative options and trade-off matrices before starting large engineering builds.",
      "Build public proof-of-work: open-source GitHub projects, benchmarks, and technical deep-dives speak louder than credentials."
    ]
  }
];
