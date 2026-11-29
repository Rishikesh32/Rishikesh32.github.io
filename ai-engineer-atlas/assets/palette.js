/* AI Architect Atlas — Global Command Palette (Cmd+K / Ctrl+K) & Instant Search */
(function () {
  "use strict";
  if (window.ArchitectPalette) return;

  var items = [];
  var modal, input, list, selectedIndex = 0;
  var isOpen = false;

  function initIndex() {
    if (items.length) return;
    if (!window.ATLAS) return;
    var A = window.ATLAS;

    // Quick tools
    items.push({
      type: "tool",
      title: "GPU VRAM & KV Cache Calculator",
      category: "Engineering Tool",
      desc: "Calculate model weights, MHA/GQA/MLA KV cache VRAM & GPU requirements",
      keywords: "vram memory gpu hardware sizing h100 a100 mha gqa mla deepseek cache",
      action: function () {
        closePalette();
        if (window.ArchitectTools && window.ArchitectTools.openVramCalc) {
          window.ArchitectTools.openVramCalc();
        } else {
          var prefix = location.pathname.indexOf("/topics/") >= 0 ? "" : "topics/";
          location.href = prefix + "11-inference.html#kv-cache";
        }
      }
    });

    items.push({
      type: "tool",
      title: "FinOps API vs. Self-Hosted Breakeven Simulator",
      category: "Engineering Tool",
      desc: "Simulate token volumes and calculate the exact cost breakeven for dedicated GPU clusters",
      keywords: "finops cost pricing api self-hosted vllm tokens breakeven budget economics",
      action: function () {
        closePalette();
        if (window.ArchitectTools && window.ArchitectTools.openFinopsCalc) {
          window.ArchitectTools.openFinopsCalc();
        } else {
          var prefix = location.pathname.indexOf("/topics/") >= 0 ? "" : "topics/";
          location.href = prefix + "13-system-design.html#tradeoffs";
        }
      }
    });

    items.push({
      type: "tool",
      title: "Architecture & Engineering Decision Matrix",
      category: "Engineering Tool",
      desc: "Compare serving engines, adaptation techniques, alignment recipes & vector indexes",
      keywords: "decision matrix trade-offs vllm sglang tensorrt lora rag ppo dpo grpo hnsw diskann",
      action: function () {
        closePalette();
        if (window.ArchitectTools && window.ArchitectTools.openMatrix) {
          window.ArchitectTools.openMatrix();
        }
      }
    });

    items.push({
      type: "tool",
      title: "PagedAttention Dynamic Visualizer",
      category: "Visual Simulator",
      desc: "Interactive continuous batching & virtual block table defragmenter simulation",
      keywords: "pagedattention vllm virtual memory dram pages fragmentation simulator",
      action: function () {
        closePalette();
        if (window.ArchitectTools && window.ArchitectTools.openPagedAttnSim) {
          window.ArchitectTools.openPagedAttnSim();
        } else {
          var prefix = location.pathname.indexOf("/topics/") >= 0 ? "" : "topics/";
          location.href = prefix + "11-inference.html#kv-cache";
        }
      }
    });

    items.push({
      type: "tool",
      title: "🏛️ AI Architect Atlas (Staff/Principal Systems)",
      category: "Companion Atlas",
      desc: "20 advanced architectural domains, cluster ops & frontier trade-offs",
      keywords: "architect staff principal cluster distributed hpc triton kernels",
      url: (location.pathname.indexOf("/topics/") >= 0 ? "../../ai-architect-atlas/index.html" : "../ai-architect-atlas/index.html")
    });

    items.push({
      type: "tool",
      title: "Daily Flashcard & Scenario Review Deck",
      category: "Spaced Review",
      desc: "Interactive engineering scenario challenges & active recall",
      keywords: "review flashcards scenarios challenges active recall spaced repetition",
      url: (location.pathname.indexOf("/topics/") >= 0 ? "../review.html" : "review.html")
    });

    items.push({
      type: "tool",
      title: "Master Revision Notes & Formulas",
      category: "Revision & Formulas",
      desc: "Chapter-wise notes, KaTeX equations, symbol breakdown tables, and Markdown export",
      keywords: "notes formulas revision equations symbols markdown download math cheatsheet",
      url: (location.pathname.indexOf("/topics/") >= 0 ? "../notes.html" : "notes.html")
    });

    // 20 Areas
    A.areas.forEach(function (a) {
      var tier = A.tiers.find(function (t) { return t.id === a.tier; });
      var prefix = location.pathname.indexOf("/topics/") >= 0 ? "" : "topics/";
      items.push({
        type: "area",
        title: String(a.n).padStart(2, "0") + " · " + a.title,
        category: "Domain · " + (tier ? tier.name : "Tier " + a.tier),
        desc: a.summary,
        keywords: a.title + " " + a.summary,
        url: prefix + a.file
      });

      // 142 Subtopics
      a.subs.forEach(function (s, idx) {
        items.push({
          type: "subtopic",
          title: s[1],
          category: "Area " + String(a.n).padStart(2, "0") + " · Subtopic " + (idx + 1),
          desc: "Deep dive in " + a.title,
          keywords: s[0] + " " + s[1] + " " + a.title,
          url: prefix + a.file + "#" + s[0]
        });
      });
    });
  }

  function createPaletteUI() {
    var existing = document.getElementById("cmd-palette-root");
    if (existing) {
      modal = existing;
      input = existing.querySelector(".cmd-palette-input");
      list = existing.querySelector(".cmd-palette-results");
      return;
    }

    var root = document.createElement("div");
    root.id = "cmd-palette-root";
    root.className = "cmd-palette-overlay";
    root.setAttribute("aria-hidden", "true");
    root.innerHTML = [
      '<div class="cmd-palette-card" role="dialog" aria-modal="true" aria-label="Command Palette">',
      '  <div class="cmd-palette-search-row">',
      '    <svg class="cmd-search-icon" width="18" height="18" style="width:18px;height:18px;flex:none;" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M17.5 17.5L12.5 12.5"/></svg>',
      '    <input class="cmd-palette-input" type="text" placeholder="Search 16 areas, 106 subtopics, tools & calculators... (Esc to close)" spellcheck="false" autocomplete="off">',
      '    <kbd class="cmd-kbd-esc">ESC</kbd>',
      '  </div>',
      '  <div class="cmd-palette-results" role="listbox"></div>',
      '  <div class="cmd-palette-footer">',
      '    <span><kbd>↑</kbd> <kbd>↓</kbd> to navigate</span>',
      '    <span><kbd>↵</kbd> to select</span>',
      '    <span><kbd>ESC</kbd> to dismiss</span>',
      '  </div>',
      '</div>'
    ].join("\n");

    document.body.appendChild(root);

    modal = root;
    input = root.querySelector(".cmd-palette-input");
    list = root.querySelector(".cmd-palette-results");

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closePalette();
    });

    var escBtn = root.querySelector(".cmd-kbd-esc");
    if (escBtn) escBtn.addEventListener("click", closePalette);

    input.addEventListener("input", function () {
      renderResults(input.value.trim().toLowerCase());
    });

    input.addEventListener("keydown", handleKeydown);
  }

  function handleKeydown(e) {
    var resultItems = list.querySelectorAll(".cmd-palette-item");
    if (e.key === "Escape") {
      closePalette();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (resultItems.length) {
        selectedIndex = (selectedIndex + 1) % resultItems.length;
        updateSelection(resultItems);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (resultItems.length) {
        selectedIndex = (selectedIndex - 1 + resultItems.length) % resultItems.length;
        updateSelection(resultItems);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (resultItems.length && resultItems[selectedIndex]) {
        resultItems[selectedIndex].click();
      }
    }
  }

  function updateSelection(resultItems) {
    resultItems.forEach(function (el, i) {
      if (i === selectedIndex) {
        el.classList.add("selected");
        el.scrollIntoView({ block: "nearest" });
      } else {
        el.classList.remove("selected");
      }
    });
  }

  function renderResults(q) {
    selectedIndex = 0;
    var filtered = items.filter(function (it) {
      if (!q) return it.type === "tool" || it.type === "area";
      return it.title.toLowerCase().indexOf(q) >= 0 ||
             it.desc.toLowerCase().indexOf(q) >= 0 ||
             it.category.toLowerCase().indexOf(q) >= 0;
    });

    if (!filtered.length) {
      list.innerHTML = '<div class="cmd-no-results">No architectural topics matching "<b>' + escapeHtml(q) + '</b>"</div>';
      return;
    }

    var html = "";
    filtered.slice(0, 30).forEach(function (it, idx) {
      var icon = it.type === "tool" ? '⚡' : (it.type === "area" ? '🏛️' : '📄');
      html += [
        '<div class="cmd-palette-item ' + (idx === 0 ? "selected" : "") + '" data-idx="' + idx + '" role="option">',
        '  <span class="cmd-item-icon">' + icon + '</span>',
        '  <div class="cmd-item-info">',
        '    <div class="cmd-item-title-row">',
        '      <span class="cmd-item-title">' + highlightMatch(it.title, q) + '</span>',
        '      <span class="cmd-item-cat">' + it.category + '</span>',
        '    </div>',
        '    <div class="cmd-item-desc">' + highlightMatch(it.desc, q) + '</div>',
        '  </div>',
        '</div>'
      ].join("");
    });

    list.innerHTML = html;

    var rendered = list.querySelectorAll(".cmd-palette-item");
    rendered.forEach(function (row, idx) {
      row.addEventListener("mouseenter", function () {
        selectedIndex = idx;
        updateSelection(rendered);
      });
      row.addEventListener("click", function () {
        var match = filtered[idx];
        if (match.action) {
          match.action();
        } else if (match.url) {
          closePalette();
          location.href = match.url;
        }
      });
    });
  }

  function highlightMatch(text, q) {
    if (!q) return escapeHtml(text);
    var idx = text.toLowerCase().indexOf(q);
    if (idx < 0) return escapeHtml(text);
    return escapeHtml(text.slice(0, idx)) + '<mark>' + escapeHtml(text.slice(idx, idx + q.length)) + '</mark>' + escapeHtml(text.slice(idx + q.length));
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function openPalette() {
    if (!items.length) initIndex();
    createPaletteUI();
    if (!modal) {
      modal = document.getElementById("cmd-palette-root");
    }
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    isOpen = true;
    if (!input && modal) {
      input = modal.querySelector(".cmd-palette-input");
    }
    if (input) {
      input.value = "";
      renderResults("");
      setTimeout(function () { input.focus(); }, 40);
    }
  }

  function closePalette() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    isOpen = false;
  }

  // Keyboard shortcut listener: Cmd+K or Ctrl+K, and global Escape to close
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      isOpen ? closePalette() : openPalette();
    } else if (e.key === "Escape" && isOpen) {
      closePalette();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initIndex();
      createPaletteUI();
    });
  } else {
    initIndex();
    createPaletteUI();
  }

  window.ArchitectPalette = {
    open: openPalette,
    close: closePalette
  };
})();
