/**
 * Professional Atlas Notes Controller & Distributable Markdown Guide Exporter
 * Generates textbook-grade, publishable notes with complete context:
 * - Chapter Overview & Executive Mental Model
 * - In-Depth Conceptual Modules & Lessons
 * - Architectural "Why It Matters in Production"
 * - Core Principles & Fundamental Key Ideas
 * - Production Pitfalls & High-Stakes Mistakes to Avoid
 * - Step-by-Step Deep-Dive Subsections with Formatted Code
 * - Mathematical & Algorithmic Formulations with KaTeX
 * - How to Say/Read Each Formula Out Loud (Spoken Phonetics)
 * - Step-by-Step Mathematical & Algorithmic Calculation Logic
 * - 5-Column Variable & Symbol Legend Breakdown Tables with Pronunciations
 * - Mastery Objectives Checklist
 */
(function() {
  'use strict';

  var activeChapterId = null;
  var currentSearchQuery = '';

  function initNotesApp() {
    if (!window.ATLAS_NOTES || !window.ATLAS_NOTES.length) {
      console.warn("No ATLAS_NOTES found.");
      return;
    }

    var hash = location.hash.replace('#', '').trim();
    var initial = window.ATLAS_NOTES.find(function(c) { return c.id === hash; }) || window.ATLAS_NOTES[0];
    activeChapterId = initial ? initial.id : null;

    renderSidebar(window.ATLAS_NOTES);
    renderMainContent();
    setupEventListeners();
    renderMath();
  }

  function renderSidebar(chapters) {
    var nav = document.getElementById('notes-sidebar-nav');
    if (!nav) return;

    var filtered = chapters.filter(function(ch) {
      if (!currentSearchQuery) return true;
      var q = currentSearchQuery.toLowerCase();
      var matchTitle = ch.title.toLowerCase().indexOf(q) >= 0;
      var matchMental = (ch.mental_model || '').toLowerCase().indexOf(q) >= 0;
      var matchFormula = (ch.formulas || []).some(function(f) {
        return f.name.toLowerCase().indexOf(q) >= 0 ||
               (f.intuition || '').toLowerCase().indexOf(q) >= 0 ||
               (f.spoken_reading || '').toLowerCase().indexOf(q) >= 0 ||
               (f.characters || []).some(function(c) {
                 return (c.name || '').toLowerCase().indexOf(q) >= 0 ||
                        (c.sym || '').toLowerCase().indexOf(q) >= 0 ||
                        (c.pronunciation || '').toLowerCase().indexOf(q) >= 0;
               });
      });
      var matchTopics = (ch.deep_dive_topics || []).some(function(t) {
        return t.title.toLowerCase().indexOf(q) >= 0 ||
               (t.lead || '').toLowerCase().indexOf(q) >= 0 ||
               (t.subsections || []).some(function(s) { return s.title.toLowerCase().indexOf(q) >= 0 || s.content.toLowerCase().indexOf(q) >= 0; });
      });
      return matchTitle || matchMental || matchFormula || matchTopics;
    });

    var countBadge = document.getElementById('notes-chapter-count');
    if (countBadge) {
      countBadge.textContent = filtered.length + ' / ' + chapters.length + ' Chapters';
    }

    if (filtered.length === 0) {
      nav.innerHTML = '<div class="notes-empty-search">No matching chapters or topics found.</div>';
      return;
    }

    nav.innerHTML = filtered.map(function(ch) {
      var isActive = ch.id === activeChapterId;
      var moduleCount = (ch.deep_dive_topics || []).length;
      var formulaCount = (ch.formulas || []).length;
      return [
        '<button type="button" class="notes-nav-item ' + (isActive ? 'active' : '') + '" data-chapter-id="' + ch.id + '">',
        '  <span class="notes-nav-num">CH ' + String(ch.num).padStart(2, '0') + '</span>',
        '  <span class="notes-nav-title">' + escapeHtml(ch.title) + '</span>',
        '  <span class="notes-nav-meta">' + moduleCount + ' modules · ' + formulaCount + ' formula' + (formulaCount === 1 ? '' : 's') + '</span>',
        '</button>'
      ].join('');
    }).join('');

    nav.querySelectorAll('.notes-nav-item').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var id = btn.getAttribute('data-chapter-id');
        selectChapter(id);
      });
    });
  }

  function selectChapter(id) {
    activeChapterId = id;
    if (history.replaceState) {
      history.replaceState(null, null, '#' + id);
    } else {
      location.hash = id;
    }

    document.querySelectorAll('.notes-nav-item').forEach(function(btn) {
      btn.classList.toggle('active', btn.getAttribute('data-chapter-id') === id);
    });

    renderMainContent();
    renderMath();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderMainContent() {
    var container = document.getElementById('notes-content-area');
    if (!container) return;

    var ch = window.ATLAS_NOTES.find(function(c) { return c.id === activeChapterId; }) || window.ATLAS_NOTES[0];
    if (!ch) {
      container.innerHTML = '<div class="notes-empty-state">Select a chapter from the sidebar to view full notes.</div>';
      return;
    }

    var html = [];

    // Header section
    html.push('<article class="notes-chapter-article">');
    html.push('  <header class="notes-chapter-header">');
    html.push('    <div class="notes-chapter-badge">Chapter ' + String(ch.num).padStart(2, '0') + ' · Comprehensive Knowledge Pack</div>');
    html.push('    <h1 class="notes-chapter-heading">' + escapeHtml(ch.title) + '</h1>');
    html.push('    <div class="notes-header-actions">');
    html.push('      <button type="button" class="notes-action-btn primary" id="btn-download-chapter" data-chapter-id="' + ch.id + '">');
    html.push('        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>');
    html.push('        Download Chapter Notes (.md)');
    html.push('      </button>');
    html.push('      <button type="button" class="notes-action-btn" onclick="window.print()">');
    html.push('        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>');
    html.push('        Print / Save PDF');
    html.push('      </button>');
    html.push('    </div>');
    html.push('  </header>');

    // Mental Model Executive Callout
    html.push('  <div class="notes-callout-mental">');
    html.push('    <div class="notes-callout-label">');
    html.push('      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>');
    html.push('      Executive Mental Model & Core Intuition');
    html.push('    </div>');
    html.push('    <p class="notes-callout-text">' + escapeHtml(ch.mental_model) + '</p>');
    html.push('  </div>');

    // Deep-Dive Curriculum Lessons
    if (ch.deep_dive_topics && ch.deep_dive_topics.length > 0) {
      html.push('  <section class="notes-curriculum-deep-dive">');
      html.push('    <h2 class="notes-section-subtitle">Comprehensive Curriculum Lessons & Deep Dives</h2>');

      ch.deep_dive_topics.forEach(function(t, tIdx) {
        html.push('    <div class="notes-topic-module-card">');
        html.push('      <div class="notes-topic-header">');
        html.push('        <span class="notes-topic-num">SECTION ' + (tIdx + 1) + '</span>');
        html.push('        <h3 class="notes-topic-title">' + escapeHtml(t.title) + '</h3>');
        html.push('      </div>');

        if (t.lead) {
          html.push('      <div class="notes-topic-lead">' + formatProse(t.lead) + '</div>');
        }

        if (t.why_it_matters) {
          html.push('      <div class="notes-why-box">');
          html.push('        <span class="notes-box-badge">PRODUCTION RELEVANCE</span>');
          html.push('        <div class="notes-box-content">' + formatProse(t.why_it_matters) + '</div>');
          html.push('      </div>');
        }

        // Key Ideas & Core Principles
        if (t.key_ideas && t.key_ideas.length > 0) {
          html.push('      <div class="notes-key-ideas-box">');
          html.push('        <div class="notes-box-title">💡 Core Principles & Key Insights:</div>');
          html.push('        <ul class="notes-styled-list">');
          t.key_ideas.forEach(function(ki) {
            html.push('          <li>' + formatProse(ki) + '</li>');
          });
          html.push('        </ul>');
          html.push('      </div>');
        }

        // Deep Walkthrough Subsections
        if (t.subsections && t.subsections.length > 0) {
          html.push('      <div class="notes-subsections-container">');
          t.subsections.forEach(function(sub) {
            html.push('        <div class="notes-subsection-item">');
            html.push('          <h4 class="notes-subsection-title">' + escapeHtml(sub.title) + '</h4>');
            html.push('          <div class="notes-subsection-body">' + formatProse(sub.content) + '</div>');
            html.push('        </div>');
          });
          html.push('      </div>');
        }

        // Standalone bullet points
        if (t.bullet_points && t.bullet_points.length > 0) {
          html.push('      <div class="notes-key-points-box">');
          html.push('        <div class="notes-box-title">Key Rules & Mechanism Details:</div>');
          html.push('        <ul class="notes-styled-list">');
          t.bullet_points.forEach(function(pt) {
            html.push('          <li>' + formatProse(pt) + '</li>');
          });
          html.push('        </ul>');
          html.push('      </div>');
        }

        // Common Pitfalls Callout
        if (t.pitfalls && t.pitfalls.length > 0) {
          html.push('      <div class="notes-pitfalls-box">');
          html.push('        <span class="notes-pitfall-badge">⚠️ COMMON MISTAKES & PRODUCTION PITFALLS</span>');
          html.push('        <ul class="notes-styled-list pitfall">');
          t.pitfalls.forEach(function(pf) {
            html.push('          <li>' + formatProse(pf) + '</li>');
          });
          html.push('        </ul>');
          html.push('      </div>');
        }

        // Code Implementations
        if (t.code_examples && t.code_examples.length > 0) {
          t.code_examples.forEach(function(c) {
            html.push('      <div class="notes-code-card">');
            html.push('        <div class="notes-code-header"><span>' + escapeHtml(c.language.toUpperCase()) + ' IMPLEMENTATION</span></div>');
            html.push('        <pre class="notes-code-pre"><code>' + escapeHtml(c.code) + '</code></pre>');
            html.push('      </div>');
          });
        }

        // Takeaway Objectives Checklist
        if (t.key_takeaways && t.key_takeaways.length > 0) {
          html.push('      <div class="notes-takeaways-pillbox">');
          html.push('        <strong>Mastery Objectives:</strong>');
          html.push('        <ul>');
          t.key_takeaways.forEach(function(tk) {
            html.push('          <li>✓ ' + escapeHtml(tk) + '</li>');
          });
          html.push('        </ul>');
          html.push('      </div>');
        }

        html.push('    </div>');
      });

      html.push('  </section>');
    }

    // Mathematical Formulations Section with Spoken Pronunciation & Step-by-Step Logic
    if (ch.formulas && ch.formulas.length > 0) {
      html.push('  <section class="notes-formulas-section">');
      html.push('    <h2 class="notes-section-subtitle">Mathematical & Algorithmic Formulations (With Pronunciation & Logic)</h2>');

      ch.formulas.forEach(function(f, idx) {
        html.push('    <div class="notes-formula-card">');
        html.push('      <div class="notes-formula-title-bar">');
        html.push('        <span class="notes-formula-idx">EQ ' + (idx + 1) + '</span>');
        html.push('        <h3 class="notes-formula-name">' + escapeHtml(f.name) + '</h3>');
        html.push('      </div>');

        // LaTeX Equation Display Box
        html.push('      <div class="notes-equation-box">');
        html.push('        <div class="katex-eq" data-tex="' + escapeAttr(f.tex) + '">\\[ ' + f.tex + ' \\]</div>');
        html.push('      </div>');

        // How to Say / Read this formula out loud
        if (f.spoken_reading) {
          html.push('      <div class="notes-spoken-box">');
          html.push('        <div class="notes-spoken-label">');
          html.push('          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>');
          html.push('          <span>HOW TO SAY / READ THIS FORMULA OUT LOUD:</span>');
          html.push('        </div>');
          html.push('        <p class="notes-spoken-text">"' + escapeHtml(f.spoken_reading) + '"</p>');
          html.push('      </div>');
        }

        // Step-by-Step Calculation Logic
        if (f.step_by_step && f.step_by_step.length > 0) {
          html.push('      <div class="notes-steps-box">');
          html.push('        <div class="notes-steps-title">🔍 Step-by-Step Mathematical &amp; Algorithmic Logic:</div>');
          html.push('        <ol class="notes-steps-list">');
          f.step_by_step.forEach(function(st) {
            html.push('          <li>' + escapeHtml(String(st).replace(/^\s*\d+\.\s*/, '')) + '</li>');
          });
          html.push('        </ol>');
          html.push('      </div>');
        }

        // Character / Symbol Breakdown Table with Spoken Word / Phonetic Pronunciation
        if (f.characters && f.characters.length > 0) {
          html.push('      <div class="notes-table-wrap">');
          html.push('        <table class="notes-character-table">');
          html.push('          <thead>');
          html.push('            <tr>');
          html.push('              <th style="width: 12%;">Symbol</th>');
          html.push('              <th style="width: 22%;">Spoken Word / Phonetic</th>');
          html.push('              <th style="width: 20%;">Variable / Role Name</th>');
          html.push('              <th style="width: 14%;">Math Type</th>');
          html.push('              <th style="width: 32%;">Explanation &amp; Physical Role</th>');
          html.push('            </tr>');
          html.push('          </thead>');
          html.push('          <tbody>');
          f.characters.forEach(function(c) {
            var typeStr = c.type || "Scalar / Tensor";
            var typeHtml = (typeStr.indexOf("\\") >= 0 || typeStr.indexOf("^") >= 0 || typeStr.indexOf("_") >= 0)
              ? '<span class="katex-inline" data-tex="' + escapeAttr(typeStr) + '">\\(' + typeStr + '\\)</span>'
              : '<code>' + escapeHtml(typeStr) + '</code>';

            html.push('            <tr>');
            html.push('              <td class="sym-cell"><span class="katex-inline" data-tex="' + escapeAttr(c.sym) + '">\\(' + c.sym + '\\)</span></td>');
            html.push('              <td class="pron-cell"><span class="pron-badge">' + escapeHtml(c.pronunciation || "symbol") + '</span></td>');
            html.push('              <td class="name-cell"><strong>' + escapeHtml(c.name) + '</strong></td>');
            html.push('              <td class="type-cell">' + typeHtml + '</td>');
            html.push('              <td class="desc-cell">' + escapeHtml(c.desc) + '</td>');
            html.push('            </tr>');
          });
          html.push('          </tbody>');
          html.push('        </table>');
          html.push('      </div>');
        }

        var intuitionText = f.intuition || f.explanation || '';
        if (intuitionText) {
          html.push('      <div class="notes-formula-intuition">');
          html.push('        <strong>Formula Intuition &amp; Physical Meaning:</strong> ' + escapeHtml(intuitionText));
          html.push('      </div>');
        }

        html.push('    </div>');
      });

      html.push('  </section>');
    }

    html.push('</article>');
    container.innerHTML = html.join('');

    var dlBtn = document.getElementById('btn-download-chapter');
    if (dlBtn) {
      dlBtn.addEventListener('click', function() {
        downloadSingleChapterMarkdown(ch);
      });
    }
  }

  function setupEventListeners() {
    var searchInput = document.getElementById('notes-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function(e) {
        currentSearchQuery = e.target.value.trim();
        renderSidebar(window.ATLAS_NOTES);
      });
    }

    var dlFullBtn = document.getElementById('btn-download-full-notes');
    if (dlFullBtn) {
      dlFullBtn.addEventListener('click', function() {
        downloadFullNotesMarkdown();
      });
    }
  }

  function renderMath() {
    if (window.renderMathInElement) {
      var contentArea = document.getElementById('notes-content-area');
      if (contentArea) {
        window.renderMathInElement(contentArea, {
          delimiters: [
            {left: '$$', right: '$$', display: true},
            {left: '\\[', right: '\\]', display: true},
            {left: '\\(', right: '\\)', display: false}
          ],
          ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
          throwOnError: false
        });
      }
    }
  }

  function downloadSingleChapterMarkdown(ch) {
    var siteName = document.title.split('·')[0].trim() || 'Atlas';
    var lines = [];
    lines.push('# ' + siteName + ' — Chapter ' + ch.num + ': ' + ch.title);
    lines.push('');
    lines.push('> **Executive Mental Model:** ' + ch.mental_model);
    lines.push('');
    lines.push('---');
    lines.push('');

    // Detailed Curriculum Modules
    if (ch.deep_dive_topics && ch.deep_dive_topics.length > 0) {
      lines.push('## 1. Comprehensive Study Notes & Conceptual Modules');
      lines.push('');
      ch.deep_dive_topics.forEach(function(t, idx) {
        lines.push('### 1.' + (idx + 1) + ' ' + t.title);
        lines.push('');
        if (t.lead) { lines.push(t.lead); lines.push(''); }
        if (t.why_it_matters) { lines.push('> **Production Relevance:** ' + t.why_it_matters); lines.push(''); }
        if (t.key_ideas && t.key_ideas.length > 0) {
          lines.push('#### Key Principles:');
          t.key_ideas.forEach(function(ki) { lines.push('- ' + ki); });
          lines.push('');
        }
        if (t.subsections && t.subsections.length > 0) {
          t.subsections.forEach(function(sub) {
            lines.push('#### ' + sub.title);
            lines.push('');
            lines.push(sub.content);
            lines.push('');
          });
        }
        if (t.bullet_points && t.bullet_points.length > 0) {
          lines.push('#### Core Takeaways:');
          t.bullet_points.forEach(function(pt) { lines.push('- ' + pt); });
          lines.push('');
        }
        if (t.pitfalls && t.pitfalls.length > 0) {
          lines.push('#### Common Pitfalls & Mistakes:');
          t.pitfalls.forEach(function(pf) { lines.push('- ⚠️ ' + pf); });
          lines.push('');
        }
        if (t.code_examples && t.code_examples.length > 0) {
          t.code_examples.forEach(function(c) {
            lines.push('```' + c.language);
            lines.push(c.code);
            lines.push('```');
            lines.push('');
          });
        }
        lines.push('---');
        lines.push('');
      });
    }

    // Formulas
    if (ch.formulas && ch.formulas.length > 0) {
      lines.push('## 2. Mathematical Formulations & Symbol Legends');
      lines.push('');
      ch.formulas.forEach(function(f, idx) {
        lines.push('### EQ ' + (idx + 1) + ': ' + f.name);
        lines.push('');
        lines.push('$$');
        lines.push(f.tex);
        lines.push('$$');
        lines.push('');
        if (f.spoken_reading) {
          lines.push('> **How to read out loud:** "' + f.spoken_reading + '"');
          lines.push('');
        }
        if (f.step_by_step && f.step_by_step.length > 0) {
          lines.push('**Step-by-Step Logic:**');
          f.step_by_step.forEach(function(st) { lines.push('- ' + st); });
          lines.push('');
        }
        if (f.characters && f.characters.length > 0) {
          lines.push('| Symbol | Spoken Word / Phonetic | Variable Name | Type | Description |');
          lines.push('| :--- | :--- | :--- | :--- | :--- |');
          f.characters.forEach(function(c) {
            lines.push('| `' + c.sym + '` | ' + (c.pronunciation || '-') + ' | ' + c.name + ' | `' + (c.type || '-') + '` | ' + c.desc.replace(/\|/g, '\\|') + ' |');
          });
          lines.push('');
        }
        if (f.intuition) {
          lines.push('**Intuition & Physical Meaning:** ' + f.intuition);
          lines.push('');
        }
        lines.push('---');
        lines.push('');
      });
    }

    lines.push('*Generated from ' + siteName + ' Master Study Pack · https://rishikeshombase.github.io/*');

    var filename = (ch.id || 'chapter-' + ch.num) + '-master-notes.md';
    triggerDownload(filename, lines.join('\n'));
  }

  function downloadFullNotesMarkdown() {
    var siteName = document.title.split('·')[0].trim() || 'Atlas';
    var lines = [];
    lines.push('# ' + siteName + ' — Complete Master Study Notes Pack');
    lines.push('');
    lines.push('> Comprehensive, publishable textbook notes covering all curriculum modules, production relevance, step-by-step walkthroughs, mathematical formulas, and code implementations.');
    lines.push('');
    lines.push('**Date Exported:** ' + new Date().toISOString().split('T')[0]);
    lines.push('**Total Chapters:** ' + window.ATLAS_NOTES.length);
    lines.push('');
    lines.push('---');
    lines.push('');

    window.ATLAS_NOTES.forEach(function(ch) {
      lines.push('# Chapter ' + ch.num + ': ' + ch.title);
      lines.push('');
      lines.push('> **Executive Mental Model:** ' + ch.mental_model);
      lines.push('');

      if (ch.deep_dive_topics && ch.deep_dive_topics.length > 0) {
        lines.push('## Comprehensive Curriculum Lessons');
        lines.push('');
        ch.deep_dive_topics.forEach(function(t, idx) {
          lines.push('### ' + ch.num + '.' + (idx + 1) + ' ' + t.title);
          lines.push('');
          if (t.lead) { lines.push(t.lead); lines.push(''); }
          if (t.why_it_matters) { lines.push('> **Production Relevance:** ' + t.why_it_matters); lines.push(''); }
          if (t.key_ideas && t.key_ideas.length > 0) {
            lines.push('#### Key Principles:');
            t.key_ideas.forEach(function(ki) { lines.push('- ' + ki); });
            lines.push('');
          }
          if (t.subsections && t.subsections.length > 0) {
            t.subsections.forEach(function(sub) {
              lines.push('#### ' + sub.title);
              lines.push('');
              lines.push(sub.content);
              lines.push('');
            });
          }
          if (t.bullet_points && t.bullet_points.length > 0) {
            lines.push('#### Core Takeaways:');
            t.bullet_points.forEach(function(pt) { lines.push('- ' + pt); });
            lines.push('');
          }
          if (t.pitfalls && t.pitfalls.length > 0) {
            lines.push('#### Common Pitfalls:');
            t.pitfalls.forEach(function(pf) { lines.push('- ⚠️ ' + pf); });
            lines.push('');
          }
          if (t.code_examples && t.code_examples.length > 0) {
            t.code_examples.forEach(function(c) {
              lines.push('```' + c.language);
              lines.push(c.code);
              lines.push('```');
              lines.push('');
            });
          }
        });
      }

      if (ch.formulas && ch.formulas.length > 0) {
        lines.push('## Mathematical Formulations');
        lines.push('');
        ch.formulas.forEach(function(f, idx) {
          lines.push('### EQ ' + (idx + 1) + ': ' + f.name);
          lines.push('');
          lines.push('$$');
          lines.push(f.tex);
          lines.push('$$');
          lines.push('');
          if (f.spoken_reading) {
            lines.push('> **How to read out loud:** "' + f.spoken_reading + '"');
            lines.push('');
          }
          if (f.step_by_step && f.step_by_step.length > 0) {
            lines.push('**Step-by-Step Logic:**');
            f.step_by_step.forEach(function(st) { lines.push('- ' + st); });
            lines.push('');
          }
          if (f.characters && f.characters.length > 0) {
            lines.push('| Symbol | Spoken Word / Phonetic | Variable Name | Type | Description |');
            lines.push('| :--- | :--- | :--- | :--- | :--- |');
            f.characters.forEach(function(c) {
              lines.push('| `' + c.sym + '` | ' + (c.pronunciation || '-') + ' | ' + c.name + ' | `' + (c.type || '-') + '` | ' + c.desc.replace(/\|/g, '\\|') + ' |');
            });
            lines.push('');
          }
          if (f.intuition) {
            lines.push('**Intuition:** ' + f.intuition);
            lines.push('');
          }
        });
      }

      lines.push('---');
      lines.push('');
    });

    lines.push('*Exported from ' + siteName + ' · Comprehensive Knowledge Pack*');

    var cleanSite = siteName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    triggerDownload(cleanSite + '-complete-professional-notes.md', lines.join('\n'));
  }

  function triggerDownload(filename, text) {
    var blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function() { URL.revokeObjectURL(url); }, 2000);
  }

  function formatInlineMd(rawEscaped) {
    return rawEscaped
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*\n]+)\*/g, "<em>$1</em>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function formatProse(text) {
    if (!text) return "";

    var blocks = [];
    function stash(htmlStr) {
      var token = "___NOTES_BLK_" + blocks.length + "___";
      blocks.push(htmlStr);
      return "\n\n" + token + "\n\n";
    }

    // 1. Extract triple-backtick code blocks first
    var processed = text.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, function(match, lang, code) {
      return stash(
        '<div class="notes-code-card">' +
        '  <div class="notes-code-header"><span>' + escapeHtml((lang || "python").toUpperCase()) + ' IMPLEMENTATION</span></div>' +
        '  <pre class="notes-code-pre"><code>' + escapeHtml(code.trim()) + '</code></pre>' +
        '</div>'
      );
    });

    // 2. Extract markdown tables (lines starting with |)
    processed = processed.replace(/((?:^\|.*\|[ \t]*(?:\n|$)){2,})/gm, function(tblBlock) {
      var rows = tblBlock.trim().split('\n').map(function(r) { return r.trim(); }).filter(Boolean);
      if (rows.length < 2 || rows[1].indexOf('---') < 0) return tblBlock;
      var parseCells = function(rowStr) {
        return rowStr.replace(/^\|/, '').replace(/\|$/, '').split('|').map(function(c) {
          return formatInlineMd(escapeHtml(c.replace(/\\\|/g, '|').trim()));
        });
      };
      var headers = parseCells(rows[0]);
      var bodyRows = rows.slice(2).map(parseCells);
      var out = ['<div class="notes-table-wrap"><table class="notes-inline-table"><thead><tr>'];
      headers.forEach(function(hd) { out.push('<th>' + hd + '</th>'); });
      out.push('</tr></thead><tbody>');
      bodyRows.forEach(function(br) {
        out.push('<tr>');
        br.forEach(function(cell) { out.push('<td>' + cell + '</td>'); });
        out.push('</tr>');
      });
      out.push('</tbody></table></div>');
      return stash(out.join(''));
    });

    // 3. Extract #### and ### headings
    processed = processed.replace(/^#{3,4}\s+(.+)$/gm, function(match, headingText) {
      var isExample = /worked example/i.test(headingText);
      var cls = isExample ? 'notes-inline-heading example' : 'notes-inline-heading';
      return stash('<div class="' + cls + '">' + formatInlineMd(escapeHtml(headingText.trim())) + '</div>');
    });

    // 4. Split paragraphs & bullet lists cleanly
    var chunks = processed.split(/\n{2,}/);
    var rendered = chunks.map(function(chunk) {
      var trimmed = chunk.trim();
      if (!trimmed) return '';
      var placeholderMatch = trimmed.match(/^___NOTES_BLK_(\d+)___$/);
      if (placeholderMatch) {
        return blocks[parseInt(placeholderMatch[1], 10)];
      }
      var lines = trimmed.split('\n');
      var allBullets = lines.every(function(l) { return /^\s*-\s+/.test(l); });
      if (allBullets) {
        var lis = lines.map(function(l) {
          return '<li>' + formatInlineMd(escapeHtml(l.replace(/^\s*-\s+/, ''))) + '</li>';
        }).join('');
        return '<ul class="notes-inline-list">' + lis + '</ul>';
      }
      return '<p>' + formatInlineMd(escapeHtml(trimmed)).replace(/\n/g, '<br>') + '</p>';
    }).filter(Boolean).join('');

    // Fallback if any placeholder stayed inline
    blocks.forEach(function(blkHtml, idx) {
      rendered = rendered.replace("___NOTES_BLK_" + idx + "___", blkHtml);
    });

    return rendered;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  window.AtlasNotesApp = {
    init: initNotesApp,
    selectChapter: selectChapter,
    downloadFull: downloadFullNotesMarkdown,
    downloadChapter: downloadSingleChapterMarkdown
  };

  document.addEventListener('DOMContentLoaded', function() {
    initNotesApp();
  });
})();
