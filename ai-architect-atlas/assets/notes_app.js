/**
 * Universal Atlas Notes Controller & Professional Markdown Pack Exporter
 * Renders complete, publishable, textbook-grade study notes covering:
 * - Executive Mental Models & Intuition
 * - Deep-Dive Conceptual Modules & Architectural Breakdowns
 * - Mathematical & Algorithmic Formulations with KaTeX
 * - 4-Column Variable & Symbol Legend Breakdown Tables
 * - Production Code Implementations & Edge-Case Callouts
 * - Key Takeaways & Exam/Interview Review Checklists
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
               (f.characters || []).some(function(c) { return (c.name || '').toLowerCase().indexOf(q) >= 0 || (c.sym || '').toLowerCase().indexOf(q) >= 0; });
      });
      var matchDeepTopics = (ch.deep_dive_topics || []).some(function(t) {
        return t.title.toLowerCase().indexOf(q) >= 0 ||
               (t.lead || '').toLowerCase().indexOf(q) >= 0 ||
               (t.subsections || []).some(function(s) { return s.title.toLowerCase().indexOf(q) >= 0 || s.content.toLowerCase().indexOf(q) >= 0; });
      });
      return matchTitle || matchMental || matchFormula || matchDeepTopics;
    });

    var countBadge = document.getElementById('notes-chapter-count');
    if (countBadge) {
      countBadge.textContent = filtered.length + ' / ' + chapters.length + ' Chapters';
    }

    if (filtered.length === 0) {
      nav.innerHTML = '<div class="notes-empty-search">No matching curriculum topics or notes found.</div>';
      return;
    }

    nav.innerHTML = filtered.map(function(ch) {
      var isActive = ch.id === activeChapterId;
      var topicCount = (ch.deep_dive_topics || []).length;
      var formulaCount = (ch.formulas || []).length;
      return [
        '<button type="button" class="notes-nav-item ' + (isActive ? 'active' : '') + '" data-chapter-id="' + ch.id + '">',
        '  <span class="notes-nav-num">CH ' + String(ch.num).padStart(2, '0') + '</span>',
        '  <span class="notes-nav-title">' + escapeHtml(ch.title) + '</span>',
        '  <span class="notes-nav-meta">' + topicCount + ' modules · ' + formulaCount + ' formula' + (formulaCount === 1 ? '' : 's') + '</span>',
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
      container.innerHTML = '<div class="notes-empty-state">Select a chapter from the sidebar to view comprehensive notes.</div>';
      return;
    }

    var html = [];

    // Header section
    html.push('<article class="notes-chapter-article">');
    html.push('  <header class="notes-chapter-header">');
    html.push('    <div class="notes-chapter-badge">Chapter ' + String(ch.num).padStart(2, '0') + ' Master Study Guide</div>');
    html.push('    <h1 class="notes-chapter-heading">' + escapeHtml(ch.title) + '</h1>');
    html.push('    <div class="notes-header-actions">');
    html.push('      <button type="button" class="notes-action-btn primary" id="btn-download-chapter" data-chapter-id="' + ch.id + '">');
    html.push('        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>');
    html.push('        Download Full Chapter Notes (.md)');
    html.push('      </button>');
    html.push('      <button type="button" class="notes-action-btn" onclick="window.print()">');
    html.push('        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>');
    html.push('        Print / Save PDF');
    html.push('      </button>');
    html.push('    </div>');
    html.push('  </header>');

    // Mental Model Callout
    html.push('  <div class="notes-callout-mental">');
    html.push('    <div class="notes-callout-label">');
    html.push('      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>');
    html.push('      Executive Mental Model & Core Intuition');
    html.push('    </div>');
    html.push('    <p class="notes-callout-text">' + escapeHtml(ch.mental_model) + '</p>');
    html.push('  </div>');

    // Deep-Dive Curriculum Modules
    if (ch.deep_dive_topics && ch.deep_dive_topics.length > 0) {
      html.push('  <section class="notes-curriculum-deep-dive">');
      html.push('    <h2 class="notes-section-subtitle">Comprehensive Curriculum Deep Dives & Lessons</h2>');

      ch.deep_dive_topics.forEach(function(t, tIdx) {
        html.push('    <div class="notes-topic-module-card">');
        html.push('      <div class="notes-topic-header">');
        html.push('        <span class="notes-topic-num">MODULE ' + (tIdx + 1) + '</span>');
        html.push('        <h3 class="notes-topic-title">' + escapeHtml(t.title) + '</h3>');
        html.push('      </div>');

        if (t.lead) {
          html.push('      <p class="notes-topic-lead">' + escapeHtml(t.lead) + '</p>');
        }

        if (t.why_it_matters) {
          html.push('      <div class="notes-why-box">');
          html.push('        <strong>Why It Matters in Production:</strong> ' + escapeHtml(t.why_it_matters));
          html.push('      </div>');
        }

        // Subsections walkthroughs
        if (t.subsections && t.subsections.length > 0) {
          html.push('      <div class="notes-subsections-container">');
          t.subsections.forEach(function(sub) {
            html.push('        <div class="notes-subsection-item">');
            html.push('          <h4 class="notes-subsection-title">' + escapeHtml(sub.title) + '</h4>');
            html.push('          <div class="notes-subsection-body">' + formatMarkdownToHtml(sub.content) + '</div>');
            html.push('        </div>');
          });
          html.push('      </div>');
        }

        // Bullet Points
        if (t.bullet_points && t.bullet_points.length > 0) {
          html.push('      <div class="notes-key-points-box">');
          html.push('        <h4 class="notes-key-points-title">Core Principles & Rules of Thumb:</h4>');
          html.push('        <ul class="notes-key-points-list">');
          t.bullet_points.forEach(function(pt) {
            html.push('          <li>' + formatMarkdownToHtml(pt) + '</li>');
          });
          html.push('        </ul>');
          html.push('      </div>');
        }

        // Code Samples
        if (t.code_examples && t.code_examples.length > 0) {
          t.code_examples.forEach(function(c) {
            html.push('      <div class="notes-code-card">');
            html.push('        <div class="notes-code-header"><span>' + escapeHtml(c.language.toUpperCase()) + ' IMPLEMENTATION</span></div>');
            html.push('        <pre class="notes-code-pre"><code>' + escapeHtml(c.code) + '</code></pre>');
            html.push('      </div>');
          });
        }

        // Takeaway checklist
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

        html.push('    </div>'); // /notes-topic-module-card
      });

      html.push('  </section>');
    }

    // Mathematical Formulations Section
    if (ch.formulas && ch.formulas.length > 0) {
      html.push('  <section class="notes-formulas-section">');
      html.push('    <h2 class="notes-section-subtitle">Mathematical & Algorithmic Formulations</h2>');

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

        // Character / Symbol Breakdown Table
        if (f.characters && f.characters.length > 0) {
          html.push('      <div class="notes-table-wrap">');
          html.push('        <table class="notes-character-table">');
          html.push('          <thead>');
          html.push('            <tr>');
          html.push('              <th style="width: 14%;">Symbol</th>');
          html.push('              <th style="width: 26%;">Character / Variable Name</th>');
          html.push('              <th style="width: 18%;">Mathematical Type</th>');
          html.push('              <th style="width: 42%;">Operational Explanation & Intuition</th>');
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
            html.push('              <td class="name-cell"><strong>' + escapeHtml(c.name) + '</strong></td>');
            html.push('              <td class="type-cell">' + typeHtml + '</td>');
            html.push('              <td class="desc-cell">' + escapeHtml(c.desc) + '</td>');
            html.push('            </tr>');
          });
          html.push('          </tbody>');
          html.push('        </table>');
          html.push('      </div>');
        }

        if (f.intuition) {
          html.push('      <div class="notes-formula-intuition">');
          html.push('        <strong>Formula Intuition:</strong> ' + escapeHtml(f.intuition));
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
            {left: '\\(', right: '\\)', display: false},
            {left: '$', right: '$', display: false}
          ],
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
        if (t.lead) {
          lines.push(t.lead);
          lines.push('');
        }
        if (t.why_it_matters) {
          lines.push('> **Why it matters:** ' + t.why_it_matters);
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
          lines.push('**Key Takeaways & Core Concepts:**');
          lines.push('');
          t.bullet_points.forEach(function(pt) {
            lines.push('- ' + pt);
          });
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
        if (f.characters && f.characters.length > 0) {
          lines.push('| Symbol | Variable Name | Type | Description |');
          lines.push('| :--- | :--- | :--- | :--- |');
          f.characters.forEach(function(c) {
            lines.push('| `' + c.sym + '` | ' + c.name + ' | `' + (c.type || '-') + '` | ' + c.desc.replace(/\|/g, '\\|') + ' |');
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
    lines.push('# ' + siteName + ' — Complete Master Study Notes, Deep Dives & Formulas Pack');
    lines.push('');
    lines.push('> Complete, publishable, distributable course notes covering all chapters, detailed conceptual breakdowns, architecture trade-offs, code samples, and mathematical derivations.');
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
        lines.push('## Comprehensive Conceptual Modules');
        lines.push('');
        ch.deep_dive_topics.forEach(function(t, idx) {
          lines.push('### ' + ch.num + '.' + (idx + 1) + ' ' + t.title);
          lines.push('');
          if (t.lead) { lines.push(t.lead); lines.push(''); }
          if (t.why_it_matters) { lines.push('> **Why it matters:** ' + t.why_it_matters); lines.push(''); }
          if (t.subsections && t.subsections.length > 0) {
            t.subsections.forEach(function(sub) {
              lines.push('#### ' + sub.title);
              lines.push('');
              lines.push(sub.content);
              lines.push('');
            });
          }
          if (t.bullet_points && t.bullet_points.length > 0) {
            lines.push('**Key Takeaways:**');
            t.bullet_points.forEach(function(pt) { lines.push('- ' + pt); });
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
          if (f.characters && f.characters.length > 0) {
            lines.push('| Symbol | Variable Name | Type | Description |');
            lines.push('| :--- | :--- | :--- | :--- |');
            f.characters.forEach(function(c) {
              lines.push('| `' + c.sym + '` | ' + c.name + ' | `' + (c.type || '-') + '` | ' + c.desc.replace(/\|/g, '\\|') + ' |');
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

  function formatMarkdownToHtml(md) {
    if (!md) return '';
    var h = escapeHtml(md)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n/g, '<br>');
    return '<p>' + h + '</p>';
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
