/* AI Architect Atlas — Comprehensive Chapter-wise Notes & Formulas */
window.ATLAS_NOTES = [
  {
    "id": "math-foundations",
    "num": 1,
    "title": "Mathematical Foundations & PyTorch Internals",
    "mental_model": "Linear algebra factorizations govern representation geometry; autograd translates vector-Jacobian products (VJPs) into memory-bounded reverse graph sweeps.",
    "formulas": [
      {
        "name": "Singular Value Decomposition (SVD)",
        "tex": "A = U \\Sigma V^T = \\sum_{i=1}^{r} \\sigma_i u_i v_i^T",
        "characters": [
          {
            "sym": "A",
            "name": "Data or Weight Matrix",
            "type": "\\mathbb{R}^{m \\times n}",
            "desc": "Arbitrary rank-r linear operator or neural network projection tensor."
          },
          {
            "sym": "U",
            "name": "Left Singular Vectors",
            "type": "\\mathbb{R}^{m \\times m}",
            "desc": "Orthonormal basis representing eigenvectors of AA^T (output feature directions)."
          },
          {
            "sym": "\\Sigma",
            "name": "Singular Value Matrix",
            "type": "\\mathbb{R}^{m \\times n}",
            "desc": "Non-negative singular values \\sigma_1 \\ge \\dots \\ge \\sigma_r \\ge 0 on the diagonal."
          },
          {
            "sym": "V^T",
            "name": "Right Singular Vectors",
            "type": "\\mathbb{R}^{n \\times n}",
            "desc": "Orthonormal basis representing eigenvectors of A^T A (input feature directions)."
          }
        ],
        "explanation": "SVD decomposes linear transformations into rotation, scaling, and rotation. The Eckart-Young-Mirsky Theorem guarantees that truncating SVD to rank k yields the lowest possible Frobenius norm error, forming the theoretical backbone of weight compression and LoRA initialization.",
        "code": "U, S, Vt = torch.linalg.svd(W, full_matrices=False)\nW_k = (U[:, :k] * S[:k]) @ Vt[:k, :]"
      },
      {
        "name": "Autograd Vector-Jacobian Product (VJP)",
        "tex": "v^T J_f(x) = \\left[ \\sum_{i=1}^m v_i \\frac{\\partial f_i}{\\partial x_1}, \\dots, \\sum_{i=1}^m v_i \\frac{\\partial f_i}{\\partial x_n} \\right]",
        "characters": [
          {
            "sym": "v",
            "name": "Cotangent / Upstream Gradient",
            "type": "\\mathbb{R}^m",
            "desc": "Scalar loss derivative with respect to layer outputs \\nabla_y \\mathcal{L}."
          },
          {
            "sym": "J_f(x)",
            "name": "Jacobian Operator",
            "type": "\\mathbb{R}^{m \\times n}",
            "desc": "Partial derivatives \\partial f_i / \\partial x_j of transformation f."
          },
          {
            "sym": "x",
            "name": "Input Activation Tensor",
            "type": "\\mathbb{R}^{n}",
            "desc": "Upstream activations stored in the tape-based autograd graph."
          }
        ],
        "explanation": "Reverse-mode automatic differentiation avoids allocating the full m \\times n Jacobian matrix in memory. Computing the vector-Jacobian product directly reduces memory from \\mathcal{O}(m \\cdot n) to \\mathcal{O}(n).",
        "code": "y = f(x); y.backward(gradient=v)"
      }
    ],
    "key_takeaways": [
      "Condition number \\kappa(A) = \\sigma_{\\max} / \\sigma_{\\min} governs gradient propagation stability and training loss curvature.",
      "torch.compile parses the PyTorch computational graph into TorchDynamo FX IR, fusing elementwise kernels into optimized Triton code."
    ]
  },
  {
    "id": "classical-ml-hybrid",
    "num": 2,
    "title": "Classical ML & Hybrid Systems",
    "mental_model": "Gradient boosted decision trees handle tabular interactions with superior sample efficiency; hybrid cascade routers gate queries before calling expensive LLMs.",
    "formulas": [
      {
        "name": "Second-Order Taylor Tree Loss (XGBoost / LightGBM)",
        "tex": "\\tilde{\\mathcal{L}}^{(t)} \\approx \\sum_{i=1}^n \\left[ g_i f_t(x_i) + \\frac{1}{2} h_i f_t^2(x_i) \\right] + \\gamma T + \\frac{1}{2}\\lambda \\sum_{j=1}^T w_j^2",
        "characters": [
          {
            "sym": "g_i",
            "name": "First-Order Gradient",
            "type": "\\mathbb{R}",
            "desc": "First derivative \\partial \\ell / \\partial \\hat{y}^{(t-1)} indicating residual error direction."
          },
          {
            "sym": "h_i",
            "name": "Second-Order Hessian",
            "type": "\\mathbb{R}^+",
            "desc": "Second derivative \\partial^2 \\ell / \\partial (\\hat{y}^{(t-1)})^2 indicating loss curvature / certainty."
          },
          {
            "sym": "f_t(x_i)",
            "name": "Tree Leaf Prediction",
            "type": "\\mathbb{R}",
            "desc": "Continuous output assigned by leaf node to sample x_i."
          },
          {
            "sym": "\\gamma",
            "name": "Leaf Penalty Regularizer",
            "type": "\\mathbb{R}^+",
            "desc": "Complexity cost penalizing tree node splitting."
          },
          {
            "sym": "w_j",
            "name": "Leaf Node Weight",
            "type": "\\mathbb{R}",
            "desc": "Optimal prediction value of leaf j: w_j^* = - \\frac{\\sum g_i}{\\sum h_i + \\lambda}."
          },
          {
            "sym": "\\lambda",
            "name": "L2 Regularization Penalty",
            "type": "\\mathbb{R}^+",
            "desc": "Shrinkage factor preventing overfitting on noisy leaves."
          }
        ],
        "explanation": "GBDTs optimize loss using a second-order Newton-Raphson approximation. Incorporating the Hessian h_i allows trees to make larger steps in flat regions and conservative steps in steep regions.",
        "code": "w_opt = -np.sum(g[leaf]) / (np.sum(h[leaf]) + reg_lambda)"
      },
      {
        "name": "Hybrid Router Threshold Decision Gate",
        "tex": "\\text{Route}(x) = \\begin{cases} \\text{Model}_{\\text{GBDT}}(x) & \\text{if } \\max_{c} P(y=c|x) \\ge \\tau_{\\text{conf}} \\\\ \\text{Model}_{\\text{LLM}}(x) & \\text{if } \\max_{c} P(y=c|x) < \\tau_{\\text{conf}} \\end{cases}",
        "characters": [
          {
            "sym": "P(y=c|x)",
            "name": "Calibrated Class Posterior",
            "type": "[0, 1]",
            "desc": "Probability score output by calibrated tabular ensemble or classifier."
          },
          {
            "sym": "\\tau_{\\text{conf}}",
            "name": "Confidence Threshold",
            "type": "[0, 1]",
            "desc": "Calibrated cutoff (typically 0.85-0.95) balancing precision and LLM fallback cost."
          }
        ],
        "explanation": "In production, high-confidence queries are resolved in 2ms via local GBDTs, saving 90%+ in token costs and shielding external LLM quotas.",
        "code": "route = 'fast_gbdt' if max(probs) >= tau else 'frontier_llm'"
      }
    ],
    "key_takeaways": [
      "Never use an LLM for structured tabular feature interactions where LightGBM/XGBoost is 1000x faster and more accurate.",
      "Calibrate tree probabilities using isotonic regression or Platt scaling before gating router thresholds."
    ]
  },
  {
    "id": "data-engineering-pipelines",
    "num": 3,
    "title": "AI Data Engineering & Real-Time RAG Pipelines",
    "mental_model": "Deduplication via MinHash/LSH prevents eval contamination; streaming Change Data Capture (CDC) pipelines update vector embeddings in real time.",
    "formulas": [
      {
        "name": "MinHash Jaccard Similarity Expectation",
        "tex": "\\Pr[h(A) = h(B)] = J(A, B) = \\frac{|A \\cap B|}{|A \\cup B|}",
        "characters": [
          {
            "sym": "A, B",
            "name": "Token Shingle Sets",
            "type": "\\mathcal{P}(\\mathcal{S})",
            "desc": "Sets of n-gram tokens extracted from documents A and B."
          },
          {
            "sym": "h",
            "name": "Uniform Random Hash",
            "type": "\\mathcal{S} \\to \\mathbb{N}",
            "desc": "Permutation hash function finding minimum token hash."
          },
          {
            "sym": "J(A, B)",
            "name": "Jaccard Similarity Index",
            "type": "[0, 1]",
            "desc": "Exact ratio of shared n-grams over total unique n-grams."
          }
        ],
        "explanation": "MinHash computes a fixed-length signature for arbitrary text. The probability that two documents share the same minimum hash under a random permutation equals their exact Jaccard similarity.",
        "code": "jaccard_est = np.mean([h(A).min() == h(B).min() for h in hash_family])"
      },
      {
        "name": "LSH Banding Probability S-Curve",
        "tex": "P(\\text{Candidate Pair}) = 1 - (1 - s^r)^b",
        "characters": [
          {
            "sym": "s",
            "name": "True Jaccard Similarity",
            "type": "[0, 1]",
            "desc": "Actual document overlap score."
          },
          {
            "sym": "b",
            "name": "Number of Hash Bands",
            "type": "\\mathbb{N}",
            "desc": "Partition of signature matrix into b independent horizontal bands."
          },
          {
            "sym": "r",
            "name": "Rows per Band",
            "type": "\\mathbb{N}",
            "desc": "Signatures per band such that total hash count k = b \\times r."
          }
        ],
        "explanation": "LSH banding turns linear similarity into an S-curve. Documents with similarity above threshold s^* \\approx (1/b)^{1/r} collide with probability near 1.0, enabling sub-linear deduplication across billions of tokens.",
        "code": "p_candidate = 1 - (1 - s**r)**b"
      }
    ],
    "key_takeaways": [
      "MinHash LSH deduplication prevents pretraining and fine-tuning data leakage into evaluation benchmarks.",
      "Streaming CDC pipelines using Kafka and Debezium propagate relational database updates to vector stores with sub-second lag."
    ]
  },
  {
    "id": "transformer-internals",
    "num": 4,
    "title": "Transformer & Attention Internals",
    "mental_model": "Multi-head attention maps token vectors into geometric projections; FlashAttention utilizes SRAM tiling to bypass slow GPU HBM bottlenecks.",
    "formulas": [
      {
        "name": "Scaled Dot-Product Self-Attention",
        "tex": "\\text{Attention}(Q, K, V) = \\text{softmax}\\left( \\frac{QK^T}{\\sqrt{d_k}} + M \\right) V",
        "characters": [
          {
            "sym": "Q",
            "name": "Query Matrix",
            "type": "\\mathbb{R}^{N \\times d_k}",
            "desc": "Active tokens querying context across sequence."
          },
          {
            "sym": "K",
            "name": "Key Matrix",
            "type": "\\mathbb{R}^{M \\times d_k}",
            "desc": "Context tokens advertising geometric representations."
          },
          {
            "sym": "V",
            "name": "Value Matrix",
            "type": "\\mathbb{R}^{M \\times d_v}",
            "desc": "Information payload aggregated into token representations."
          },
          {
            "sym": "d_k",
            "name": "Head Dimension",
            "type": "\\mathbb{N}",
            "desc": "Channel size per attention head (typically 64 or 128)."
          },
          {
            "sym": "\\sqrt{d_k}",
            "name": "Variance Normalizing Divisor",
            "type": "\\mathbb{R}^+",
            "desc": "Prevents dot products from scaling with dimension, which causes softmax gradients to vanish."
          },
          {
            "sym": "M",
            "name": "Causal Mask Matrix",
            "type": "\\mathbb{R}^{N \\times M}",
            "desc": "Upper triangular -\\infty mask ensuring autoregressive factorization."
          }
        ],
        "explanation": "Softmax transforms normalized similarity scores into a convex combination of value vectors. Multiplying by V creates a context-aware token embedding.",
        "code": "scores = (Q @ K.transpose(-2, -1)) / math.sqrt(d_k) + mask\nattn = torch.softmax(scores, dim=-1) @ V"
      },
      {
        "name": "DeepSeek Multi-Head Latent Attention (MLA) Low-Rank Projection",
        "tex": "c_t^{KV} = W^{DKV} h_t, \\quad k_t = W^{UK} c_t^{KV}, \\quad v_t = W^{UV} c_t^{KV}",
        "characters": [
          {
            "sym": "c_t^{KV}",
            "name": "Compressed KV Latent",
            "type": "\\mathbb{R}^{d_c}",
            "desc": "Low-rank latent vector stored in GPU VRAM cache (d_c \\ll 2 \\cdot n_h \\cdot d_h)."
          },
          {
            "sym": "W^{DKV}",
            "name": "Down-Projection Matrix",
            "type": "\\mathbb{R}^{d_c \\times d}",
            "desc": "Compresses hidden state into low-rank latent."
          },
          {
            "sym": "W^{UK}, W^{UV}",
            "name": "Up-Projection Decompressors",
            "type": "\\mathbb{R}^{n_h d_h \\times d_c}",
            "desc": "Reconstructs key/value heads dynamically during attention."
          }
        ],
        "explanation": "MLA compresses key and value heads into a single shared latent vector, slashing KV cache memory consumption by up to 93% compared to conventional Multi-Head Attention.",
        "code": "c_kv = W_down @ h_t # cached in memory\nk, v = W_up_k @ c_kv, W_up_v @ c_kv"
      }
    ],
    "key_takeaways": [
      "GQA groups queries over shared K/V heads; MLA caches a single compressed low-rank latent representation.",
      "FlashAttention avoids writing the N \\times N attention matrix to GPU HBM by computing online softmax within on-chip SRAM."
    ]
  },
  {
    "id": "next-gen-architectures",
    "num": 5,
    "title": "Next-Gen & Non-Transformer Architectures",
    "mental_model": "State Space Models (Mamba) compute linear-time sequence representations via selective scan ODE discretization; hybrid SSM-attention balances recurrent efficiency with associative recall.",
    "formulas": [
      {
        "name": "Continuous State Space Model ODE & Discretization",
        "tex": "h'(t) = A h(t) + B x(t), \\quad y(t) = C h(t); \\quad \\bar{A} = \\exp(\\Delta A), \\quad \\bar{B} = (\\Delta A)^{-1}(\\bar{A} - I) \\cdot \\Delta B",
        "characters": [
          {
            "sym": "h(t)",
            "name": "Continuous Hidden State",
            "type": "\\mathbb{R}^N",
            "desc": "Internal state vector storing compressed history."
          },
          {
            "sym": "x(t)",
            "name": "Input Signal / Token",
            "type": "\\mathbb{R}",
            "desc": "Incoming sequence token embedding."
          },
          {
            "sym": "A",
            "name": "Transition Matrix",
            "type": "\\mathbb{R}^{N \\times N}",
            "desc": "Structured HiPPO matrix compressing continuous history."
          },
          {
            "sym": "\\Delta",
            "name": "Input-Dependent Step Size",
            "type": "\\mathbb{R}^+",
            "desc": "Selectivity timescale parameter: \\Delta = \\text{softplus}(\\text{Linear}(x_t))."
          },
          {
            "sym": "\\bar{A}, \\bar{B}",
            "name": "Discretized State Operators",
            "type": "\\mathbb{R}^{N \\times N}, \\mathbb{R}^N",
            "desc": "Zero-order hold (ZOH) discretized transition operators for digital compute."
          }
        ],
        "explanation": "Selective SSMs (Mamba) make \\Delta, B, and C input-dependent functions of token x_t. This enables the model to selectively filter out irrelevant tokens or preserve critical facts across millions of tokens in \\mathcal{O}(L) time.",
        "code": "delta = F.softplus(W_delta(x))\nA_bar = torch.exp(delta * A)\nB_bar = delta * B\nh = A_bar * h_prev + B_bar * x"
      }
    ],
    "key_takeaways": [
      "Mamba processes tokens with \\mathcal{O}(L) linear time complexity and constant \\mathcal{O}(1) inference memory per token.",
      "Hybrid architectures like Jamba alternate between Mamba layers and Transformer attention layers to maintain needle-in-a-haystack recall."
    ]
  },
  {
    "id": "post-training-reasoning",
    "num": 6,
    "title": "Post-Training, Reasoning & Alignment",
    "mental_model": "DPO aligns models against static pairwise preferences without a separate reward network; GRPO explores test-time reasoning verified by deterministic program checks.",
    "formulas": [
      {
        "name": "Direct Preference Optimization (DPO) Loss",
        "tex": "\\mathcal{L}_{\\text{DPO}}(\\theta) = -\\mathbb{E}_{(x, y_w, y_l)} \\left[ \\log \\sigma \\left( \\beta \\log \\frac{\\pi_\\theta(y_w|x)}{\\pi_{\\text{ref}}(y_w|x)} - \\beta \\log \\frac{\\pi_\\theta(y_l|x)}{\\pi_{\\text{ref}}(y_l|x)} \\right) \\right]",
        "characters": [
          {
            "sym": "x",
            "name": "Prompt Context",
            "type": "\\mathcal{X}",
            "desc": "Instruction or task specification."
          },
          {
            "sym": "y_w, y_l",
            "name": "Winning and Losing Responses",
            "type": "\\mathcal{Y}",
            "desc": "Pairwise completion where y_w \\succ y_l according to human or judge preference."
          },
          {
            "sym": "\\pi_\\theta",
            "name": "Policy Model",
            "type": "\\mathcal{P}",
            "desc": "Active model undergoing gradient updates."
          },
          {
            "sym": "\\pi_{\\text{ref}}",
            "name": "Frozen Reference Baseline",
            "type": "\\mathcal{P}",
            "desc": "Pre-trained or SFT base model preventing policy collapse."
          },
          {
            "sym": "\\beta",
            "name": "KL Regularization Parameter",
            "type": "\\mathbb{R}^+",
            "desc": "Controls conservative adherence to the reference model (typically 0.1)."
          },
          {
            "sym": "\\sigma",
            "name": "Sigmoid Activation",
            "type": "\\mathbb{R} \\to (0, 1)",
            "desc": "Converts log-ratio margins to logistic probabilities."
          }
        ],
        "explanation": "DPO derives an exact mathematical equivalence between the Bradley-Terry preference model and the optimal policy. It eliminates training a separate reward model and actor-critic networks.",
        "code": "diff = (logp_w - ref_logp_w) - (logp_l - ref_logp_l)\nloss = -F.logsigmoid(beta * diff).mean()"
      },
      {
        "name": "Group Relative Policy Optimization (GRPO) Advantage",
        "tex": "A_i = \\frac{r_i - \\text{mean}(\\{r_1, \\dots, r_G\\})}{\\text{std}(\\{r_1, \\dots, r_G\\}) + \\epsilon}",
        "characters": [
          {
            "sym": "G",
            "name": "Group Sampling Size",
            "type": "\\mathbb{N}",
            "desc": "Number of completions sampled per prompt (typically 4-16)."
          },
          {
            "sym": "r_i",
            "name": "Verifier Reward Score",
            "type": "\\mathbb{R}",
            "desc": "Deterministic reward from unit tests, math verifiers, or compilers."
          },
          {
            "sym": "A_i",
            "name": "Standardized Group Advantage",
            "type": "\\mathbb{R}",
            "desc": "Relative reward baseline removing the need for a critic model."
          }
        ],
        "explanation": "GRPO (DeepSeek-R1) eliminates the value model in PPO by using the group's sample mean as the baseline. This allows training test-time reasoning trajectories using verifiable program checkers.",
        "code": "adv = (rewards - rewards.mean()) / (rewards.std() + 1e-8)"
      }
    ],
    "key_takeaways": [
      "Test-time compute scaling trades additional inference tokens for dramatically higher problem-solving accuracy.",
      "RLVR (Reinforcement Learning with Verifiable Rewards) prevents reward hacking because verification is deterministic (e.g. test pass vs fail)."
    ]
  },
  {
    "id": "serving-optimization",
    "num": 7,
    "title": "Serving Optimization & Inference Engines",
    "mental_model": "Serving bifurcates into compute-bound prefill and memory-bandwidth-bound decode; PagedAttention and continuous batching maximize GPU utilization.",
    "formulas": [
      {
        "name": "Arithmetic Intensity & GPU Roofline Knee",
        "tex": "I = \\frac{\\text{FLOPs}}{\\text{Bytes Transferred}}, \\quad I_{\\text{knee}} = \\frac{\\text{Peak Compute (TFLOP/s)}}{\\text{Memory Bandwidth (TB/s)}}",
        "characters": [
          {
            "sym": "I",
            "name": "Operational Intensity",
            "type": "\\mathbb{R}^+",
            "desc": "FLOPs executed per byte transferred from GPU memory."
          },
          {
            "sym": "I_{\\text{knee}}",
            "name": "Roofline Hardware Boundary",
            "type": "\\mathbb{R}^+",
            "desc": "Threshold separating memory-bandwidth-bound and compute-bound regimes (H100 SXM \\approx 590 FLOP/B)."
          }
        ],
        "explanation": "In autoregressive token generation (decode phase), batch size must be scaled until arithmetic intensity crosses I_{\\text{knee}} to achieve maximum compute saturation on Tensor Cores.",
        "code": "intensity = total_flops / total_bytes_transferred"
      },
      {
        "name": "KV Cache Memory Formula",
        "tex": "M_{\\text{KV}} = 2 \\times n_{\\text{layers}} \\times n_{\\text{heads\\_kv}} \\times d_{\\text{head}} \\times b \\times s \\times p \\quad [\\text{Bytes}]",
        "characters": [
          {
            "sym": "2",
            "name": "Key and Value Multiplier",
            "type": "\\mathbb{N}",
            "desc": "Stores both Key and Value tensors."
          },
          {
            "sym": "n_{\\text{layers}}",
            "name": "Layer Depth",
            "type": "\\mathbb{N}",
            "desc": "Total transformer layers."
          },
          {
            "sym": "n_{\\text{heads\\_kv}}",
            "name": "KV Heads",
            "type": "\\mathbb{N}",
            "desc": "Number of key/value heads per layer (GQA reduces this)."
          },
          {
            "sym": "d_{\\text{head}}",
            "name": "Head Channel Dimension",
            "type": "\\mathbb{N}",
            "desc": "Hidden dimension per head (e.g. 128)."
          },
          {
            "sym": "b",
            "name": "Batch Concurrency",
            "type": "\\mathbb{N}",
            "desc": "Active parallel request streams."
          },
          {
            "sym": "s",
            "name": "Sequence Context Tokens",
            "type": "\\mathbb{N}",
            "desc": "Total tokens in context."
          },
          {
            "sym": "p",
            "name": "Bytes per Element",
            "type": "\\mathbb{N}",
            "desc": "Precision factor: FP16 = 2, FP8 = 1, INT4 = 0.5."
          }
        ],
        "explanation": "Calculates exact VRAM required for KV cache memory allocation. At 128k context, KV cache dominates weights; PagedAttention prevents fragmentation.",
        "code": "kv_bytes = 2 * layers * kv_heads * d_head * batch * seq_len * precision"
      }
    ],
    "key_takeaways": [
      "Prefill-Decode Disaggregation routes compute-heavy prefill to dedicated nodes and bandwidth-heavy decode to high-memory nodes.",
      "PagedAttention eliminates internal KV cache memory waste from 70% to under 4%."
    ]
  },
  {
    "id": "quantization-edge",
    "num": 8,
    "title": "Quantization & Edge AI",
    "mental_model": "Affine mapping compresses floating-point weights into low-bit integers; outlier channel protection preserves perplexity in INT4 and FP8.",
    "formulas": [
      {
        "name": "Uniform Affine Quantization & Dequantization",
        "tex": "q = \\text{clip}\\left( \\left\\lfloor \\frac{x}{S} \\right\\rceil + Z, q_{\\min}, q_{\\max} \\right), \\quad \\hat{x} = S \\cdot (q - Z)",
        "characters": [
          {
            "sym": "x",
            "name": "Original Float Value",
            "type": "\\mathbb{R}",
            "desc": "High-precision tensor element in FP16 or FP32."
          },
          {
            "sym": "S",
            "name": "Quantization Scale Factor",
            "type": "\\mathbb{R}^+",
            "desc": "Step size mapping integer bins to real range: S = \\frac{x_{\\max} - x_{\\min}}{q_{\\max} - q_{\\min}}."
          },
          {
            "sym": "Z",
            "name": "Zero-Point Offset",
            "type": "\\mathbb{Z}",
            "desc": "Integer value mapping real zero to quantized space."
          },
          {
            "sym": "q",
            "name": "Quantized Integer Value",
            "type": "\\mathbb{Z}",
            "desc": "Compressed low-bit representation (INT8: [-128, 127], INT4: [0, 15])."
          }
        ],
        "explanation": "Uniform quantization divides the continuous dynamic range into discrete bins. In Post-Training Quantization (PTQ), preserving outlier channels (AWQ, SmoothQuant) prevents catastrophic perplexity spikes.",
        "code": "q = np.clip(np.round(x / S) + Z, q_min, q_max)\nx_hat = S * (q - Z)"
      }
    ],
    "key_takeaways": [
      "AWQ protects the top 1% salient weight channels based on activation magnitude, maintaining INT4 perplexity.",
      "On-device inference runtimes like llama.cpp and MLX utilize hardware-accelerated unified memory architectures."
    ]
  },
  {
    "id": "gpu-infra-clusters",
    "num": 9,
    "title": "GPU Infrastructure & Cluster Networking",
    "mental_model": "Distributed training performance is bounded by inter-GPU network topologies; Ring-AllReduce balances communication bandwidth across high-speed NVLink and InfiniBand fabrics.",
    "formulas": [
      {
        "name": "NCCL Ring-AllReduce Communication Volume",
        "tex": "\\text{Comm Volume} = 2 \\times \\left( \\frac{N - 1}{N} \\right) \\times M \\quad [\\text{Bytes transferred per GPU}]",
        "characters": [
          {
            "sym": "N",
            "name": "Total Number of GPUs",
            "type": "\\mathbb{N}",
            "desc": "Number of interconnected GPUs participating in collective reduction."
          },
          {
            "sym": "M",
            "name": "Gradient Tensor Size",
            "type": "\\mathbb{N}",
            "desc": "Total model gradient parameters in bytes."
          },
          {
            "sym": "2",
            "name": "Scatter-Reduce + AllGather Phase Multiplier",
            "type": "\\mathbb{N}",
            "desc": "First phase reduces segments; second phase gathers reduced values."
          }
        ],
        "explanation": "Ring-AllReduce splits tensors into N chunks and circulates them in a ring. As N increases, communication volume approaches 2M bytes per GPU, making communication time invariant to cluster size.",
        "code": "per_gpu_comm_bytes = 2 * ((n_gpus - 1) / n_gpus) * tensor_bytes"
      }
    ],
    "key_takeaways": [
      "NVLink provides up to 900 GB/s inter-GPU bandwidth within a node; InfiniBand RDMA provides up to 400 Gbps across cluster nodes.",
      "ZeRO-3 (FSDP) shards optimizer states, gradients, and model weights across all GPUs, gathering parameters just-in-time during forward/backward passes."
    ]
  },
  {
    "id": "context-memory-systems",
    "num": 10,
    "title": "Context Engineering & Memory Architecture",
    "mental_model": "Context windows act as transient working memory; Attention Sinks and Rotary Positional Embeddings maintain coherency over long horizons.",
    "formulas": [
      {
        "name": "Rotary Position Embedding (RoPE) 2D Orthogonal Rotation",
        "tex": "R_{\\Theta, m}^{2d} x_m = \\begin{pmatrix} \\cos(m\\theta_i) & -\\sin(m\\theta_i) \\\\ \\sin(m\\theta_i) & \\cos(m\\theta_i) \\end{pmatrix} \\begin{pmatrix} x_{m, 2i} \\\\ x_{m, 2i+1} \\end{pmatrix}, \\quad \\theta_i = 10000^{-2(i-1)/d}",
        "characters": [
          {
            "sym": "m",
            "name": "Token Position Index",
            "type": "\\mathbb{N}",
            "desc": "Sequential integer position of token in sequence."
          },
          {
            "sym": "\\theta_i",
            "name": "Base Frequency",
            "type": "\\mathbb{R}^+",
            "desc": "Geometric frequency progression decaying across hidden channels."
          },
          {
            "sym": "R_{\\Theta, m}",
            "name": "Orthogonal Rotation Matrix",
            "type": "\\text{SO}(2)",
            "desc": "2D rotation operator encoding position into complex query/key pairs."
          }
        ],
        "explanation": "RoPE preserves inner product relative distance: \\langle R_m q, R_n k \\rangle = g(q, k, m-n). Attention scores depend strictly on relative token distance rather than absolute index.",
        "code": "# Rotate pairs in 2D plane\nx_rot = torch.cat([-x[..., 1::2], x[..., 0::2]], dim=-1)\nx_out = x * cos + x_rot * sin"
      }
    ],
    "key_takeaways": [
      "StreamingLLM preserves the first 4 'attention sink' tokens, preventing catastrophic perplexity spikes during infinite context generation.",
      "Prompt caching hashes static system instructions and prefix documents to skip redundant prefill computations."
    ]
  },
  {
    "id": "production-rag-search",
    "num": 11,
    "title": "Production RAG & Enterprise Search",
    "mental_model": "Hybrid search combines lexical recall with dense semantic retrieval; Reciprocal Rank Fusion and cross-encoder rerankers synthesize optimal document rankings.",
    "formulas": [
      {
        "name": "Reciprocal Rank Fusion (RRF)",
        "tex": "\\text{RRF}(d) = \\sum_{m \\in M} \\frac{1}{k + r_m(d)}",
        "characters": [
          {
            "sym": "d",
            "name": "Candidate Document",
            "type": "\\mathcal{D}",
            "desc": "Document chunk retrieved from search index."
          },
          {
            "sym": "M",
            "name": "Retrieval Systems",
            "type": "\\mathcal{M}",
            "desc": "Set of independent retrieval engines (e.g. BM25 sparse + HNSW dense)."
          },
          {
            "sym": "r_m(d)",
            "name": "Rank Position in Engine m",
            "type": "\\mathbb{N}",
            "desc": "Ordinal rank position of document d in engine m (1-indexed)."
          },
          {
            "sym": "k",
            "name": "Smoothing Constant",
            "type": "\\mathbb{R}^+",
            "desc": "Damping factor preventing top-ranked items from dominating (typically k=60)."
          }
        ],
        "explanation": "RRF combines rankings without requiring calibrated similarity score distributions. It is mathematically robust against disparate score scales between BM25 and cosine distance.",
        "code": "rrf_score = sum(1.0 / (60 + ranks[m][doc_id]) for m in engines if doc_id in ranks[m])"
      },
      {
        "name": "ColBERT Late Interaction MaxSim Operator",
        "tex": "\\text{Score}(Q, D) = \\sum_{i=1}^{|Q|} \\max_{j=1}^{|D|} \\left( E_{q_i} \\cdot E_{d_j}^T \\right)",
        "characters": [
          {
            "sym": "E_{q_i}",
            "name": "Query Token Embedding",
            "type": "\\mathbb{R}^d",
            "desc": "Token-level vector representation of query token i."
          },
          {
            "sym": "E_{d_j}",
            "name": "Document Token Embedding",
            "type": "\\mathbb{R}^d",
            "desc": "Token-level vector representation of document token j."
          },
          {
            "sym": "\\max",
            "name": "Maximal Similarity Match",
            "type": "\\mathbb{R}",
            "desc": "Finds the single most relevant token in the document for query token i."
          }
        ],
        "explanation": "Late interaction preserves fine-grained token representations instead of compressing an entire document into a single vector. Computing MaxSim delivers cross-encoder accuracy with vector search speed.",
        "code": "max_sim = (Q_emb @ D_emb.T).max(dim=-1).values.sum()"
      }
    ],
    "key_takeaways": [
      "ColPali uses Vision Language Models (VLMs) to embed document page screenshots directly, bypassing fragile PDF parsing pipelines.",
      "Always enforce access control list (ACL) pre-filtering on vector queries to prevent unauthorized data exposure in enterprise RAG."
    ]
  },
  {
    "id": "agentic-systems-protocols",
    "num": 12,
    "title": "Agentic Systems & Protocols",
    "mental_model": "Agents execute deterministic state machines over autonomous loops; Model Context Protocol (MCP) standardizes tool discovery and execution contracts.",
    "formulas": [
      {
        "name": "ReAct Step Execution Cycle",
        "tex": "s_{t+1} = \\text{LLM}(s_t) \\to (\\text{Thought}_t, \\text{Action}_t, \\text{Input}_t); \\quad o_t = \\text{Exec}(\\text{Action}_t, \\text{Input}_t); \\quad s_{t+1} = s_t \\circ o_t",
        "characters": [
          {
            "sym": "s_t",
            "name": "Agent Context Trajectory",
            "type": "\\mathcal{S}",
            "desc": "Cumulative message history up to step t."
          },
          {
            "sym": "\\text{Action}_t",
            "name": "Tool Invocation Name",
            "type": "\\text{String}",
            "desc": "Target function to execute (e.g. search_db)."
          },
          {
            "sym": "o_t",
            "name": "Environment Observation",
            "type": "\\text{Payload}",
            "desc": "Result returned by tool execution."
          }
        ],
        "explanation": "ReAct interleaves reasoning traces ('Thought') with concrete environment interventions ('Action'). Checkpointing agent state at each step enables resilient failure recovery and time-travel debugging.",
        "code": "thought, action, args = agent.step(trajectory)\nobs = execute_tool(action, args)\ntrajectory.append({'role': 'tool', 'content': obs})"
      }
    ],
    "key_takeaways": [
      "Model Context Protocol (MCP) defines a unified JSON-RPC 2.0 interface for agent tool exposure, client authentication, and context streaming.",
      "Use deterministic state machine workflows (Temporal, LangGraph) for core business flows; reserve autonomous loops for open-ended exploration."
    ]
  },
  {
    "id": "computer-use-coding-agents",
    "num": 13,
    "title": "Computer-Use & Coding Agents",
    "mental_model": "Coding agents manipulate Abstract Syntax Trees (ASTs) via tree-sitter; GUI automation maps accessibility trees (AXTree) to coordinated mouse and keyboard actions.",
    "formulas": [
      {
        "name": "Tree-Sitter AST Structural Distance / Edit Match",
        "tex": "\\text{Match}(T_{\\text{target}}, T_{\\text{code}}) = \\frac{2 \\times |\\text{Shared Subtrees}|}{|T_{\\text{target}}| + |T_{\\text{code}}|}",
        "characters": [
          {
            "sym": "T_{\\text{code}}",
            "name": "Syntax Tree Nodes",
            "type": "\\mathcal{T}",
            "desc": "Hierarchical node structure generated by language grammar parser."
          },
          {
            "sym": "T_{\\text{target}}",
            "name": "Target Refactor Pattern",
            "type": "\\mathcal{T}",
            "desc": "S-expression query pattern matching code constructs."
          }
        ],
        "explanation": "AST-based refactoring operates on structural syntax nodes rather than raw text regexes, preventing broken syntax during LLM-generated code patch applications.",
        "code": "cursor = tree.walk(); match = cursor.goto_first_child()"
      }
    ],
    "key_takeaways": [
      "AXTree (Accessibility Tree) DOM serialization strips visual noise while providing unambiguous interactive node IDs for browser agents.",
      "Always run LLM-generated bash commands and code executions inside isolated ephemeral microVMs (Firecracker, gVisor)."
    ]
  },
  {
    "id": "realtime-speech-multimodal",
    "num": 14,
    "title": "Real-Time Speech & Multimodal Systems",
    "mental_model": "Full-duplex real-time voice requires sub-300ms latency budgets; native speech-to-speech audio tokenizers eliminate cascaded ASR-TTS translation bottlenecks.",
    "formulas": [
      {
        "name": "End-to-End Real-Time Voice Latency Budget",
        "tex": "T_{\\text{E2E}} = T_{\\text{VAD}} + T_{\\text{Net}} + T_{\\text{TTFT}} + T_{\\text{Chunk}} + T_{\\text{TTS\\_first}} \\le 300\\text{ms}",
        "characters": [
          {
            "sym": "T_{\\text{VAD}}",
            "name": "Voice Activity Detection Delay",
            "type": "\\text{ms}",
            "desc": "Time to detect user end-of-speech (typically 80-120ms)."
          },
          {
            "sym": "T_{\\text{Net}}",
            "name": "WebRTC Round-Trip Network Time",
            "type": "\\text{ms}",
            "desc": "WebSocket / WebRTC UDP transit latency (30-60ms)."
          },
          {
            "sym": "T_{\\text{TTFT}}",
            "name": "Time to First Token",
            "type": "\\text{ms}",
            "desc": "LLM prefill latency generating initial response token (80-150ms)."
          },
          {
            "sym": "T_{\\text{TTS\\_first}}",
            "name": "Audio Synthesis Latency",
            "type": "\\text{ms}",
            "desc": "Synthesizing first audio packet (50-80ms)."
          }
        ],
        "explanation": "Human conversation breaks down if conversational latency exceeds 300ms. Native speech-to-speech models stream audio tokens directly via WebRTC data channels to preserve intonation and support natural barge-in.",
        "code": "assert t_vad + t_net + t_ttft + t_tts <= 300, 'Latency exceeds conversation threshold'"
      }
    ],
    "key_takeaways": [
      "Barge-in handling cancels audio buffer playback immediately when local client VAD detects user vocal interruption.",
      "WebRTC Opus codec streaming over UDP avoids TCP head-of-line blocking in adverse mobile network environments."
    ]
  },
  {
    "id": "generative-media-spatial",
    "num": 15,
    "title": "Generative Media & Spatial Computing",
    "mental_model": "Flow matching formulates generative diffusion as straight-line probability vector fields; Classifier-Free Guidance directs image synthesis toward text conditioning.",
    "formulas": [
      {
        "name": "Classifier-Free Guidance (CFG)",
        "tex": "\\hat{\\epsilon}_\\theta(x_t, c) = \\epsilon_\\theta(x_t, \\emptyset) + s \\cdot \\left( \\epsilon_\\theta(x_t, c) - \\epsilon_\\theta(x_t, \\emptyset) \\right)",
        "characters": [
          {
            "sym": "\\epsilon_\\theta(x_t, c)",
            "name": "Conditioned Noise Prediction",
            "type": "\\mathbb{R}^d",
            "desc": "Model noise vector conditioned on text prompt embedding c."
          },
          {
            "sym": "\\epsilon_\\theta(x_t, \\emptyset)",
            "name": "Unconditioned Noise Prediction",
            "type": "\\mathbb{R}^d",
            "desc": "Model noise vector conditioned on empty/null prompt."
          },
          {
            "sym": "s",
            "name": "Guidance Scale Multiplier",
            "type": "\\mathbb{R}^+",
            "desc": "Amplification factor (typically 5.0 - 7.5) pushing generation toward conditioning vector."
          },
          {
            "sym": "\\hat{\\epsilon}_\\theta",
            "name": "Guided Score Vector",
            "type": "\\mathbb{R}^d",
            "desc": "Final extrapolated vector used in denoising step."
          }
        ],
        "explanation": "CFG amplifies the difference between conditioned and unconditioned trajectories. High values of s increase prompt adherence at the cost of diversity and dynamic range saturation.",
        "code": "noise_pred = noise_uncond + scale * (noise_cond - noise_uncond)"
      }
    ],
    "key_takeaways": [
      "Flow matching models (SD3, Flux) replace curved stochastic differential equations with straight-line velocity vectors, enabling high-quality generation in fewer sampling steps.",
      "Latent Diffusion executes denoising in compressed VAE latent space (e.g. 8x spatial downsampling) to reduce compute requirements by 64x."
    ]
  },
  {
    "id": "structured-data-analytics",
    "num": 16,
    "title": "Structured Data & Text-to-SQL Agents",
    "mental_model": "Semantic layers define business logic; schema pruning and AST verification protect databases from unauthorized execution and expensive runaway scans.",
    "formulas": [
      {
        "name": "Spider Benchmark Execution Match Accuracy",
        "tex": "\\text{EX}(Q_{\\text{gold}}, Q_{\\text{pred}}) = \\mathbb{I}\\left( \\text{Exec}(Q_{\\text{gold}}, D) = \\text{Exec}(Q_{\\text{pred}}, D) \\right)",
        "characters": [
          {
            "sym": "Q_{\\text{gold}}",
            "name": "Ground Truth Query",
            "type": "\\text{SQL}",
            "desc": "Reference query written by human database expert."
          },
          {
            "sym": "Q_{\\text{pred}}",
            "name": "Generated Query",
            "type": "\\text{SQL}",
            "desc": "SQL statement generated by LLM agent."
          },
          {
            "sym": "D",
            "name": "Target Database Instance",
            "type": "\\mathcal{D}",
            "desc": "Evaluation database containing representative records."
          },
          {
            "sym": "\\mathbb{I}",
            "name": "Indicator Function",
            "type": "\\{0, 1\\}",
            "desc": "Returns 1 if query result tables match identically, 0 otherwise."
          }
        ],
        "explanation": "Evaluating text-to-SQL agents requires execution match (EX) rather than string equality, since valid SQL can be formulated using joins, subqueries, or CTEs that return identical data.",
        "code": "ex_match = 1.0 if db.query(q_pred) == db.query(q_gold) else 0.0"
      }
    ],
    "key_takeaways": [
      "Schema pruning reduces database metadata from thousands of tables to the top-5 relevant tables via vector similarity on schema descriptions.",
      "Always enforce read-only database credentials, query timeouts, and strict LIMIT clauses on agent-generated SQL."
    ]
  },
  {
    "id": "high-stakes-embodied-ai",
    "num": 17,
    "title": "High-Stakes & Embodied AI",
    "mental_model": "Physical AI grounds multimodal models into robot motor actions; high-stakes systems enforce hard deterministic safety interlocks and confidence calibration.",
    "formulas": [
      {
        "name": "Confidence Calibration Expected Calibration Error (ECE)",
        "tex": "\\text{ECE} = \\sum_{m=1}^M \\frac{|B_m|}{N} \\left| \\text{acc}(B_m) - \\text{conf}(B_m) \\right|",
        "characters": [
          {
            "sym": "M",
            "name": "Confidence Bins",
            "type": "\\mathbb{N}",
            "desc": "Interval partitions of predicted probabilities (e.g., 10 equal bins in [0, 1])."
          },
          {
            "sym": "B_m",
            "name": "Samples in Bin m",
            "type": "\\mathcal{B}",
            "desc": "Subset of predictions falling into confidence interval m."
          },
          {
            "sym": "\\text{acc}(B_m)",
            "name": "Observed Accuracy",
            "type": "[0, 1]",
            "desc": "Actual fraction of correct predictions in bin m."
          },
          {
            "sym": "\\text{conf}(B_m)",
            "name": "Mean Predicted Confidence",
            "type": "[0, 1]",
            "desc": "Average predicted probability assigned to samples in bin m."
          }
        ],
        "explanation": "In healthcare and autonomous systems, a model must be well-calibrated (ECE near 0). If confidence is 90%, the model must be correct exactly 9 times out of 10. Uncalibrated confidence leads to catastrophic decision failures.",
        "code": "ece = sum((len(b)/N) * abs(acc(b) - conf(b)) for b in bins)"
      }
    ],
    "key_takeaways": [
      "Vision-Language-Action (VLA) models tokenize end-effector 3D coordinates (x, y, z, roll, pitch, yaw, gripper) into discrete vocabulary tokens.",
      "Deterministic safety interlocks must execute on local real-time microcontrollers (100 Hz) independently of model inference."
    ]
  },
  {
    "id": "evals-observability-diagnostics",
    "num": 18,
    "title": "Evaluation, Observability & Diagnostics",
    "mental_model": "Observability requires OpenTelemetry tracing across all model spans; LLM-as-a-Judge evaluations must mitigate position, verbosity, and self-preference biases.",
    "formulas": [
      {
        "name": "Cohen's Kappa Inter-Annotator Agreement",
        "tex": "\\kappa = \\frac{p_o - p_e}{1 - p_e}",
        "characters": [
          {
            "sym": "p_o",
            "name": "Observed Relative Agreement",
            "type": "[0, 1]",
            "desc": "Proportion of items where judge and human agree: \\sum p_{ii}."
          },
          {
            "sym": "p_e",
            "name": "Hypothetical Chance Agreement",
            "type": "[0, 1]",
            "desc": "Probability of agreement occurring by pure random chance: \\sum p_{i\\cdot} p_{\\cdot i}."
          },
          {
            "sym": "\\kappa",
            "name": "Kappa Statistic",
            "type": "[-1, 1]",
            "desc": "Agreement metric: > 0.80 indicates strong agreement; < 0.40 indicates uncalibrated judges."
          }
        ],
        "explanation": "Quantifies whether an LLM judge aligns with human expert consensus beyond chance. High Kappa indicates that the LLM judge can safely automate human review queues.",
        "code": "kappa = (p_obs - p_exp) / (1.0 - p_exp)"
      },
      {
        "name": "Normalized Discounted Cumulative Gain (NDCG@K)",
        "tex": "\\text{DCG}@K = \\sum_{i=1}^K \\frac{2^{\\text{rel}_i} - 1}{\\log_2(i + 1)}, \\quad \\text{NDCG}@K = \\frac{\\text{DCG}@K}{\\text{IDCG}@K}",
        "characters": [
          {
            "sym": "\\text{rel}_i",
            "name": "Relevance Grade",
            "type": "\\mathbb{R}^+",
            "desc": "Graded relevance score of document at rank position i."
          },
          {
            "sym": "i",
            "name": "Rank Position",
            "type": "\\mathbb{N}",
            "desc": "1-indexed position in returned retrieval list."
          },
          {
            "sym": "\\text{IDCG}@K",
            "name": "Ideal DCG",
            "type": "\\mathbb{R}^+",
            "desc": "DCG score of perfectly sorted ranking list by true relevance."
          }
        ],
        "explanation": "Standard metric for search and RAG retrieval quality. Penalizes relevant documents that appear low in the retrieved context window where 'Lost in the Middle' attention degradation occurs.",
        "code": "dcg = sum((2**rel - 1) / np.log2(idx + 2) for idx, rel in enumerate(rankings[:k]))"
      }
    ],
    "key_takeaways": [
      "Mitigate LLM-as-a-judge position bias by swapping candidate response ordering and averaging score margins.",
      "OpenInference spans capture input tokens, output tokens, TTFT, temperature, and tool arguments for distributed tracing."
    ]
  },
  {
    "id": "security-governance-supply-chain",
    "num": 19,
    "title": "AI Security, Governance & Supply Chain",
    "mental_model": "Prompt injection treats untrusted text as code; strict instruction hierarchy, taint tracking, and differential privacy protect system integrity.",
    "formulas": [
      {
        "name": "Differential Privacy (\\epsilon, \\delta)-Guarantee",
        "tex": "\\Pr[\\mathcal{M}(D) \\in S] \\le e^{\\epsilon} \\Pr[\\mathcal{M}(D') \\in S] + \\delta",
        "characters": [
          {
            "sym": "D, D'",
            "name": "Neighboring Datasets",
            "type": "\\mathcal{D}",
            "desc": "Two datasets differing by exactly one individual user record."
          },
          {
            "sym": "\\mathcal{M}",
            "name": "Randomized AI Algorithm",
            "type": "\\mathcal{D} \\to \\mathcal{S}",
            "desc": "Training algorithm (e.g. DP-SGD) or data query mechanism."
          },
          {
            "sym": "\\epsilon",
            "name": "Privacy Loss Budget",
            "type": "\\mathbb{R}^+",
            "desc": "Upper bound on privacy leakage (lower \\epsilon means stronger privacy)."
          },
          {
            "sym": "\\delta",
            "name": "Failure Probability",
            "type": "\\mathbb{R}^+",
            "desc": "Probability that \\epsilon privacy bound is violated (typically < 10^{-5})."
          }
        ],
        "explanation": "Guarantees that an observer cannot reliably determine whether a specific individual was included in the training set or RAG index by inspecting model weights or generated outputs.",
        "code": "# DP-SGD clips per-sample gradients and adds calibrated Gaussian noise\nclipped_grad = grad / max(1.0, grad.norm() / max_norm)\nnoisy_grad = clipped_grad + torch.randn_like(grad) * (noise_multiplier * max_norm)"
      }
    ],
    "key_takeaways": [
      "Indirect prompt injection occurs when an LLM retrieves untrusted external content (web pages, PDFs, emails) containing hidden instructions.",
      "Enforce least-privilege tool IAM scoping: agents must never hold write credentials to production databases or payment APIs without human-in-the-loop gates."
    ]
  },
  {
    "id": "system-design-finops-leadership",
    "num": 20,
    "title": "AI System Design, FinOps & Leadership",
    "mental_model": "FinOps models compute breakeven boundaries between managed APIs and dedicated GPU clusters; resilient architectures maintain SLA error budgets.",
    "formulas": [
      {
        "name": "API vs. Dedicated GPU Cluster Cost Breakeven Formula",
        "tex": "V^* = \\frac{C_{\\text{cluster\\_fixed}}}{P_{\\text{API}} - C_{\\text{cluster\\_var}}} \\quad [\\text{Tokens / Month}]",
        "characters": [
          {
            "sym": "V^*",
            "name": "Breakeven Token Volume",
            "type": "\\mathbb{N}",
            "desc": "Monthly token throughput above which self-hosting becomes cheaper than managed API calls."
          },
          {
            "sym": "C_{\\text{cluster\\_fixed}}",
            "name": "Fixed Monthly Cluster Cost",
            "type": "\\$",
            "desc": "Reserved instance GPU rental, networking, storage, and platform engineering salary."
          },
          {
            "sym": "P_{\\text{API}}",
            "name": "Commercial API Blended Price",
            "type": "\\$/\\text{token}",
            "desc": "Cost per million tokens charged by commercial provider (e.g., $2.50/M tokens)."
          },
          {
            "sym": "C_{\\text{cluster\\_var}}",
            "name": "Variable Hosting Cost",
            "type": "\\$/\\text{token}",
            "desc": "Marginal electricity, egress bandwidth, and observability per token."
          }
        ],
        "explanation": "Calculates the quantitative threshold for the 'Build vs. Buy' decision. If monthly volume V < V^*, API calls minimize total cost of ownership; when V > V^*, self-hosting vLLM clusters achieves economies of scale.",
        "code": "breakeven_tokens = fixed_monthly_cost / (api_price_per_token - var_cost_per_token)"
      }
    ],
    "key_takeaways": [
      "Semantic caching and prompt caching cut operational inference costs by 30-70% for predictable user query distributions.",
      "Design graceful degradation paths: when frontier model rate limits are exhausted, fall back to smaller quantized self-hosted models."
    ]
  }
];
