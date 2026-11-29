/* Single source of truth for areas and subtopics — AI Architect Atlas.
   Topic pages must use <section class="topic" id="SUBTOPIC_ID"> with the ids below. */
window.ATLAS = {
  tiers: [
    { id: "A", name: "Foundations & Data", blurb: "Math physics, PyTorch internals, classical hybrid ML & streaming data pipelines", color: "var(--t1)" },
    { id: "B", name: "Frontier Model Internals", blurb: "Attention mechanics, MLA, MoE, SSMs, reasoning models & post-training RLVR", color: "var(--t2)" },
    { id: "C", name: "Serving, Kernels & Infra", blurb: "Continuous batching, PagedAttention, quantization, Triton kernels & GPU clusters", color: "var(--t3)" },
    { id: "D", name: "Context, RAG & Agents", blurb: "Context engineering, memory architectures, production RAG, MCP & multi-agent loops", color: "var(--t4)" },
    { id: "E", name: "Multimodal, Realtime & Verticals", blurb: "Real-time voice WebRTC, generative world models, text-to-SQL, healthcare & embodied robotics", color: "var(--t5)" },
    { id: "F", name: "Evaluation, Security & Leadership", blurb: "LLM-as-a-judge, prompt defense, supply-chain AI-BOM, FinOps & enterprise system design", color: "var(--t6)" }
  ],
  areas: [
    {
      n: 1, id: "math-foundations", file: "01-math-foundations.html", tier: "A", title: "Mathematical Foundations & PyTorch Internals", weeks: "4–6 wks", prereqs: [],
      summary: "Linear algebra, tensor calculus, probability, optimization, autograd graphs and PyTorch compilation internals.",
      subs: [
        ["linear-algebra-tensors", "Linear algebra, SVD & tensor decompositions"],
        ["calculus-optimization", "Multivariate calculus, gradients & Muon/AdamW optimization"],
        ["probability-statistics", "Probability, hypothesis testing & distributions"],
        ["information-theory", "Information theory, entropy & KL divergence"],
        ["pytorch-autograd", "PyTorch internals: autograd, dynamic graphs & execution engine"],
        ["torch-compile-triton", "torch.compile, Inductor & Triton kernel generation"],
        ["memory-efficient-dataloader", "High-throughput DataLoader, pinned memory & worker multiprocessing"]
      ]
    },
    {
      n: 2, id: "classical-ml-hybrid", file: "02-classical-ml-hybrid.html", tier: "A", title: "Classical ML, Tabular Foundation & Hybrid Systems", weeks: "3–4 wks", prereqs: [1],
      summary: "Knowing when not to use an LLM: gradient boosted trees, TabPFN, hybrid routing and legacy pipeline interop.",
      subs: [
        ["supervised-unsupervised", "Supervised & unsupervised learning principles"],
        ["boosted-trees", "Gradient boosted trees: XGBoost, LightGBM & CatBoost"],
        ["when-not-to-use-llm", "When NOT to use an LLM: latency, cost & determinism"],
        ["tabular-foundation-models", "Tabular foundation models & TabPFN zero-shot inference"],
        ["hybrid-routing-architectures", "Hybrid architectures: routing between classical models & LLMs"],
        ["legacy-pipeline-interop", "Legacy ML/NLP/CV wrapping: SpaCy, scikit-learn & ONNX"],
        ["leakage-free-validation", "Leakage-free cross-validation, temporal backtesting & calibration"]
      ]
    },
    {
      n: 3, id: "data-engineering-pipelines", file: "03-data-engineering-pipelines.html", tier: "A", title: "AI Data Engineering & Real-Time Ingestion", weeks: "3–4 wks", prereqs: [1, 2],
      summary: "Change Data Capture (CDC), MinHash/LSH deduplication, columnar formats (Arrow/Lance) and unstructured streaming ETL.",
      subs: [
        ["cdc-incremental-indexing", "Incremental indexing & Change Data Capture (CDC) for real-time RAG"],
        ["minhash-lsh-dedup", "MinHash & Locality Sensitive Hashing (LSH) deduplication at scale"],
        ["columnar-storage-formats", "Columnar formats: Apache Arrow, Parquet & Lance for vector search"],
        ["webdataset-streaming", "WebDataset & streaming petabyte-scale multi-modal datasets"],
        ["unstructured-etl-pipelines", "Unstructured ETL: layout-aware PDF, OCR, audio & video extraction"],
        ["dataset-lineage-versioning", "Dataset lineage, versioning & catalog management (DVC, LakeFS)"],
        ["synthetic-data-filtering", "Synthetic trajectory generation & quality filtering pipelines"]
      ]
    },
    {
      n: 4, id: "transformer-internals", file: "04-transformer-internals.html", tier: "B", title: "Transformer Internals, Attention & Scaling Physics", weeks: "5–6 wks", prereqs: [1],
      summary: "MHA, MQA, GQA, MLA (DeepSeek), FlashAttention SRAM IO-awareness, RoPE/YaRN context scaling and KV cache bottlenecks.",
      subs: [
        ["scaled-dot-product-mha", "Scaled dot-product attention & Multi-Head Attention (MHA)"],
        ["mqa-gqa-mechanics", "Multi-Query (MQA) & Grouped-Query Attention (GQA) architectures"],
        ["mla-latent-attention", "Multi-Head Latent Attention (MLA) deep-dive (DeepSeek architecture)"],
        ["flash-attention-io", "FlashAttention: SRAM vs. HBM IO-awareness & online softmax tiling"],
        ["rope-yarn-context-scaling", "Rotary Position Embeddings (RoPE), YaRN & NTK-aware context scaling"],
        ["attention-sinks-streaming", "Attention sinks, streaming context & length generalization"],
        ["kv-cache-memory-math", "KV cache memory math: compute vs. memory bandwidth bottlenecks"]
      ]
    },
    {
      n: 5, id: "next-gen-architectures", file: "05-next-gen-architectures.html", tier: "B", title: "Next-Gen Architectures, MoE & Efficient Sequence Models", weeks: "4–5 wks", prereqs: [4],
      summary: "Mixture of Experts (MoE) load balancing, State Space Models (Mamba, Jamba), masked diffusion LMs and Test-Time Training (TTT).",
      subs: [
        ["moe-topk-routing", "Mixture of Experts (MoE): top-k routing, expert capacity & token dropping"],
        ["moe-load-balancing-losses", "MoE load balancing: auxiliary loss formulations & router z-loss"],
        ["ssm-mamba-foundations", "State Space Models (SSMs): S4, Mamba & selective scan mechanisms"],
        ["hybrid-attention-ssm", "Hybrid Attention-SSM architectures (Jamba & Griffin)"],
        ["discrete-diffusion-lms", "Discrete & masked diffusion language models"],
        ["test-time-training-ttt", "Test-Time Training (TTT) & linear attention recurrent updates"],
        ["compression-pruning-factorization", "Model compression: structured/unstructured pruning & layer dropping"]
      ]
    },
    {
      n: 6, id: "post-training-reasoning", file: "06-post-training-reasoning.html", tier: "B", title: "Post-Training, Alignment, RLVR & Reasoning Models", weeks: "4–5 wks", prereqs: [4, 5],
      summary: "SFT recipes, LoRA/DoRA, RLHF, DPO, RLVR, GRPO, reward hacking mitigation, test-time compute scaling and distillation.",
      subs: [
        ["sft-data-recipes", "Supervised Fine-Tuning (SFT) data recipes & format curation"],
        ["peft-lora-qlora-dora", "PEFT: LoRA, QLoRA & Weight-Decomposed Low-Rank Adaptation (DoRA)"],
        ["rlhf-reward-modeling", "Reinforcement Learning from Human Feedback (RLHF) & Bradley-Terry reward models"],
        ["dpo-implicit-rewards", "Direct Preference Optimization (DPO) & reference policy dynamics"],
        ["rlvr-grpo-reasoning", "Reinforcement Learning with Verifiable Rewards (RLVR) & GRPO"],
        ["reward-hacking-sycophancy", "Reward hacking, sycophancy & mode collapse prevention"],
        ["test-time-compute-search", "Test-time compute: search over thinking tokens, MCTS & verifier models"],
        ["distillation-synthetic-trajectories", "Model distillation & synthetic trajectory generation"]
      ]
    },
    {
      n: 7, id: "serving-optimization", file: "07-serving-optimization.html", tier: "C", title: "High-Throughput Serving & Engine Optimization", weeks: "4–5 wks", prereqs: [4],
      summary: "Continuous batching, PagedAttention, radix caching, chunked prefill, speculative decoding, and vLLM/SGLang runtimes.",
      subs: [
        ["continuous-iteration-batching", "Continuous & iteration-level batching mechanics"],
        ["paged-attention-virtual-memory", "PagedAttention & virtual memory allocation for KV cache pages"],
        ["prefix-radix-caching", "Prefix & radix caching for shared prompt prefixes and schemas"],
        ["chunked-prefill-disaggregation", "Chunked prefill & prefill-decode disaggregation (split worker nodes)"],
        ["serving-metrics-ttft-tpot", "Core serving metrics: TTFT, TPOT, ITL, goodput & concurrency"],
        ["speculative-decoding-draft", "Speculative decoding: draft models, Medusa, Eagle & acceptance rates"],
        ["engine-comparison-vllm-sglang", "Serving engine comparison: vLLM, SGLang & TensorRT-LLM"],
        ["cascade-routing-semantic-cache", "Cascade model routing & semantic embedding response caching"]
      ]
    },
    {
      n: 8, id: "quantization-edge", file: "08-quantization-edge.html", tier: "C", title: "Quantization, Low-Precision Formats & Edge AI", weeks: "3–4 wks", prereqs: [7],
      summary: "PTQ vs. QAT, FP8, INT8, AWQ, GPTQ, NVFP4, llama.cpp, Apple MLX, ExecuTorch, WebGPU and on-device SLM deployment.",
      subs: [
        ["quantization-theory-ptq-qat", "Quantization theory: Post-Training (PTQ) vs. Quantization-Aware (QAT)"],
        ["numerical-formats-fp8-int4", "Floating point vs. integer formats: FP16, BF16, FP8, INT8 & INT4"],
        ["weight-activation-awq-gptq", "Advanced weight-activation schemes: AWQ, GPTQ & NVFP4"],
        ["on-device-runtimes-llamacpp", "On-device runtimes: llama.cpp, Apple MLX, ExecuTorch & ONNX"],
        ["browser-mobile-webgpu", "In-browser & mobile AI: WebGPU, CoreML & NNAPI acceleration"],
        ["slm-resource-constraints", "Small Language Models (SLMs) under strict RAM, thermal & battery budgets"],
        ["low-rank-factorization-trimming", "Low-rank weight factorization & domain vocabulary trimming"]
      ]
    },
    {
      n: 9, id: "gpu-infra-clusters", file: "09-gpu-infra-clusters.html", tier: "C", title: "GPU Clusters, Triton Kernels & Cloud Infrastructure", weeks: "4–5 wks", prereqs: [1, 7],
      summary: "TP/PP/DP/FSDP parallelism, writing custom Triton kernels, Nsight profiling, K8s GPU scheduling (MIG/MPS) and RDMA networks.",
      subs: [
        ["distributed-parallelism-tp-pp-dp", "Distributed parallelism: Tensor (TP), Pipeline (PP), Data (DP) & FSDP"],
        ["triton-custom-kernels", "Writing custom GPU kernels in Triton: memory coalescing & SRAM tiling"],
        ["gpu-profiling-nsight-pytorch", "PyTorch Profiler & NVIDIA Nsight Systems GPU kernel profiling"],
        ["k8s-gpu-scheduling-mig-mps", "Kubernetes GPU scheduling: MIG (Multi-Instance GPU), MPS & time-slicing"],
        ["multi-node-networking-nccl", "Multi-node networking: RDMA, InfiniBand, RoCE & NCCL collective primitives"],
        ["gpu-autoscaling-metrics", "GPU autoscaling: queue depth, KV cache capacity & TTFT budgets"],
        ["hardware-diversity-tpu-rocm", "Hardware diversity: Google TPUs (XLA), AMD ROCm, AWS Trainium, Cerebras, Groq"]
      ]
    },
    {
      n: 10, id: "context-memory-systems", file: "10-context-memory-systems.html", tier: "D", title: "Context Engineering, Grammar Decoding & Memory Systems", weeks: "3–4 wks", prereqs: [4, 6],
      summary: "Lost-in-the-middle mitigations, provider prompt caching, constrained decoding (FSM/CFG), and episodic/semantic/procedural memory.",
      subs: [
        ["token-budgeting-middle-loss", "Token budgeting & attention degradation ('Lost in the Middle')"],
        ["provider-prompt-caching", "Provider prompt caching mechanics & prefix cache hit optimization"],
        ["constrained-decoding-fsm-cfg", "Constrained & grammar-guided decoding: FSM, CFG & JSON Schema enforcement"],
        ["pydantic-schema-engineering", "Pydantic schema engineering & self-healing JSON correction loops"],
        ["working-memory-compaction", "Working memory compaction & recursive context summarization"],
        ["longterm-memory-architectures", "Long-term memory architectures: episodic, semantic & procedural"],
        ["memory-conflict-temporal-decay", "Memory conflict resolution, temporal decay & state synchronization"]
      ]
    },
    {
      n: 11, id: "production-rag-search", file: "11-production-rag-search.html", tier: "D", title: "Production RAG, Multimodal Search & Knowledge Graphs", weeks: "4–5 wks", prereqs: [3, 10],
      summary: "Layout-aware parsing, Matryoshka embeddings, ColBERT late interaction, hybrid RRF, HNSW/DiskANN, and GraphRAG ontologies.",
      subs: [
        ["layout-aware-vlm-parsing", "Document parsing: layout-aware hierarchy & VLM document grounding"],
        ["chunking-parent-child-context", "Chunking strategies: semantic, parent-child hierarchical & contextual"],
        ["embeddings-matryoshka-colbert", "Embedding representations: Matryoshka embeddings & ColBERT late interaction"],
        ["sparse-retrieval-bm25-splade", "Sparse retrieval: BM25, SPLADE & learned lexical indexes"],
        ["hybrid-search-rrf-algorithms", "Hybrid search & Reciprocal Rank Fusion (RRF) algorithms"],
        ["cross-encoder-reranking-mmr", "Cross-encoder rerankers & Maximal Marginal Relevance (MMR)"],
        ["vector-indexes-hnsw-diskann", "Vector index internals: HNSW graph parameters, IVF-PQ & DiskANN"],
        ["rbac-security-pre-post-filtering", "Pre-filtering vs. post-filtering & enterprise RBAC/ACL security enforcement"],
        ["graphrag-entity-cypher-synthesis", "GraphRAG: ontology extraction, entity resolution & Cypher query synthesis"]
      ]
    },
    {
      n: 12, id: "agentic-systems-protocols", file: "12-agentic-systems-protocols.html", tier: "D", title: "Autonomous Agents, Protocols & Multi-Agent Systems", weeks: "5–6 wks", prereqs: [10, 11],
      summary: "Function calling APIs, Model Context Protocol (MCP), ReAct, durable execution state machines (Temporal) and microVM sandboxing.",
      subs: [
        ["function-calling-tool-design", "Function calling internals & LLM-friendly tool API ergonomics"],
        ["model-context-protocol-mcp", "Model Context Protocol (MCP): servers, tools, resources & prompts"],
        ["state-machines-vs-loops", "Deterministic state machines vs. autonomous agentic loops"],
        ["reasoning-react-plan-execute", "Agent patterns: ReAct, Plan-and-Execute, Reflexion & Self-Correction"],
        ["checkpointing-durable-temporal", "Agent checkpointing, time-travel debugging & durable workflows (Temporal)"],
        ["multi-agent-delegation-supervisor", "Multi-agent delegation: supervisor, peer-to-peer & context isolation"],
        ["agent-identity-a2a-oauth", "Agent identity & auth: A2A protocols, OAuth delegation & token scoping"],
        ["execution-sandboxing-firecracker", "Execution sandboxing: microVMs (Firecracker), gVisor & container isolation"]
      ]
    },
    {
      n: 13, id: "computer-use-coding-agents", file: "13-computer-use-coding-agents.html", tier: "D", title: "Browser, Computer-Use & Coding Agents", weeks: "4–5 wks", prereqs: [12],
      summary: "AXTree DOM serialization, Playwright CDP automation, visual coordinate grounding, tree-sitter AST parsing and diff verification.",
      subs: [
        ["axtree-dom-serialization", "Accessibility Tree (AXTree) extraction & DOM serialization for LLMs"],
        ["headless-browser-playwright-cdp", "Headless browser orchestration: Playwright, Puppeteer & Chrome DevTools Protocol"],
        ["visual-grounding-coordinate-clicks", "Visual grounding: coordinate-based clicking vs. semantic element targeting"],
        ["browser-session-sandbox-isolation", "Browser session isolation, cookie sandboxing & anti-bot evasion mechanics"],
        ["ast-parsing-tree-sitter-lsp", "AST parsing & code indexing: tree-sitter, language server protocol (LSP)"],
        ["diff-patch-generation-linting", "Diff & patch generation, syntax-tree verification & linting loops"],
        ["sandboxed-test-execution-pr", "Sandboxed test execution, test-driven iteration & git pull request synthesis"]
      ]
    },
    {
      n: 14, id: "realtime-speech-multimodal", file: "14-realtime-speech-multimodal.html", tier: "E", title: "Real-Time Audio, Speech & Multimodal Streaming", weeks: "4 wks", prereqs: [7, 10],
      summary: "WebRTC/WebSocket voice pipelines, VAD and conversational barge-in, native Speech-to-Speech, neural codecs and VLM video sampling.",
      subs: [
        ["webrtc-websocket-voice-pipelines", "Real-time voice architecture: WebSockets, WebRTC & audio media streams"],
        ["vad-barge-in-handling", "Voice Activity Detection (VAD) & conversational barge-in handling"],
        ["cascaded-vs-native-s2s", "Cascaded voice pipelines (ASR → LLM → TTS) vs. native Speech-to-Speech"],
        ["neural-audio-codecs-encodec-mimi", "Neural audio codecs: EnCodec, Mimi & discrete token audio modeling"],
        ["vlm-patch-projection-grounding", "Vision-Language Models (VLMs): image tokens, patch projection & UI grounding"],
        ["video-sampling-temporal-aggregation", "Video stream frame sampling, temporal aggregation & scene understanding"]
      ]
    },
    {
      n: 15, id: "generative-media-spatial", file: "15-generative-media-spatial.html", tier: "E", title: "Generative Media, World Models & Spatial AI", weeks: "3–4 wks", prereqs: [1],
      summary: "Diffusion math, flow-matching, ControlNet conditioning, video temporal consistency, digital avatars, and 3D Gaussian Splatting.",
      subs: [
        ["diffusion-flow-matching-math", "Diffusion & flow-matching mathematical foundations"],
        ["controlnet-ip-adapter-conditioning", "Conditioning mechanisms: ControlNet, IP-Adapter & cross-attention"],
        ["video-generation-temporal-consistency", "Video generation & temporal consistency across frames"],
        ["realtime-avatars-lipsync", "Real-time digital avatars, lip-sync pipelines & facial landmarks"],
        ["gaussian-splatting-nerfs", "3D Gaussian Splatting & Neural Radiance Fields (NeRFs)"],
        ["world-models-physical-simulation", "World models & simulation environments for physical and synthetic reasoning"]
      ]
    },
    {
      n: 16, id: "structured-data-analytics", file: "16-structured-data-analytics.html", tier: "E", title: "Structured Data, Text-to-SQL & Enterprise Analytics", weeks: "3–4 wks", prereqs: [3, 11],
      summary: "Text-to-SQL semantic layers, schema linking/pruning, sandboxed execution, time-series foundation models, and GNNs for fraud/risk.",
      subs: [
        ["semantic-layers-metric-definitions", "Text-to-SQL architecture: semantic layers & metric repository definitions"],
        ["schema-linking-table-pruning", "Schema linking, table pruning & zero-shot SQL generation"],
        ["read-only-db-sandboxing-limits", "Read-only database sandboxing, row-limits & query cost estimation"],
        ["nl-to-python-dataframe-execution", "Natural Language to Python & DataFrame execution (Pandas/Polars)"],
        ["time-series-foundation-models", "Time-series foundation models for zero-shot forecasting"],
        ["gnns-fraud-supply-chain", "Graph Neural Networks (GNNs) for fraud detection & supply chain networks"],
        ["marketplace-ai-multiobjective-ranking", "Commerce & marketplace AI: product attribute extraction & multi-objective ranking"]
      ]
    },
    {
      n: 17, id: "high-stakes-embodied-ai", file: "17-high-stakes-embodied-ai.html", tier: "E", title: "High-Stakes Verticals & Embodied Physical AI", weeks: "4 wks", prereqs: [12, 16],
      summary: "Healthcare FHIR/clinical safety, financial auditability, legal quote verification, robotics VLA models, and ROS2 control loops.",
      subs: [
        ["healthcare-ai-fhir-clinical-safety", "Healthcare AI: FHIR integration, ICD-10/SNOMED ontology & clinical safety"],
        ["finance-ai-deterministic-audit-trails", "Financial AI: time-series foundation models, deterministic audit & risk checks"],
        ["legal-ai-contract-quote-verification", "Legal AI: multi-document synthesis, contract cross-referencing & verbatim verification"],
        ["embodied-ai-vla-models", "Embodied AI & Vision-Language-Action (VLA) models"],
        ["sim-to-real-transfer-randomization", "Sim-to-Real transfer: domain randomization & robot simulation gyms"],
        ["ros2-sensor-fusion-safety-interlocks", "ROS2 integration, sensor fusion (Camera, LiDAR, IMU) & hardware safety interlocks"]
      ]
    },
    {
      n: 18, id: "evals-observability-diagnostics", file: "18-evals-observability-diagnostics.html", tier: "F", title: "Evaluation, Observability & Model Diagnostics", weeks: "3–4 wks", prereqs: [10, 12],
      summary: "Deterministic unit evals, retrieval NDCG, agent trajectories, LLM-as-a-judge calibration, OpenTelemetry, and Sparse Autoencoders.",
      subs: [
        ["deterministic-unit-evals", "Deterministic unit evals & test suites for probabilistic pipelines"],
        ["retrieval-metrics-ndcg-mrr", "Retrieval evaluation metrics: Recall@k, MRR, NDCG & Context Precision"],
        ["generation-agentic-trajectory-evals", "Generation & agentic trajectory evals: faithfulness & task completion"],
        ["llm-judge-rubric-calibration", "LLM-as-a-Judge: rubric design, calibration (Cohen's Kappa) & score anchoring"],
        ["judge-bias-mitigation", "Judge bias mitigation: position bias, verbosity bias & self-preference"],
        ["distributed-tracing-opentelemetry", "Distributed tracing & telemetry: OpenTelemetry, span hierarchies & latency percentiles"],
        ["model-diagnostics-sae-patching", "Model diagnostics: token logprobs, entropy, activation patching & Sparse Autoencoders (SAEs)"]
      ]
    },
    {
      n: 19, id: "security-governance-supply-chain", file: "19-security-governance-supply-chain.html", tier: "F", title: "AI Security, Red-Teaming & Supply Chain Governance", weeks: "3–4 wks", prereqs: [12, 18],
      summary: "Prompt injection, taint tracking, guardrails, least-privilege IAM, automated red-teaming, SafeTensors vulnerabilities, and EU AI Act.",
      subs: [
        ["prompt-injection-taint-tracking", "Prompt injection: direct, indirect, jailbreaks & multi-modal injection"],
        ["instruction-hierarchy-delimiters", "Instruction hierarchy, taint tracking & delimiter architecture"],
        ["guardrails-semantic-classifiers", "Input/output guardrails: NeMo Guardrails, Llama Guard & semantic classifiers"],
        ["least-privilege-iam-hitl-gates", "Least-privilege IAM, tool authorization & human-in-the-loop (HITL) gates"],
        ["automated-red-teaming-unlearning", "Automated red-teaming, adversarial fuzzing & machine unlearning"],
        ["artifact-security-safetensors-bom", "Artifact security: SafeTensors vs. pickle vulnerabilities & model checksums"],
        ["compliance-eu-ai-act-nist-rmf", "Regulatory frameworks & compliance: EU AI Act, NIST AI RMF, SOC2/HIPAA, AI-BOM"]
      ]
    },
    {
      n: 20, id: "system-design-finops-leadership", file: "20-system-design-finops-leadership.html", tier: "F", title: "AI System Design, FinOps & Technical Leadership", weeks: "4–5 wks", prereqs: [7, 12, 18, 19],
      summary: "Designing Cursor/Perplexity at scale, FinOps API vs self-hosted breakeven, resilience, AI-native SDLC, postmortems, and KPI leadership.",
      subs: [
        ["end-to-end-system-design-cursor-perplexity", "End-to-end AI system design: Cursor, Perplexity & Voice Copilot at scale"],
        ["finops-breakeven-mathematics", "AI FinOps: API vs. Serverless GPU vs. Self-Hosted breakeven mathematics"],
        ["compute-forecasting-rate-limiting", "Token & compute forecasting, multi-tenant chargebacks & rate-limiting (TPM/RPM)"],
        ["production-resilience-circuit-breakers", "Production resilience: exponential backoff, circuit breakers & multi-provider failover"],
        ["ai-native-sdlc-shadow-deployments", "AI-Native SDLC: prompt/eval versioning in git, shadow deployments & canary rollouts"],
        ["postmortem-engineering-root-cause", "Postmortem engineering: root-causing hallucination spikes & non-deterministic outages"],
        ["technical-leadership-board-kpis", "Technical leadership: translating probabilistic AI metrics into board-level business KPIs"]
      ]
    }
  ]
};
