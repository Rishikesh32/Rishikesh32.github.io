/* AI Architect Atlas — Interactive Systems Sizing, FinOps, Simulators & Decision Matrix */
(function () {
  "use strict";
  if (window.ArchitectTools) return;

  var modalContainer = null;

  function ensureModal() {
    if (modalContainer) return modalContainer;
    var existing = document.getElementById("architect-modal-root");
    if (existing) {
      modalContainer = existing;
      return existing;
    }
    var el = document.createElement("div");
    el.id = "architect-modal-root";
    el.className = "arch-modal-overlay";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = [
      '<div class="arch-modal-card" role="dialog" aria-modal="true">',
      '  <div class="arch-modal-head">',
      '    <div class="arch-modal-title-group">',
      '      <span class="arch-modal-badge" id="modal-badge">TOOL</span>',
      '      <h3 class="arch-modal-title" id="modal-title">Architectural Tool</h3>',
      '    </div>',
      '    <button class="arch-modal-close" id="modal-close-btn" aria-label="Close modal">✕</button>',
      '  </div>',
      '  <div class="arch-modal-body" id="modal-content"></div>',
      '</div>'
    ].join("\n");

    document.body.appendChild(el);
    modalContainer = el;

    el.querySelector("#modal-close-btn").addEventListener("click", closeModal);
    el.addEventListener("click", function (e) {
      if (e.target === el) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && el.classList.contains("open")) closeModal();
    });

    return el;
  }

  function openModal(title, badge, htmlContent) {
    var m = ensureModal();
    m.querySelector("#modal-title").textContent = title;
    m.querySelector("#modal-badge").textContent = badge;
    m.querySelector("#modal-content").innerHTML = htmlContent;
    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modalContainer) return;
    modalContainer.classList.remove("open");
    modalContainer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ================= 1. GPU VRAM & KV Cache Calculator ================= */
  function openVramCalc() {
    var content = [
      '<div class="tool-grid-2">',
      '  <div class="tool-controls">',
      '    <h4 class="tool-subtitle">Model & Sizing Parameters</h4>',
      '    <div class="tool-field">',
      '      <label>Model Architecture</label>',
      '      <select id="vram-model" class="tool-select">',
      '        <option value="8">Llama 3 / Qwen 2.5 (8B dense)</option>',
      '        <option value="14">Qwen 2.5 (14B dense)</option>',
      '        <option value="32">Qwen 2.5 (32B dense)</option>',
      '        <option value="70" selected>Llama 3.3 (70B dense)</option>',
      '        <option value="236">DeepSeek V2 (236B MoE · 21B active)</option>',
      '        <option value="671">DeepSeek V3 / R1 (671B MoE · 37B active)</option>',
      '      </select>',
      '    </div>',
      '    <div class="tool-field">',
      '      <label>Weight Precision (Quantization)</label>',
      '      <div class="tool-radio-group">',
      '        <label><input type="radio" name="vram-prec" value="2.0"> <b>FP16 / BF16</b> (2.0 B/w)</label>',
      '        <label><input type="radio" name="vram-prec" value="1.0" checked> <b>FP8</b> (1.0 B/w)</label>',
      '        <label><input type="radio" name="vram-prec" value="0.55"> <b>INT4 / AWQ</b> (0.55 B/w)</label>',
      '      </div>',
      '    </div>',
      '    <div class="tool-field">',
      '      <label>Attention Mechanism</label>',
      '      <div class="tool-radio-group">',
      '        <label><input type="radio" name="vram-attn" value="mha"> <b>MHA</b> (Multi-Head)</label>',
      '        <label><input type="radio" name="vram-attn" value="gqa" checked> <b>GQA</b> (Grouped-Query · 8 heads)</label>',
      '        <label><input type="radio" name="vram-attn" value="mla"> <b>MLA</b> (DeepSeek Latent 576-dim)</label>',
      '      </div>',
      '    </div>',
      '    <div class="tool-field">',
      '      <div class="tool-label-row"><label>Context Window</label><b id="vram-ctx-val">32,768 tokens</b></div>',
      '      <input type="range" id="vram-ctx" min="4096" max="131072" step="4096" value="32768" class="tool-slider">',
      '    </div>',
      '    <div class="tool-field">',
      '      <div class="tool-label-row"><label>Batch Concurrency (Active Streams)</label><b id="vram-batch-val">16 requests</b></div>',
      '      <input type="range" id="vram-batch" min="1" max="128" step="1" value="16" class="tool-slider">',
      '    </div>',
      '  </div>',
      '  <div class="tool-results">',
      '    <h4 class="tool-subtitle">VRAM Allocation & GPU Sizing</h4>',
      '    <div class="vram-meter-box">',
      '      <div class="vram-meter-bar">',
      '        <div class="vram-slice slice-weights" id="slice-w" style="width: 50%" title="Weights"></div>',
      '        <div class="vram-slice slice-kv" id="slice-kv" style="width: 35%" title="KV Cache"></div>',
      '        <div class="vram-slice slice-act" id="slice-act" style="width: 15%" title="CUDA & Activations"></div>',
      '      </div>',
      '      <div class="vram-legend">',
      '        <span><i class="dot dot-w"></i> Weights: <b id="val-w">70.0 GB</b></span>',
      '        <span><i class="dot dot-kv"></i> KV Cache: <b id="val-kv">42.2 GB</b></span>',
      '        <span><i class="dot dot-act"></i> Runtime & Activations: <b id="val-act">8.0 GB</b></span>',
      '      </div>',
      '    </div>',
      '    <div class="vram-total-card">',
      '      <div class="total-label">Total GPU VRAM Required</div>',
      '      <div class="total-val" id="val-total">120.2 GB</div>',
      '      <div class="total-rec" id="val-rec">Hardware: <b>2× NVIDIA H100 80GB SXM5 (TP=2)</b></div>',
      '    </div>',
      '    <div class="vram-insight" id="vram-insight">',
      '      💡 <b>Architectural Insight:</b> GQA reduces KV cache memory by <b>75%</b> compared to standard MHA. Switching to DeepSeek MLA saves another <b>82%</b>.',
      '    </div>',
      '  </div>',
      '</div>'
    ].join("\n");

    openModal("GPU VRAM & KV Cache Memory Sizing", "SIZING ENGINE", content);

    var selModel = document.getElementById("vram-model");
    var sliderCtx = document.getElementById("vram-ctx");
    var sliderBatch = document.getElementById("vram-batch");

    function recalc() {
      var params = parseFloat(selModel.value);
      var prec = parseFloat(document.querySelector('input[name="vram-prec"]:checked').value);
      var attn = document.querySelector('input[name="vram-attn"]:checked').value;
      var ctx = parseInt(sliderCtx.value, 10);
      var batch = parseInt(sliderBatch.value, 10);

      document.getElementById("vram-ctx-val").textContent = ctx.toLocaleString() + " tokens";
      document.getElementById("vram-batch-val").textContent = batch + " streams";

      // 1. Model weights
      var wGB = params * prec;

      // 2. KV cache per token per layer
      // Standard 70B: 80 layers, d_head=128
      var nLayers = params > 60 ? 80 : (params > 25 ? 64 : 32);
      var kvPerToken = 0;
      if (attn === "mha") {
        // 64 heads * 128 dim * 2 (K+V) * 2 bytes (FP16 KV)
        kvPerToken = nLayers * 64 * 128 * 2 * 2;
      } else if (attn === "gqa") {
        // 8 KV heads * 128 dim * 2 (K+V) * 2 bytes
        kvPerToken = nLayers * 8 * 128 * 2 * 2;
      } else if (attn === "mla") {
        // Latent 576 dim + RoPE 64 dim = 640 dim * 2 bytes
        kvPerToken = nLayers * 640 * 2;
      }
      var kvGB = (kvPerToken * ctx * batch) / (1024 * 1024 * 1024);

      // 3. Activations & CUDA runtime overhead
      var actGB = Math.max(4.0, (wGB + kvGB) * 0.08);

      var totalGB = wGB + kvGB + actGB;

      document.getElementById("val-w").textContent = wGB.toFixed(1) + " GB";
      document.getElementById("val-kv").textContent = kvGB.toFixed(1) + " GB";
      document.getElementById("val-act").textContent = actGB.toFixed(1) + " GB";
      document.getElementById("val-total").textContent = totalGB.toFixed(1) + " GB";

      // Bar percentages
      document.getElementById("slice-w").style.width = ((wGB / totalGB) * 100).toFixed(1) + "%";
      document.getElementById("slice-kv").style.width = ((kvGB / totalGB) * 100).toFixed(1) + "%";
      document.getElementById("slice-act").style.width = ((actGB / totalGB) * 100).toFixed(1) + "%";

      // Hardware recommendation
      var rec = "";
      if (totalGB <= 22) {
        rec = "Hardware: <b>1× RTX 4090 24GB</b> (Local / Edge Workstation)";
      } else if (totalGB <= 44) {
        rec = "Hardware: <b>1× A100 40GB</b> or <b>2× RTX 4090 (TP=2)</b>";
      } else if (totalGB <= 75) {
        rec = "Hardware: <b>1× NVIDIA A100 / H100 80GB SXM</b>";
      } else if (totalGB <= 150) {
        rec = "Hardware: <b>2× NVIDIA H100 80GB SXM (TP=2, NVLink)</b>";
      } else if (totalGB <= 300) {
        rec = "Hardware: <b>4× NVIDIA H100 80GB SXM (TP=4, NVLink)</b>";
      } else if (totalGB <= 600) {
        rec = "Hardware: <b>8× NVIDIA H100 80GB Pod (TP=8, Full NVLink)</b>";
      } else {
        var nodes = Math.ceil(totalGB / 600);
        rec = "Hardware: <b>" + (nodes * 8) + "× H100 GPUs (" + nodes + " Nodes with InfiniBand TP=8 + PP=" + nodes + ")</b>";
      }
      document.getElementById("val-rec").innerHTML = rec;

      var ins = "";
      if (attn === "mla") {
        ins = "💡 <b>DeepSeek MLA Advantage:</b> Compresses the KV cache into a 576-dim latent vector, achieving <b>93% lower KV memory</b> than MHA and allowing 10× higher concurrency at 128k context!";
      } else if (attn === "gqa") {
        ins = "💡 <b>GQA Advantage:</b> 8 KV heads cut memory bandwidth overhead by <b>75%</b> over MHA while preserving dense reasoning accuracy.";
      } else {
        ins = "⚠️ <b>MHA Memory Bottleneck:</b> Standard Multi-Head Attention allocates separate KV vectors per head, causing explosive KV memory consumption at high batch sizes.";
      }
      document.getElementById("vram-insight").innerHTML = ins;
    }

    selModel.addEventListener("change", recalc);
    sliderCtx.addEventListener("input", recalc);
    sliderBatch.addEventListener("input", recalc);
    document.querySelectorAll('input[name="vram-prec"], input[name="vram-attn"]').forEach(function (r) {
      r.addEventListener("change", recalc);
    });

    recalc();
  }

  /* ================= 2. FinOps Breakeven Simulator ================= */
  function openFinopsCalc() {
    var content = [
      '<div class="tool-grid-2">',
      '  <div class="tool-controls">',
      '    <h4 class="tool-subtitle">Traffic & Commercial API Tier</h4>',
      '    <div class="tool-field">',
      '      <div class="tool-label-row"><label>Monthly Input Tokens</label><b id="fo-in-val">200M tokens</b></div>',
      '      <input type="range" id="fo-in" min="10" max="2000" step="10" value="200" class="tool-slider">',
      '    </div>',
      '    <div class="tool-field">',
      '      <div class="tool-label-row"><label>Monthly Output Tokens</label><b id="fo-out-val">50M tokens</b></div>',
      '      <input type="range" id="fo-out" min="5" max="500" step="5" value="50" class="tool-slider">',
      '    </div>',
      '    <div class="tool-field">',
      '      <label>Commercial API Model Class</label>',
      '      <select id="fo-api-class" class="tool-select">',
      '        <option value="frontier" selected>Frontier (Claude 3.5 Sonnet / GPT-4.5) · $3.00 In / $15.00 Out per 1M</option>',
      '        <option value="standard">Standard (GPT-4o / Gemini 1.5 Pro) · $2.50 In / $10.00 Out per 1M</option>',
      '        <option value="slm">Economy (GPT-4o-mini / Haiku) · $0.15 In / $0.60 Out per 1M</option>',
      '      </select>',
      '    </div>',
      '    <div class="tool-field">',
      '      <label>Self-Hosted Dedicated GPU Cluster</label>',
      '      <select id="fo-gpu-class" class="tool-select">',
      '        <option value="1h100">1× H100 80GB SXM ($2.50/hr = ~$1,825 / mo)</option>',
      '        <option value="2h100">2× H100 80GB SXM ($5.00/hr = ~$3,650 / mo)</option>',
      '        <option value="8h100" selected>8× H100 80GB Pod ($20.00/hr = ~$14,600 / mo)</option>',
      '        <option value="8a100">8× A100 80GB Pod ($12.00/hr = ~$8,760 / mo)</option>',
      '      </select>',
      '    </div>',
      '  </div>',
      '  <div class="tool-results">',
      '    <h4 class="tool-subtitle">Monthly Cost & Breakeven Analysis</h4>',
      '    <div class="finops-compare-cards">',
      '      <div class="fo-card api-card">',
      '        <div class="fo-card-head">Commercial API Cost</div>',
      '        <div class="fo-card-num" id="fo-cost-api">$1,350 / mo</div>',
      '        <div class="fo-card-sub" id="fo-rate-api">Based on input & output pricing</div>',
      '      </div>',
      '      <div class="fo-card host-card">',
      '        <div class="fo-card-head">Self-Hosted GPU Cost</div>',
      '        <div class="fo-card-num" id="fo-cost-host">$14,600 / mo</div>',
      '        <div class="fo-card-sub">Fixed 24/7 cloud instance cost</div>',
      '      </div>',
      '    </div>',
      '    <div class="fo-verdict-card" id="fo-verdict">',
      '      <div class="verdict-tag" id="fo-vtag">STAY ON API</div>',
      '      <p id="fo-vtext">At this traffic level, commercial API is <b>$13,250 cheaper per month</b> than reserving dedicated GPU clusters.</p>',
      '    </div>',
      '    <div class="fo-breakeven-banner" id="fo-be-banner">',
      '      ⚖️ <b>Traffic Breakeven:</b> Breakeven occurs at <b>~1.85B total tokens/month</b>. Below this threshold, APIs win on cost; above it, dedicated vLLM self-hosting saves tens of thousands.',
      '    </div>',
      '  </div>',
      '</div>'
    ].join("\n");

    openModal("AI FinOps: API vs. Self-Hosted Breakeven Math", "FINOPS SIMULATOR", content);

    var sIn = document.getElementById("fo-in");
    var sOut = document.getElementById("fo-out");
    var selApi = document.getElementById("fo-api-class");
    var selGpu = document.getElementById("fo-gpu-class");

    function recalc() {
      var inM = parseFloat(sIn.value);
      var outM = parseFloat(sOut.value);

      document.getElementById("fo-in-val").textContent = inM + "M tokens";
      document.getElementById("fo-out-val").textContent = outM + "M tokens";

      var inRate = 3.0, outRate = 15.0;
      if (selApi.value === "standard") { inRate = 2.5; outRate = 10.0; }
      else if (selApi.value === "slm") { inRate = 0.15; outRate = 0.60; }

      var apiMonthly = (inM * inRate) + (outM * outRate);

      var hostMonthly = 14600;
      if (selGpu.value === "1h100") hostMonthly = 1825;
      else if (selGpu.value === "2h100") hostMonthly = 3650;
      else if (selGpu.value === "8a100") hostMonthly = 8760;

      document.getElementById("fo-cost-api").textContent = "$" + Math.round(apiMonthly).toLocaleString() + " / mo";
      document.getElementById("fo-cost-host").textContent = "$" + Math.round(hostMonthly).toLocaleString() + " / mo";

      var diff = hostMonthly - apiMonthly;
      var vtag = document.getElementById("fo-vtag");
      var vtext = document.getElementById("fo-vtext");
      var vcard = document.getElementById("fo-verdict");

      if (diff > 0) {
        vtag.textContent = "RECOMMENDATION: COMMERCIAL API";
        vtag.className = "verdict-tag tag-api";
        vtext.innerHTML = "At this traffic volume, commercial APIs are <b>$" + Math.round(diff).toLocaleString() + " cheaper per month</b> while delivering zero GPU maintenance overhead and automatic provider scaling.";
        vcard.style.borderColor = "var(--line)";
      } else {
        var savings = Math.abs(diff);
        vtag.textContent = "RECOMMENDATION: SELF-HOST vLLM CLUSTER";
        vtag.className = "verdict-tag tag-host";
        vtext.innerHTML = "🎉 Self-hosting saves <b>$" + Math.round(savings).toLocaleString() + " per month</b> (" + Math.round((savings / apiMonthly) * 100) + "% budget reduction) with dedicated throughput and complete data privacy!";
        vcard.style.borderColor = "var(--good)";
      }

      // Compute breakeven tokens
      var blendedRate = (inRate * 0.8 + outRate * 0.2); // assuming 4:1 in/out ratio
      var beTokensM = (hostMonthly / blendedRate) * 1.25;
      document.getElementById("fo-be-banner").innerHTML = "⚖️ <b>Traffic Breakeven Point:</b> Breakeven occurs at approximately <b>" + Math.round(beTokensM).toLocaleString() + "M tokens/month</b>. Prior to this volume, multi-tenant API is optimal. Beyond it, private vLLM clusters yield massive ROI.";
    }

    sIn.addEventListener("input", recalc);
    sOut.addEventListener("input", recalc);
    selApi.addEventListener("change", recalc);
    selGpu.addEventListener("change", recalc);

    recalc();
  }

  /* ================= 3. Architecture Decision Matrix ================= */
  function openMatrix() {
    var content = [
      '<div class="matrix-wrapper">',
      '  <div class="matrix-tabs">',
      '    <button class="matrix-tab active" data-tab="engines">Serving Engines</button>',
      '    <button class="matrix-tab" data-tab="adaptation">Model Adaptation</button>',
      '    <button class="matrix-tab" data-tab="alignment">Preference Alignment</button>',
      '    <button class="matrix-tab" data-tab="indexes">Vector & Search Indexes</button>',
      '  </div>',
      '  <div class="matrix-content" id="matrix-table-container"></div>',
      '</div>'
    ].join("\n");

    openModal("Architecture Decision Matrix · Technical Trade-offs", "DECISION ENGINE", content);

    var tables = {
      engines: [
        '<h4>Inference Serving Engines: vLLM vs. SGLang vs. TensorRT-LLM</h4>',
        '<div class="table-wrap"><table class="matrix-table">',
        '<thead><tr><th>Dimension</th><th>vLLM</th><th>SGLang</th><th>TensorRT-LLM</th></tr></thead>',
        '<tbody>',
        '<tr><td><b>Throughput (tokens/s)</b></td><td>Very High (PagedAttn)</td><td>Very High (RadixCache)</td><td><b>Ultra High</b> (Fused FP8)</td></tr>',
        '<tr><td><b>Prefix Caching</b></td><td>Hash-based chunk cache</td><td><b>Hierarchical Radix Tree</b></td><td>Custom KV cache pool</td></tr>',
        '<tr><td><b>Setup & Flexibility</b></td><td><b>Fastest (pip install)</b></td><td>Fast (Python/CUDA)</td><td>Complex (Build engines)</td></tr>',
        '<tr><td><b>Hardware Portability</b></td><td>NVIDIA, AMD, TPU, CPU</td><td>NVIDIA, AMD</td><td>NVIDIA Only</td></tr>',
        '<tr><td><b>Best Used For</b></td><td>Standard enterprise production services & multi-tenant APIs</td><td>Multi-turn agents, structured JSON decoding & code generation</td><td>Ultra low-latency SLA & high-volume homogenous inference</td></tr>',
        '</tbody></table></div>'
      ].join(""),

      adaptation: [
        '<h4>Model Adaptation: In-Context vs. RAG vs. LoRA vs. Full SFT</h4>',
        '<div class="table-wrap"><table class="matrix-table">',
        '<thead><tr><th>Criterion</th><th>Prompt / In-Context</th><th>Production RAG</th><th>PEFT / LoRA</th><th>Full SFT</th></tr></thead>',
        '<tbody>',
        '<tr><td><b>Compute Cost</b></td><td>Zero training cost</td><td>Low indexing cost</td><td>Medium (1–4 GPUs)</td><td>High (Cluster scale)</td></tr>',
        '<tr><td><b>Knowledge Updates</b></td><td>Instant</td><td>Real-time (CDC)</td><td>Requires retraining</td><td>Requires retraining</td></tr>',
        '<tr><td><b>Style & Tone Control</b></td><td>Moderate</td><td>Low</td><td><b>Exceptional</b></td><td><b>Maximum</b></td></tr>',
        '<tr><td><b>Catastrophic Forgetting</b></td><td>Zero risk</td><td>Zero risk</td><td>Extremely low</td><td>High risk</td></tr>',
        '<tr><td><b>Best Used For</b></td><td>Rapid prototyping & one-off queries</td><td>Dynamic company docs & fresh data grounding</td><td>Enforcing structured JSON, specialized jargon & tone</td><td>Novel domain foundation models (Healthcare, Legal, Code)</td></tr>',
        '</tbody></table></div>'
      ].join(""),

      alignment: [
        '<h4>Preference Alignment: PPO vs. DPO vs. GRPO / RLVR</h4>',
        '<div class="table-wrap"><table class="matrix-table">',
        '<thead><tr><th>Dimension</th><th>PPO (RLHF)</th><th>DPO</th><th>GRPO / RLVR (DeepSeek R1)</th></tr></thead>',
        '<tbody>',
        '<tr><td><b>Separate Reward Model</b></td><td>Required (Scalar model)</td><td><b>No</b> (Implicit in policy)</td><td>Optional (Rule-based verifier)</td></tr>',
        '<tr><td><b>Critic Network</b></td><td>Required (Value head)</td><td><b>No</b></td><td><b>No</b> (Group baseline)</td></tr>',
        '<tr><td><b>GPU Memory Overhead</b></td><td>Massive (4 models in RAM)</td><td>Low (2 models: policy + ref)</td><td><b>Low</b> (Policy + rule check)</td></tr>',
        '<tr><td><b>Training Stability</b></td><td>Notoriously unstable</td><td><b>Very High</b> (Supervised-like)</td><td><b>High</b> (Verifiable ground-truth)</td></tr>',
        '<tr><td><b>Best Used For</b></td><td>Legacy RLHF pipelines</td><td>General conversational alignment & safety</td><td>Reasoning models (Math, Coding, Logic search)</td></tr>',
        '</tbody></table></div>'
      ].join(""),

      indexes: [
        '<h4>Vector & Retrieval Index Architectures: HNSW vs. IVF-PQ vs. DiskANN vs. GraphRAG</h4>',
        '<div class="table-wrap"><table class="matrix-table">',
        '<thead><tr><th>Property</th><th>HNSW Graph</th><th>IVF-PQ</th><th>DiskANN</th><th>GraphRAG</th></tr></thead>',
        '<tbody>',
        '<tr><td><b>Query Latency</b></td><td><b>Ultra Fast (&lt; 2ms)</b></td><td>Fast (&lt; 5ms)</td><td>Fast (&lt; 6ms via SSD)</td><td>Moderate (100–300ms)</td></tr>',
        '<tr><td><b>RAM Consumption</b></td><td>High (In-memory graph)</td><td>Very Low (Quantized)</td><td><b>Minimal (Disk-native)</b></td><td>Moderate (Graph store)</td></tr>',
        '<tr><td><b>Recall Accuracy</b></td><td><b>98%+ Recall</b></td><td>85–92% Recall</td><td>95%+ Recall</td><td>High (Entity grounded)</td></tr>',
        '<tr><td><b>Multi-Hop Reasoning</b></td><td>None (Single vector)</td><td>None</td><td>None</td><td><b>Outstanding (Communities)</b></td></tr>',
        '<tr><td><b>Best Used For</b></td><td>Real-time production vector search (&lt; 10M docs)</td><td>Massive memory-constrained vector sets</td><td>Billion-scale cost-effective SSD retrieval</td><td>Complex cross-document synthesis & corporate intelligence</td></tr>',
        '</tbody></table></div>'
      ].join("")
    };

    var container = document.getElementById("matrix-table-container");
    container.innerHTML = tables.engines;

    document.querySelectorAll(".matrix-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".matrix-tab").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        container.innerHTML = tables[btn.getAttribute("data-tab")];
      });
    });
  }

  /* ================= 4. PagedAttention Dynamic Visualizer ================= */
  function openPagedAttnSim() {
    var content = [
      '<div class="sim-wrapper">',
      '  <div class="sim-controls-bar">',
      '    <button class="btn-chunky primary small" id="sim-add-req">➕ Dispatch Request (16 tokens)</button>',
      '    <button class="btn-chunky small" id="sim-step-token">⚡ Generate Token (Step +1)</button>',
      '    <button class="btn-chunky small" id="sim-release">🧹 Finish Request (Free Pages)</button>',
      '    <button class="btn-chunky small" id="sim-reset">↺ Reset</button>',
      '  </div>',
      '  <div class="sim-status-row">',
      '    <div class="sim-stat">Active Requests: <b id="sim-req-count">2</b></div>',
      '    <div class="sim-stat">Physical DRAM Pages: <b id="sim-page-count">12 / 32 Used</b></div>',
      '    <div class="sim-stat">Fragmentation Waste: <b style="color:var(--good)" id="sim-waste">1.8% (PagedAttn) vs 58.4% (Contiguous)</b></div>',
      '  </div>',
      '  <div class="sim-grid-layout">',
      '    <div class="sim-column">',
      '      <h5>Logical Request Block Tables</h5>',
      '      <div id="sim-logical-requests" class="sim-logical-list"></div>',
      '    </div>',
      '    <div class="sim-column">',
      '      <h5>Physical GPU Memory DRAM (32 Pages)</h5>',
      '      <div id="sim-dram-grid" class="sim-dram-grid"></div>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join("\n");

    openModal("PagedAttention & Virtual Memory Dynamic Simulator", "INTERACTIVE SIMULATOR", content);

    var reqs = [
      { id: "Req #1 (Chat)", color: "var(--accent)", pages: [4, 11, 19] },
      { id: "Req #2 (RAG)", color: "var(--t2)", pages: [2, 15, 27] }
    ];

    function renderSim() {
      // DRAM Grid
      var dram = document.getElementById("sim-dram-grid");
      if (!dram) return;
      var dramHtml = "";
      for (var i = 0; i < 32; i++) {
        var owner = reqs.find(function (r) { return r.pages.indexOf(i) >= 0; });
        var style = owner ? "background:" + owner.color + "; color:#fff; border-color:" + owner.color : "background:var(--surface-2);";
        dramHtml += '<div class="dram-block ' + (owner ? 'used' : 'free') + '" style="' + style + '">Page ' + i + '</div>';
      }
      dram.innerHTML = dramHtml;

      // Logical list
      var logList = document.getElementById("sim-logical-requests");
      var logHtml = "";
      reqs.forEach(function (r) {
        logHtml += '<div class="sim-req-card"><div class="sim-req-head" style="color:' + r.color + '"><b>' + r.id + '</b> (Virtual Pages)</div>';
        logHtml += '<div class="sim-req-pages">';
        r.pages.forEach(function (p, idx) {
          logHtml += '<span class="sim-page-badge">Block ' + idx + ' → <b>DRAM #' + p + '</b></span>';
        });
        logHtml += '</div></div>';
      });
      logList.innerHTML = logHtml || '<p class="muted">No active requests</p>';

      var usedCount = reqs.reduce(function (acc, r) { return acc + r.pages.length; }, 0);
      document.getElementById("sim-req-count").textContent = reqs.length;
      document.getElementById("sim-page-count").textContent = usedCount + " / 32 Used";
    }

    document.getElementById("sim-add-req").addEventListener("click", function () {
      if (reqs.length >= 5) return;
      var colors = ["var(--t1)", "var(--t3)", "var(--t4)", "var(--good)"];
      var freePages = [];
      for (var i = 0; i < 32; i++) {
        var taken = reqs.some(function (r) { return r.pages.indexOf(i) >= 0; });
        if (!taken) freePages.push(i);
      }
      if (freePages.length < 3) return;
      // pick 3 random free pages
      var chosen = [];
      for (var k = 0; k < 3; k++) {
        var idx = Math.floor(Math.random() * freePages.length);
        chosen.push(freePages.splice(idx, 1)[0]);
      }
      reqs.push({
        id: "Req #" + (reqs.length + 1) + " (Agent)",
        color: colors[reqs.length % colors.length],
        pages: chosen
      });
      renderSim();
    });

    document.getElementById("sim-step-token").addEventListener("click", function () {
      if (!reqs.length) return;
      var r = reqs[Math.floor(Math.random() * reqs.length)];
      var freePages = [];
      for (var i = 0; i < 32; i++) {
        var taken = reqs.some(function (x) { return x.pages.indexOf(i) >= 0; });
        if (!taken) freePages.push(i);
      }
      if (freePages.length) {
        r.pages.push(freePages[Math.floor(Math.random() * freePages.length)]);
        renderSim();
      }
    });

    document.getElementById("sim-release").addEventListener("click", function () {
      if (reqs.length) {
        reqs.shift();
        renderSim();
      }
    });

    document.getElementById("sim-reset").addEventListener("click", function () {
      reqs = [
        { id: "Req #1 (Chat)", color: "var(--accent)", pages: [4, 11, 19] },
        { id: "Req #2 (RAG)", color: "var(--t2)", pages: [2, 15, 27] }
      ];
      renderSim();
    });

    renderSim();
  }

  window.ArchitectTools = {
    openVramCalc: openVramCalc,
    openFinopsCalc: openFinopsCalc,
    openMatrix: openMatrix,
    openPagedAttnSim: openPagedAttnSim,
    close: closeModal
  };
})();
