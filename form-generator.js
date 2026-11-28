var NFG=(()=>{var o=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var l=o((u,s)=>{s.exports=`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Note Form Generator</title>
    <style>
      :root {
        --bg: #f3f6fb;
        --card: #ffffff;
        --text: #16181d;
        --accent: #1f6fd1;
        --accent-text: #ffffff;
        --muted: #586274;
        --border: #d5dde9;
        --panel: #f7f9fd;
        --input-bg: #ffffff;
        --ghost-bg: #eef4ff;
        --ghost-border: #c6dafa;
        --warn: #c93c3c;
        --tab-active-bg: #ffffff;
        --code-bg: #eef2f8;
        --focus: rgba(31, 111, 209, 0.35);
        --measure: 78ch;
      }
      .dark {
        --bg: #0b1220;
        --card: #111a2a;
        --text: #e6eef8;
        --accent: #4aa3ff;
        --accent-text: #06111f;
        --muted: #9fb2c8;
        --border: #2a3a52;
        --panel: #0c1525;
        --input-bg: #0c1525;
        --ghost-bg: #16253b;
        --ghost-border: #2c4566;
        --warn: #e46464;
        --tab-active-bg: #16253b;
        --code-bg: #1a2638;
        --focus: rgba(74, 163, 255, 0.45);
      }
      *,
      *::before,
      *::after {
        box-sizing: border-box;
      }
      html {
        color-scheme: light;
      }
      html.dark {
        color-scheme: dark;
      }
      body {
        font-family: Segoe UI, Roboto, Helvetica, Arial, sans-serif;
        font-size: 15px;
        line-height: 1.5;
        margin: 0;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        background: var(--bg);
        color: var(--text);
        transition: background 0.18s, color 0.18s;
      }
      button,
      input,
      select,
      textarea {
        font: inherit;
        color: inherit;
      }
      code,
      pre,
      textarea {
        font-family: Consolas, 'Cascadia Mono', Menlo, monospace;
      }
      code {
        font-size: 0.92em;
        background: var(--code-bg);
        padding: 0 4px;
        border-radius: 4px;
      }
      .container {
        width: calc(100% - 32px);
        max-width: 1100px;
        margin: 16px auto;
        padding: 0 24px 24px;
        background: var(--card);
        border: 1px solid var(--border);
        border-radius: 10px;
        box-shadow: 0 6px 18px rgba(2, 6, 23, 0.06);
      }
      .top {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 8px 16px;
        position: sticky;
        top: 0;
        z-index: 3;
        margin: 0 -24px;
        padding: 14px 24px 0;
        background: var(--card);
        border-radius: 10px 10px 0 0;
      }
      .top h1 {
        flex: 0 0 auto;
      }
      .top-controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        white-space: nowrap;
      }
      .top-controls > * {
        margin-left: 0 !important;
      }
      h1 {
        font-size: 20px;
        margin: 0;
      }
      .tabs {
        display: flex;
        flex: 1 0 100%;
        gap: 4px;
        margin: 0 -24px;
        padding: 0 24px;
        border-bottom: 1px solid var(--border);
        overflow-x: auto;
        white-space: nowrap;
        -webkit-overflow-scrolling: touch;
        background: var(--card);
      }
      .tab {
        padding: 10px 16px;
        cursor: pointer;
        border: 1px solid transparent;
        border-bottom: 0;
        border-radius: 8px 8px 0 0;
        color: var(--muted);
        flex: 0 0 auto;
        font-weight: 500;
      }
      .tab:hover {
        color: var(--text);
      }
      .tab.right {
        margin-left: auto;
      }
      .tab.right ~ .tab.right {
        margin-left: 0;
      }
      .tab.active {
        background: var(--tab-active-bg);
        color: var(--accent);
        border-color: var(--border);
        box-shadow: inset 0 3px 0 var(--accent);
        margin-bottom: -1px;
      }
      .tab[draggable='true'] {
        cursor: grab;
      }
      .tab.dragging {
        opacity: 0.45;
      }
      .tab.drop-before {
        box-shadow: inset 3px 0 0 var(--accent);
      }
      .tab.drop-after {
        box-shadow: inset -3px 0 0 var(--accent);
      }
      .tab-content {
        padding: 16px 0 0;
      }
      .tab-content > label:first-child {
        font-size: 18px;
      }
      .field {
        margin-bottom: 14px;
      }
      label {
        display: block;
        margin-bottom: 4px;
        font-weight: 600;
      }
      input:not([type='checkbox']):not([type='radio']),
      select,
      textarea {
        width: 100%;
        min-height: 38px;
        padding: 7px 10px;
        border: 1px solid var(--border);
        border-radius: 6px;
        background: var(--input-bg);
        color: var(--text);
      }
      textarea {
        line-height: 1.45;
        resize: vertical;
      }
      .generated-form textarea {
        font-family: inherit;
      }
      textarea[readonly] {
        background: var(--panel);
      }
      input:focus-visible,
      select:focus-visible,
      textarea:focus-visible,
      .btn:focus-visible,
      .tab:focus-visible,
      .subtab:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 1px;
        box-shadow: 0 0 0 4px var(--focus);
      }
      ::placeholder {
        color: var(--muted);
        opacity: 0.8;
      }
      .subtabs {
        display: flex;
        gap: 6px;
        margin: 14px 0 0;
      }
      .subtab {
        padding: 5px 14px;
        border-radius: 999px;
        background: transparent;
        border: 1px solid var(--border);
        cursor: pointer;
        color: var(--muted);
        font-size: 14px;
      }
      .subtab.active {
        background: var(--accent);
        border-color: var(--accent);
        color: var(--accent-text);
      }
      .btn {
        display: inline-block;
        min-height: 36px;
        padding: 6px 14px;
        border-radius: 6px;
        background: var(--accent);
        color: var(--accent-text);
        border: 1px solid var(--accent);
        cursor: pointer;
        font-size: 14px;
        font-weight: 500;
        line-height: 1.4;
        white-space: nowrap;
      }
      .btn:hover:not(:disabled) {
        filter: brightness(1.08);
      }
      .btn.warn,
      .btn-warn {
        background: var(--warn);
        border-color: var(--warn);
        color: #fff;
      }
      .btn.ghost {
        background: var(--ghost-bg);
        color: var(--accent);
        border: 1px solid var(--ghost-border);
      }
      .btn:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .btn-warn.ghost {
        background: transparent;
        color: var(--warn);
        border: 1px solid var(--warn);
      }
      .meta {
        color: var(--muted);
        font-size: 14px;
      }
      .help {
        max-width: var(--measure);
        margin: 8px 0 12px;
        padding: 10px 14px;
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--panel);
      }
      .help summary {
        cursor: pointer;
        font-weight: 600;
        color: var(--text);
      }
      .help ul {
        margin: 6px 0 0 18px;
        padding: 0;
      }
      .help li,
      .help p {
        margin: 4px 0;
      }
      .help pre {
        background: var(--code-bg);
        padding: 8px;
        border-radius: 6px;
        margin: 6px 0;
        white-space: pre-wrap;
      }
      .help pre code {
        background: none;
        padding: 0;
      }
      .preview-list {
        border: 1px solid var(--border);
        padding: 10px 14px;
        border-radius: 8px;
        background: var(--panel);
      }
      .field-header {
        margin: 18px 0 4px;
        padding-bottom: 4px;
        border-bottom: 1px solid var(--border);
        font-weight: 700;
        color: var(--text);
      }
      .field:first-child .field-header {
        margin-top: 4px;
      }
      .preview-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 0;
        border-bottom: 1px dashed var(--border);
      }
      .preview-item:last-child {
        border-bottom: none;
      }
      .field-inline {
        display: inline-block;
        vertical-align: top;
        margin-right: 4%;
        max-width: 100%;
      }
      .steps-container,
      .step-row {
        max-width: 100%;
      }
      .step-row {
        align-items: center;
      }
      .step-row .btn {
        min-width: 38px;
        padding: 6px 10px;
      }
      .steps-container > .btn {
        margin: 8px 0 0 !important;
      }
      .action-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }
      .action-row > * {
        margin-left: 0 !important;
      }
      .action-row > select {
        flex: 1 1 220px;
        width: auto;
      }
      .action-row > .meta {
        white-space: nowrap;
      }
      .output {
        display: block;
        min-height: 12em;
        margin-top: 8px;
      }
      .small {
        font-size: 13px;
        color: var(--muted);
      }
      .switch {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        margin-left: 6px;
      }
      .switch input {
        display: none;
      }
      label.switch {
        margin-bottom: 0;
      }
      .tab-content > .btn {
        margin-top: 8px;
      }
      .populate-area > .meta {
        margin-bottom: 8px;
      }
      .switch .knob {
        width: 40px;
        height: 20px;
        background: var(--border);
        border-radius: 20px;
        position: relative;
        transition: background 0.15s;
        box-shadow: inset 0 -2px 0 rgba(0, 0, 0, 0.03);
      }
      .switch .knob::after {
        content: '';
        position: absolute;
        left: 3px;
        top: 3px;
        width: 14px;
        height: 14px;
        background: #fff;
        border-radius: 50%;
        transition: left 0.15s;
        box-shadow: 0 1px 2px rgba(2, 6, 23, 0.08);
      }
      .switch input:checked + .knob {
        background: var(--accent);
      }
      .switch input:checked + .knob::after {
        left: 23px;
      }
      .switch .label {
        font-size: 13px;
        color: var(--muted);
        user-select: none;
      }
      .footer {
        margin-top: auto;
        border-top: 1px solid var(--border);
        padding: 10px 0;
        text-align: center;
        font-size: 13px;
        color: var(--muted);
      }
      .footer-inner {
        max-width: 1100px;
        margin: 0 auto;
        padding: 0 18px;
      }
      .dz-intro {
        margin: 4px 0 12px;
        max-width: var(--measure);
      }
      .dz-toolbar {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px;
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--panel);
      }
      .dz-toolbar select {
        flex: 0 1 auto;
        width: auto;
        max-width: 100%;
      }
      .dz-toolbar input[type='text'] {
        flex: 1 1 220px;
        width: auto;
      }
      .dz-toolbar .dz-inline-label {
        margin: 0;
      }
      .dz-import {
        margin-top: 10px;
        padding: 12px;
        border: 1px solid var(--accent);
        border-radius: 8px;
        background: var(--panel);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .dz-import h3 {
        margin: 0;
        font-size: 15px;
      }
      .dz-import p {
        margin: 0;
        max-width: var(--measure);
      }
      .dz-import input[type='file'] {
        min-height: 0;
        padding: 6px;
      }
      .dz-import-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .dz-import > .btn {
        align-self: flex-start;
      }
      .dz-imported {
        padding-top: 8px;
        border-top: 1px solid var(--border);
      }
      .dz-import-error {
        color: var(--warn);
        font-weight: 600;
      }
      .dz-style {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .dz-style select {
        width: auto;
      }
      .dz-status {
        white-space: nowrap;
      }
      .dz-notice {
        margin-top: 10px;
        padding: 8px 12px;
        border-left: 4px solid var(--accent);
        background: var(--ghost-bg);
        border-radius: 6px;
        max-width: var(--measure);
      }
      .dz-section {
        margin-top: 20px;
      }
      .dz-heading {
        font-size: 17px;
        margin: 0 0 10px;
        padding-bottom: 6px;
        border-bottom: 1px solid var(--border);
      }
      .dz-grid {
        display: grid;
        grid-template-columns: minmax(150px, 180px) minmax(0, 1fr) minmax(220px, 290px);
        grid-template-areas: 'palette canvas inspector';
        gap: 14px;
        align-items: start;
      }
      .dz-grid > .dz-palette {
        grid-area: palette;
      }
      .dz-grid > .dz-canvas,
      .dz-grid > .dz-lines {
        grid-area: canvas;
      }
      .dz-grid > .dz-inspector {
        grid-area: inspector;
      }
      .dz-palette,
      .dz-inspector {
        padding: 10px 12px;
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--panel);
      }
      .dz-palette {
        display: flex;
        flex-direction: column;
        gap: 6px;
        position: sticky;
        top: 110px;
        max-height: calc(100vh - 126px);
        overflow-y: auto;
      }
      .dz-inspector {
        position: sticky;
        top: 110px;
        max-height: calc(100vh - 126px);
        overflow-y: auto;
      }
      .dz-palette h3,
      .dz-inspector h3 {
        font-size: 14px;
        margin: 0;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--muted);
      }
      .dz-palette p,
      .dz-inspector p {
        margin: 2px 0 4px;
      }
      .dz-tool {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-height: 36px;
        padding: 6px 10px;
        border: 1px solid var(--border);
        border-radius: 6px;
        background: var(--card);
        color: var(--text);
        cursor: grab;
        text-align: left;
        font-size: 14px;
      }
      .dz-tool:hover {
        border-color: var(--accent);
      }
      .dz-tool:focus-visible,
      .dz-card-head:focus-visible,
      .dz-piece:focus-visible,
      .dz-icon-btn:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 1px;
      }
      .dz-tool-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        min-width: 26px;
        height: 26px;
        padding: 0 4px;
        border-radius: 5px;
        background: var(--ghost-bg);
        color: var(--accent);
        font-weight: 700;
        font-size: 13px;
      }
      .dz-chip-tool {
        border-style: dashed;
        border-color: var(--ghost-border);
        background: var(--ghost-bg);
        color: var(--accent);
        font-weight: 600;
      }
      .dz-fill {
        margin-top: 6px;
        white-space: normal;
      }
      .dz-canvas {
        min-width: 0;
      }
      .dz-cards {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        min-height: 140px;
        padding: 10px;
        border: 2px dashed var(--border);
        border-radius: 10px;
        background: var(--bg);
        align-content: flex-start;
      }
      .dz-cards.dz-over,
      .dz-lines.dz-over,
      .dz-tail.dz-over,
      .dz-line-pieces.dz-over,
      .dz-group-pieces.dz-over {
        border-color: var(--accent);
      }
      .dz-empty {
        flex: 1 1 100%;
        align-self: center;
        padding: 24px 8px;
        text-align: center;
        color: var(--muted);
      }
      .dz-card {
        flex: 1 1 100%;
        min-width: 0;
        padding: 0 12px 12px;
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--card);
        transition: box-shadow 0.12s, border-color 0.12s;
      }
      .dz-card.inline {
        flex-grow: 0;
      }
      .dz-card.selected {
        border-color: var(--accent);
        box-shadow: 0 0 0 3px var(--focus);
      }
      .dz-card.dz-drop-before,
      .dz-line.dz-drop-before {
        box-shadow: 0 -4px 0 var(--accent);
      }
      .dz-card.dz-drop-after,
      .dz-line.dz-drop-after {
        box-shadow: 0 4px 0 var(--accent);
      }
      .dz-card.inline.dz-drop-before {
        box-shadow: -4px 0 0 var(--accent);
      }
      .dz-card.inline.dz-drop-after {
        box-shadow: 4px 0 0 var(--accent);
      }
      .dz-dragging {
        opacity: 0.45;
      }
      .dz-card-head {
        display: flex;
        align-items: center;
        gap: 4px;
        margin: 0 -12px 8px;
        padding: 6px 8px 6px 10px;
        border-bottom: 1px solid var(--border);
        border-radius: 8px 8px 0 0;
        background: var(--panel);
        cursor: grab;
        font-size: 13px;
      }
      .dz-card .field-header {
        margin: 4px 0 0;
      }
      .dz-grip {
        color: var(--muted);
        letter-spacing: -2px;
        cursor: grab;
        user-select: none;
        padding: 0 4px;
      }
      .dz-type {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-weight: 600;
        color: var(--muted);
      }
      .dz-badge {
        padding: 0 8px;
        border-radius: 999px;
        background: var(--ghost-bg);
        border: 1px solid var(--ghost-border);
        color: var(--accent);
        font-size: 12px;
      }
      .dz-icon-btn {
        flex: 0 0 auto;
        min-width: 28px;
        height: 28px;
        padding: 0 6px;
        border: 1px solid var(--border);
        border-radius: 6px;
        background: var(--card);
        color: var(--text);
        cursor: pointer;
        line-height: 1;
      }
      .dz-icon-btn:hover:not(:disabled) {
        border-color: var(--accent);
        color: var(--accent);
      }
      .dz-icon-btn.danger:hover:not(:disabled) {
        border-color: var(--warn);
        color: var(--warn);
      }
      .dz-icon-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .dz-inspector {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .dz-prop label {
        font-size: 14px;
      }
      .dz-prop .small {
        margin-top: 2px;
      }
      .dz-check {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        margin: 0;
        font-weight: 400;
        cursor: pointer;
      }
      .dz-check input {
        margin-top: 4px;
      }
      .dz-line > .dz-check {
        flex: 0 1 auto;
        align-items: center;
        font-size: 13px;
        color: var(--muted);
      }
      .dz-line > .dz-check input {
        margin-top: 0;
      }
      .dz-option {
        display: flex;
        gap: 6px;
        align-items: center;
        margin-bottom: 6px;
      }
      .dz-option input:not([type='checkbox']) {
        min-width: 0;
      }
      .dz-option input:nth-child(2) {
        flex: 0 0 34%;
      }
      .dz-options > .btn {
        align-self: flex-start;
      }
      .dz-lines {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
      }
      .dz-line {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px;
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--card);
      }
      .dz-line-pieces,
      .dz-group-pieces {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px;
        flex: 1 1 auto;
        min-width: 0;
        min-height: 36px;
        padding: 3px;
        border: 1px dashed transparent;
        border-radius: 6px;
      }
      .dz-group-pieces {
        min-height: 30px;
        border-color: var(--ghost-border);
      }
      .dz-blank {
        color: var(--muted);
        font-size: 13px;
        font-style: italic;
        padding: 0 6px;
      }
      .dz-piece {
        display: inline-flex;
        align-items: center;
        max-width: 100%;
        border-radius: 6px;
        cursor: grab;
        font-size: 14px;
      }
      .dz-piece.dz-drop-before {
        box-shadow: -4px 0 0 var(--accent);
      }
      .dz-piece.dz-drop-after {
        box-shadow: 4px 0 0 var(--accent);
      }
      .dz-piece.selected {
        outline: 2px solid var(--accent);
        outline-offset: 1px;
      }
      .dz-text input[type='text'] {
        width: auto;
        min-height: 32px;
        padding: 3px 6px;
        font-family: Consolas, 'Cascadia Mono', Menlo, monospace;
        font-size: 14px;
        background: var(--input-bg);
      }
      .dz-field {
        gap: 2px;
        min-height: 32px;
        padding: 3px 10px;
        background: var(--accent);
        color: var(--accent-text);
        font-weight: 600;
      }
      .dz-field.dz-missing {
        background: var(--warn);
        color: #fff;
      }
      .dz-sep {
        padding: 0 4px;
        border-radius: 4px;
        background: rgba(255, 255, 255, 0.25);
        font-family: Consolas, 'Cascadia Mono', Menlo, monospace;
        font-weight: 400;
        white-space: pre;
      }
      .dz-group {
        flex-direction: column;
        align-items: stretch;
        padding: 2px 4px 4px;
        border: 1px dashed var(--accent);
        background: var(--ghost-bg);
      }
      .dz-group-tag {
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--accent);
      }
      .dz-tail {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
        padding: 6px 10px;
        border: 2px dashed var(--border);
        border-radius: 8px;
      }
      .dz-tail > span {
        flex: 1 1 auto;
      }
      .dz-problems {
        margin: 0 0 10px;
        padding: 8px 12px 8px 30px;
        border: 1px solid var(--border);
        border-left: 4px solid var(--warn);
        border-radius: 6px;
        background: var(--panel);
        max-width: var(--measure);
      }
      .dz-problems .error {
        color: var(--warn);
        font-weight: 600;
      }
      .dz-preview .output {
        font-family: Consolas, 'Cascadia Mono', Menlo, monospace;
      }
      .dz-preview .help {
        max-width: none;
      }
      .container.designer-wide {
        max-width: 2880px;
      }
      @media (min-width: 1400px) and (orientation: landscape) {
        .designer-wide .dz-grid {
          grid-template-columns: minmax(170px, 220px) minmax(0, 1fr) minmax(260px, 380px);
          gap: 18px;
        }
      }
      @media (min-width: 2200px) and (orientation: landscape) {
        .designer-wide .designer {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: 28px;
          align-items: start;
        }
        .designer-wide .designer > * {
          grid-column: 1 / -1;
        }
        .designer-wide .designer > .dz-form,
        .designer-wide .designer > .dz-output {
          grid-column: auto;
        }
        .designer-wide .dz-grid {
          grid-template-columns: minmax(150px, 200px) minmax(0, 1fr) minmax(240px, 330px);
        }
      }
      @media (min-height: 1100px) {
        .designer-wide .dz-cards {
          min-height: 30vh;
        }
      }
      @media (orientation: portrait), (max-width: 1000px) {
        .dz-grid {
          grid-template-columns: minmax(0, 1fr) minmax(220px, 300px);
          grid-template-areas: 'palette palette' 'canvas inspector';
        }
        .dz-palette {
          position: static;
          max-height: none;
          flex-direction: row;
          flex-wrap: wrap;
          align-items: center;
        }
        .dz-palette h3,
        .dz-palette p {
          flex: 1 1 100%;
        }
        .dz-tool {
          width: auto;
          flex: 0 1 auto;
        }
        .dz-fill {
          margin-top: 0;
        }
      }
      @media (orientation: portrait) and (min-width: 1200px) {
        .designer-wide .dz-grid {
          grid-template-columns: minmax(0, 1fr) minmax(260px, 380px);
          gap: 18px;
        }
      }
      @media (max-width: 720px) {
        .dz-grid {
          grid-template-columns: minmax(0, 1fr);
          grid-template-areas: 'palette' 'canvas' 'inspector';
        }
        .dz-inspector {
          position: static;
          max-height: none;
        }
        .dz-card.inline {
          flex-basis: 100% !important;
        }
      }
      @media (orientation: portrait) and (min-height: 1100px) {
        .container {
          margin-top: 24px;
        }
        .generated-form textarea {
          min-height: 8em;
        }
        .output {
          min-height: 18em;
        }
      }
      @media (max-width: 720px) {
        .container {
          width: 100%;
          margin: 0;
          padding: 0 16px 16px;
          border-radius: 0;
          border-left: 0;
          border-right: 0;
        }
        .top,
        .tabs {
          margin: 0 -16px;
          padding-left: 16px;
          padding-right: 16px;
        }
        .top {
          border-radius: 0;
        }
        .field-inline {
          display: block;
          width: 100% !important;
          margin-right: 0;
        }
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="top">
        <h1>Note Form Generator</h1>
        <div class="top-controls">
          <button id="themeToggle" class="btn ghost" type="button" aria-label="Toggle dark mode">
            Dark
          </button>
        </div>
        <div id="tabbar" class="tabs"></div>
      </div>

      <div id="contents"></div>
    </div>
    <footer class="footer">
      <div class="footer-inner">
        <div class="meta">Copyright \xA9\uFE0F 2026 Valithor Obsidion &lt;valithor@discordphp.org&gt;</div>
      </div>
    </footer>

    <script>
      const formConfig =
        window.formConfig && Array.isArray(window.formConfig) ? window.formConfig : [];

      const originalFormConfig = JSON.parse(JSON.stringify(formConfig));

      /**
       * Short, stable fingerprint of the tabs this page shipped with. A saved tab list
       * is only restored when its fingerprint matches, so a page whose built-in tabs
       * changed falls back to its own tabs.
       *
       * @type {string}
       */
      const seedPrint = (() => {
        const s = JSON.stringify(originalFormConfig);
        let h = 5381;
        for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
        return (h >>> 0).toString(36) + '.' + s.length.toString(36);
      })();

      /**
       * Build a unique id for a tab created on the fly (New / Duplicate).
       *
       * @param {string} prefix Id prefix, e.g. 'adhoc'.
       * @returns {string} \`<prefix>-<time><random>\`.
       */
      const uid = (prefix) =>
        prefix + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

      const tabbar = document.getElementById('tabbar');
      const contents = document.getElementById('contents');

      const DEBUG = false;

      /**
       * Run \`fn\` and return its result, or \`fallback\` if it throws.
       *
       * @param {Function} fn Callback to run.
       * @param {*} [fallback] Value returned when \`fn\` throws.
       * @param {Function} [onError] Receives the thrown error.
       * @returns {*} The result of \`fn\`, or \`fallback\`.
       */
      const safe = (fn, fallback = undefined, onError) => {
        try {
          return fn();
        } catch (e) {
          try {
            if (onError) onError(e);
            else if (DEBUG && console && console.error) console.error(e);
          } catch (ex) {}
          return fallback;
        }
      };

      /**
       * Parse a JSON string without throwing.
       *
       * @param {?string} s JSON text.
       * @param {*} [fallback=null] Value returned for empty or invalid input.
       * @returns {*} The parsed value, or \`fallback\`.
       */
      const safeParse = (s, fallback = null) => {
        if (s === undefined || s === null) return fallback;
        return safe(() => JSON.parse(s), fallback);
      };

      /**
       * Null-safe \`querySelector\`.
       *
       * @param {?ParentNode} root Search root; defaults to \`document\`.
       * @param {string} sel CSS selector.
       * @returns {?Element} The first match, or null.
       */
      const q = (root, sel) => safe(() => (root || document).querySelector(sel), null);

      /**
       * Null-safe \`querySelectorAll\` returning an array.
       *
       * @param {?ParentNode} root Search root; defaults to \`document\`.
       * @param {string} sel CSS selector.
       * @returns {Element[]} All matches.
       */
      const qAll = (root, sel) =>
        safe(() => Array.from((root || document).querySelectorAll(sel)), []);

      /**
       * Read and JSON-decode a localStorage entry.
       *
       * @param {string} k Storage key.
       * @param {*} [fallback=null] Value returned when missing or unreadable.
       * @returns {*} The stored value, or \`fallback\`.
       */
      const storageGet = (k, fallback = null) =>
        safe(() => safeParse(localStorage.getItem(k), fallback), fallback);

      /**
       * Write a localStorage entry, JSON-encoding non-string values.
       *
       * @param {string} k Storage key.
       * @param {*} v Value to store.
       * @returns {void}
       */
      const storageSet = (k, v) =>
        safe(() => localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)));

      /**
       * Wrap an event handler so sync throws and async rejections are swallowed.
       *
       * @param {Function} fn Handler, optionally async.
       * @returns {Function} Event listener.
       */
      const wrapHandler = (fn) => (ev) => {
        try {
          const res = fn(ev);
          if (res && typeof res.then === 'function') {
            res.catch((e) => {
              try {
                if (DEBUG && console && console.error) console.error(e);
              } catch (ex) {}
            });
          }
        } catch (e) {
          try {
            if (DEBUG && console && console.error) console.error(e);
          } catch (ex) {}
        }
      };

      /**
       * JSON-encode a value so it is safe to embed inside a \`<script>\` element.
       *
       * @param {*} obj Value to encode.
       * @returns {string} Escaped JSON, or 'null' on failure.
       */
      const safeJson = (obj) =>
        safe(
          () =>
            JSON.stringify(obj)
              .replace(/</g, '\\\\u003c')
              .replace(/\\u2028/g, '\\\\u2028')
              .replace(/\\u2029/g, '\\\\u2029'),
          'null'
        );

      /**
       * localStorage keys shared by the runtime and the export seed.
       *
       * @type {Object<string, string>}
       */
      const KEYS = {
        forms: 'nfg-forms',
        outputs: 'nfg-outputs',
        formMap: 'nfg-form-map',
        devMode: 'nfg-dev-mode',
        theme: 'nfg-theme',
        tabs: 'nfg-tabs',
        seed: 'nfg-seed',
        imported: 'nfg-import',
      };

      /**
       * Index a list of items by their \`id\`.
       *
       * @param {Array<{id: string}>} arr Items to index.
       * @returns {Object<string, Object>} Map of id to item.
       */
      function rebuildMap(arr) {
        return Object.fromEntries((arr || []).map((x) => [x && x.id, x]));
      }

      /**
       * Create an element with properties, styles, listeners and children.
       *
       * Recognised \`props\`: \`style\` and \`dataset\` objects, \`class\`/\`className\`,
       * \`text\`/\`textContent\`, \`html\`/\`innerHTML\`, \`on<event>\` listeners, DOM
       * properties, and any other key as an attribute.
       *
       * @param {string} tag Tag name.
       * @param {?Object} props Properties to apply.
       * @param {...(Node|string|Array)} children Child nodes or text.
       * @returns {HTMLElement} The new element.
       */
      function el(tag, props, ...children) {
        const node = document.createElement(tag);
        if (props) {
          Object.keys(props).forEach((k) => {
            const v = props[k];
            if (v == null) return;
            if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
            else if (k === 'dataset' && typeof v === 'object') Object.assign(node.dataset, v);
            else if (k === 'class' || k === 'className') node.className = v;
            else if (k === 'text' || k === 'textContent') node.textContent = v;
            else if (k === 'html' || k === 'innerHTML') node.innerHTML = v;
            else if (k.slice(0, 2) === 'on' && typeof v === 'function')
              node.addEventListener(k.slice(2).toLowerCase(), v);
            else if (k in node) node[k] = v;
            else node.setAttribute(k, v);
          });
        }
        children.flat().forEach((c) => {
          if (c == null || c === false) return;
          node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
        });
        return node;
      }

      /**
       * Split a "A > B > C" steps string into its non-empty, trimmed parts.
       *
       * @param {?string} str Combined steps string.
       * @returns {string[]} Step values.
       */
      function splitSteps(str) {
        return String(str == null ? '' : str)
          .split('>')
          .map((s) => s.trim())
          .filter(Boolean);
      }

      /**
       * Split a "key => value" step into its key and value.
       *
       * @param {?string} part Step text.
       * @returns {{key: string, val: string}} Key is '' when no "=>" is present.
       */
      function parseStepPart(part) {
        const p = String(part == null ? '' : part);
        if (p.includes('=>')) {
          const [k, ...rest] = p.split('=>');
          return { key: k.trim(), val: rest.join('=>').trim() };
        }
        return { key: '', val: p.trim() };
      }

      /**
       * Remove a leading list marker ("1.", "2)", "-", "*" or a bullet).
       *
       * @param {?string} s List item text.
       * @returns {string} The trimmed item text.
       */
      function stripListPrefix(s) {
        return String(s == null ? '' : s)
          .replace(/^\\s*(?:\\d+[.)]\\s*)?(?:[-*\\u2022]\\s*)?/, '')
          .trim();
      }

      /**
       * Format items as a numbered list preceded by a newline.
       *
       * @param {string[]} items List items; existing markers are replaced.
       * @returns {string} "\\n 1. A\\n 2. B", or '' for an empty list.
       */
      function toNumberedList(items) {
        const cleaned = (items || []).map(stripListPrefix);
        if (cleaned.length === 0) return '';
        return '\\n' + cleaned.map((v, i) => \` \${i + 1}. \${v}\`).join('\\n');
      }

      /**
       * Read every named control of a form into a value map.
       *
       * @param {?HTMLFormElement} form Form to read.
       * @returns {Object<string, (string|string[])>} Values by control name;
       *   repeated names become arrays.
       */
      function formValues(form) {
        const map = {};
        if (!form) return map;
        Array.from(form.elements).forEach((e) => {
          if (!e.name) return;
          const val = e.type === 'checkbox' ? (e.checked ? e.value || 'on' : '') : e.value;
          if (Object.prototype.hasOwnProperty.call(map, e.name)) {
            if (!Array.isArray(map[e.name])) map[e.name] = [map[e.name]];
            map[e.name].push(val);
          } else {
            map[e.name] = val;
          }
        });
        qAll(form, '.steps-container').forEach((container) => {
          const base = container.dataset.name;
          if (!q(container, '.step-row')) map[base] = [];
        });
        return map;
      }

      /**
       * Rebuild a steps field's rows from a restored "<field>_combined" value.
       *
       * @param {HTMLFormElement} form Form containing the field.
       * @param {string} nm Control name.
       * @param {*} pv Restored value.
       * @returns {void}
       */
      function maybeRestoreCombinedSteps(form, nm, pv) {
        if (typeof nm !== 'string' || !nm.endsWith('_combined')) return;
        if (typeof pv !== 'string' || !pv.trim()) return;
        const base = nm.slice(0, -9);
        const first = q(form, \`[name="\${CSS.escape(nm)}"]\`);
        if (!first) return;
        const parseBtn = first.nextElementSibling;
        if (parseBtn && parseBtn.textContent && /Parse/.test(parseBtn.textContent)) {
          parseBtn.click();
          return;
        }
        const container = q(form, \`.steps-container[data-name="\${CSS.escape(base)}"]\`);
        const list = container && q(container, '.steps-list');
        if (!list) return;
        list.innerHTML = '';
        splitSteps(pv).forEach((p) => createStepRow(base, parseStepPart(p), container, list));
      }

      /**
       * Write a value map produced by \`formValues\` back into a form.
       *
       * @param {?HTMLFormElement} form Form to fill.
       * @param {?Object<string, (string|string[])>} prev Values by control name.
       * @returns {void}
       */
      function applyValues(form, prev) {
        if (!form || !prev) return;
        qAll(form, '.steps-container').forEach((container) => {
          const base = container.dataset.name;
          if (!Object.prototype.hasOwnProperty.call(prev, base)) return;
          const vals = Array.isArray(prev[base]) ? prev[base] : [prev[base]];
          const list = q(container, '.steps-list');
          list.innerHTML = '';
          vals.forEach((val) => createStepRow(base, { val }, container, list));
        });
        Object.keys(prev).forEach((nm) => {
          safe(() => {
            const els = qAll(form, \`[name="\${CSS.escape(nm)}"]\`);
            if (!els || els.length === 0) return;
            const pv = prev[nm];
            if (els[0].type === 'radio') {
              els.forEach((r) => (r.checked = r.value == pv));
              return;
            }
            if (els[0].type === 'checkbox') {
              els.forEach((c, index) => {
                if (c.dataset.step === 'click') {
                  c.checked = (Array.isArray(pv) ? pv[index] : pv) === 'on';
                  return;
                }
                c.checked = Array.isArray(pv)
                  ? pv.includes(c.value)
                  : !!pv && String(pv) !== 'false' && String(pv) !== '0';
              });
              return;
            }
            if (Array.isArray(pv)) {
              for (let k = 0; k < els.length && k < pv.length; k++) els[k].value = pv[k];
            } else {
              els[0].value = pv;
              if (
                !nm.endsWith('_combined') ||
                !Object.prototype.hasOwnProperty.call(prev, nm.slice(0, -9))
              )
                safe(() => maybeRestoreCombinedSteps(form, nm, pv));
            }
          });
        });
      }

      /**
       * Offer a string to the user as a file download.
       *
       * @param {string} content File contents.
       * @param {string} [filename='nfg-export.html'] Suggested file name.
       * @param {string} [type='text/html'] MIME type.
       * @returns {void}
       */
      function downloadFile(content, filename = 'nfg-export.html', type = 'text/html') {
        safe(() => {
          const blob = new Blob([content], { type });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 5000);
        });
      }

      /**
       * Create an \`<option>\` element.
       *
       * @param {string} value Option value.
       * @param {string} text Option label.
       * @returns {HTMLOptionElement} The new option.
       */
      function createOption(value, text) {
        return safe(() => {
          const o = document.createElement('option');
          o.value = value;
          o.textContent = text;
          return o;
        });
      }

      /**
       * Repopulate every Outputs selector from the current \`outputs\` list.
       *
       * @returns {void}
       */
      function refreshOutputsSelectors() {
        safe(() => {
          const sels = qAll(document, 'select[data-outputs-selector="true"]');
          sels.forEach((sel) => {
            sel.innerHTML = '';
            outputs.forEach((o) => sel.appendChild(createOption(o.id, o.label || o.id)));
          });
        });
      }

      /**
       * Add a template option to each form pane's Template select, if missing.
       *
       * @param {string} id Template id.
       * @param {string} [label] Option label; defaults to the id.
       * @returns {void}
       */
      function addTemplateOptionToFormPanes(id, label) {
        safe(() => {
          for (let fi = 0; fi < formConfig.length; fi++) {
            const paneEl = q(contents, \`.tab-pane[data-index='\${fi}']\`);
            if (!paneEl) continue;
            const sel = q(paneEl, 'select');
            if (!sel) continue;
            if (!q(sel, \`option[value="\${id}"]\`)) sel.appendChild(createOption(id, label || id));
          }
        });
      }

      /**
       * Remove a template option from each form pane's Template select. A select that
       * had it selected falls back to its first option and fires \`change\`.
       *
       * @param {string} id Template id.
       * @returns {void}
       */
      function removeTemplateOptionFromFormPanes(id) {
        safe(() => {
          try {
            suppressTabActivation = true;
            for (let fi = 0; fi < formConfig.length; fi++) {
              const paneEl = q(contents, \`.tab-pane[data-index='\${fi}']\`);
              if (!paneEl) continue;
              const sel = q(paneEl, 'select');
              if (!sel) continue;
              const opt = q(sel, \`option[value="\${id}"]\`);
              if (!opt) continue;
              const wasSelected = String(sel.value) === String(id);
              safe(() => opt.remove());
              if (wasSelected) {
                safe(() => {
                  if (sel.options.length) {
                    sel.selectedIndex = 0;
                    sel.dispatchEvent(new Event('change'));
                  }
                });
              }
            }
          } finally {
            suppressTabActivation = false;
          }
        });
      }

      const devKey = KEYS.devMode;

      /**
       * Whether dev mode (Templates/Outputs panes, Unload, reordering, Export) is on.
       *
       * @type {boolean}
       */
      let devMode = false;
      const s = storageGet(devKey);
      if (s !== null) devMode = s === 'true' || s === true;

      /**
       * Add the Dev toggle and the dev-only Export HTML button to the header.
       *
       * @returns {void}
       */
      (function addDevToggleBtn() {
        safe(() => {
          const header = q(document, '.top > div');
          if (!header) return;
          const wrapper = document.createElement('label');
          wrapper.className = 'switch';
          wrapper.dataset.devToggle = 'true';
          wrapper.style.marginLeft = '6px';
          wrapper.innerHTML = \`<input id="devToggle" type="checkbox" \${
            devMode ? 'checked' : ''
          }><span class="knob"></span><span class="label">\${devMode ? 'Dev On' : 'Dev Off'}</span>\`;
          const checkbox = q(wrapper, 'input');
          if (checkbox) checkbox.autocomplete = 'off';
          const textLabel = q(wrapper, '.label');
          const exportBtn = document.createElement('button');
          exportBtn.type = 'button';
          exportBtn.className = 'btn ghost';
          exportBtn.textContent = 'Export HTML';
          exportBtn.style.marginLeft = '8px';
          exportBtn.style.display = devMode ? '' : 'none';
          exportBtn.dataset.exportButton = 'true';
          exportBtn.addEventListener(
            'click',
            wrapHandler(async () => {
              try {
                await deliverExport(buildExportHtml(formConfig, forms, outputs));
              } catch (err) {
                alert('Export failed: ' + (err && err.message));
              }
            })
          );

          /**
           * Persist the dev mode state, update the header controls and rebuild the tabs
           * while keeping typed values.
           *
           * @returns {void}
           */
          function apply() {
            storageSet(devKey, devMode ? 'true' : 'false');
            if (checkbox) checkbox.checked = devMode;
            if (textLabel) textLabel.textContent = 'Dev';
            if (exportBtn) exportBtn.style.display = devMode ? '' : 'none';
            const allPrev = captureAllFormValues();
            safe(() => build());
            safe(() => restoreAllFormValues(allPrev));
          }
          checkbox.addEventListener(
            'change',
            wrapHandler(() => {
              devMode = !!checkbox.checked;
              apply();
            })
          );
          const themeBtnEl = q(header, '#themeToggle');
          if (themeBtnEl) header.insertBefore(exportBtn, themeBtnEl);
          else header.appendChild(exportBtn);
          header.appendChild(wrapper);
          apply();
        });
      })();

      /**
       * Hand an exported document to the user: copy it to the clipboard when they
       * choose to, otherwise download it.
       *
       * @param {string} html Exported document.
       * @param {string} [filename='nfg-export.html'] Suggested file name for a download.
       * @returns {Promise<void>} Resolves once copied or downloaded.
       */
      async function deliverExport(html, filename) {
        let wantCopy = false;
        safe(() => {
          if (typeof window.confirm === 'function') {
            wantCopy = window.confirm(
              'Copy exported HTML to clipboard? Press OK to copy, Cancel to save to a file.'
            );
          }
        });
        if (wantCopy && navigator.clipboard && navigator.clipboard.writeText) {
          try {
            await navigator.clipboard.writeText(html);
            alert('Exported HTML copied to clipboard');
          } catch (e) {
            downloadFile(html, filename);
          }
        } else {
          downloadFile(html, filename);
        }
      }

      /**
       * Build a standalone copy of this app, with its current CSS and code, seeded
       * with the given tabs, form definitions and outputs.
       *
       * @param {Object[]} tabs Tabs to export, shaped like \`formConfig\` entries.
       * @param {Object[]} formList Form definitions available to those tabs.
       * @param {Object[]} outputList Output definitions to include.
       * @param {boolean} [promoteTabs=false] Export forms shown as tabs only as the
       *   exported page's own tabs, instead of also as separate saved forms.
       * @returns {string} The exported HTML document.
       */
      function buildExportHtml(tabs, formList, outputList, promoteTabs) {
        const defs = rebuildMap(formList);
        const seed = [];
        const isBuiltIn = (id) => id === '__json__' || /^tpl-\\d+$/.test(String(id));
        const oldToNew = {};
        const exportedTabs = tabs.map((tab, ei) => {
          if (tab && tab._formId) oldToNew[tab._formId] = \`tpl-\${ei}\`;
          const def = tab && tab._formId ? defs[tab._formId] : null;
          let format = deepCopy(tab.format === undefined ? null : tab.format);
          if (def && Object.prototype.hasOwnProperty.call(def, 'cfg')) {
            format =
              typeof def.cfg === 'string' && !promoteTabs
                ? { type: 'template', template: def.cfg }
                : deepCopy(def.cfg);
          }
          return { title: tab.title, fields: deepCopy(tab.fields || []), format };
        });
        const tabsLine = 'window.formConfig = ' + safeJson(exportedTabs) + ';';
        const keep = (f) => f && !isBuiltIn(f.id) && !(promoteTabs && oldToNew[f.id]);
        safe(() =>
          seed.push("localStorage.setItem('nfg-forms', " + safeJson(formList.filter(keep)) + ');')
        );
        safe(() => seed.push("localStorage.setItem('nfg-outputs', " + safeJson(outputList) + ');'));
        safe(() => {
          const exportMap = {};
          tabs.forEach((tab, ei) => {
            const sel = tab && tab._templateId;
            if (!sel) return;
            if (isBuiltIn(sel) || (promoteTabs && oldToNew[sel])) {
              if (oldToNew[sel]) exportMap[ei] = oldToNew[sel];
            } else if (defs[sel]) {
              exportMap[ei] = sel;
            }
          });
          seed.push("localStorage.setItem('nfg-form-map', " + safeJson(exportMap) + ');');
        });
        safe(() => seed.push("localStorage.setItem('nfg-dev-mode', 'false');"));
        const exportId = 'nfg-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
        const idJson = safeJson(exportId);
        const seedScript =
          \`<script data-nfg-seed>try{\${tabsLine}}catch(e){}\` +
          \`try{if(localStorage.getItem('\${KEYS.seed}')!==\${idJson}){\${seed.join('')}\` +
          \`localStorage.setItem('\${KEYS.seed}',\${idJson});}}catch(e){}<\\/script>\`;
        const docClone = document.documentElement.cloneNode(true);
        safe(() => {
          const toRemove = qAll(docClone, '[data-dev-toggle], [data-export-button]');
          toRemove.forEach((n) => n.remove());
          qAll(docClone, 'body script').forEach((n) => {
            if (
              n.hasAttribute('data-nfg-seed') ||
              /^\\s*try\\{\\s*window\\.formConfig\\s*=/.test(n.textContent || '')
            )
              n.remove();
          });
          qAll(docClone, '#contents, #tabbar').forEach((n) => (n.innerHTML = ''));
          qAll(docClone, '.designer-wide').forEach((n) => n.classList.remove('designer-wide'));
        });
        const html = '<!doctype html>\\n' + docClone.outerHTML;
        return html.replace(/<body([^>]*)>/i, (m, attrs) => \`<body\${attrs}>\${seedScript}\`);
      }

      /**
       * Deep-copy a JSON-compatible value.
       *
       * @param {*} v Value to copy.
       * @returns {*} The copy, or undefined.
       */
      const deepCopy = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));

      const defaultTemplates = [{ id: '__json__', label: '__json__', cfg: null }];
      formConfig.forEach((t, idx) => {
        const id = \`tpl-\${idx}\`;
        const label = t.format && t.format.label ? t.format.label : \`\${t.title}\`;
        const cfg = t.format ? deepCopy(t.format) : null;
        defaultTemplates.push({ id, label, cfg, fields: deepCopy(t.fields || []) });
        t._templateId = id;
        t._formId = id;
      });

      let forms;
      const parsedForms = storageGet(KEYS.forms, null);
      if (Array.isArray(parsedForms)) {
        const map = Object.fromEntries(deepCopy(defaultTemplates).map((t) => [t.id, t]));
        for (const s of parsedForms) {
          if (s && s.id) map[s.id] = s;
        }
        forms = Object.values(map);
      }
      if (!forms) forms = deepCopy(defaultTemplates);

      let formsMap = rebuildMap(forms);

      safe(() => {
        const saved = storageGet(KEYS.tabs, null);
        if (!saved || saved.seed !== seedPrint || !Array.isArray(saved.tabs)) return;
        const restored = saved.tabs
          .filter(
            (t) =>
              t &&
              Array.isArray(t.fields) &&
              typeof t._formId === 'string' &&
              (formsMap[t._formId] || t._formId.startsWith('adhoc-'))
          )
          .map((t) => {
            const tab = deepCopy(t);
            if (!tab._templateId || !formsMap[tab._templateId]) {
              tab._templateId = formsMap[tab._formId] ? tab._formId : '__json__';
            }
            return tab;
          });
        formConfig.splice(0, formConfig.length, ...restored);
      });

      if (Array.isArray(parsedForms)) {
        const saved = rebuildMap(parsedForms);
        formConfig.forEach((t) => {
          const def = t && t._formId ? saved[t._formId] : null;
          if (def && Array.isArray(def.fields)) t.fields = deepCopy(def.fields);
        });
      }
      const outputsKey = KEYS.outputs;
      let outputs;
      const parsedOut = storageGet(outputsKey, null);
      if (Array.isArray(parsedOut)) outputs = parsedOut;
      if (!outputs) {
        outputs = [];
        for (let i = 0; i < formConfig.length; i++) {
          const f = formConfig[i];
          outputs.push({
            id: \`out-\${i}\`,
            label: f.title || \`Output \${i}\`,
            cfg: f.format ? JSON.parse(JSON.stringify(f.format)) : null,
            fields: f.fields ? JSON.parse(JSON.stringify(f.fields)) : [],
          });
        }
      }
      let outputsMap = rebuildMap(outputs);
      const formMapKey = KEYS.formMap;
      let formMap = {};
      const parsedMap = storageGet(formMapKey, null);
      if (parsedMap && typeof parsedMap === 'object') {
        formMap = parsedMap;
        Object.keys(parsedMap).forEach((k) => {
          const idx = Number(k);
          const id = parsedMap[k];
          if (!Number.isNaN(idx) && formConfig[idx] && formsMap[id]) {
            formConfig[idx]._templateId = id;
          }
        });
      }

      /**
       * Save each tab's Template selection and the tab list to localStorage.
       *
       * @returns {void}
       */
      function persistFormMap() {
        const map = {};
        for (let i = 0; i < formConfig.length; i++) {
          if (formConfig[i] && formConfig[i]._templateId && formsMap[formConfig[i]._templateId]) {
            map[i] = formConfig[i]._templateId;
          }
        }
        formMap = map;
        storageSet(formMapKey, map);
        storageSet(KEYS.tabs, {
          seed: seedPrint,
          tabs: formConfig.map((t) => ({
            title: t.title,
            fields: t.fields,
            format: t.format === undefined ? null : t.format,
            _formId: t._formId,
            _templateId: t._templateId,
          })),
        });
      }

      /**
       * Values each generated form showed when it was built, so typed entries can be
       * told apart from template defaults.
       *
       * @type {WeakMap<HTMLFormElement, string>}
       */
      const formBaselines = new WeakMap();

      /**
       * Record a freshly built form's current values as its untouched state.
       *
       * @param {HTMLFormElement} form Form to snapshot.
       * @returns {void}
       */
      function markFormBaseline(form) {
        formBaselines.set(form, JSON.stringify(formValues(form)));
      }

      /**
       * Whether a form holds values the user entered since it was built.
       *
       * @param {?HTMLFormElement} form Form to check.
       * @returns {boolean} True when the form differs from its built state.
       */
      function formHasEntries(form) {
        if (!form || !formBaselines.has(form)) return false;
        return JSON.stringify(formValues(form)) !== formBaselines.get(form);
      }

      /**
       * Whether any tab's form holds values the user entered.
       *
       * @returns {boolean} True when leaving the page would lose typed values.
       */
      function anyFormHasEntries() {
        return qAll(contents, 'form.generated-form').some(formHasEntries);
      }

      /**
       * Ask the user to confirm an action that would discard a form's entered values.
       * Forms without entries skip the prompt.
       *
       * @param {?HTMLFormElement} form Form whose values would be lost.
       * @param {string} message Prompt text.
       * @returns {boolean} True when the action may go ahead.
       */
      function confirmDiscard(form, message) {
        if (!formHasEntries(form)) return true;
        return !!safe(() => window.confirm(message), true);
      }

      window.addEventListener('beforeunload', (ev) => {
        if (!anyFormHasEntries() && !designerIsDirty()) return;
        ev.preventDefault();
        ev.returnValue = '';
      });

      /**
       * Capture the values of every tab's form, keyed by tab position.
       *
       * @returns {Object<string, Object>} Value maps by pane index.
       */
      function captureAllFormValues() {
        const allPrev = {};
        safe(() => {
          qAll(contents, '.tab-pane').forEach((pane) => {
            const form = q(pane, 'form.generated-form');
            if (form) allPrev[pane.dataset.index] = formValues(form);
          });
        });
        return allPrev;
      }

      /**
       * Restore values captured by \`captureAllFormValues\` into the current panes.
       *
       * @param {Object<string, Object>} allPrev Value maps by pane index.
       * @returns {void}
       */
      function restoreAllFormValues(allPrev) {
        safe(() => {
          Object.keys(allPrev || {}).forEach((nameIdx) => {
            const pane = q(contents, \`.tab-pane[data-index='\${nameIdx}']\`);
            if (!pane) return;
            applyValues(q(pane, 'form.generated-form'), allPrev[nameIdx] || {});
          });
        });
      }

      /**
       * Capture every tab's form values keyed by the tab's \`_formId\`, so they survive
       * tabs being removed, inserted or reordered.
       *
       * @returns {Object<string, Object>} Value maps by form id.
       */
      function captureValuesByForm() {
        const byIdx = captureAllFormValues();
        const out = {};
        Object.keys(byIdx).forEach((k) => {
          const t = formConfig[Number(k)];
          if (t && t._formId) out[t._formId] = byIdx[k];
        });
        return out;
      }

      /**
       * Restore values captured by \`captureValuesByForm\` into the matching tabs.
       *
       * @param {Object<string, Object>} byForm Value maps by form id.
       * @returns {void}
       */
      function restoreValuesByForm(byForm) {
        const byIdx = {};
        formConfig.forEach((t, i) => {
          if (t && t._formId && byForm && byForm[t._formId]) byIdx[i] = byForm[t._formId];
        });
        restoreAllFormValues(byIdx);
      }

      /**
       * Move a tab to a new position, keeping its values and saving the new order.
       *
       * @param {number} from Current index.
       * @param {number} to Target index.
       * @param {string} [refocus] \`data-move\` value of the button to focus afterwards.
       * @returns {void}
       */
      function moveTab(from, to, refocus) {
        if (
          from === to ||
          from < 0 ||
          to < 0 ||
          from >= formConfig.length ||
          to >= formConfig.length
        )
          return;
        const allPrev = captureValuesByForm();
        const [tab] = formConfig.splice(from, 1);
        formConfig.splice(to, 0, tab);
        safe(() => persistFormMap());
        safe(() => build());
        safe(() => restoreValuesByForm(allPrev));
        safe(() => activateTab(to));
        if (refocus) {
          safe(() => {
            const btn = q(contents, \`.tab-pane[data-index='\${to}'] [data-move='\${refocus}']\`);
            if (btn && !btn.disabled) btn.focus();
          });
        }
      }
      let dragFrom = null;
      let dynamicIdCounter = 0;
      let suppressTabActivation = false;

      /**
       * Grow or shrink a textarea to fit its content, at least one line tall.
       *
       * @param {?HTMLTextAreaElement} ta Textarea to resize.
       * @returns {void}
       */
      function autosizeTextarea(ta) {
        if (!ta) return;
        safe(() => {
          ta.dataset.autosize = 'true';
          ta.style.height = 'auto';
          ta.style.overflow = 'hidden';
          var newH = ta.scrollHeight;
          safe(() => {
            var cs = window.getComputedStyle(ta);
            var lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) || 16;
            var padTop = parseFloat(cs.paddingTop) || 0;
            var padBottom = parseFloat(cs.paddingBottom) || 0;
            var minH = Math.ceil(lh + padTop + padBottom);
            if (!newH || newH < minH) newH = minH;
          });
          ta.style.height = newH + 'px';
        });
      }

      /**
       * Select and scroll to the character a JSON parse error points at.
       *
       * @param {?HTMLTextAreaElement} ta Textarea holding the JSON.
       * @param {?Error} err Error thrown by \`JSON.parse\`.
       * @returns {void}
       */
      function highlightJsonError(ta, err) {
        if (!ta || !err) return;
        safe(() => {
          const msg = String(err && err.message ? err.message : '');
          const m =
            msg.match(/at position\\s*(\\d+)/i) ||
            msg.match(/position\\s*(\\d+)/i) ||
            msg.match(/column\\s*(\\d+)/i);
          if (!m) return;
          const pos = Number(m[1]);
          if (Number.isNaN(pos)) return;
          safe(() => {
            ta.focus();
            if (typeof ta.setSelectionRange === 'function') {
              const idx = Math.max(0, Math.min(pos, (ta.value || '').length - 1));
              ta.setSelectionRange(idx, idx + 1);
            }
            safe(() => {
              const cs = window.getComputedStyle(ta);
              const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) || 16;
              const before = (ta.value || '').slice(0, pos);
              const lineNo = (before.match(/\\n/g) || []).length;
              ta.scrollTop = Math.max(0, lineNo * lh - lh * 2);
            });
          });
        });
      }

      /**
       * Renumber auto-numbered ("N.") step keys in Numbered mode. Keys the user typed
       * are left alone.
       *
       * @param {string} baseName Steps field name.
       * @param {?HTMLElement} container The field's \`.steps-container\`.
       * @param {?HTMLElement} list The field's \`.steps-list\`.
       * @returns {void}
       */
      function renumberSteps(baseName, container, list) {
        if (!container || !list || container.dataset.keyMode !== 'numbered') return;
        qAll(list, \`[name="\${baseName}_key"]\`).forEach((k, idx) => {
          if (/^\\d+\\.$/.test(String(k.value).trim())) k.value = idx + 1 + '.';
        });
      }

      /**
       * Create a step row (key, value, remove, insert and optional Click controls).
       *
       * @param {string} baseName Steps field name.
       * @param {(string|{key: string, val: string})} keyVal Initial value or key/value pair.
       * @param {HTMLElement} container The field's \`.steps-container\`.
       * @param {?HTMLElement} list List to insert the row into.
       * @param {?Node} [before] Insert ahead of this node instead of at the end.
       * @returns {HTMLInputElement} The row's value input.
       */
      function createStepRow(baseName, keyVal, container, list, before) {
        const kv = { key: '', val: '' };
        if (keyVal && typeof keyVal === 'object') {
          kv.key = keyVal.key || '';
          kv.val = keyVal.val || '';
        } else if (typeof keyVal === 'string') {
          kv.val = keyVal;
        }

        let defaultKey = kv.key || '';
        if (!defaultKey && container && container.dataset) {
          if (container.dataset.keyMode === 'numbered') {
            const existing = qAll(list, \`[name="\${baseName}"]\`);
            defaultKey = String(existing.length + 1) + '.';
          } else if (container.dataset.keyMode === 'bullet') {
            defaultKey = '-';
          }
        }

        const keyInp = el('input', {
          type: 'text',
          name: baseName + '_key',
          placeholder: 'key',
          autocomplete: 'off',
          value: defaultKey,
          style: { width: '80px' },
        });
        const inp = el('input', {
          type: 'text',
          name: baseName,
          id: baseName + '-' + ++dynamicIdCounter,
          placeholder: 'Step',
          autocomplete: 'off',
          value: kv.val || '',
        });
        const row = el(
          'div',
          { className: 'step-row', style: { display: 'flex', gap: '8px', marginTop: '6px' } },
          keyInp,
          inp,
          el('button', {
            type: 'button',
            className: 'btn ghost',
            textContent: '-',
            title: 'Remove this step',
            'aria-label': 'Remove this step',
            dataset: { step: 'remove' },
            onclick: wrapHandler(() => {
              row.remove();
              renumberSteps(baseName, container, list);
            }),
          }),
          el('button', {
            type: 'button',
            className: 'btn ghost',
            textContent: '+',
            title: 'Insert a step below this one',
            'aria-label': 'Insert a step below this one',
            dataset: { step: 'insert' },
            onclick: wrapHandler(() => {
              const added = createStepRow(baseName, '', container, list, row.nextSibling);
              renumberSteps(baseName, container, list);
              safe(() => added.focus());
            }),
          })
        );
        if (container.dataset.clickEnabled === 'true') {
          const click = el('input', {
            type: 'checkbox',
            name: baseName + '_click',
            value: 'on',
            dataset: { step: 'click' },
            style: { width: 'auto', margin: '0' },
          });
          const label = el(
            'label',
            {
              style: {
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                margin: '0',
                whiteSpace: 'nowrap',
              },
            },
            click,
            document.createTextNode('Click')
          );
          row.insertBefore(label, inp.nextSibling);
        }
        if (list) list.insertBefore(row, before || null);
        return inp;
      }

      /**
       * Render the tab bar and every pane (forms, plus Outputs and Templates in dev
       * mode) from \`formConfig\`, then activate the first tab.
       *
       * @returns {void}
       */
      function build() {
        tabbar.innerHTML = '';
        contents.innerHTML = '';
        const clearDropMarks = () =>
          qAll(tabbar, '.tab').forEach((t) =>
            t.classList.remove('dragging', 'drop-before', 'drop-after')
          );
        formConfig.forEach((tab, i) => {
          const tabEl = el('div', {
            className: 'tab',
            textContent: tab.title,
            dataset: { index: i },
            onclick: wrapHandler(() => activateTab(i)),
          });
          if (devMode) {
            tabEl.draggable = true;
            tabEl.title = 'Drag to reorder';
            const afterHalf = (ev) => {
              const r = tabEl.getBoundingClientRect();
              return ev.clientX > r.left + r.width / 2;
            };
            tabEl.addEventListener(
              'dragstart',
              wrapHandler((ev) => {
                dragFrom = i;
                if (ev.dataTransfer) {
                  ev.dataTransfer.effectAllowed = 'move';
                  safe(() => ev.dataTransfer.setData('text/plain', String(i)));
                }
                tabEl.classList.add('dragging');
              })
            );
            tabEl.addEventListener(
              'dragover',
              wrapHandler((ev) => {
                if (dragFrom === null) return;
                ev.preventDefault();
                if (ev.dataTransfer) ev.dataTransfer.dropEffect = 'move';
                const after = afterHalf(ev);
                tabEl.classList.toggle('drop-after', after);
                tabEl.classList.toggle('drop-before', !after);
              })
            );
            tabEl.addEventListener(
              'dragleave',
              wrapHandler(() => tabEl.classList.remove('drop-before', 'drop-after'))
            );
            tabEl.addEventListener(
              'drop',
              wrapHandler((ev) => {
                if (dragFrom === null) return;
                ev.preventDefault();
                const from = dragFrom;
                dragFrom = null;
                clearDropMarks();
                let to = afterHalf(ev) ? i + 1 : i;
                if (from < to) to -= 1;
                moveTab(from, to);
              })
            );
            tabEl.addEventListener(
              'dragend',
              wrapHandler(() => {
                dragFrom = null;
                clearDropMarks();
              })
            );
          }
          tabbar.appendChild(tabEl);

          const stForm = el('div', { className: 'subtab active', textContent: 'Form' });
          const stPop = el('div', { className: 'subtab', textContent: 'Populate' });
          const pane = el(
            'div',
            { className: 'tab-pane', dataset: { index: i }, style: { display: 'none' } },
            el('div', { className: 'subtabs' }, stForm, stPop)
          );

          const formArea = el('div', { className: 'tab-content form-area' });
          const populateArea = el('div', {
            className: 'tab-content populate-area',
            style: { display: 'none' },
          });

          const form = el('form', { className: 'generated-form', autocomplete: 'off' });
          tab.fields.forEach((f) => {
            const wrapper = document.createElement('div');
            wrapper.className = 'field';
            if (f && f.inline) {
              wrapper.className += ' field-inline';
              safe(() => {
                wrapper.style.width = f.width ? String(f.width) : '45%';
              });
            }
            const label = document.createElement('label');
            if (f.type !== 'header') {
              label.textContent = f.label || f.name;
              if (f.optional === true) {
                const hint = document.createElement('span');
                hint.className = 'meta';
                hint.textContent = ' (optional)';
                label.appendChild(hint);
              }
              wrapper.appendChild(label);
            }

            if (f.type === 'header') {
              try {
                let tag = 'h2';
                if (f && f.level && !Number.isNaN(Number(f.level))) {
                  const lv = Math.max(1, Math.min(6, Number(f.level)));
                  tag = 'h' + lv;
                } else if (f && f.size && /^h[1-6]$/.test(String(f.size))) {
                  tag = String(f.size);
                }
                const h = document.createElement(tag);
                h.className = 'field-header';
                h.textContent = f.label || f.name || '';
                wrapper.appendChild(h);
                form.appendChild(wrapper);
                return;
              } catch (e) {}
            }
            let input;
            if (f.type === 'textarea') {
              input = document.createElement('textarea');
              input.rows = 4;
              input.autocomplete = 'off';
            } else if (f.type === 'select') {
              input = document.createElement('select');
              if (f.optional === true) input.appendChild(createOption('', '\u2014'));
              (f.options || []).forEach((opt) => {
                const o = document.createElement('option');
                o.value = opt.value ?? opt;
                o.textContent = opt.label ?? opt;
                input.appendChild(o);
              });
              input.autocomplete = 'off';
            } else {
              input = document.createElement('input');
              input.type = f.type || 'text';
              input.autocomplete = 'off';
            }
            input.name = f.name;
            input.placeholder = f.placeholder || '';
            if (f.default) input.value = f.default;
            wrapper.appendChild(input);
            if (f.type === 'steps') {
              input.name = f.name + '_combined';
              input.placeholder =
                f.placeholder && String(f.placeholder).trim()
                  ? String(f.placeholder)
                  : 'Step 1 > Step 2 > Step 3';
              input.style.flex = '1 1 240px';

              const parseBtnTop = document.createElement('button');
              parseBtnTop.type = 'button';
              parseBtnTop.className = 'btn ghost';
              parseBtnTop.textContent = 'Parse';
              const combinedRow = document.createElement('div');
              combinedRow.className = 'action-row';
              combinedRow.appendChild(input);
              combinedRow.appendChild(parseBtnTop);
              if (f.default && typeof f.default === 'string' && f.default.trim()) {
                input.value = f.default;
              }
              wrapper.appendChild(combinedRow);
              const controlRow = document.createElement('div');
              controlRow.className = 'action-row';
              controlRow.style.marginTop = '8px';
              const modeLabel = document.createElement('div');
              modeLabel.className = 'meta';
              modeLabel.textContent = 'Default key:';
              const modeSelect = document.createElement('select');
              const oNone = document.createElement('option');
              oNone.value = 'none';
              oNone.textContent = 'None (blank)';
              const oNum = document.createElement('option');
              oNum.value = 'numbered';
              oNum.textContent = 'Numbered';
              const oBullet = document.createElement('option');
              oBullet.value = 'bullet';
              oBullet.textContent = 'Bullet (-)';
              modeSelect.appendChild(oNone);
              modeSelect.appendChild(oNum);
              modeSelect.appendChild(oBullet);
              try {
                modeSelect.value = f && f.keyMode ? String(f.keyMode) : 'none';
              } catch (e) {
                modeSelect.value = 'none';
              }
              modeSelect.autocomplete = 'off';
              modeSelect.addEventListener(
                'change',
                wrapHandler(() => {
                  container.dataset.keyMode = modeSelect.value;
                })
              );
              controlRow.appendChild(modeLabel);
              controlRow.appendChild(modeSelect);
              wrapper.appendChild(controlRow);
              const container = document.createElement('div');
              container.className = 'steps-container';
              container.dataset.name = f.name;
              container.dataset.clickEnabled = String(f.controls && f.controls.click === true);
              container.dataset.keyMode = modeSelect.value;

              const list = document.createElement('div');
              list.className = 'steps-list';

              const addBtn = document.createElement('button');
              addBtn.type = 'button';
              addBtn.className = 'btn';
              addBtn.textContent = '+ Add';
              addBtn.style.marginLeft = '8px';

              /**
               * Append a step row to this field.
               *
               * @param {(string|{key: string, val: string})} val Initial value or key/value pair.
               * @returns {HTMLInputElement} The row's value input.
               */
              function addPathItem(val) {
                const keyVal = { key: '', val: '' };
                if (val && typeof val === 'object') {
                  keyVal.key = val.key || '';
                  keyVal.val = val.val || '';
                } else if (typeof val === 'string') {
                  keyVal.val = val;
                }
                return createStepRow(f.name, keyVal, container, list);
              }

              addPathItem('');

              addBtn.addEventListener(
                'click',
                wrapHandler(() => addPathItem(''))
              );
              parseBtnTop.addEventListener(
                'click',
                wrapHandler(() => {
                  const parts = splitSteps(input.value);
                  list.innerHTML = '';
                  if (parts.length === 0) {
                    addPathItem('');
                  } else {
                    parts.forEach((p) => {
                      const kv = parseStepPart(p);
                      if (kv.key && /^\\d+$/.test(kv.key)) kv.key += '.';
                      addPathItem(kv.key ? kv : kv.val);
                    });
                  }
                })
              );
              wrapper.appendChild(container);
              container.appendChild(list);
              container.appendChild(addBtn);
              if (f.default && typeof f.default === 'string' && f.default.trim()) {
                parseBtnTop.click();
              }
              form.appendChild(wrapper);
            } else {
              form.appendChild(wrapper);
            }
          });
          markFormBaseline(form);

          const newBtn = document.createElement('button');
          newBtn.className = 'btn';
          newBtn.type = 'button';
          newBtn.textContent = 'New';
          newBtn.style.marginLeft = '8px';
          newBtn.addEventListener(
            'click',
            wrapHandler(() => {
              const allPrev = captureAllFormValues();
              safe(() => {
                const newForm = {
                  title: (tab && tab.title ? tab.title : 'New') + ' (new)',
                  fields: JSON.parse(JSON.stringify(tab.fields || [])).map((f) => {
                    const nf = JSON.parse(JSON.stringify(f));
                    if (nf.hasOwnProperty('default')) delete nf.default;
                    return nf;
                  }),
                  _templateId:
                    formConfig[i] && formConfig[i]._templateId
                      ? formConfig[i]._templateId
                      : undefined,
                  _formId: uid('adhoc'),
                };
                formConfig.push(newForm);
                safe(() => persistFormMap());
                safe(() => build());
                safe(() => restoreAllFormValues(allPrev));
                safe(() => activateTab(formConfig.length - 1));
              });
            })
          );

          const dupBtn = document.createElement('button');
          dupBtn.className = 'btn';
          dupBtn.type = 'button';
          dupBtn.textContent = 'Duplicate';
          dupBtn.style.marginLeft = '8px';
          dupBtn.addEventListener(
            'click',
            wrapHandler(() => {
              const allPrev = captureAllFormValues();
              safe(() => {
                const vals = formValues(form);

                const newFields = (tab.fields || []).map((f) => {
                  const nf = JSON.parse(JSON.stringify(f));
                  if (f.type === 'steps') {
                    if (
                      Object.prototype.hasOwnProperty.call(vals, f.name + '_combined') &&
                      vals[f.name + '_combined']
                    ) {
                      nf.default = vals[f.name + '_combined'];
                    } else if (Object.prototype.hasOwnProperty.call(vals, f.name)) {
                      const v = vals[f.name];
                      nf.default = Array.isArray(v) ? v.join(' > ') : v;
                    } else {
                      if (nf.hasOwnProperty('default')) delete nf.default;
                    }
                  } else {
                    if (Object.prototype.hasOwnProperty.call(vals, f.name))
                      nf.default = vals[f.name];
                    else if (nf.hasOwnProperty('default')) delete nf.default;
                  }
                  return nf;
                });

                const newForm = {
                  title: (tab && tab.title ? tab.title : 'Copy') + ' (copy)',
                  format: tab && tab.format ? JSON.parse(JSON.stringify(tab.format)) : null,
                  fields: newFields,
                  _templateId:
                    formConfig[i] && formConfig[i]._templateId
                      ? formConfig[i]._templateId
                      : undefined,
                  _formId: uid('adhoc'),
                };
                formConfig.push(newForm);
                safe(() => persistFormMap());
                safe(() => build());
                allPrev[formConfig.length - 1] = vals;
                safe(() => restoreAllFormValues(allPrev));
                safe(() => activateTab(formConfig.length - 1));
              });
            })
          );

          const topClear = document.createElement('button');
          topClear.className = 'btn warn';
          topClear.type = 'button';
          topClear.textContent = 'Clear';
          topClear.style.marginLeft = '8px';
          topClear.addEventListener(
            'click',
            wrapHandler(() => {
              if (!confirmDiscard(form, 'Clear this form? The values you entered will be lost.'))
                return;
              Array.from(form.elements).forEach((e) => {
                if (!e.name) return;
                if (e.type === 'checkbox' || e.type === 'radio') e.checked = false;
                else e.value = '';
              });
            })
          );

          formArea.appendChild(
            el(
              'div',
              { className: 'action-row', style: { marginBottom: '12px' } },
              newBtn,
              dupBtn,
              topClear
            )
          );

          formArea.appendChild(form);

          const tplRow = document.createElement('div');
          tplRow.className = 'action-row';
          tplRow.style.marginTop = '6px';
          const tplLabel = document.createElement('div');
          tplLabel.className = 'meta';
          tplLabel.textContent = 'Template:';
          const tplSelect = document.createElement('select');
          tplSelect.autocomplete = 'off';
          forms.forEach((tpl) => {
            const o = document.createElement('option');
            o.value = tpl.id;
            o.textContent = tpl.label;

            tplSelect.appendChild(o);
          });
          if (formConfig[i] && formConfig[i]._templateId)
            tplSelect.value = formConfig[i]._templateId;
          tplSelect.addEventListener(
            'change',
            wrapHandler(() => {
              const sel = tplSelect.value || '__json__';
              const tpl = formsMap[sel];
              if (!tpl) return;
              safe(() => {
                if (Object.prototype.hasOwnProperty.call(tpl, 'cfg')) {
                  formConfig[i].format = tpl.cfg ? JSON.parse(JSON.stringify(tpl.cfg)) : null;
                }
                formConfig[i]._templateId = sel;
                persistFormMap();
              });
            })
          );
          tplRow.appendChild(tplLabel);
          tplRow.appendChild(tplSelect);
          if (devMode) {
            const unloadBtn = document.createElement('button');
            unloadBtn.type = 'button';
            unloadBtn.className = 'btn warn';
            unloadBtn.textContent = 'Unload';
            unloadBtn.style.marginLeft = '8px';
            unloadBtn.title =
              'Remove this tab. Its form definition stays in the Forms pane, so Load brings it back.';
            unloadBtn.addEventListener(
              'click',
              wrapHandler(() => {
                if (
                  !confirmDiscard(
                    form,
                    'Unload this tab? The values you entered in it will be lost.'
                  )
                )
                  return;
                const allPrev = captureValuesByForm();
                formConfig.splice(i, 1);
                safe(() => persistFormMap());
                safe(() => build());
                safe(() => restoreValuesByForm(allPrev));
                safe(() => activateTab(Math.max(0, i - 1)));
              })
            );
            const moveLeft = el('button', {
              type: 'button',
              className: 'btn ghost',
              text: '\u2190 Left',
              'aria-label': 'Move this tab one place to the left',
              title: 'Move this tab one place to the left',
              dataset: { move: 'left' },
              disabled: i === 0,
              style: { marginLeft: '8px', whiteSpace: 'nowrap', flexShrink: '0' },
              onclick: wrapHandler(() => moveTab(i, i - 1, 'left')),
            });
            const moveRight = el('button', {
              type: 'button',
              className: 'btn ghost',
              text: 'Right \u2192',
              'aria-label': 'Move this tab one place to the right',
              title: 'Move this tab one place to the right',
              dataset: { move: 'right' },
              disabled: i === formConfig.length - 1,
              style: { marginLeft: '4px', whiteSpace: 'nowrap', flexShrink: '0' },
              onclick: wrapHandler(() => moveTab(i, i + 1, 'right')),
            });
            tplRow.appendChild(moveLeft);
            tplRow.appendChild(moveRight);
            tplRow.appendChild(unloadBtn);
          }
          formArea.appendChild(tplRow);

          const genWrapper = document.createElement('div');
          genWrapper.style.marginTop = '16px';
          genWrapper.style.paddingTop = '16px';
          genWrapper.style.borderTop = '1px solid var(--border)';
          const genBtn = document.createElement('button');
          genBtn.className = 'btn';
          genBtn.type = 'button';
          genBtn.textContent = 'Generate';
          const copyBtn = document.createElement('button');
          copyBtn.className = 'btn ghost';
          copyBtn.type = 'button';
          copyBtn.textContent = 'Copy';
          copyBtn.style.marginLeft = '8px';
          const clearOutBtn = document.createElement('button');
          clearOutBtn.className = 'btn ghost';
          clearOutBtn.type = 'button';
          clearOutBtn.textContent = 'Clear';
          clearOutBtn.style.marginLeft = '8px';
          const out = document.createElement('textarea');
          out.readOnly = true;
          out.rows = 10;
          out.autocomplete = 'off';
          out.className = 'output';
          out.setAttribute('aria-label', 'Generated output');
          genWrapper.appendChild(
            el('div', { className: 'action-row' }, genBtn, copyBtn, clearOutBtn)
          );
          genWrapper.appendChild(out);
          formArea.appendChild(genWrapper);

          genBtn.addEventListener(
            'click',
            wrapHandler(() => {
              const values = {};
              Array.from(form.elements).forEach((e) => {
                if (!e.name || e.dataset.step === 'click') return;
                if (e.type === 'checkbox') {
                  values[e.name] = e.checked ? (e.value && e.value !== 'on' ? e.value : 'Yes') : '';
                  return;
                }
                const click =
                  e.closest('.step-row') && q(e.closest('.step-row'), '[data-step="click"]');
                const raw = e.value !== undefined ? e.value : '';
                const v =
                  click &&
                  click.checked &&
                  String(raw).trim() &&
                  e.name === e.closest('.steps-container').dataset.name
                    ? 'Click " ' + raw + ' "'
                    : raw;
                if (Object.prototype.hasOwnProperty.call(values, e.name)) {
                  if (!Array.isArray(values[e.name])) values[e.name] = [values[e.name]];
                  values[e.name].push(v);
                } else {
                  values[e.name] = v;
                }
              });
              Object.keys(values).forEach((k) => {
                if (!k.endsWith('_key')) return;
                const base = k.slice(0, -4);
                if (!Object.prototype.hasOwnProperty.call(values, base)) return;
                const keys = Array.isArray(values[k]) ? values[k] : [values[k]];
                const vals = Array.isArray(values[base]) ? values[base] : [values[base]];
                const combined = vals.map((v, i) => {
                  const keyRaw = keys[i] || '';
                  return (keyRaw ? keyRaw + ' ' : '') + v;
                });
                const blank = vals.every((v) => !String(v).trim());
                values[base] = blank ? '' : combined.length === 1 ? combined[0] : combined;
                delete values[k];
              });
              const sel = tplSelect.value || '__json__';
              const cfg = formsMap[sel] && formsMap[sel].cfg ? formsMap[sel].cfg : null;
              const optional = ((formConfig[i] && formConfig[i].fields) || [])
                .filter((f) => f && f.optional === true && f.name)
                .map((f) => f.name);
              out.value = generateOutput(cfg, values, optional);
              safe(() => {
                out.style.height = 'auto';
                out.style.overflow = 'hidden';
                out.style.height = out.scrollHeight + 'px';
              });
            })
          );
          copyBtn.addEventListener(
            'click',
            wrapHandler(async () => {
              const text = out.value || '';
              try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                  await navigator.clipboard.writeText(text);
                } else {
                  out.select();
                  document.execCommand('copy');
                }
                alert('Copied:\\n' + text);
              } catch (err) {
                try {
                  out.select();
                  document.execCommand('copy');
                  alert('Copied:\\n' + text);
                } catch (e) {
                  alert('Copy failed');
                }
              }
            })
          );
          clearOutBtn.addEventListener(
            'click',
            wrapHandler(() => {
              out.value = '';
              safe(() => autosizeTextarea(out));
            })
          );

          const info = document.createElement('div');
          info.className = 'meta';
          info.textContent = 'Scan other tabs for values with matching field names.';
          const scanBtn = document.createElement('button');
          scanBtn.className = 'btn ghost';
          scanBtn.type = 'button';
          scanBtn.textContent = 'Scan';
          const autoBtn = document.createElement('button');
          autoBtn.className = 'btn';
          autoBtn.type = 'button';
          autoBtn.style.marginLeft = '8px';
          autoBtn.textContent = 'Auto Apply All';
          const preview = document.createElement('div');
          preview.className = 'preview-list';
          preview.style.marginTop = '12px';

          populateArea.appendChild(info);
          populateArea.appendChild(scanBtn);
          populateArea.appendChild(autoBtn);
          populateArea.appendChild(preview);

          pane.appendChild(formArea);
          pane.appendChild(populateArea);
          contents.appendChild(pane);

          stForm.addEventListener(
            'click',
            wrapHandler(() => {
              stForm.classList.add('active');
              stPop.classList.remove('active');
              formArea.style.display = 'block';
              populateArea.style.display = 'none';
            })
          );
          stPop.addEventListener(
            'click',
            wrapHandler(() => {
              stPop.classList.add('active');
              stForm.classList.remove('active');
              formArea.style.display = 'none';
              populateArea.style.display = 'block';
              scanPopulate(i, preview);
            })
          );

          scanBtn.addEventListener(
            'click',
            wrapHandler(() => scanPopulate(i, preview))
          );
          autoBtn.addEventListener(
            'click',
            wrapHandler(() => {
              const items = scanPopulate(i, preview);
              const selections = [];
              items.forEach((it) => {
                if (it.candidates && it.candidates.length > 0) {
                  const c = it.candidates[0];
                  selections.push({ name: it.name, value: c.value });
                }
              });
              applyPreviewSelections(i, selections);
            })
          );
        });

        /**
         * Add the dev-mode Outputs pane for editing output formats and fields.
         *
         * @returns {void}
         */
        (function addOutputsTab() {
          if (!devMode) return;
          const outIndex = formConfig.length;
          const outTab = document.createElement('div');
          outTab.className = 'tab right';
          outTab.textContent = 'Outputs';
          outTab.dataset.index = outIndex;
          outTab.addEventListener(
            'click',
            wrapHandler(() => activateTab(outIndex))
          );
          tabbar.appendChild(outTab);

          const outPane = document.createElement('div');
          outPane.className = 'tab-pane';
          outPane.style.display = 'none';
          outPane.dataset.index = outIndex;

          const outContent = document.createElement('div');
          outContent.className = 'tab-content';
          const outLabel = document.createElement('label');
          outLabel.textContent = 'Outputs';
          outContent.appendChild(outLabel);

          const helpOut = document.createElement('div');
          helpOut.className = 'meta';
          helpOut.style.marginTop = '8px';
          helpOut.textContent =
            'Create and edit Outputs (format + fields). Outputs can be used as the basis for Forms.';
          outContent.appendChild(helpOut);

          const selectorRow = document.createElement('div');
          selectorRow.className = 'action-row';
          selectorRow.style.marginTop = '8px';
          const outList = document.createElement('select');
          outList.autocomplete = 'off';
          outList.style.flex = '1';
          const outNewBtn = document.createElement('button');
          outNewBtn.type = 'button';
          outNewBtn.className = 'btn';
          outNewBtn.textContent = '+ New';
          selectorRow.appendChild(outList);
          selectorRow.appendChild(outNewBtn);
          outContent.appendChild(selectorRow);

          const lblRow = document.createElement('div');
          lblRow.style.marginTop = '8px';
          const lblLbl = document.createElement('label');
          lblLbl.textContent = 'Label';
          const lblIn = document.createElement('input');
          lblIn.type = 'text';
          lblIn.style.width = '100%';
          lblIn.autocomplete = 'off';
          lblRow.appendChild(lblLbl);
          lblRow.appendChild(lblIn);
          outContent.appendChild(lblRow);

          const cfgLbl = document.createElement('label');
          cfgLbl.textContent = 'Template';
          cfgLbl.style.marginTop = '8px';
          const advRowOut = document.createElement('div');
          advRowOut.className = 'action-row';
          advRowOut.style.marginTop = '6px';
          const advChkOut = document.createElement('input');
          advChkOut.type = 'checkbox';
          advChkOut.autocomplete = 'off';
          const advLblOut = document.createElement('div');
          advLblOut.className = 'meta';
          advLblOut.textContent = 'Advanced (raw JSON)';
          advRowOut.appendChild(advChkOut);
          advRowOut.appendChild(advLblOut);
          const cfgSimpleOut = document.createElement('textarea');
          cfgSimpleOut.rows = 2;
          cfgSimpleOut.style.width = '100%';
          cfgSimpleOut.placeholder = 'Hello {firstName}';
          cfgSimpleOut.autocomplete = 'off';
          const resolveBtn = document.createElement('button');
          resolveBtn.type = 'button';
          resolveBtn.className = 'btn ghost';
          resolveBtn.textContent = 'Resolve to JSON';
          resolveBtn.style.marginTop = '6px';
          const cfgTaOut = document.createElement('textarea');
          cfgTaOut.rows = 6;
          cfgTaOut.style.width = '100%';
          cfgTaOut.placeholder = '{ "type": "template", "template": "Hello {firstName}" }';
          cfgTaOut.autocomplete = 'off';
          outContent.appendChild(cfgLbl);
          outContent.appendChild(advRowOut);
          outContent.appendChild(cfgSimpleOut);
          outContent.appendChild(resolveBtn);
          outContent.appendChild(cfgTaOut);
          cfgTaOut.style.display = 'none';
          resolveBtn.style.display = 'none';
          advChkOut.addEventListener(
            'change',
            wrapHandler(() => {
              if (advChkOut.checked) {
                cfgTaOut.style.display = '';
                resolveBtn.style.display = '';
              } else {
                cfgTaOut.style.display = 'none';
                resolveBtn.style.display = 'none';
              }
            })
          );
          resolveBtn.addEventListener(
            'click',
            wrapHandler(() => {
              const raw = String(cfgSimpleOut.value || '').trim();
              if (!raw) {
                cfgTaOut.value = '';
                autosizeTextarea(cfgTaOut);
                return;
              }
              if (raw[0] === '{' || raw[0] === '[') {
                try {
                  const parsed = JSON.parse(raw);
                  cfgTaOut.value = JSON.stringify(parsed, null, 2);
                  autosizeTextarea(cfgTaOut);
                } catch (e) {
                  cfgTaOut.value = JSON.stringify({ type: 'template', template: raw }, null, 2);
                  autosizeTextarea(cfgTaOut);
                }
              } else {
                cfgTaOut.value = JSON.stringify({ type: 'template', template: raw }, null, 2);
                autosizeTextarea(cfgTaOut);
              }
            })
          );

          const fieldsLblOut = document.createElement('label');
          fieldsLblOut.textContent = 'Fields (JSON array)';
          fieldsLblOut.style.marginTop = '8px';
          const fieldsTaOut = document.createElement('textarea');
          fieldsTaOut.rows = 8;
          fieldsTaOut.style.width = '100%';
          fieldsTaOut.placeholder = '[ { "label": "Name", "name": "firstName", "type": "text" } ]';
          fieldsTaOut.autocomplete = 'off';
          outContent.appendChild(fieldsLblOut);
          outContent.appendChild(fieldsTaOut);

          const saveOutBtn = document.createElement('button');
          saveOutBtn.className = 'btn';
          saveOutBtn.type = 'button';
          saveOutBtn.textContent = 'Save';
          const genOutBtn = document.createElement('button');
          genOutBtn.className = 'btn ghost';
          genOutBtn.type = 'button';
          genOutBtn.textContent = 'Generate Fields From Output';
          genOutBtn.style.marginLeft = '8px';
          const delOutBtn = document.createElement('button');
          delOutBtn.className = 'btn warn';
          delOutBtn.type = 'button';
          delOutBtn.textContent = 'Delete';
          delOutBtn.style.marginLeft = '8px';
          const createFormBtn = document.createElement('button');
          createFormBtn.className = 'btn ghost';
          createFormBtn.type = 'button';
          createFormBtn.textContent = 'Create Form from Output';
          createFormBtn.style.marginLeft = '8px';
          outContent.appendChild(saveOutBtn);
          outContent.appendChild(genOutBtn);
          outContent.appendChild(delOutBtn);
          outContent.appendChild(createFormBtn);

          /**
           * Repopulate the Outputs pane's output list.
           *
           * @returns {void}
           */
          function refreshOutList() {
            outList.innerHTML = '';
            outputs.forEach((o) => outList.appendChild(createOption(o.id, o.label || o.id)));
          }
          refreshOutList();

          /**
           * Load the selected output into the Outputs pane editors.
           *
           * @returns {void}
           */
          function loadOut() {
            const id = outList.value;
            const o = outputs.find((x) => x.id === id);
            if (!o) {
              lblIn.value = '';
              safe(() => {
                cfgSimpleOut.value = '';
                autosizeTextarea(cfgSimpleOut);
              });
              cfgTaOut.value = '';
              autosizeTextarea(cfgTaOut);
              advChkOut.checked = false;
              cfgTaOut.style.display = 'none';
              resolveBtn.style.display = 'none';
              fieldsTaOut.value = '';
              autosizeTextarea(fieldsTaOut);
              return;
            }
            lblIn.value = o.label || '';
            try {
              if (
                o.cfg &&
                typeof o.cfg === 'object' &&
                o.cfg.type === 'template' &&
                typeof o.cfg.template === 'string'
              ) {
                cfgSimpleOut.value = o.cfg.template;
                autosizeTextarea(cfgSimpleOut);
                cfgTaOut.value = JSON.stringify(o.cfg, null, 2);
                autosizeTextarea(cfgTaOut);
                advChkOut.checked = false;
                cfgTaOut.style.display = 'none';
                resolveBtn.style.display = 'none';
              } else {
                cfgSimpleOut.value = '';
                autosizeTextarea(cfgSimpleOut);
                cfgTaOut.value = o.cfg ? JSON.stringify(o.cfg, null, 2) : '';
                autosizeTextarea(cfgTaOut);
                advChkOut.checked = true;
                cfgTaOut.style.display = '';
                resolveBtn.style.display = '';
              }
            } catch (e) {
              cfgTaOut.value = '';
              autosizeTextarea(cfgTaOut);
            }
            try {
              fieldsTaOut.value = o.fields ? JSON.stringify(o.fields, null, 2) : '';
              autosizeTextarea(fieldsTaOut);
            } catch (e) {
              fieldsTaOut.value = '';
              autosizeTextarea(fieldsTaOut);
            }
          }
          outList.addEventListener('change', loadOut);
          loadOut();

          outNewBtn.addEventListener(
            'click',
            wrapHandler(() => {
              const id = \`out-\${Date.now()}\`;
              const no = { id, label: id, cfg: null, fields: [] };
              outputs.push(no);
              outputsMap = rebuildMap(outputs);
              storageSet(outputsKey, outputs);

              refreshOutList();
              outList.value = id;
              loadOut();
              refreshOutputsSelectors();
            })
          );

          saveOutBtn.addEventListener(
            'click',
            wrapHandler(() => {
              const id = outList.value;
              const o = outputs.find((x) => x.id === id);
              if (!o) return;
              o.label = lblIn.value || o.label || o.id;
              try {
                const jsonRaw = String(cfgTaOut.value || '').trim();
                const simpleRaw = String(cfgSimpleOut.value || '').trim();
                if (jsonRaw) {
                  try {
                    o.cfg = JSON.parse(jsonRaw);
                  } catch (e) {
                    if (jsonRaw[0] === '{' || jsonRaw[0] === '[') throw e;
                    o.cfg = { type: 'template', template: jsonRaw };
                  }
                } else if (simpleRaw) {
                  o.cfg = { type: 'template', template: simpleRaw };
                } else {
                  o.cfg = null;
                }
              } catch (e) {
                safe(() => highlightJsonError(cfgTaOut, e));
                alert('Invalid output JSON: ' + e.message);
                return;
              }
              try {
                const parsedF = fieldsTaOut.value.trim() ? JSON.parse(fieldsTaOut.value) : [];
                if (!Array.isArray(parsedF)) throw new Error('Fields must be an array');
                o.fields = parsedF;
              } catch (e) {
                safe(() => highlightJsonError(fieldsTaOut, e));
                alert('Invalid fields JSON: ' + e.message);
                return;
              }
              outputsMap = rebuildMap(outputs);
              storageSet(outputsKey, outputs);
              refreshOutList();
              loadOut();
              refreshOutputsSelectors();
            })
          );

          genOutBtn.addEventListener(
            'click',
            wrapHandler(() => {
              try {
                let parsed = null;
                const jsonRaw = String(cfgTaOut.value || '').trim();
                const simpleRaw = String(cfgSimpleOut.value || '').trim();
                if (jsonRaw) {
                  try {
                    parsed = JSON.parse(jsonRaw);
                  } catch (e) {
                    parsed = { type: 'template', template: jsonRaw };
                  }
                } else if (simpleRaw) {
                  parsed = { type: 'template', template: simpleRaw };
                }
                const gen = [];
                if (parsed && typeof parsed.template === 'string') {
                  const tpl = parsed.template;
                  const re = /\\{([a-zA-Z0-9_]+)\\}/g;
                  const seen = new Set();
                  let m;
                  while ((m = re.exec(tpl)) !== null) {
                    const name = m[1];
                    if (seen.has(name)) continue;
                    seen.add(name);
                    const label =
                      name === 'steps' ? 'Steps' : name.charAt(0).toUpperCase() + name.slice(1);
                    const type = name === 'steps' ? 'steps' : 'text';
                    const fld = { label, name, type, placeholder: '' };
                    if (type === 'steps') fld.keyMode = '';
                    gen.push(fld);
                  }
                }
                fieldsTaOut.value = JSON.stringify(gen, null, 2);
                autosizeTextarea(fieldsTaOut);
              } catch (e) {
                safe(() => highlightJsonError(cfgTaOut, e));
                alert('Invalid output JSON: ' + e.message);
              }
            })
          );

          delOutBtn.addEventListener(
            'click',
            wrapHandler(() => {
              let _proceed = true;
              safe(
                () => {
                  if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) {
                    _proceed = true;
                  } else if (typeof window.confirm === 'function') {
                    _proceed = !!window.confirm(
                      'Delete this output? This action cannot be undone.'
                    );
                  }
                },
                undefined,
                () => {
                  _proceed = true;
                }
              );
              if (!_proceed) return;
              const id = outList.value;
              outputs = outputs.filter((x) => x.id !== id);
              outputsMap = rebuildMap(outputs);
              storageSet(outputsKey, outputs);
              refreshOutList();
              loadOut();
              refreshOutputsSelectors();
            })
          );

          safe(() => {
            if (createFormBtn) createFormBtn.style.display = 'none';
          });

          outPane.appendChild(outContent);
          contents.appendChild(outPane);
        })();

        /**
         * Add the dev-mode Forms pane for editing, loading and exporting form templates.
         *
         * @returns {void}
         */
        (function addTemplatesTab() {
          if (!devMode) return;
          const tplIndex = formConfig.length + 1;
          const tplTab = document.createElement('div');
          tplTab.className = 'tab right';
          tplTab.textContent = 'Forms';
          tplTab.dataset.index = tplIndex;
          tplTab.dataset.templates = 'true';
          tplTab.addEventListener(
            'click',
            wrapHandler(() => activateTab(tplIndex))
          );
          tabbar.appendChild(tplTab);

          const tplPane = document.createElement('div');
          tplPane.className = 'tab-pane';
          tplPane.style.display = 'none';
          tplPane.dataset.index = tplIndex;
          tplPane.dataset.templates = 'true';

          const paneContent = document.createElement('div');
          paneContent.className = 'tab-content';
          const label = document.createElement('label');
          label.textContent = 'Forms';
          paneContent.appendChild(label);

          const help = document.createElement('details');
          help.className = 'meta help';
          help.innerHTML = \`
            <summary>How to edit forms</summary>
            <ul>
              <li>Select an existing form-definition or click <em>+ New</em> to create one.</li>
              <li><em>Label</em>: a friendly name shown in selects.</li>
              <li>
                <em>Template</em>: a JSON object that controls output formatting. Common forms:
                <ul>
                  <li><strong>type: "template"</strong> \u2014 use placeholders like <code>{firstName}</code>. When a field exposes a combined input (see <em>Fields</em> below), you can reference the combined value as <code>{fieldName_combined}</code> or the explicit per-field value as <code>{fieldName}</code>.</li>
                  <li><strong>Optional sections</strong> \u2014 wrap text in <code>[[</code> and <code>]]</code> to keep it only when every placeholder inside is filled. <code>{title}[[ - {subtitle}]]</code> outputs <code>Report - Q3</code>, or just <code>Report</code> when <code>subtitle</code> is blank, with no dangling <code> - </code>. Sections can nest and work in every template type.</li>
                  <li><strong>type: "sprintf"</strong> \u2014 use Python-style tokens like <code>%(firstName)s</code>.</li>
                  <li><strong>Blank/JSON fallback</strong> \u2014 leave the template blank to output raw JSON.</li>
                </ul>
              </li>
              <li>
                <em>Fields</em>: a JSON array of field definitions. Example:
                <code>[ { "label": "Name", "name": "firstName", "type": "text" } ]</code>.
                For step-like fields use <code>"type":"steps"</code>. A steps field provides:
                <ul>
                  <li>a top combined input named <code>FIELD_combined</code> (e.g. <code>tasks_combined</code>) where users enter values like <code>Step 1 &gt; Step 2</code>;</li>
                  <li>and per-step inputs named <code>FIELD</code> (plus optional <code>FIELD_key</code>) created when parsing the combined string.</li>
                </ul>
                The generator prefers the combined input when present (use <code>{FIELD_combined}</code> in templates), but form-definitions can also handle arrays or combined strings \u2014 the runtime will format arrays as numbered lists when appropriate.
                <p>To include headings inside the form, add a field with <code>"type":"header"</code>. Use <code>label</code> for the heading text and optionally <code>level</code> (1-6) or <code>size</code> (<code>h1</code>.. <code>h6</code>) to control the heading element.</p>
                <p>To layout fields side-by-side, set a field's <code>inline</code> property to <code>true</code> and optionally provide <code>width</code> (e.g. <code>"45%"</code> or <code>"200px"</code>); default width is <code>45%</code>.</p>
                <p>Set <code>"optional": true</code> on a field to leave it out of the output entirely when it is blank: every template line holding its placeholder is removed, label included, so <code>Additional Comments: {comments}</code> disappears instead of printing an empty label. The form shows <em>(optional)</em> beside its label. Use <code>[[ ]]</code> instead when only part of a line should go.</p>
                <p>Put <code>[[?]]</code> alone on a template line for a blank line that goes with the optional field above it: it outputs an empty line when that field's line is included and is left out when the field is blank, so no stray gap is left behind.</p>
                <p>Fields support an optional <code>placeholder</code> property. When generating fields from a template, placeholders default to an empty string.</p>
                <p><strong>Steps fields:</strong> step-like fields (<code>"type":"steps"</code>) now support a <code>keyMode</code> property to control the default per-step key style. Supported values:
                <code>"none"</code> (no key), <code>"numbered"</code> (1., 2., ...), or <code>"bullet"</code> (-). Example field definition:
                <pre>{ "label": "Tasks", "name": "tasks", "type": "steps", "keyMode": "numbered" }</pre>
                When a form defines <code>keyMode</code> the steps UI will initialize the Default key selector accordingly so parsed or added step rows inherit that style.</p>
                <p>Opt in to an inline Click checkbox on each step with <code>"controls": { "click": true }</code>. Missing or false hides it. Checked rows output <code>Click " value "</code> after their key; unchecked rows stay unchanged. Each row starts unchecked.</p>
              </li>
              <li>Click <em>Save</em> to apply \u2014 left-side form tabs update immediately and form definitions are persisted to localStorage (only form definitions are saved; user-entered form values are never persisted).</li>
            </ul>\`;
          paneContent.appendChild(help);
          const exportHelp = document.createElement('div');
          exportHelp.className = 'meta';
          exportHelp.style.maxWidth = 'var(--measure)';
          exportHelp.textContent =
            'To export the current forms and outputs, use the Export HTML button in the header \u2014 you can save to a file or copy the exported HTML to your clipboard.';
          paneContent.appendChild(exportHelp);

          const tplSelectorRow = document.createElement('div');
          tplSelectorRow.className = 'action-row';
          tplSelectorRow.style.marginTop = '8px';
          const tplSelect = document.createElement('select');
          tplSelect.autocomplete = 'off';
          tplSelect.style.flex = '1';
          const addBtn = document.createElement('button');
          addBtn.type = 'button';
          addBtn.className = 'btn';
          addBtn.textContent = '+ New';
          tplSelectorRow.appendChild(tplSelect);
          tplSelectorRow.appendChild(addBtn);
          paneContent.appendChild(tplSelectorRow);

          const outSelectorRow = document.createElement('div');
          outSelectorRow.className = 'action-row';
          outSelectorRow.style.marginTop = '8px';
          const outSelect = document.createElement('select');
          outSelect.autocomplete = 'off';
          outSelect.style.flex = '1';
          outSelect.dataset.outputsSelector = 'true';

          /**
           * Repopulate the Forms pane's Output selector.
           *
           * @returns {void}
           */
          function refreshOutSelect() {
            outSelect.innerHTML = '';
            outputs.forEach((o) => outSelect.appendChild(createOption(o.id, o.label || o.id)));
          }
          refreshOutSelect();

          /**
           * Fill the Template and Fields editors from the selected output.
           *
           * @returns {void}
           */
          function loadSelectedOutput() {
            const id = outSelect.value;
            const o = outputsMap[id] || outputs.find((x) => x.id === id) || null;
            if (!o) {
              safe(() => {
                if (cfgTa) cfgTa.value = '';
              });
              safe(() => {
                if (fieldsTa) fieldsTa.value = '';
              });
              return;
            }
            try {
              if (
                o.cfg &&
                typeof o.cfg === 'object' &&
                o.cfg.type === 'template' &&
                typeof o.cfg.template === 'string'
              ) {
                try {
                  if (typeof cfgSimple !== 'undefined' && typeof advChk !== 'undefined') {
                    cfgSimple.value = o.cfg.template;
                    cfgTa.value = JSON.stringify(o.cfg, null, 2);
                    autosizeTextarea(cfgSimple);
                    autosizeTextarea(cfgTa);
                    advChk.checked = false;
                    cfgTa.style.display = 'none';
                    cfgSimple.style.display = '';
                  } else {
                    cfgTa.value = o.cfg.template;
                  }
                } catch (e) {
                  cfgTa.value = o.cfg.template;
                }
              } else {
                try {
                  if (typeof cfgSimple !== 'undefined' && typeof advChk !== 'undefined') {
                    cfgTa.value = o.cfg ? JSON.stringify(o.cfg, null, 2) : '';
                    cfgSimple.value = '';
                    autosizeTextarea(cfgSimple);
                    autosizeTextarea(cfgTa);
                    advChk.checked = true;
                    cfgTa.style.display = '';
                    cfgSimple.style.display = 'none';
                  } else {
                    cfgTa.value = o.cfg ? JSON.stringify(o.cfg, null, 2) : '';
                    autosizeTextarea(cfgTa);
                  }
                } catch (e) {
                  cfgTa.value = o.cfg ? JSON.stringify(o.cfg, null, 2) : '';
                  autosizeTextarea(cfgTa);
                }
              }
            } catch (e) {
              cfgTa.value = '';
              autosizeTextarea(cfgTa);
            }
            try {
              fieldsTa.value = o.fields ? JSON.stringify(o.fields, null, 2) : '';
              autosizeTextarea(fieldsTa);
            } catch (e) {
              fieldsTa.value = '';
              autosizeTextarea(fieldsTa);
            }
          }
          outSelect.addEventListener('change', wrapHandler(loadSelectedOutput));
          safe(() => loadSelectedOutput());
          const outLabel = document.createElement('div');
          outLabel.className = 'meta';
          outLabel.textContent = 'Output:';
          outSelectorRow.appendChild(outLabel);
          outSelectorRow.appendChild(outSelect);
          paneContent.appendChild(outSelectorRow);

          const labelRow = document.createElement('div');
          labelRow.style.marginTop = '8px';
          const lblLabel = document.createElement('label');
          lblLabel.textContent = 'Label';
          const lblInput = document.createElement('input');
          lblInput.type = 'text';
          lblInput.style.width = '100%';
          lblInput.autocomplete = 'off';
          labelRow.appendChild(lblLabel);
          labelRow.appendChild(lblInput);
          paneContent.appendChild(labelRow);

          const cfgLabel = document.createElement('label');
          cfgLabel.textContent = 'Template (JSON)';
          cfgLabel.style.marginTop = '8px';
          const cfgTa = document.createElement('textarea');
          cfgTa.rows = 6;
          cfgTa.style.width = '100%';
          cfgTa.placeholder = '{ "type": "template", "template": "Hello {firstName}" }';
          cfgTa.autocomplete = 'off';
          const cfgSimple = document.createElement('textarea');
          cfgSimple.rows = 2;
          cfgSimple.style.width = '100%';
          cfgSimple.placeholder = 'Hello {firstName}';
          cfgSimple.autocomplete = 'off';
          const advRow = document.createElement('div');
          advRow.className = 'action-row';
          advRow.style.marginTop = '6px';
          const advChk = document.createElement('input');
          advChk.type = 'checkbox';
          advChk.autocomplete = 'off';
          const advLbl = document.createElement('div');
          advLbl.className = 'meta';
          advLbl.textContent = 'Advanced (raw JSON)';
          advRow.appendChild(advChk);
          advRow.appendChild(advLbl);
          paneContent.appendChild(cfgLabel);
          paneContent.appendChild(advRow);
          paneContent.appendChild(cfgTa);
          cfgTa.style.display = 'none';
          advChk.addEventListener(
            'change',
            wrapHandler(() => {
              if (advChk.checked) {
                cfgTa.style.display = '';
                cfgSimple.style.display = 'none';
              } else {
                cfgTa.style.display = 'none';
                cfgSimple.style.display = '';
              }
            })
          );

          const fieldsLabel = document.createElement('label');
          fieldsLabel.textContent = 'Fields (JSON array)';
          fieldsLabel.style.marginTop = '8px';
          const fieldsTa = document.createElement('textarea');
          fieldsTa.rows = 8;
          fieldsTa.style.width = '100%';
          fieldsTa.placeholder = '[ { "label": "Name", "name": "firstName", "type": "text" } ]';
          fieldsTa.autocomplete = 'off';
          paneContent.appendChild(fieldsLabel);
          paneContent.appendChild(fieldsTa);
          paneContent.appendChild(cfgSimple);

          const saveBtn = document.createElement('button');
          saveBtn.className = 'btn';
          saveBtn.type = 'button';
          saveBtn.textContent = 'Save';
          const loadBtn = document.createElement('button');
          loadBtn.className = 'btn';
          loadBtn.type = 'button';
          loadBtn.textContent = 'Load';
          loadBtn.style.marginLeft = '8px';
          const delBtn = document.createElement('button');
          delBtn.className = 'btn warn';
          delBtn.type = 'button';
          delBtn.textContent = 'Delete';
          delBtn.style.marginLeft = '8px';
          const resetBtn = document.createElement('button');
          resetBtn.className = 'btn warn';
          resetBtn.type = 'button';
          resetBtn.textContent = 'Reset to defaults';
          resetBtn.style.marginLeft = '8px';
          paneContent.appendChild(saveBtn);
          paneContent.appendChild(loadBtn);
          paneContent.appendChild(delBtn);
          paneContent.appendChild(resetBtn);

          /**
           * Repopulate the Forms pane's form selector.
           *
           * @returns {void}
           */
          function refreshTplSelect() {
            tplSelect.innerHTML = '';
            forms.forEach((t) => tplSelect.appendChild(createOption(t.id, t.label || t.id)));
          }
          refreshTplSelect();
          safe(() => {
            if (forms && forms.length) tplSelect.value = forms[forms.length - 1].id;
          });

          /**
           * Load the selected form into the Forms pane editors.
           *
           * @returns {void}
           */
          function loadSelected() {
            const id = tplSelect.value;
            const t = forms.find((x) => x.id === id);
            if (!t) {
              lblInput.value = '';
              cfgTa.value = '';
              fieldsTa.value = '';
              return;
            }
            lblInput.value = t.label || '';
            try {
              const json = t.cfg ? JSON.stringify(t.cfg, null, 2) : '';
              if (typeof cfgSimple !== 'undefined' && typeof advChk !== 'undefined') {
                if (
                  t.cfg &&
                  typeof t.cfg === 'object' &&
                  t.cfg.type === 'template' &&
                  typeof t.cfg.template === 'string'
                ) {
                  cfgSimple.value = t.cfg.template;
                  cfgTa.value = json;
                  advChk.checked = false;
                  cfgTa.style.display = 'none';
                  cfgSimple.style.display = '';
                } else {
                  cfgTa.value = json;
                  cfgSimple.value = '';
                  advChk.checked = true;
                  cfgTa.style.display = '';
                  cfgSimple.style.display = 'none';
                }
              } else {
                cfgTa.value = json;
              }
            } catch (e) {
              cfgTa.value = '';
            }
            try {
              fieldsTa.value = t.fields ? JSON.stringify(t.fields, null, 2) : '';
            } catch (e) {
              fieldsTa.value = '';
            }
          }
          tplSelect.addEventListener('change', wrapHandler(loadSelected));
          loadSelected();

          addBtn.addEventListener(
            'click',
            wrapHandler(() => {
              const outId = outSelect && outSelect.value ? outSelect.value : null;
              if (!outId) {
                alert('Please select an existing Output first.');
                return;
              }
              const baseOut = outputsMap[outId] || null;
              if (lblInput && (!lblInput.value || String(lblInput.value).trim() === '')) {
                let displayLabel = null;
                if (
                  outSelect &&
                  typeof outSelect.selectedIndex === 'number' &&
                  outSelect.options &&
                  outSelect.options.length
                ) {
                  displayLabel = outSelect.options[outSelect.selectedIndex].textContent || null;
                }
                if (!displayLabel && baseOut && baseOut.label) displayLabel = baseOut.label;
                if (displayLabel) lblInput.value = displayLabel;
              }
              const id = \`custom-\${Date.now()}\`;
              let baseCfg = null;
              try {
                if (baseOut && baseOut.cfg) {
                  if (typeof baseOut.cfg === 'string')
                    baseCfg = { type: 'template', template: baseOut.cfg };
                  else baseCfg = JSON.parse(JSON.stringify(baseOut.cfg));
                }
              } catch (e) {
                baseCfg = null;
              }
              const nt = {
                id,
                label: lblInput.value || (baseOut && baseOut.label) || id,
                cfg: baseCfg,
                fields: baseOut && baseOut.fields ? JSON.parse(JSON.stringify(baseOut.fields)) : [],
                outputId: outId,
              };
              forms.push(nt);
              formsMap = rebuildMap(forms);
              storageSet(KEYS.forms, forms);
              refreshTplSelect();
              tplSelect.value = id;
              loadSelected();
              addTemplateOptionToFormPanes(id, nt.label || id);
            })
          );

          loadBtn.addEventListener(
            'click',
            wrapHandler(() => {
              const id = tplSelect.value;
              if (!id) return;
              const allPrev = captureValuesByForm();

              safe(() => {
                const t = forms.find((x) => x.id === id) || formsMap[id];
                if (!t) return;
                const cfgCopy = t.cfg
                  ? typeof t.cfg === 'string'
                    ? { type: 'template', template: t.cfg }
                    : deepCopy(t.cfg)
                  : null;
                let at = formConfig.findIndex((x) => x && x._formId === id);
                if (at >= 0) {
                  formConfig[at].fields = deepCopy(t.fields || []);
                  if (formConfig[at]._templateId === id) formConfig[at].format = cfgCopy;
                } else {
                  formConfig.push({
                    title: t.label || id,
                    format: cfgCopy,
                    fields: deepCopy(t.fields || []),
                    _formId: id,
                    _templateId: id,
                  });
                  at = formConfig.length - 1;
                }
                formsMap = rebuildMap(forms);
                safe(() => persistFormMap());
                build();
                safe(() => restoreValuesByForm(allPrev));
                safe(() => activateTab(at));
              });
              try {
                const newTplTab = q(tabbar, '.tab.right[data-templates="true"]');
                if (newTplTab) activateTab(Number(newTplTab.dataset.index));
              } catch (e) {}
            })
          );

          saveBtn.addEventListener(
            'click',
            wrapHandler(() => {
              const id = tplSelect.value;
              const t = forms.find((x) => x.id === id);
              if (!t) return;
              t.label = lblInput.value || t.label || t.id;
              try {
                const raw = String(
                  typeof advChk !== 'undefined' && advChk.checked
                    ? cfgTa.value || ''
                    : typeof cfgSimple !== 'undefined'
                    ? cfgSimple.value
                    : cfgTa.value || ''
                ).trim();
                if (!raw) {
                  t.cfg = null;
                } else {
                  if (raw[0] === '{' || raw[0] === '[') {
                    t.cfg = JSON.parse(raw);
                  } else {
                    t.cfg = { type: 'template', template: raw };
                  }
                }
              } catch (e) {
                try {
                  try {
                    if (typeof advChk !== 'undefined' && advChk.checked)
                      highlightJsonError(cfgTa, e);
                    else highlightJsonError(cfgSimple, e);
                  } catch (ex) {}
                } catch (ex) {}
                alert('Invalid template config JSON: ' + e.message);
                return;
              }
              try {
                const parsedFields = fieldsTa.value.trim() ? JSON.parse(fieldsTa.value) : [];
                if (!Array.isArray(parsedFields)) throw new Error('Fields must be an array');
                t.fields = parsedFields;
              } catch (e) {
                safe(() => highlightJsonError(fieldsTa, e));
                alert('Invalid fields JSON: ' + e.message);
                return;
              }
              if (outSelect && outSelect.value) t.outputId = outSelect.value;
              safe(() => {
                const fmt = t.cfg
                  ? typeof t.cfg === 'string'
                    ? { type: 'template', template: t.cfg }
                    : deepCopy(t.cfg)
                  : null;
                formConfig.forEach((tab) => {
                  if (!tab) return;
                  if (tab._formId === t.id) {
                    tab.fields = deepCopy(t.fields || []);
                    if (!/^tpl-\\d+$/.test(t.id)) tab.title = t.label || tab.title;
                  }
                  if (tab._templateId === t.id) tab.format = fmt;
                });
              });
              formsMap = rebuildMap(forms);
              storageSet(KEYS.forms, forms);
              safe(() => persistFormMap());
              const preserveIndex = tplPane.dataset.index;
              const preserveId = t.id;
              const allPrev = captureAllFormValues();
              safe(() => build());
              safe(() => restoreAllFormValues(allPrev));
              safe(() => {
                activateTab(Number(preserveIndex));
                const newPane = q(contents, \`.tab-pane[data-index='\${preserveIndex}']\`);
                if (newPane) {
                  const newSelect = q(newPane, 'select');
                  if (newSelect) {
                    newSelect.value = preserveId;
                    newSelect.dispatchEvent(new Event('change'));
                  }
                }
              });
              try {
                suppressTabActivation = true;
                for (let fi = 0; fi < formConfig.length; fi++) {
                  const formPane = q(contents, \`.tab-pane[data-index='\${fi}']\`);
                  if (!formPane) continue;
                  const formTpl = q(formPane, 'select');
                  if (!formTpl) continue;
                  if (formTpl.value === preserveId) {
                    formTpl.dispatchEvent(new Event('change'));
                  }
                }
              } finally {
                suppressTabActivation = false;
              }
              safe(() => {
                activateTab(Number(preserveIndex));
                const tplPane = q(contents, \`.tab-pane[data-index='\${preserveIndex}']\`);
                if (tplPane) {
                  const status = document.createElement('div');
                  status.className = 'meta';
                  status.textContent = 'Saved';
                  status.style.marginTop = '8px';
                  const tplPaneContent = q(tplPane, '.tab-content');
                  if (tplPaneContent) tplPaneContent.appendChild(status);
                  setTimeout(() => status.remove(), 1800);
                }
              });
            })
          );

          delBtn.addEventListener(
            'click',
            wrapHandler(() => {
              let _proceed2 = true;
              safe(
                () => {
                  if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) {
                    _proceed2 = true;
                  } else if (typeof window.confirm === 'function') {
                    _proceed2 = !!window.confirm(
                      'Delete this form/template? This action cannot be undone.'
                    );
                  }
                },
                undefined,
                () => {
                  _proceed2 = true;
                }
              );
              if (!_proceed2) return;
              const id = tplSelect.value;
              const preserveIndex = tplPane.dataset.index;
              forms = forms.filter((x) => x.id !== id);
              formsMap = rebuildMap(forms);
              storageSet(KEYS.forms, forms);
              safe(() => persistFormMap());
              refreshTplSelect();
              loadSelected();
              const allPrev = captureValuesByForm();
              safe(() => {
                if (id && id.startsWith('custom-')) {
                  for (let j = formConfig.length - 1; j >= 0; j--) {
                    if (formConfig[j] && formConfig[j]._formId === id) formConfig.splice(j, 1);
                  }
                }
                formConfig.forEach((tab) => {
                  if (tab && tab._templateId === id) tab._templateId = tab._formId;
                });
              });
              safe(() => persistFormMap());
              safe(() => build());
              safe(() => restoreValuesByForm(allPrev));
              safe(() => {
                activateTab(Number(preserveIndex));
                const newPane = q(contents, \`.tab-pane[data-index='\${preserveIndex}']\`);
                if (newPane) {
                  const newSelect = q(newPane, 'select');
                  if (newSelect && newSelect.options.length) newSelect.selectedIndex = 0;
                }
              });

              removeTemplateOptionFromFormPanes(id);

              safe(() => {
                const newTplTab = q(tabbar, '.tab.right[data-templates="true"]');
                if (newTplTab) {
                  activateTab(Number(newTplTab.dataset.index));
                  const finalPane = q(
                    contents,
                    \`.tab-pane[data-index='\${newTplTab.dataset.index}']\`
                  );
                  if (finalPane) {
                    const status = document.createElement('div');
                    status.className = 'meta';
                    status.textContent = 'Deleted';
                    status.style.marginTop = '8px';
                    const finalPaneContent = q(finalPane, '.tab-content');
                    if (finalPaneContent) finalPaneContent.appendChild(status);
                    setTimeout(() => status.remove(), 1800);
                  }
                }
              });
            })
          );

          resetBtn.addEventListener(
            'click',
            wrapHandler(() => {
              const preserveIndex = tplPane.dataset.index;
              localStorage.removeItem(KEYS.forms);
              safe(() => {
                localStorage.removeItem(formMapKey);
                localStorage.removeItem(KEYS.tabs);
                formMap = {};
              });
              forms = deepCopy(defaultTemplates);
              formsMap = rebuildMap(forms);
              refreshTplSelect();
              loadSelected();
              const allPrev = captureValuesByForm();
              safe(() => {
                const fresh = deepCopy(originalFormConfig) || [];
                fresh.forEach((t, idx) => {
                  t._formId = \`tpl-\${idx}\`;
                  t._templateId = \`tpl-\${idx}\`;
                });
                formConfig.splice(0, formConfig.length, ...fresh);
              });
              safe(() => build());
              safe(() => restoreValuesByForm(allPrev));
              safe(() => {
                const newTplTab = q(tabbar, '.tab.right[data-templates="true"]');
                if (newTplTab) {
                  activateTab(Number(newTplTab.dataset.index));
                  const newPane = q(contents, \`.tab-pane[data-index='\${newTplTab.dataset.index}']\`);
                  if (newPane) {
                    const newSelect = q(newPane, 'select');
                    if (newSelect) {
                      if (newSelect.options.length) newSelect.selectedIndex = 0;
                      newSelect.dispatchEvent(new Event('change'));
                    }
                    const freshPane = q(
                      contents,
                      \`.tab-pane[data-index='\${newTplTab.dataset.index}']\`
                    );
                    const targetPane = freshPane || newPane;
                  }
                }
              });
              try {
                suppressTabActivation = true;
                for (let fi = 0; fi < formConfig.length; fi++) {
                  const formPane = q(contents, \`.tab-pane[data-index='\${fi}']\`);
                  if (!formPane) continue;
                  const formTpl = q(formPane, 'select');
                  if (!formTpl) continue;
                  if (!q(formTpl, \`option[value="\${formTpl.value}"]\`)) {
                    if (formTpl.options.length) {
                      formTpl.selectedIndex = 0;
                      formTpl.dispatchEvent(new Event('change'));
                    }
                  }
                }
              } finally {
                suppressTabActivation = false;
              }
              safe(() => {
                const newTplTab = q(tabbar, '.tab.right[data-templates="true"]');
                if (newTplTab) {
                  activateTab(Number(newTplTab.dataset.index));
                  safe(() => {
                    const finalPane = q(
                      contents,
                      \`.tab-pane[data-index='\${newTplTab.dataset.index}']\`
                    );
                    if (finalPane) {
                      const status = document.createElement('div');
                      status.className = 'meta';
                      status.textContent = 'Reset to defaults';
                      status.style.marginTop = '8px';
                      const container = q(finalPane, '.tab-content');
                      if (container) container.appendChild(status);
                      setTimeout(() => status.remove(), 1800);
                    }
                  });
                }
              });
            })
          );

          tplPane.appendChild(paneContent);
          contents.appendChild(tplPane);
        })();

        addDesignerTab();

        activateTab(0);
      }

      /**
       * Show the pane at \`index\`, mark its tab active, and refit the pane's
       * auto-sized textareas, which measure zero height while their pane is hidden.
       *
       * @param {number} index Pane index.
       * @returns {void}
       */
      function activateTab(index) {
        Array.from(tabbar.children).forEach((t) =>
          t.classList.toggle('active', Number(t.dataset.index) === index)
        );
        let designerShown = false;
        Array.from(contents.children).forEach((p) => {
          const shown = Number(p.dataset.index) === index;
          p.style.display = shown ? '' : 'none';
          if (shown) qAll(p, 'textarea[data-autosize]').forEach(autosizeTextarea);
          if (shown && p.dataset.designer === 'true') designerShown = true;
        });
        const container = contents.closest('.container');
        if (container) container.classList.toggle('designer-wide', designerShown);
      }

      /**
       * Find values in other tabs for the target tab's fields and render a preview
       * where the user picks which to apply.
       *
       * @param {number} targetIndex Index of the tab to populate.
       * @param {HTMLElement} previewContainer Element to render the preview into.
       * @returns {Array<{name: string, candidates: Array}>} One entry per target field.
       */
      function scanPopulate(targetIndex, previewContainer) {
        const targetPane = q(contents, \`.tab-pane[data-index='\${targetIndex}']\`);
        const targetForm = q(targetPane, 'form.generated-form');
        const targetNames = Array.from(targetForm.elements)
          .filter((e) => e.dataset.step !== 'click')
          .map((e) => e.name)
          .filter(Boolean)
          .filter((n) => !n.endsWith('_key') && !n.endsWith('_combined'));
        const items = targetNames.map((n) => ({ name: n, candidates: [] }));

        formConfig.forEach((tab, ti) => {
          if (ti === targetIndex) return;
          const pane = q(contents, \`.tab-pane[data-index='\${ti}']\`);
          if (!pane) return;
          const form = q(pane, 'form.generated-form');
          if (!form) return;
          targetNames.forEach((name, idx) => {
            const combinedName = name + '_combined';
            const els = qAll(
              form,
              \`[name="\${CSS.escape(name)}"], [name="\${CSS.escape(combinedName)}"]\`
            );
            if (!els || els.length === 0) return;
            const combinedEl = els.find((e) => e.name === combinedName);
            if (combinedEl) {
              const v = combinedEl.value !== undefined ? combinedEl.value : '';
              if (String(v).trim() !== '')
                items[idx].candidates.push({ value: v, fromTab: ti, fromTitle: tab.title });
              return;
            }
            if (els[0].type === 'radio') {
              const checked = els.find((e) => e.checked);
              if (checked)
                items[idx].candidates.push({
                  value: checked.value || '',
                  fromTab: ti,
                  fromTitle: tab.title,
                });
            } else if (els[0].type === 'checkbox') {
              const checked = els.find((e) => e.checked);
              if (checked)
                items[idx].candidates.push({
                  value: checked.value || 'on',
                  fromTab: ti,
                  fromTitle: tab.title,
                });
            } else {
              for (const e of els) {
                if (e.value !== undefined && String(e.value).trim() !== '') {
                  items[idx].candidates.push({ value: e.value, fromTab: ti, fromTitle: tab.title });
                  break;
                }
              }
            }
          });
        });

        previewContainer.innerHTML = '';
        items.forEach((it) => {
          const row = document.createElement('div');
          row.className = 'preview-item';
          const label = document.createElement('div');
          label.style.flex = '1';
          const name = document.createElement('div');
          name.className = 'small';
          name.textContent = it.name;
          label.appendChild(name);

          if (it.candidates.length === 0) {
            const none = document.createElement('div');
            none.className = 'meta';
            none.textContent = 'no value found';
            label.appendChild(none);
          } else {
            const list = document.createElement('div');
            const keepOpt = document.createElement('div');
            keepOpt.style.display = 'flex';
            keepOpt.style.alignItems = 'center';
            keepOpt.style.gap = '8px';
            keepOpt.style.padding = '2px 0';
            const keepRadio = document.createElement('input');
            keepRadio.type = 'radio';
            keepRadio.autocomplete = 'off';
            keepRadio.name = \`choose-\${targetIndex}-\${it.name}\`;
            keepRadio.value = '__keep__';
            keepRadio.checked = true;
            const currentVal = safe(() => {
              const currentEls = qAll(targetForm, \`[name="\${CSS.escape(it.name)}"]\`);
              if (currentEls && currentEls.length) {
                if (currentEls[0].type === 'radio') {
                  const c = currentEls.find((e) => e.checked);
                  if (c) return c.value || '';
                } else if (currentEls[0].type === 'checkbox') {
                  const c = currentEls.find((e) => e.checked);
                  if (c) return c.value || 'on';
                } else {
                  return currentEls[0].value || '';
                }
              }
              return '';
            }, '');
            const keepTxt = document.createElement('div');
            keepTxt.className = 'meta';
            keepTxt.textContent = \`\${currentVal || ''} (Keep current)\`;
            keepOpt.appendChild(keepRadio);
            keepOpt.appendChild(keepTxt);
            list.appendChild(keepOpt);

            it.candidates.forEach((c, ci) => {
              const opt = document.createElement('div');
              opt.style.display = 'flex';
              opt.style.alignItems = 'center';
              opt.style.gap = '8px';
              opt.style.padding = '2px 0';
              const r = document.createElement('input');
              r.type = 'radio';
              r.autocomplete = 'off';
              r.name = \`choose-\${targetIndex}-\${it.name}\`;
              r.value = String(ci);
              const txt = document.createElement('div');
              txt.className = 'meta';
              txt.textContent = \`\${c.value} (from \${c.fromTitle})\`;
              opt.appendChild(r);
              opt.appendChild(txt);
              list.appendChild(opt);
            });
            label.appendChild(list);
          }

          row.appendChild(label);
          previewContainer.appendChild(row);
          it._candidates = it.candidates;
        });

        const applyBtn = document.createElement('button');
        applyBtn.className = 'btn';
        applyBtn.type = 'button';
        applyBtn.textContent = 'Apply Selected';
        applyBtn.style.marginTop = '8px';
        applyBtn.addEventListener(
          'click',
          wrapHandler(() => {
            const selections = [];
            items.forEach((it) => {
              const radios = qAll(
                previewContainer,
                \`input[name="choose-\${targetIndex}-\${it.name}"]\`
              );
              if (!radios || radios.length === 0) return;
              const checked = Array.from(radios).find((r) => r.checked);
              if (!checked) return;
              const ci = Number(checked.value);
              const cand = it._candidates && it._candidates[ci];
              if (cand) selections.push({ name: it.name, value: cand.value });
            });
            applyPreviewSelections(targetIndex, selections);
          })
        );
        previewContainer.appendChild(applyBtn);

        return items;
      }

      /**
       * Resolve a "{name}" token for a \`type: "template"\` output. An explicit value is
       * used as-is (arrays joined by newlines); otherwise "<name>_combined" is used,
       * formatted as a numbered list when it is an array or a ">"-separated string.
       *
       * @param {string} name Token name.
       * @param {Object} values Form values.
       * @returns {string} The replacement text.
       */
      function formatTemplateToken(name, values) {
        const hasExplicit = values && Object.prototype.hasOwnProperty.call(values, name);
        if (hasExplicit) {
          const val = values[name];
          if (Array.isArray(val)) return val.join('\\n');
          return val !== undefined && val !== null ? String(val) : '';
        }
        let val;
        if (values && Object.prototype.hasOwnProperty.call(values, name + '_combined')) {
          val = values[name + '_combined'];
        }
        if (Array.isArray(val)) return toNumberedList(val);
        if (typeof val === 'string' && val.includes('>')) return toNumberedList(splitSteps(val));
        return val !== undefined && val !== null ? String(val) : '';
      }

      /**
       * Fill a template's tokens, dropping optional sections whose tokens are blank.
       *
       * Text wrapped in \`[[\` and \`]]\` is an optional section: it is kept only when
       * every token directly inside it resolves to a non-blank value, so separators
       * such as " - " never dangle next to a missing value. Sections may nest; an
       * inner section is evaluated on its own and never hides its parent.
       * Unmatched brackets are kept as literal text.
       *
       * @param {string} tpl Template text.
       * @param {RegExp} tokenRe Global token pattern whose first group is the name.
       * @param {function(string): string} resolve Returns the text for a token name.
       * @returns {string} The rendered text.
       */
      function renderTemplate(tpl, tokenRe, resolve) {
        const src = String(tpl == null ? '' : tpl);
        const ends = new Map();
        const opens = [];
        for (let i = 0; i < src.length - 1; i++) {
          if (src.startsWith('[[', i)) {
            opens.push(i);
            i++;
          } else if (src.startsWith(']]', i) && opens.length) {
            ends.set(opens.pop(), i);
            i++;
          }
        }
        const render = (start, end) => {
          let out = '';
          let text = '';
          let filled = true;
          const flush = () => {
            out += text.replace(tokenRe, (_, name) => {
              const v = String(resolve(name));
              if (!v.trim()) filled = false;
              return v;
            });
            text = '';
          };
          for (let i = start; i < end; i++) {
            if (ends.has(i)) {
              flush();
              const section = render(i + 2, ends.get(i));
              if (section.filled) out += section.out;
              i = ends.get(i) + 1;
            } else {
              text += src[i];
            }
          }
          flush();
          return { out, filled };
        };
        return render(0, src.length).out;
      }

      /**
       * Look up a form value, treating undefined and null as blank.
       *
       * @param {?Object} values Form values.
       * @param {string} name Value name.
       * @returns {*} The value, or ''.
       */
      const valueOrBlank = (values, name) =>
        values && values[name] !== undefined && values[name] !== null ? values[name] : '';

      /**
       * Template line that stands for a blank line kept only when the field above it
       * was included.
       */
      const CONDITIONAL_BLANK_LINE = '[[?]]';

      /**
       * Remove every template line that holds a token for a blank optional field,
       * so the line's label (such as "Additional Comments:") goes with it. A line
       * holding only \`[[?]]\` becomes a blank line when the nearest line above it
       * with a field was kept, and is removed when that line was dropped.
       *
       * @param {string} tpl Template text.
       * @param {RegExp} tokenRe Global token pattern whose first group is the name.
       * @param {function(string): string} resolve Returns the text for a token name.
       * @param {Array<string>} optional Names of optional fields.
       * @returns {string} The template without those lines.
       */
      function dropBlankOptionalLines(tpl, tokenRe, resolve, optional) {
        const src = String(tpl == null ? '' : tpl);
        const names = optional || [];
        if (names.length === 0 && src.indexOf(CONDITIONAL_BLANK_LINE) === -1) return src;
        const isBlankOptional = (tokens) =>
          tokens.some(
            (m) =>
              (names.includes(m[1]) || names.includes(m[1].replace(/_combined$/, ''))) &&
              !String(resolve(m[1])).trim()
          );
        let aboveKept = true;
        const lines = src.split(/(?<=\\n)/).map((line) => {
          if (line.trim() === CONDITIONAL_BLANK_LINE)
            return aboveKept ? line.replace(/[^\\n]+/, '') : null;
          const tokens = Array.from(line.matchAll(tokenRe));
          if (!tokens.length) return line;
          aboveKept = !isBlankOptional(tokens);
          return aboveKept ? line : null;
        });
        const kept = lines.filter((line) => line !== null).join('');
        return lines[lines.length - 1] === null && !src.endsWith('\\n')
          ? kept.replace(/\\n$/, '')
          : kept;
      }

      /**
       * Render form values using an output format: a template string, a
       * \`{type: 'template'|'sprintf', template}\` object, or JSON when none is given.
       * Template lines holding a blank optional field are left out, and the JSON
       * fallback omits blank optional fields.
       *
       * @param {(string|Object|null)} formatCfg Output format.
       * @param {Object} values Form values.
       * @param {Array<string>} [optional] Names of fields marked \`optional\`.
       * @returns {string} The generated note.
       */
      function generateOutput(formatCfg, values, optional = []) {
        const render = (tpl, tokenRe, resolve) =>
          renderTemplate(dropBlankOptionalLines(tpl, tokenRe, resolve, optional), tokenRe, resolve);
        const plain = (name) => valueOrBlank(values, name);
        if (typeof formatCfg === 'string') return render(formatCfg, /\\{([^}]+)\\}/g, plain);
        if (formatCfg && formatCfg.type === 'template') {
          return render(formatCfg.template || '', /\\{([^}]+)\\}/g, (name) =>
            formatTemplateToken(name, values)
          );
        }
        if (formatCfg && formatCfg.type === 'sprintf') {
          return render(formatCfg.template || '', /%\\(([^)]+)\\)s/g, plain);
        }
        const kept = Object.assign({}, values);
        optional.forEach((name) => {
          if (!String(formatTemplateToken(name, values)).trim()) {
            delete kept[name];
            delete kept[name + '_combined'];
          }
        });
        return JSON.stringify(kept, null, 2);
      }

      /**
       * Write the values chosen in the populate preview into the target tab's form.
       *
       * @param {number} targetIndex Index of the tab to fill.
       * @param {Array<{name: string, value: *}>} selections Chosen values.
       * @returns {void}
       */
      function applyPreviewSelections(targetIndex, selections) {
        const targetPane = q(contents, \`.tab-pane[data-index='\${targetIndex}']\`);
        const targetForm = q(targetPane, 'form.generated-form');
        selections.forEach((sel) => {
          const fieldCfg =
            formConfig[targetIndex] && formConfig[targetIndex].fields
              ? formConfig[targetIndex].fields.find((f) => f.name === sel.name)
              : null;
          const combinedInput = q(targetForm, \`[name="\${CSS.escape(sel.name + '_combined')}"]\`);
          if (fieldCfg && fieldCfg.type === 'steps') {
            const parts = splitSteps(sel.value);
            const existing = qAll(targetForm, \`[name="\${CSS.escape(sel.name)}"]\`);
            const container = q(targetForm, \`.steps-container[data-name="\${sel.name}"]\`);
            const list = container && q(container, '.steps-list');
            if (parts.length > 1) {
              if (list) list.innerHTML = '';
              parts.forEach((p) => {
                if (list) createStepRow(sel.name, parseStepPart(p), container, list);
              });
              safe(() => {
                if (combinedInput) combinedInput.value = sel.value;
              });
            }
          }

          const els = qAll(targetForm, \`[name="\${CSS.escape(sel.name)}"]\`);
          if (!els || els.length === 0) return;
          if (els[0].type === 'radio') {
            els.forEach((r) => {
              r.checked = r.value == sel.value;
            });
            return;
          }
          if (els[0].type === 'checkbox') {
            els.forEach((c) => {
              c.checked = !!sel.value && String(sel.value) !== 'false' && String(sel.value) !== '0';
            });
            return;
          }
          if (fieldCfg && fieldCfg.type === 'steps' && String(sel.value || '').includes('>')) {
            const parts = splitSteps(sel.value);
            const container = q(targetForm, \`.steps-container[data-name="\${sel.name}"]\`);
            const list = container && q(container, '.steps-list');
            if (parts.length > els.length) {
              for (let i = els.length; i < parts.length; i++) {
                if (list) createStepRow(sel.name, '', container, list);
              }
            }
            const newEls = qAll(targetForm, \`[name="\${CSS.escape(sel.name)}"]\`);
            const newKeys = qAll(targetForm, \`[name="\${CSS.escape(sel.name + '_key')}"]\`);
            parts.forEach((p, idx) => {
              const { key, val } = parseStepPart(p);
              if (newEls[idx]) newEls[idx].value = val;
              if (newKeys[idx]) {
                if (key) newKeys[idx].value = key;
                else if (container && container.dataset) {
                  newKeys[idx].value =
                    container.dataset.keyMode === 'numbered'
                      ? String(idx + 1)
                      : container.dataset.keyMode === 'bullet'
                      ? '-'
                      : newKeys[idx].value;
                }
              }
            });
            safe(() => {
              if (combinedInput) combinedInput.value = sel.value;
            });
            return;
          }

          const e = els[0];
          e.value = sel.value;
          if (fieldCfg && fieldCfg.type === 'steps' && combinedInput)
            combinedInput.value = sel.value;
        });
      }

      /**
       * Field types offered by the Designer palette, in display order.
       *
       * @type {Array<{type: string, label: string, hint: string}>}
       */
      const DESIGNER_FIELD_TYPES = [
        { type: 'text', label: 'Short text', hint: 'One line of text' },
        { type: 'textarea', label: 'Paragraph', hint: 'Several lines of text' },
        { type: 'select', label: 'Dropdown', hint: 'Pick one of a list' },
        { type: 'number', label: 'Number', hint: 'Digits only' },
        { type: 'date', label: 'Date', hint: 'A calendar date' },
        { type: 'email', label: 'Email', hint: 'An email address' },
        { type: 'time', label: 'Time', hint: 'A time of day' },
        { type: 'datetime-local', label: 'Date & time', hint: 'A date with a time' },
        { type: 'tel', label: 'Phone', hint: 'A phone number' },
        { type: 'url', label: 'Web address', hint: 'A link to a page' },
        {
          type: 'checkbox',
          label: 'Checkbox',
          hint: 'A tick box; outputs Yes or a text you choose',
        },
        { type: 'steps', label: 'Steps', hint: 'An ordered list of steps' },
        { type: 'header', label: 'Heading', hint: 'A section title with no value' },
      ];

      /**
       * Placeholder styles the Designer can write an output in: \`{name}\` templates,
       * \`%(name)s\` sprintf templates, and plain text strings.
       *
       * @type {Object<string, {label: string, re: function(): RegExp, wrap: function(string): string}>}
       */
      const DESIGNER_TOKEN_STYLES = {
        template: {
          label: '{name} template',
          re: () => /\\{([^}]+)\\}/g,
          wrap: (n) => '{' + n + '}',
        },
        sprintf: {
          label: '%(name)s template',
          re: () => /%\\(([^)]+)\\)s/g,
          wrap: (n) => '%(' + n + ')s',
        },
        string: {
          label: 'Plain text with {name}',
          re: () => /\\{([^}]+)\\}/g,
          wrap: (n) => '{' + n + '}',
        },
      };

      /**
       * Working copy edited by the Designer pane. It lives outside \`build()\` so a
       * rebuild of the tabs never loses unsaved design work.
       *
       * @type {{kind: string, id: ?string, label: string, mode: string, cfgBase: ?Object,
       *   jsonCfg: ?Object, fields: Array<{key: string, def: Object, autoName: boolean}>,
       *   lines: Object[][], selected: ?string, piece: ?Object,
       *   sample: Object<string, string>, saved: string, notice: string, status: string,
       *   statusUntil: number, importOpen: boolean, importFound: ?Object[], importError: string,
       *   importName: string, imported: ?{name: string, tabs: string[], forms: string[],
       *   outputs: string[]}, loaded: boolean, root: ?HTMLElement}}
       */
      const designer = {
        kind: 'forms',
        id: null,
        label: '',
        mode: 'template',
        format: 'template',
        outputId: '',
        cfgBase: null,
        jsonCfg: null,
        fields: [],
        lines: [],
        selected: null,
        piece: null,
        sample: {},
        saved: '',
        notice: '',
        status: '',
        statusUntil: 0,
        importOpen: false,
        importFound: null,
        importError: '',
        importName: '',
        imported: null,
        loaded: false,
        root: null,
      };

      /**
       * What is being dragged inside the Designer, or null when nothing is.
       *
       * @type {?Object}
       */
      let designerDrag = null;
      let designerSeq = 0;

      /**
       * Build a unique key for a Designer field or output piece.
       *
       * @param {string} prefix Key prefix.
       * @returns {string} A key unique within this page.
       */
      const designerKey = (prefix) => prefix + ++designerSeq;

      /**
       * Look up a palette entry by field type.
       *
       * @param {string} type Field type.
       * @returns {{type: string, label: string, hint: string}} The entry, or a generic one.
       */
      function designerTypeInfo(type) {
        return (
          DESIGNER_FIELD_TYPES.find((t) => t.type === type) || {
            type: String(type || 'text'),
            label: String(type || 'text'),
            hint: '',
          }
        );
      }

      /**
       * Turn a label into a field name such as "additionalComments" that no other
       * field already uses.
       *
       * @param {string} label Field label.
       * @param {string[]} taken Names in use by other fields.
       * @returns {string} A unique field name.
       */
      function fieldNameFromLabel(label, taken) {
        const words = String(label || '')
          .normalize('NFKD')
          .replace(/[^A-Za-z0-9\\s]/g, ' ')
          .trim()
          .split(/\\s+/)
          .filter(Boolean);
        let base =
          words
            .map((w, i) =>
              i ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase()
            )
            .join('') || 'field';
        if (/^\\d/.test(base)) base = 'field' + base;
        let name = base;
        for (let n = 2; taken.includes(name); n++) name = base + n;
        return name;
      }

      /**
       * Reduce typed text to the characters allowed in a field name.
       *
       * @param {string} raw Typed name.
       * @returns {string} Letters, digits and underscores only.
       */
      const cleanFieldName = (raw) => String(raw || '').replace(/[^A-Za-z0-9_]/g, '');

      /**
       * Set a property on a field definition, removing it when the value is blank or
       * false so saved definitions stay minimal.
       *
       * @param {Object} def Field definition.
       * @param {string} prop Property name.
       * @param {*} value New value.
       * @returns {void}
       */
      function setFieldProp(def, prop, value) {
        if (value === '' || value === false || value === null || value === undefined)
          delete def[prop];
        else def[prop] = value;
      }

      /**
       * Find a Designer field by key.
       *
       * @param {?string} key Field key.
       * @returns {?{key: string, def: Object, autoName: boolean}} The field, or null.
       */
      const designerField = (key) => designer.fields.find((f) => f.key === key) || null;

      /**
       * Pair every \`[[\` with its \`]]\`, the same way output generation does.
       *
       * @param {string} src Template text.
       * @returns {Map<number, number>} Index of each matched \`[[\` to its \`]]\`.
       */
      function matchOptionalSections(src) {
        const ends = new Map();
        const opens = [];
        for (let i = 0; i < src.length - 1; i++) {
          if (src.startsWith('[[', i)) {
            opens.push(i);
            i++;
          } else if (src.startsWith(']]', i) && opens.length) {
            ends.set(opens.pop(), i);
            i++;
          }
        }
        return ends;
      }

      /**
       * Turn an optional group holding one field and nothing but text around it into
       * a field piece with separators, which is how the Designer shows it.
       *
       * @param {{kind: string, pieces: Object[]}} group Parsed optional group.
       * @returns {Object} A field piece with \`before\`/\`after\`, or the group unchanged.
       */
      function simplifyOptionalGroup(group) {
        const p = group.pieces;
        const tokens = p.filter((x) => x.kind === 'field');
        if (tokens.length !== 1 || p.some((x) => x.kind === 'group')) return group;
        const at = p.indexOf(tokens[0]);
        if (at > 1 || p.length - at > 2) return group;
        const before = at === 1 ? p[0].text : '';
        const after = at < p.length - 1 ? p[at + 1].text : '';
        if (!before && !after) return group;
        return Object.assign(tokens[0], { before, after });
      }

      /**
       * Parse a \`type: "template"\` output into Designer lines. Each line is a list of
       * pieces: text, a field (with optional separators kept only when the field has
       * a value), or an optional group of pieces kept only when all its fields have
       * values. A \`[[?]]\` line becomes an empty line flagged \`ifAbove\`, a blank line
       * kept only when the field above it was included. Compiling the result gives
       * back the same template text.
       *
       * @param {string} tpl Template text.
       * @param {string} [style='template'] Placeholder style, a key of \`DESIGNER_TOKEN_STYLES\`.
       * @returns {Object[][]} The template's lines.
       */
      function parseOutputTemplate(tpl, style) {
        const src = String(tpl == null ? '' : tpl);
        const ends = matchOptionalSections(src);
        const tokens = DESIGNER_TOKEN_STYLES[style] || DESIGNER_TOKEN_STYLES.template;
        const pushText = (text, into) => {
          const re = tokens.re();
          let last = 0;
          let m;
          while ((m = re.exec(text)) !== null) {
            if (m.index > last) into.push({ kind: 'text', text: text.slice(last, m.index) });
            into.push({ kind: 'field', name: m[1], before: '', after: '' });
            last = re.lastIndex;
          }
          if (last < text.length) into.push({ kind: 'text', text: text.slice(last) });
        };
        const parse = (start, end) => {
          const out = [];
          let text = '';
          for (let i = start; i < end; i++) {
            if (ends.has(i)) {
              pushText(text, out);
              text = '';
              out.push(simplifyOptionalGroup({ kind: 'group', pieces: parse(i + 2, ends.get(i)) }));
              i = ends.get(i) + 1;
            } else {
              text += src[i];
            }
          }
          pushText(text, out);
          return out;
        };
        const lines = [[]];
        parse(0, src.length).forEach((p) => {
          if (p.kind !== 'text' || p.text.indexOf('\\n') === -1) {
            lines[lines.length - 1].push(p);
            return;
          }
          p.text.split('\\n').forEach((part, idx) => {
            if (idx > 0) lines.push([]);
            if (part) lines[lines.length - 1].push({ kind: 'text', text: part });
          });
        });
        return lines.map((line) => {
          const only = line.length === 1 ? line[0] : null;
          const marker =
            only &&
            only.kind === 'group' &&
            only.pieces.length === 1 &&
            only.pieces[0].kind === 'text' &&
            only.pieces[0].text.trim() === '?';
          return marker ? Object.assign([], { ifAbove: true }) : line;
        });
      }

      /**
       * Compile Designer pieces back into template text.
       *
       * @param {Object[]} pieces Pieces of one line or group.
       * @param {function(Object): string} nameOf Returns the token name for a field piece.
       * @param {string} [style='template'] Placeholder style, a key of \`DESIGNER_TOKEN_STYLES\`.
       * @returns {string} Template text.
       */
      function compileOutputPieces(pieces, nameOf, style) {
        const tokens = DESIGNER_TOKEN_STYLES[style] || DESIGNER_TOKEN_STYLES.template;
        return pieces
          .map((p) => {
            if (p.kind === 'text') return p.text;
            if (p.kind === 'group')
              return '[[' + compileOutputPieces(p.pieces, nameOf, style) + ']]';
            const token = tokens.wrap(nameOf(p));
            return p.before || p.after ? '[[' + p.before + token + p.after + ']]' : token;
          })
          .join('');
      }

      /**
       * Compile Designer lines into template text.
       *
       * @param {Object[][]} lines Output lines.
       * @param {function(Object): string} nameOf Returns the token name for a field piece.
       * @param {string} [style='template'] Placeholder style, a key of \`DESIGNER_TOKEN_STYLES\`.
       * @returns {string} Template text.
       */
      function compileOutputTemplate(lines, nameOf, style) {
        return lines
          .map((line) =>
            line.ifAbove && !line.length
              ? CONDITIONAL_BLANK_LINE
              : compileOutputPieces(line, nameOf, style)
          )
          .join('\\n');
      }

      /**
       * Token name a field piece stands for, following its field when it is renamed.
       *
       * @param {Object} piece Field piece.
       * @returns {string} Token name.
       */
      function designerPieceName(piece) {
        const f = piece.ref ? designerField(piece.ref) : null;
        if (f && f.def.name) return f.def.name + (piece.variant || '');
        return piece.name || '';
      }

      /**
       * The Designer's current output template text.
       *
       * @returns {string} Template text.
       */
      const designerTemplate = () =>
        compileOutputTemplate(designer.lines, designerPieceName, designer.format);

      /**
       * Visit every piece in the output, nested groups included.
       *
       * @param {function(Object, Object[]): void} fn Receives each piece and its list.
       * @param {Object[][]} [lists] Lists to walk; defaults to every line.
       * @returns {void}
       */
      function eachOutputPiece(fn, lists) {
        (lists || designer.lines).forEach((list) =>
          list.slice().forEach((p) => {
            fn(p, list);
            if (p.kind === 'group') eachOutputPiece(fn, [p.pieces]);
          })
        );
      }

      /**
       * Link a field piece to the Designer field its token names, and give every
       * piece a stable id.
       *
       * @param {Object} piece Output piece.
       * @returns {void}
       */
      function designerBindPiece(piece) {
        piece.uid = piece.uid || designerKey('p');
        if (piece.kind !== 'field' || piece.ref) return;
        const name = String(piece.name || '');
        const exact = designer.fields.find((f) => f.def.name && f.def.name === name);
        const base = /_combined$/.test(name)
          ? designer.fields.find((f) => f.def.name && f.def.name + '_combined' === name)
          : null;
        if (exact) piece.ref = exact.key;
        else if (base) {
          piece.ref = base.key;
          piece.variant = '_combined';
        }
      }

      /**
       * The list holding \`piece\`, searching nested groups.
       *
       * @param {Object} piece Output piece.
       * @returns {?Object[]} The containing list, or null.
       */
      function designerListOf(piece) {
        let found = null;
        eachOutputPiece((p, list) => {
          if (p === piece) found = list;
        });
        return found;
      }

      /**
       * Whether \`list\` is \`group\`'s own list or sits anywhere inside it.
       *
       * @param {Object} group Group piece.
       * @param {Object[]} list Candidate list.
       * @returns {boolean} True when dropping into \`list\` would put the group in itself.
       */
      function groupContainsList(group, list) {
        if (!group || group.kind !== 'group') return false;
        if (group.pieces === list) return true;
        return group.pieces.some((p) => groupContainsList(p, list));
      }

      /**
       * Load a form or output definition into the Designer, or start a blank one.
       *
       * @param {string} kind 'forms' or 'outputs'.
       * @param {?string} id Definition id, or null for a new definition.
       * @returns {void}
       */
      function designerLoad(kind, id) {
        const list = kind === 'outputs' ? outputs : forms;
        const rec = id ? list.find((r) => r && r.id === id) : null;
        designer.kind = kind;
        designer.id = rec ? rec.id : null;
        designer.label = rec
          ? String(rec.label || rec.id)
          : kind === 'outputs'
          ? 'New output'
          : 'New form';
        designer.fields = (rec && Array.isArray(rec.fields) ? rec.fields : [])
          .filter((d) => d && typeof d === 'object')
          .map((d) => ({ key: designerKey('f'), def: deepCopy(d), autoName: false }));
        designer.sample = {};
        designer.fields.forEach((f) => {
          if (f.def.default !== undefined && typeof f.def.default !== 'object')
            designer.sample[f.key] = String(f.def.default);
        });
        designer.selected = designer.fields.length ? designer.fields[0].key : null;
        designer.piece = null;
        designer.notice = '';
        designer.outputId = rec && kind === 'forms' && rec.outputId ? String(rec.outputId) : '';
        designerLoadOutput(rec ? rec.cfg : null, !rec);
        designer.saved = JSON.stringify(designerDefinition());
        designer.status = '';
        designer.statusUntil = 0;
        designer.loaded = true;
      }

      /**
       * Load an output format into the Designer's output builder, keeping its
       * placeholder style (\`{name}\`, \`%(name)s\` or a plain text string).
       *
       * @param {(string|Object|null)} cfg Output format.
       * @param {boolean} fresh True for a brand new definition, which starts as a template.
       * @returns {void}
       */
      function designerLoadOutput(cfg, fresh) {
        designer.cfgBase = null;
        designer.jsonCfg = null;
        designer.mode = 'template';
        designer.format = 'template';
        let template = '';
        if (typeof cfg === 'string') {
          template = cfg;
          designer.format = 'string';
        } else if (
          cfg &&
          typeof cfg === 'object' &&
          (cfg.type === 'template' || cfg.type === 'sprintf')
        ) {
          template = String(cfg.template || '');
          designer.format = cfg.type;
          designer.cfgBase = deepCopy(cfg);
        } else if (!fresh) {
          designer.mode = 'json';
          if (cfg && typeof cfg === 'object') designer.jsonCfg = deepCopy(cfg);
        }
        designer.lines =
          designer.mode === 'json' ? [] : parseOutputTemplate(template, designer.format);
        if (designer.lines.length === 1 && designer.lines[0].length === 0 && !template)
          designer.lines = [];
        eachOutputPiece(designerBindPiece);
      }

      /**
       * The definition the Designer would save: label, output format and fields.
       *
       * @returns {{label: string, cfg: (string|Object|null), fields: Object[], outputId: (string|undefined)}}
       *   The definition.
       */
      function designerDefinition() {
        let cfg = null;
        if (designer.mode === 'json') {
          cfg = designer.jsonCfg ? deepCopy(designer.jsonCfg) : null;
        } else if (designer.format === 'string') {
          cfg = designerTemplate();
        } else {
          cfg = Object.assign({}, designer.cfgBase ? deepCopy(designer.cfgBase) : {}, {
            type: designer.format === 'sprintf' ? 'sprintf' : 'template',
            template: designerTemplate(),
          });
        }
        const def = {
          label: String(designer.label || '').trim() || 'Untitled',
          cfg,
          fields: designer.fields.map((f) => deepCopy(f.def)),
        };
        if (designer.kind === 'forms' && designer.outputId) def.outputId = designer.outputId;
        return def;
      }

      /**
       * Whether the Designer holds changes that have not been saved.
       *
       * @returns {boolean} True when leaving would lose design work.
       */
      function designerIsDirty() {
        return !!(designer.loaded && JSON.stringify(designerDefinition()) !== designer.saved);
      }

      /**
       * Ask before discarding unsaved Designer changes.
       *
       * @param {string} message Prompt text.
       * @returns {boolean} True when it is fine to continue.
       */
      function designerConfirmDiscard(message) {
        if (!designerIsDirty()) return true;
        return !!safe(() => window.confirm(message), true);
      }

      /**
       * Problems that stop the design from saving, and warnings that do not.
       *
       * @returns {{errors: string[], warnings: string[]}} Messages to show.
       */
      function designerProblems() {
        const errors = [];
        const warnings = [];
        const seen = {};
        designer.fields.forEach((f, i) => {
          const d = f.def;
          const where = \`Field \${i + 1} (\${d.label || designerTypeInfo(d.type).label})\`;
          if (d.type === 'header') return;
          if (!d.name) errors.push(\`\${where} needs a field name.\`);
          else if (seen[d.name]) errors.push(\`\${where} uses the name "\${d.name}" twice.\`);
          seen[d.name] = true;
          if (d.type === 'select' && !(d.options || []).length)
            warnings.push(\`\${where} has no options to pick from.\`);
        });
        if (designer.mode === 'template') {
          eachOutputPiece((p) => {
            if (p.kind === 'field' && !(p.ref && designerField(p.ref)) && p.name)
              warnings.push(
                \`The output uses \${DESIGNER_TOKEN_STYLES[designer.format].wrap(
                  p.name
                )}, which no field in this form fills in.\`
              );
          });
        }
        return { errors, warnings: Array.from(new Set(warnings)) };
      }

      /**
       * Values the preview feeds to the output generator, built from the sample
       * values typed on the canvas the same way a real form submits them.
       *
       * @returns {Object<string, (string|string[])>} Values by field name.
       */
      function designerSampleValues() {
        const values = {};
        designer.fields.forEach((f) => {
          const d = f.def;
          if (!d.name || d.type === 'header') return;
          let raw = designer.sample[f.key];
          if (
            raw === undefined &&
            d.type === 'select' &&
            d.optional !== true &&
            (d.options || []).length
          ) {
            const o = d.options[0];
            raw = String(o && typeof o === 'object' ? o.value ?? o.label : o);
          }
          raw = raw === undefined ? '' : String(raw);
          if (d.type === 'checkbox') {
            values[d.name] = raw ? (d.default ? String(d.default) : 'Yes') : '';
            return;
          }
          if (d.type !== 'steps') {
            values[d.name] = raw;
            return;
          }
          const parts = splitSteps(raw).map((p, i) => {
            const kv = parseStepPart(p);
            let key = kv.key;
            if (!key && d.keyMode === 'numbered') key = i + 1 + '.';
            if (!key && d.keyMode === 'bullet') key = '-';
            return (key ? key + ' ' : '') + kv.val;
          });
          values[d.name] = parts.length === 1 ? parts[0] : parts;
          values[d.name + '_combined'] = raw;
        });
        return values;
      }

      /**
       * The output the current design produces for the canvas sample values.
       *
       * @returns {string} Generated text.
       */
      function designerPreviewOutput() {
        const def = designerDefinition();
        const optional = def.fields.filter((d) => d.optional === true && d.name).map((d) => d.name);
        return generateOutput(def.cfg, designerSampleValues(), optional);
      }

      /**
       * Default definition for a field dropped from the palette.
       *
       * @param {string} type Field type.
       * @returns {{key: string, def: Object, autoName: boolean}} The new field.
       */
      function designerNewField(type) {
        const info = designerTypeInfo(type);
        const taken = designer.fields.map((f) => f.def.name).filter(Boolean);
        const def =
          type === 'header'
            ? { label: 'Section', type: 'header' }
            : { label: info.label, name: fieldNameFromLabel(info.label, taken), type };
        if (type === 'select') def.options = ['Option 1', 'Option 2'];
        return { key: designerKey('f'), def, autoName: type !== 'header' };
      }

      /**
       * Add a palette field at a canvas position and select it.
       *
       * @param {string} type Field type.
       * @param {number} [at] Insert position; defaults to the end.
       * @returns {void}
       */
      function designerAddField(type, at) {
        const f = designerNewField(type);
        const index = at === undefined ? designer.fields.length : at;
        designer.fields.splice(index, 0, f);
        designer.selected = f.key;
        designerRender();
        designerFocus(\`.dz-inspector [data-prop="label"]\`);
      }

      /**
       * Move a canvas field to a new position.
       *
       * @param {number} from Current index.
       * @param {number} to Target index, counted before the field is removed.
       * @returns {void}
       */
      function designerMoveField(from, to) {
        if (from < 0 || from >= designer.fields.length) return;
        let target = Math.max(0, Math.min(to, designer.fields.length));
        if (from < target) target -= 1;
        if (target === from) return;
        const [f] = designer.fields.splice(from, 1);
        designer.fields.splice(target, 0, f);
        designerRender();
      }

      /**
       * Delete a canvas field and every output piece that showed it.
       *
       * @param {string} key Field key.
       * @returns {void}
       */
      function designerRemoveField(key) {
        designer.fields = designer.fields.filter((f) => f.key !== key);
        eachOutputPiece((p, list) => {
          if (p.kind === 'field' && p.ref === key) list.splice(list.indexOf(p), 1);
        });
        if (designer.selected === key) designer.selected = null;
        if (designer.piece && !designerListOf(designer.piece)) designer.piece = null;
        delete designer.sample[key];
        designerRender();
      }

      /**
       * Copy a canvas field below itself under a fresh name.
       *
       * @param {string} key Field key.
       * @returns {void}
       */
      function designerDuplicateField(key) {
        const i = designer.fields.findIndex((f) => f.key === key);
        if (i < 0) return;
        const def = deepCopy(designer.fields[i].def);
        if (def.name) {
          const taken = designer.fields.map((f) => f.def.name).filter(Boolean);
          def.name = fieldNameFromLabel(def.name, taken);
        }
        const copy = { key: designerKey('f'), def, autoName: false };
        designer.fields.splice(i + 1, 0, copy);
        designer.selected = copy.key;
        designerRender();
      }

      /**
       * A fresh output piece for a palette entry.
       *
       * @param {Object} spec \`{kind: 'field', ref}\`, \`{kind: 'text'}\` or \`{kind: 'group'}\`.
       * @returns {Object} The new piece.
       */
      function designerNewPiece(spec) {
        if (spec.kind === 'field')
          return { kind: 'field', ref: spec.ref, before: '', after: '', uid: designerKey('p') };
        if (spec.kind === 'group') return { kind: 'group', pieces: [], uid: designerKey('p') };
        return { kind: 'text', text: spec.text || '', uid: designerKey('p') };
      }

      /**
       * Put a piece into an output list, moving it there if it is already placed.
       *
       * @param {Object} piece Piece to place.
       * @param {Object[]} list Target list.
       * @param {number} at Target index, counted before the piece is removed.
       * @returns {boolean} False when the move would put a group inside itself.
       */
      function designerPlacePiece(piece, list, at) {
        if (groupContainsList(piece, list)) return false;
        const from = designerListOf(piece);
        let index = Math.max(0, Math.min(at, list.length));
        if (from) {
          const old = from.indexOf(piece);
          from.splice(old, 1);
          if (from === list && old < index) index -= 1;
        }
        list.splice(index, 0, piece);
        return true;
      }

      /**
       * Add a line for every named field the output does not show yet, laid out as
       * "Label: {name}". Headings become their own text line.
       *
       * @returns {void}
       */
      function designerAddFieldLines() {
        const used = new Set();
        eachOutputPiece((p) => {
          if (p.kind === 'field' && p.ref) used.add(p.ref);
        });
        designer.fields.forEach((f) => {
          const d = f.def;
          if (d.type === 'header') {
            if (d.label) designer.lines.push([designerNewPiece({ kind: 'text', text: d.label })]);
            return;
          }
          if (!d.name || used.has(f.key)) return;
          const line = [];
          const label = String(d.label || d.name);
          line.push(designerNewPiece({ kind: 'text', text: label + ': ' }));
          line.push(designerNewPiece({ kind: 'field', ref: f.key }));
          designer.lines.push(line);
        });
        designerRender();
      }

      /**
       * Focus an element inside the Designer once it has been rendered.
       *
       * @param {string} selector CSS selector inside the Designer root.
       * @returns {void}
       */
      function designerFocus(selector) {
        safe(() => {
          const node = q(designer.root, selector);
          if (node) {
            node.focus();
            if (typeof node.select === 'function' && node.tagName === 'INPUT') node.select();
          }
        });
      }

      /**
       * Index to insert at when something is dropped among \`items\`, read in page
       * order: the first item the pointer sits before.
       *
       * @param {Element[]} items Items in the drop target.
       * @param {DragEvent} ev Drag event.
       * @returns {number} Insert index.
       */
      function designerDropIndex(items, ev) {
        for (let i = 0; i < items.length; i++) {
          const r = items[i].getBoundingClientRect();
          if (ev.clientY < r.top) return i;
          if (ev.clientY <= r.bottom && ev.clientX < r.left + r.width / 2) return i;
        }
        return items.length;
      }

      /**
       * Direct children of \`parent\` that carry a class.
       *
       * @param {?Element} parent Parent element.
       * @param {string} cls Class name.
       * @returns {Element[]} Matching children in order.
       */
      const childrenWith = (parent, cls) =>
        parent ? Array.from(parent.children).filter((c) => c.classList.contains(cls)) : [];

      /**
       * Mark where a drop would land by highlighting the edge of the neighbouring
       * item, so the layout never shifts under the pointer.
       *
       * @param {HTMLElement} zone Drop target.
       * @param {Element[]} items Items in the drop target.
       * @param {number} index Insert index.
       * @returns {void}
       */
      function designerShowMarker(zone, items, index) {
        designerClearMarkers();
        zone.classList.add('dz-over');
        if (items[index]) items[index].classList.add('dz-drop-before');
        else if (items.length) items[items.length - 1].classList.add('dz-drop-after');
      }

      /**
       * Remove every drop highlight.
       *
       * @returns {void}
       */
      function designerClearMarkers() {
        qAll(designer.root, '.dz-over, .dz-drop-before, .dz-drop-after').forEach((n) =>
          n.classList.remove('dz-over', 'dz-drop-before', 'dz-drop-after')
        );
      }

      /**
       * Start a Designer drag, giving the browser the data it needs to begin one.
       *
       * @param {DragEvent} ev Drag event.
       * @param {Object} payload What is being dragged.
       * @param {HTMLElement} [image] Element to show under the pointer.
       * @returns {void}
       */
      function designerDragStart(ev, payload, image) {
        designerDrag = payload;
        if (ev.dataTransfer) {
          ev.dataTransfer.effectAllowed = 'copyMove';
          safe(() => ev.dataTransfer.setData('text/plain', 'nfg-designer'));
          if (image) safe(() => ev.dataTransfer.setDragImage(image, 12, 12));
        }
        ev.stopPropagation();
      }

      /**
       * Make \`zone\` accept Designer drops.
       *
       * @param {HTMLElement} zone Drop target.
       * @param {function(Object): boolean} accepts Whether a drag payload may drop here.
       * @param {function(): Element[]} items Current items in the zone.
       * @param {function(Object, number): void} onDrop Handles a drop at an index.
       * @returns {void}
       */
      function designerDropZone(zone, accepts, items, onDrop) {
        zone.addEventListener(
          'dragover',
          wrapHandler((ev) => {
            if (!designerDrag || !accepts(designerDrag)) return;
            ev.preventDefault();
            ev.stopPropagation();
            if (ev.dataTransfer)
              ev.dataTransfer.dropEffect = designerDrag.from === 'palette' ? 'copy' : 'move';
            const list = items();
            designerShowMarker(zone, list, designerDropIndex(list, ev));
          })
        );
        zone.addEventListener(
          'dragleave',
          wrapHandler((ev) => {
            if (!ev.relatedTarget || !zone.contains(ev.relatedTarget)) designerClearMarkers();
          })
        );
        zone.addEventListener(
          'drop',
          wrapHandler((ev) => {
            if (!designerDrag || !accepts(designerDrag)) return;
            ev.preventDefault();
            ev.stopPropagation();
            const payload = designerDrag;
            const index = designerDropIndex(items(), ev);
            designerDrag = null;
            designerClearMarkers();
            onDrop(payload, index);
          })
        );
      }

      /**
       * Render the whole Designer pane from its state.
       *
       * @returns {void}
       */
      function designerRender() {
        const root = designer.root;
        if (!root) return;
        const scroll = window.scrollY;
        root.innerHTML = '';
        root.appendChild(designerToolbar());
        if (designer.importOpen) root.appendChild(designerImportPanel());
        if (designer.notice)
          root.appendChild(el('div', { className: 'dz-notice', role: 'note' }, designer.notice));
        root.appendChild(designerFormSection());
        root.appendChild(designerOutputSection());
        root.appendChild(designerPreviewSection());
        if (window.scrollY !== scroll) safe(() => window.scrollTo(window.scrollX, scroll));
      }

      /**
       * Read the JSON value that starts at \`at\` in \`text\`, skipping leading spaces.
       * Strings are respected so brackets inside them do not count.
       *
       * @param {string} text Source text.
       * @param {number} at Index to start reading from.
       * @returns {*} The parsed value, or undefined when no valid JSON starts there.
       */
      function readJsonAt(text, at) {
        let i = at;
        while (i < text.length && /\\s/.test(text[i])) i++;
        const start = i;
        if (text.startsWith('null', i)) return null;
        if (text[i] !== '[' && text[i] !== '{') return undefined;
        let depth = 0;
        let inString = false;
        for (; i < text.length; i++) {
          const c = text[i];
          if (inString) {
            if (c === '\\\\') i++;
            else if (c === '"') inString = false;
          } else if (c === '"') {
            inString = true;
          } else if (c === '[' || c === '{') {
            depth++;
          } else if (c === ']' || c === '}') {
            depth--;
            if (depth === 0) return safeParse(text.slice(start, i + 1), undefined);
          }
        }
        return undefined;
      }

      /**
       * The first array assigned after any match of \`pattern\` in \`text\`.
       *
       * @param {string} text Source text.
       * @param {RegExp} pattern Global pattern ending just before the value.
       * @returns {?Array} The array, or null when none is found.
       */
      function firstArrayAfter(text, pattern) {
        for (const m of text.matchAll(pattern)) {
          const value = readJsonAt(text, m.index + m[0].length);
          if (Array.isArray(value)) return value;
        }
        return null;
      }

      /**
       * Read the forms and outputs held in a file made by Export HTML, without
       * running any of it. Also accepts JSON: an array of tabs (\`title\`, \`fields\`,
       * \`format\`), an array of form definitions (\`label\`, \`fields\`, \`cfg\`), or an
       * object with \`formConfig\`, \`forms\` and/or \`outputs\` arrays.
       *
       * @param {string} text File contents.
       * @returns {Array<{kind: string, label: string, cfg: (string|Object|null),
       *   fields: Object[], oldId: ?string, outputId: ?string, fromTab: (boolean|undefined)}>}
       *   Definitions found; \`fromTab\` marks the export's own tabs, in order.
       */
      function parseNfgExport(text) {
        const src = String(text == null ? '' : text);
        const trimmed = src.trim();
        let tabs = null;
        let saved = null;
        let outs = null;
        if (trimmed[0] === '[' || trimmed[0] === '{') {
          const data = safeParse(trimmed, null);
          if (Array.isArray(data)) {
            if (data.some((d) => d && Object.prototype.hasOwnProperty.call(d, 'title')))
              tabs = data;
            else saved = data;
          } else if (data && typeof data === 'object') {
            tabs = Array.isArray(data.formConfig) ? data.formConfig : null;
            saved = Array.isArray(data.forms) ? data.forms : null;
            outs = Array.isArray(data.outputs) ? data.outputs : null;
          }
        } else {
          tabs = firstArrayAfter(src, /window\\.formConfig\\s*=\\s*/g);
          saved = firstArrayAfter(src, /localStorage\\.setItem\\(\\s*['"]nfg-forms['"]\\s*,\\s*/g);
          outs = firstArrayAfter(src, /localStorage\\.setItem\\(\\s*['"]nfg-outputs['"]\\s*,\\s*/g);
        }
        const valid = (d) => d && typeof d === 'object' && Array.isArray(d.fields);
        const found = [];
        const seen = new Set();
        const add = (item) => {
          const sig = JSON.stringify([item.kind, item.label, item.cfg, item.fields]);
          if (seen.has(sig)) return;
          seen.add(sig);
          found.push(item);
        };
        (outs || []).filter(valid).forEach((o) =>
          add({
            kind: 'outputs',
            label: String(o.label || o.id || 'Imported output'),
            cfg: o.cfg === undefined ? null : deepCopy(o.cfg),
            fields: deepCopy(o.fields),
            oldId: o.id ? String(o.id) : null,
            outputId: null,
          })
        );
        (tabs || []).filter(valid).forEach((t) =>
          add({
            kind: 'forms',
            label: String(t.title || 'Imported form'),
            cfg: t.format === undefined ? null : deepCopy(t.format),
            fields: deepCopy(t.fields),
            oldId: null,
            outputId: null,
            fromTab: true,
          })
        );
        (saved || [])
          .filter((f) => valid(f) && f.id !== '__json__' && !/^tpl-\\d+$/.test(String(f.id)))
          .forEach((f) =>
            add({
              kind: 'forms',
              label: String(f.label || f.id || 'Imported form'),
              cfg: f.cfg === undefined ? null : deepCopy(f.cfg),
              fields: deepCopy(f.fields),
              oldId: f.id ? String(f.id) : null,
              outputId: f.outputId ? String(f.outputId) : null,
            })
          );
        return found;
      }

      /**
       * Add imported definitions to the saved forms and outputs, giving each a new
       * id and keeping form-to-output links, then open the first form for editing.
       *
       * @param {Object[]} items Definitions from \`parseNfgExport\` to add.
       * @param {boolean} openTabs Also open each imported form as a tab.
       * @returns {void}
       */
      function designerApplyImport(items, openTabs) {
        const stamp = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const unique = (label, list) => {
          const taken = new Set(list.map((r) => r && r.label));
          if (!taken.has(label)) return label;
          let name = label + ' (imported)';
          for (let n = 2; taken.has(name); n++) name = \`\${label} (imported \${n})\`;
          return name;
        };
        const outMap = {};
        const added = [];
        const record = { name: designer.importName || '', tabs: [], forms: [], outputs: [] };
        items
          .filter((it) => it.kind === 'outputs')
          .forEach((it) => {
            const rec = {
              id: 'out-' + stamp(),
              label: unique(it.label, outputs),
              cfg: deepCopy(it.cfg),
              fields: deepCopy(it.fields),
            };
            if (it.oldId) outMap[it.oldId] = rec.id;
            outputs.push(rec);
            record.outputs.push(rec.id);
          });
        items
          .filter((it) => it.kind === 'forms')
          .forEach((it) => {
            const rec = {
              id: 'custom-' + stamp(),
              label: unique(it.label, forms),
              cfg: deepCopy(it.cfg),
              fields: deepCopy(it.fields),
            };
            if (it.outputId && outMap[it.outputId]) rec.outputId = outMap[it.outputId];
            forms.push(rec);
            added.push(rec);
            (it.fromTab ? record.tabs : record.forms).push(rec.id);
          });
        outputsMap = rebuildMap(outputs);
        storageSet(outputsKey, outputs);
        formsMap = rebuildMap(forms);
        storageSet(KEYS.forms, forms);
        designer.imported = record;
        storageSet(KEYS.imported, record);
        if (openTabs) {
          added.forEach((rec) =>
            formConfig.push({
              title: rec.label,
              format: deepCopy(rec.cfg),
              fields: deepCopy(rec.fields),
              _formId: rec.id,
              _templateId: rec.id,
            })
          );
        }
        const firstOutput = outputs.find((o) => Object.values(outMap).includes(o.id));
        if (added.length) designerLoad('forms', added[0].id);
        else if (firstOutput) designerLoad('outputs', firstOutput.id);
        designer.importOpen = false;
        designer.importFound = null;
        designer.importError = '';
        const count = items.length;
        designerFlash(\`Imported \${count} definition\${count === 1 ? '' : 's'}\`);
        const allPrev = captureValuesByForm();
        safe(() => persistFormMap());
        safe(() => build());
        safe(() => restoreValuesByForm(allPrev));
        safe(() => refreshOutputsSelectors());
        safe(() => activateDesignerTab());
      }

      /**
       * Read export text into the import panel's list of definitions.
       *
       * @param {string} text Export file contents or pasted text.
       * @param {string} [name] File name it came from, reused when saving it again.
       * @returns {void}
       */
      function designerReadImport(text, name) {
        const found = parseNfgExport(text);
        designer.importName = name ? String(name) : '';
        designer.importFound = found.map((it) => Object.assign({ checked: true }, it));
        designer.importError = found.length
          ? ''
          : 'No forms or outputs were found. Choose a file saved with Export HTML, or paste its text.';
        designerRender();
      }

      /**
       * Definitions still present from the last import, in export order.
       *
       * @returns {?{name: string, tabs: Object[], forms: Object[], outputs: Object[]}} The
       *   imported tab forms, other forms and outputs, or null when nothing is left.
       */
      function designerImportedDefs() {
        const rec = designer.imported;
        if (!rec) return null;
        const pick = (ids, list) =>
          (ids || []).map((id) => list.find((r) => r && r.id === id)).filter(Boolean);
        const out = {
          name: String(rec.name || ''),
          tabs: pick(rec.tabs, forms),
          forms: pick(rec.forms, forms),
          outputs: pick(rec.outputs, outputs),
        };
        return out.tabs.length || out.forms.length || out.outputs.length ? out : null;
      }

      /**
       * Save the imported export again: the imported tabs, forms and outputs with
       * every edit made since, inside a copy of this app with its current CSS and
       * code, so an export made with an older version comes back up to date.
       * Unsaved Designer changes are saved first.
       *
       * @returns {Promise<boolean>} True when the export was produced.
       */
      async function designerSaveImportedExport() {
        if (designerIsDirty() && !designerSave(false)) return false;
        const defs = designerImportedDefs();
        if (!defs) return false;
        const tabs = (defs.tabs.length ? defs.tabs : defs.forms).map((rec) => ({
          title: rec.label,
          fields: deepCopy(rec.fields || []),
          format: deepCopy(rec.cfg === undefined ? null : rec.cfg),
          _formId: rec.id,
          _templateId: rec.id,
        }));
        const html = buildExportHtml(tabs, defs.tabs.concat(defs.forms), defs.outputs, true);
        const name = /\\.html?$/i.test(defs.name) ? defs.name : 'nfg-export.html';
        await deliverExport(html, name);
        designerFlash('Updated export saved');
        designerSyncSaveState();
        return true;
      }

      /**
       * The toolbar row for an imported export: what it holds, and the buttons to
       * save it again or stop tracking it.
       *
       * @returns {?HTMLElement} The row, or null when nothing was imported.
       */
      function designerImportedRow() {
        const defs = designerImportedDefs();
        if (!defs) return null;
        const nForms = defs.tabs.length + defs.forms.length;
        const nOut = defs.outputs.length;
        const summary =
          \`\${nForms} form\${nForms === 1 ? '' : 's'}\` +
          (nOut ? \`, \${nOut} output\${nOut === 1 ? '' : 's'}\` : '');
        return el(
          'div',
          { className: 'action-row dz-imported', dataset: { designer: 'imported' } },
          el(
            'span',
            { className: 'meta' },
            'Imported ',
            el('strong', { text: defs.name || 'export' }),
            \` (\${summary}).\`
          ),
          el('button', {
            type: 'button',
            className: 'btn',
            text: 'Save updated export',
            title:
              'Download the imported export again with your edits, using this version\u2019s styles and code',
            dataset: { designer: 'export-import' },
            onclick: wrapHandler(() => designerSaveImportedExport()),
          }),
          el('button', {
            type: 'button',
            className: 'btn ghost',
            text: 'Stop tracking',
            title: 'Keep the imported forms but stop offering to save them as their own export',
            onclick: wrapHandler(() => {
              designer.imported = null;
              safe(() => localStorage.removeItem(KEYS.imported));
              designerRender();
            }),
          })
        );
      }

      /**
       * The import panel: choose or paste an export, pick what to bring in, import.
       *
       * @returns {HTMLElement} The panel.
       */
      function designerImportPanel() {
        const panel = el(
          'section',
          { className: 'dz-import', 'aria-label': 'Import an export' },
          el('h3', { text: 'Import an export' }),
          el('p', {
            className: 'small',
            text: 'Choose an HTML file saved with Export HTML, or paste the text it copied. Nothing in it is run: only its forms and outputs are read, and they are added next to your own.',
          })
        );
        const file = el('input', {
          type: 'file',
          accept: '.html,.htm,.json,.txt,text/html,application/json,text/plain',
          'aria-label': 'Export file',
          dataset: { designer: 'import-file' },
        });
        file.addEventListener(
          'change',
          wrapHandler(() => {
            const chosen = file.files && file.files[0];
            if (!chosen) return;
            const reader = new FileReader();
            reader.onload = wrapHandler(() =>
              designerReadImport(String(reader.result || ''), chosen.name)
            );
            reader.onerror = wrapHandler(() => {
              designer.importError = 'That file could not be read.';
              designerRender();
            });
            reader.readAsText(chosen);
          })
        );
        const paste = el('textarea', {
          rows: 3,
          placeholder: 'Or paste exported HTML or JSON here',
          'aria-label': 'Pasted export',
          dataset: { designer: 'import-text' },
        });
        panel.appendChild(el('div', { className: 'action-row' }, file));
        panel.appendChild(paste);
        panel.appendChild(
          el(
            'div',
            { className: 'action-row' },
            el('button', {
              type: 'button',
              className: 'btn ghost',
              text: 'Read pasted text',
              dataset: { designer: 'import-read' },
              onclick: wrapHandler(() => designerReadImport(paste.value)),
            }),
            el('button', {
              type: 'button',
              className: 'btn ghost',
              text: 'Cancel',
              onclick: wrapHandler(() => {
                designer.importOpen = false;
                designer.importFound = null;
                designer.importError = '';
                designerRender();
              }),
            })
          )
        );
        if (designer.importError)
          panel.appendChild(
            el('p', { className: 'dz-import-error', role: 'alert', text: designer.importError })
          );
        const found = designer.importFound;
        if (!found || !found.length) return panel;
        panel.appendChild(
          el('p', {
            className: 'small',
            text:
              (designer.importName ? \`Read \${designer.importName}. \` : '') +
              'Untick anything you do not want to bring in.',
          })
        );
        const list = el('ul', {
          className: 'dz-import-list',
          dataset: { designer: 'import-list' },
        });
        found.forEach((it) => {
          const box = el('input', { type: 'checkbox', checked: it.checked });
          box.addEventListener(
            'change',
            wrapHandler(() => {
              it.checked = box.checked;
              const go = q(panel, '[data-designer="import-go"]');
              if (go) go.disabled = !found.some((x) => x.checked);
            })
          );
          const n = it.fields.filter((f) => f && f.type !== 'header').length;
          list.appendChild(
            el(
              'li',
              null,
              el(
                'label',
                { className: 'dz-check' },
                box,
                el(
                  'span',
                  null,
                  el('strong', { text: it.kind === 'outputs' ? 'Output: ' : 'Form: ' }),
                  it.label
                ),
                el('span', { className: 'small', text: \` (\${n} field\${n === 1 ? '' : 's'})\` })
              )
            )
          );
        });
        panel.appendChild(list);
        const openBox = el('input', { type: 'checkbox', dataset: { designer: 'import-open' } });
        panel.appendChild(
          el(
            'label',
            { className: 'dz-check' },
            openBox,
            el('span', { text: 'Also open the imported forms as tabs' })
          )
        );
        panel.appendChild(
          el('button', {
            type: 'button',
            className: 'btn',
            text: 'Import selected',
            dataset: { designer: 'import-go' },
            onclick: wrapHandler(() => {
              const chosen = found.filter((x) => x.checked);
              if (!chosen.length) return;
              if (
                !designerConfirmDiscard(
                  'Importing opens the first imported form. Discard your unsaved design changes?'
                )
              )
                return;
              designerApplyImport(chosen, openBox.checked);
            }),
          })
        );
        return panel;
      }

      /**
       * Re-render everything except the field inspector, so typing there keeps focus.
       *
       * @returns {void}
       */
      function designerRefreshAround() {
        const swap = (sel, node) => {
          const old = q(designer.root, sel);
          if (old) old.replaceWith(node);
        };
        swap('.dz-canvas', designerCanvas());
        swap('.dz-output', designerOutputSection());
        designerRefreshPreview();
      }

      /**
       * Update the template text, generated preview, problems and save state.
       *
       * @returns {void}
       */
      function designerRefreshPreview() {
        const old = q(designer.root, '.dz-preview');
        if (old) {
          const fresh = designerPreviewSection();
          const wasOpen = q(old, 'details');
          const nowOpen = q(fresh, 'details');
          if (wasOpen && nowOpen) nowOpen.open = wasOpen.open;
          old.replaceWith(fresh);
        }
        designerSyncSaveState();
      }

      /**
       * The status line text: a recent message such as "Saved", or the save state.
       *
       * @param {boolean} dirty Whether there are unsaved changes.
       * @returns {string} Status text.
       */
      function designerStatusText(dirty) {
        if (designer.status && Date.now() < designer.statusUntil) return designer.status;
        return dirty ? 'Unsaved changes' : designer.id ? 'All changes saved' : 'Not saved yet';
      }

      /**
       * Show a short status message in the toolbar.
       *
       * @param {string} text Message.
       * @returns {void}
       */
      function designerFlash(text) {
        designer.status = text;
        designer.statusUntil = Date.now() + 2500;
        setTimeout(designerSyncSaveState, 2600);
      }

      /**
       * Update the toolbar's buttons and status without rebuilding it, so focus in
       * the name box is kept.
       *
       * @returns {void}
       */
      function designerSyncSaveState() {
        const root = designer.root;
        if (!root) return;
        const dirty = designerIsDirty();
        const save = q(root, '[data-designer="save"]');
        if (save) save.disabled = !dirty && !!designer.id;
        const discard = q(root, '[data-designer="discard"]');
        if (discard) discard.disabled = !dirty;
        const open = q(root, '[data-designer="open"]');
        if (open) open.textContent = dirty || !designer.id ? 'Save & open tab' : 'Open tab';
        const status = q(root, '[data-designer="status"]');
        if (status) status.textContent = designerStatusText(dirty);
      }

      /**
       * The Designer's top bar: what is being edited, its name, and save controls.
       *
       * @returns {HTMLElement} The toolbar.
       */
      function designerToolbar() {
        const kindSel = el(
          'select',
          { 'aria-label': 'What to design', dataset: { designer: 'kind' } },
          createOption('forms', 'Forms'),
          createOption('outputs', 'Outputs')
        );
        kindSel.value = designer.kind;
        const records = (designer.kind === 'outputs' ? outputs : forms).filter(
          (r) => r && r.id !== '__json__'
        );
        const recSel = el(
          'select',
          { 'aria-label': 'Definition to edit', dataset: { designer: 'record' } },
          records.map((r) => createOption(r.id, r.label || r.id))
        );
        if (!designer.id)
          recSel.insertBefore(createOption('', '(new, not saved yet)'), recSel.firstChild);
        recSel.value = designer.id || '';
        const switchTo = (kind, id, revert) => {
          if (!designerConfirmDiscard('Discard your unsaved design changes?')) {
            revert();
            return;
          }
          designerLoad(kind, id);
          designerRender();
        };
        kindSel.addEventListener(
          'change',
          wrapHandler(() => {
            const list = (kindSel.value === 'outputs' ? outputs : forms).filter(
              (r) => r && r.id !== '__json__'
            );
            switchTo(kindSel.value, list.length ? list[0].id : null, () => {
              kindSel.value = designer.kind;
            });
          })
        );
        recSel.addEventListener(
          'change',
          wrapHandler(() =>
            switchTo(designer.kind, recSel.value || null, () => {
              recSel.value = designer.id || '';
            })
          )
        );
        const nameIn = el('input', {
          type: 'text',
          id: 'dz-name',
          value: designer.label,
          autocomplete: 'off',
          dataset: { designer: 'label' },
          placeholder: 'Name shown in lists and on the tab',
          oninput: wrapHandler(() => {
            designer.label = nameIn.value;
            designerSyncSaveState();
          }),
        });
        const dirty = designerIsDirty();
        const problems = designerProblems();
        const newBtn = el('button', {
          type: 'button',
          className: 'btn ghost',
          text: '+ New',
          dataset: { designer: 'new' },
          onclick: wrapHandler(() => switchTo(designer.kind, null, () => {})),
        });
        const discardBtn = el('button', {
          type: 'button',
          className: 'btn ghost',
          text: 'Discard changes',
          disabled: !dirty,
          dataset: { designer: 'discard' },
          onclick: wrapHandler(() => {
            if (!designerConfirmDiscard('Discard your unsaved design changes?')) return;
            designerLoad(designer.kind, designer.id);
            designerRender();
          }),
        });
        const saveBtn = el('button', {
          type: 'button',
          className: 'btn',
          text: 'Save',
          disabled: !dirty && !!designer.id,
          title: problems.errors.length ? problems.errors.join('\\n') : '',
          dataset: { designer: 'save' },
          onclick: wrapHandler(() => designerSave(false)),
        });
        const openBtn =
          designer.kind === 'forms'
            ? el('button', {
                type: 'button',
                className: 'btn ghost',
                text: dirty || !designer.id ? 'Save & open tab' : 'Open tab',
                dataset: { designer: 'open' },
                onclick: wrapHandler(() => designerSave(true)),
              })
            : null;
        let linkRow = null;
        if (designer.kind === 'forms') {
          const linkSel = el(
            'select',
            { id: 'dz-output-link', dataset: { designer: 'output-link' } },
            createOption('', '(none)'),
            outputs.map((o) => createOption(o.id, o.label || o.id))
          );
          if (designer.outputId && !outputs.some((o) => o.id === designer.outputId))
            linkSel.appendChild(createOption(designer.outputId, designer.outputId + ' (missing)'));
          linkSel.value = designer.outputId || '';
          const copyBtn = el('button', {
            type: 'button',
            className: 'btn ghost',
            text: 'Copy its fields & output',
            disabled: !linkSel.value,
            title: "Replace this form's fields and output with the linked output's",
            dataset: { designer: 'copy-output' },
            onclick: wrapHandler(() => {
              const empty = !designer.fields.length && !designer.lines.length;
              if (
                !empty &&
                !safe(
                  () =>
                    window.confirm(
                      "Replace this form's fields and output with the linked output's?"
                    ),
                  true
                )
              )
                return;
              designerCopyOutput(designer.outputId);
            }),
          });
          linkSel.addEventListener(
            'change',
            wrapHandler(() => {
              designer.outputId = linkSel.value;
              copyBtn.disabled = !linkSel.value;
              if (linkSel.value && !designer.fields.length && !designer.lines.length)
                designerCopyOutput(linkSel.value);
              else designerSyncSaveState();
            })
          );
          linkRow = el(
            'div',
            { className: 'action-row' },
            el('label', {
              className: 'dz-inline-label',
              htmlFor: 'dz-output-link',
              text: 'Based on output',
            }),
            linkSel,
            copyBtn
          );
        }
        return el(
          'div',
          { className: 'dz-toolbar' },
          el(
            'div',
            { className: 'action-row' },
            kindSel,
            recSel,
            newBtn,
            el('button', {
              type: 'button',
              className: 'btn ghost',
              text: 'Import export\u2026',
              title: 'Bring in the forms and outputs from a file saved with Export HTML',
              'aria-expanded': String(!!designer.importOpen),
              dataset: { designer: 'import' },
              onclick: wrapHandler(() => {
                designer.importOpen = !designer.importOpen;
                designerRender();
                if (designer.importOpen) designerFocus('[data-designer="import-file"]');
              }),
            })
          ),
          linkRow,
          designerImportedRow(),
          el(
            'div',
            { className: 'action-row' },
            el('label', { className: 'dz-inline-label', htmlFor: 'dz-name', text: 'Name' }),
            nameIn,
            discardBtn,
            saveBtn,
            openBtn,
            el(
              'span',
              { className: 'meta dz-status', role: 'status', dataset: { designer: 'status' } },
              designerStatusText(dirty)
            )
          )
        );
      }

      /**
       * Replace the design's fields and output with a copy of an Output's, the way
       * the Forms pane's "+ New" starts a form from an Output.
       *
       * @param {string} id Output id.
       * @returns {void}
       */
      function designerCopyOutput(id) {
        const o = outputs.find((x) => x && x.id === id);
        if (!o) return;
        designer.fields = (Array.isArray(o.fields) ? o.fields : [])
          .filter((d) => d && typeof d === 'object')
          .map((d) => ({ key: designerKey('f'), def: deepCopy(d), autoName: false }));
        designer.sample = {};
        designer.selected = designer.fields.length ? designer.fields[0].key : null;
        designer.piece = null;
        if (!designer.id && designer.label === 'New form') designer.label = String(o.label || o.id);
        designerLoadOutput(o.cfg, false);
        designerRender();
      }

      /**
       * Save the design into its form or output definition and refresh the tabs.
       *
       * @param {boolean} openTab Also open the form as a tab afterwards.
       * @returns {boolean} True when saved.
       */
      function designerSave(openTab) {
        const problems = designerProblems();
        if (problems.errors.length) {
          designerFlash('Fix the problems listed under Preview first.');
          designerRefreshPreview();
          safe(() => {
            const box = q(designer.root, '.dz-problems');
            if (box) box.scrollIntoView({ block: 'center' });
          });
          return false;
        }
        const def = designerDefinition();
        const isOutputs = designer.kind === 'outputs';
        const list = isOutputs ? outputs : forms;
        let rec = designer.id ? list.find((r) => r && r.id === designer.id) : null;
        if (!rec) {
          rec = { id: (isOutputs ? 'out-' : 'custom-') + Date.now().toString(36) };
          list.push(rec);
        }
        rec.label = def.label;
        rec.cfg = def.cfg;
        rec.fields = def.fields;
        if (def.outputId) rec.outputId = def.outputId;
        else delete rec.outputId;
        designer.id = rec.id;
        designer.label = def.label;
        if (isOutputs) {
          outputsMap = rebuildMap(outputs);
          storageSet(outputsKey, outputs);
        } else {
          formsMap = rebuildMap(forms);
          storageSet(KEYS.forms, forms);
          formConfig.forEach((tab) => {
            if (!tab) return;
            if (tab._formId === rec.id) {
              tab.fields = deepCopy(rec.fields);
              if (!/^tpl-\\d+$/.test(rec.id)) tab.title = rec.label;
            }
            if (tab._templateId === rec.id) tab.format = deepCopy(rec.cfg);
          });
        }
        let openAt = -1;
        if (openTab && !isOutputs) {
          openAt = formConfig.findIndex((t) => t && t._formId === rec.id);
          if (openAt < 0) {
            formConfig.push({
              title: rec.label,
              format: deepCopy(rec.cfg),
              fields: deepCopy(rec.fields),
              _formId: rec.id,
              _templateId: rec.id,
            });
            openAt = formConfig.length - 1;
          }
        }
        designer.saved = JSON.stringify(designerDefinition());
        designerFlash('Saved');
        const allPrev = captureValuesByForm();
        safe(() => persistFormMap());
        safe(() => build());
        safe(() => restoreValuesByForm(allPrev));
        safe(() => refreshOutputsSelectors());
        if (openAt >= 0) safe(() => activateTab(openAt));
        else safe(() => activateDesignerTab());
        return true;
      }

      /**
       * Show the Designer tab.
       *
       * @returns {void}
       */
      function activateDesignerTab() {
        const tab = q(tabbar, '.tab[data-designer="true"]');
        if (tab) activateTab(Number(tab.dataset.index));
      }

      /**
       * The Form section: palette, canvas and field inspector.
       *
       * @returns {HTMLElement} The section.
       */
      function designerFormSection() {
        const palette = el(
          'div',
          { className: 'dz-palette', role: 'group', 'aria-label': 'Add a field' },
          el('h3', { text: 'Add a field' }),
          el('p', { className: 'small', text: 'Drag onto the form, or click to add at the end.' }),
          DESIGNER_FIELD_TYPES.map((t) => {
            const item = el(
              'button',
              {
                type: 'button',
                className: 'dz-tool',
                draggable: true,
                title: t.hint,
                dataset: { designerAdd: t.type },
                onclick: wrapHandler(() => designerAddField(t.type)),
              },
              el('span', {
                className: 'dz-tool-icon',
                'aria-hidden': 'true',
                text: designerIcon(t.type),
              }),
              el('span', { text: t.label })
            );
            item.addEventListener(
              'dragstart',
              wrapHandler((ev) =>
                designerDragStart(ev, { kind: 'field', from: 'palette', type: t.type })
              )
            );
            item.addEventListener('dragend', wrapHandler(designerDragEnd));
            return item;
          })
        );
        return el(
          'section',
          { className: 'dz-section dz-form', 'aria-label': 'Form' },
          el('h2', { className: 'dz-heading', text: '1. Form fields' }),
          el(
            'div',
            { className: 'dz-grid' },
            palette,
            designerCanvas(),
            el(
              'div',
              { className: 'dz-inspector', 'aria-label': 'Field settings' },
              designerInspector()
            )
          )
        );
      }

      /**
       * Clear drag state once a drag ends, dropped or not.
       *
       * @returns {void}
       */
      function designerDragEnd() {
        designerDrag = null;
        designerClearMarkers();
        qAll(designer.root, '.dz-dragging').forEach((n) => n.classList.remove('dz-dragging'));
      }

      /**
       * A short glyph for a field type, drawn with plain text so nothing loads.
       *
       * @param {string} type Field type.
       * @returns {string} Glyph.
       */
      function designerIcon(type) {
        return (
          {
            text: 'Aa',
            textarea: '\xB6',
            select: '\u25BE',
            number: '#',
            date: '31',
            email: '@',
            steps: '1.',
            header: 'H',
            time: '9:30',
            'datetime-local': '31+',
            tel: '+1',
            url: 'www',
            checkbox: '\u2713',
          }[type] || '\u2022'
        );
      }

      /**
       * The canvas: one card per field, laid out like the finished form, each with
       * a live sample input that feeds the output preview.
       *
       * @returns {HTMLElement} The canvas.
       */
      function designerCanvas() {
        const list = el('div', { className: 'dz-cards', dataset: { designer: 'canvas' } });
        designer.fields.forEach((f, i) => list.appendChild(designerCard(f, i)));
        if (!designer.fields.length) {
          list.appendChild(
            el('div', { className: 'dz-empty' }, 'Drag a field here, or click one on the left.')
          );
        }
        designerDropZone(
          list,
          (d) => d.kind === 'field',
          () => childrenWith(list, 'dz-card'),
          (d, index) => {
            if (d.from === 'palette') designerAddField(d.type, index);
            else
              designerMoveField(
                designer.fields.findIndex((f) => f.key === d.key),
                index
              );
          }
        );
        return el('div', { className: 'dz-canvas', 'aria-label': 'Form preview' }, list);
      }

      /**
       * One canvas card for a field.
       *
       * @param {{key: string, def: Object}} f Designer field.
       * @param {number} i Position in the form.
       * @returns {HTMLElement} The card.
       */
      function designerCard(f, i) {
        const d = f.def;
        const selected = designer.selected === f.key;
        const card = el('div', {
          className: 'dz-card' + (selected ? ' selected' : '') + (d.inline ? ' inline' : ''),
          dataset: { key: f.key },
        });
        if (d.inline) card.style.flexBasis = String(d.width || '45%');
        const select = () => {
          if (designer.selected === f.key) return;
          designer.selected = f.key;
          designerRender();
          designerFocus(\`.dz-card[data-key="\${f.key}"] .dz-card-head\`);
        };
        const badges = [];
        if (d.optional === true) badges.push('optional');
        const head = el(
          'div',
          {
            className: 'dz-card-head',
            draggable: true,
            tabIndex: 0,
            role: 'button',
            'aria-pressed': String(selected),
            'aria-label': \`Edit field \${i + 1}: \${
              d.label || designerTypeInfo(d.type).label
            }. Drag to move.\`,
            title: 'Click to edit, drag to move',
            onclick: wrapHandler(select),
            onkeydown: wrapHandler((ev) => {
              if (ev.key === 'Enter' || ev.key === ' ') {
                ev.preventDefault();
                select();
              }
            }),
          },
          el('span', { className: 'dz-grip', 'aria-hidden': 'true', text: '\u22EE\u22EE' }),
          el('span', {
            className: 'dz-type',
            text: designerTypeInfo(d.type).label,
            title: designerTypeInfo(d.type).label,
          }),
          badges.map((b) => el('span', { className: 'dz-badge', text: b })),
          designerIconButton('\u2191', 'Move up', i === 0, () => designerMoveField(i, i - 1)),
          designerIconButton('\u2193', 'Move down', i === designer.fields.length - 1, () =>
            designerMoveField(i, i + 2)
          ),
          designerIconButton('\u29C9', 'Duplicate', false, () => designerDuplicateField(f.key)),
          designerIconButton('\u2715', 'Delete', false, () => designerRemoveField(f.key), true)
        );
        head.addEventListener(
          'dragstart',
          wrapHandler((ev) => {
            designerDragStart(ev, { kind: 'field', from: 'canvas', key: f.key }, card);
            card.classList.add('dz-dragging');
          })
        );
        head.addEventListener('dragend', wrapHandler(designerDragEnd));
        card.appendChild(head);
        card.addEventListener(
          'click',
          wrapHandler((ev) => {
            if (!ev.target.closest('input, textarea, select, button')) select();
          })
        );
        if (d.type === 'header') {
          const lv = Math.max(1, Math.min(6, Number(d.level) || 2));
          card.appendChild(el('h' + lv, { className: 'field-header', text: d.label || 'Heading' }));
          return card;
        }
        const label = el('label', { text: d.label || d.name || '(no label)' });
        if (d.optional === true)
          label.appendChild(el('span', { className: 'meta', text: ' (optional)' }));
        card.appendChild(label);
        card.appendChild(designerSampleControl(f, label));
        return card;
      }

      /**
       * A small icon button used on cards and output lines.
       *
       * @param {string} glyph Button text.
       * @param {string} label Accessible name and tooltip.
       * @param {boolean} disabled Whether the button is disabled.
       * @param {Function} onClick Click handler.
       * @param {boolean} [danger] Style as a destructive action.
       * @returns {HTMLButtonElement} The button.
       */
      function designerIconButton(glyph, label, disabled, onClick, danger) {
        return el('button', {
          type: 'button',
          className: 'dz-icon-btn' + (danger ? ' danger' : ''),
          text: glyph,
          title: label,
          'aria-label': label,
          disabled,
          draggable: false,
          onclick: wrapHandler((ev) => {
            ev.stopPropagation();
            onClick();
          }),
        });
      }

      /**
       * The live sample input shown on a field's card.
       *
       * @param {{key: string, def: Object}} f Designer field.
       * @param {HTMLLabelElement} label The card's label, linked to the input.
       * @returns {HTMLElement} The control.
       */
      function designerSampleControl(f, label) {
        const d = f.def;
        const id = 'dz-sample-' + f.key;
        label.htmlFor = id;
        let input;
        if (d.type === 'textarea') {
          input = el('textarea', { rows: 2 });
        } else if (d.type === 'select') {
          input = el(
            'select',
            null,
            d.optional === true ? createOption('', '\u2014') : null,
            (d.options || []).map((o) =>
              createOption(
                String(o && typeof o === 'object' ? o.value ?? o.label : o),
                String(o && typeof o === 'object' ? o.label ?? o.value : o)
              )
            )
          );
        } else if (d.type === 'checkbox') {
          input = el('input', { type: 'checkbox', checked: !!designer.sample[f.key] });
          input.id = id;
          input.dataset.sample = f.key;
          input.addEventListener(
            'change',
            wrapHandler(() => {
              designer.sample[f.key] = input.checked ? 'on' : '';
              designerRefreshPreview();
            })
          );
          return el(
            'div',
            { className: 'dz-check' },
            input,
            el('span', {
              className: 'small',
              text:
                'Ticked outputs "' +
                (d.default ? String(d.default) : 'Yes') +
                '"; unticked is blank.',
            })
          );
        } else {
          input = el('input', {
            type: ['number', 'date', 'email', 'time', 'datetime-local', 'tel', 'url'].includes(
              d.type
            )
              ? d.type
              : 'text',
          });
        }
        input.id = id;
        input.autocomplete = 'off';
        input.dataset.sample = f.key;
        input.placeholder =
          d.type === 'steps'
            ? String(d.placeholder || 'Step 1 > Step 2 > Step 3')
            : String(d.placeholder || '');
        if (designer.sample[f.key] !== undefined) input.value = designer.sample[f.key];
        const update = wrapHandler(() => {
          designer.sample[f.key] = input.value;
          designerRefreshPreview();
        });
        input.addEventListener('input', update);
        input.addEventListener('change', update);
        if (d.type !== 'steps') return input;
        const keys = { numbered: 'numbered 1. 2. 3.', bullet: 'bullets -' };
        return el(
          'div',
          null,
          input,
          el('div', {
            className: 'small',
            text:
              'Separate steps with ">"' +
              (keys[d.keyMode] ? ', shown ' + keys[d.keyMode] : '') +
              '.',
          })
        );
      }

      /**
       * The settings panel for the selected field.
       *
       * @returns {HTMLElement[]} Panel contents.
       */
      function designerInspector() {
        const f = designerField(designer.selected);
        if (!f) {
          return [
            el('h3', { text: 'Field settings' }),
            el('p', {
              className: 'small',
              text: 'Select a field on the form to change its settings.',
            }),
          ];
        }
        const d = f.def;
        const isHeader = d.type === 'header';
        const parts = [el('h3', { text: 'Field settings' })];
        const row = (labelText, control, hint) => {
          const id = 'dz-prop-' + designerKey('i');
          control.id = id;
          return el(
            'div',
            { className: 'dz-prop' },
            el('label', { htmlFor: id, text: labelText }),
            control,
            hint ? el('div', { className: 'small', text: hint }) : null
          );
        };
        const changed = () => designerRefreshAround();

        const typeSel = el(
          'select',
          { dataset: { prop: 'type' } },
          DESIGNER_FIELD_TYPES.map((t) => createOption(t.type, t.label))
        );
        if (!DESIGNER_FIELD_TYPES.some((t) => t.type === d.type))
          typeSel.appendChild(createOption(d.type, String(d.type)));
        typeSel.value = d.type || 'text';
        typeSel.addEventListener(
          'change',
          wrapHandler(() => {
            d.type = typeSel.value;
            if (d.type === 'header') {
              delete d.name;
              delete d.optional;
            } else if (!d.name) {
              d.name = fieldNameFromLabel(
                d.label,
                designer.fields
                  .filter((x) => x !== f)
                  .map((x) => x.def.name)
                  .filter(Boolean)
              );
              f.autoName = true;
            }
            if (d.type === 'select' && !Array.isArray(d.options))
              d.options = ['Option 1', 'Option 2'];
            designerRender();
          })
        );
        parts.push(row('Type', typeSel));

        const labelIn = el('input', {
          type: 'text',
          value: d.label || '',
          dataset: { prop: 'label' },
        });
        const nameIn = el('input', {
          type: 'text',
          value: d.name || '',
          dataset: { prop: 'name' },
        });
        labelIn.addEventListener(
          'input',
          wrapHandler(() => {
            setFieldProp(d, 'label', labelIn.value);
            if (f.autoName && !isHeader) {
              const taken = designer.fields
                .filter((x) => x !== f)
                .map((x) => x.def.name)
                .filter(Boolean);
              d.name = fieldNameFromLabel(labelIn.value, taken);
              nameIn.value = d.name;
            }
            changed();
          })
        );
        parts.push(row(isHeader ? 'Heading text' : 'Label', labelIn));
        if (isHeader) {
          const lvSel = el(
            'select',
            { dataset: { prop: 'level' } },
            [1, 2, 3, 4, 5, 6].map((n) =>
              createOption(String(n), n === 1 ? 'Level 1 (largest)' : 'Level ' + n)
            )
          );
          lvSel.value = String(Math.max(1, Math.min(6, Number(d.level) || 2)));
          lvSel.addEventListener(
            'change',
            wrapHandler(() => {
              d.level = Number(lvSel.value);
              delete d.size;
              changed();
            })
          );
          parts.push(row('Size', lvSel));
          return parts;
        }
        nameIn.addEventListener(
          'input',
          wrapHandler(() => {
            const clean = cleanFieldName(nameIn.value);
            if (clean !== nameIn.value) nameIn.value = clean;
            f.autoName = false;
            setFieldProp(d, 'name', clean);
            changed();
          })
        );
        parts.push(
          row(
            'Field name',
            nameIn,
            f.autoName
              ? 'Follows the label until you change it.'
              : 'Used for {' + (d.name || 'name') + '} in the output.'
          )
        );

        if (!['select', 'date', 'time', 'datetime-local', 'checkbox'].includes(d.type)) {
          const ph = el('input', {
            type: 'text',
            value: d.placeholder || '',
            dataset: { prop: 'placeholder' },
          });
          ph.addEventListener(
            'input',
            wrapHandler(() => {
              setFieldProp(d, 'placeholder', ph.value);
              changed();
            })
          );
          parts.push(row('Placeholder', ph, 'Hint shown in the empty box.'));
        }

        const def = el('input', {
          type: 'text',
          value:
            typeof d.default === 'string' || typeof d.default === 'number' ? String(d.default) : '',
          dataset: { prop: 'default' },
        });
        def.addEventListener(
          'input',
          wrapHandler(() => {
            setFieldProp(d, 'default', def.value);
            if (d.type !== 'checkbox') designer.sample[f.key] = def.value;
            changed();
          })
        );
        if (d.type === 'checkbox') def.placeholder = 'Yes';
        parts.push(
          d.type === 'checkbox'
            ? row('Text when ticked', def, 'Left blank, a ticked box outputs "Yes".')
            : row(
                'Starting value',
                def,
                d.type === 'steps' ? 'For example: Open > Settings > Save' : ''
              )
        );

        if (d.type === 'select') parts.push(designerOptionsEditor(d));

        if (d.type === 'steps') {
          const km = el(
            'select',
            { dataset: { prop: 'keyMode' } },
            createOption('none', 'None'),
            createOption('numbered', 'Numbered (1. 2. 3.)'),
            createOption('bullet', 'Bullets (-)')
          );
          km.value = d.keyMode === 'numbered' || d.keyMode === 'bullet' ? d.keyMode : 'none';
          km.addEventListener(
            'change',
            wrapHandler(() => {
              setFieldProp(d, 'keyMode', km.value === 'none' ? '' : km.value);
              changed();
            })
          );
          parts.push(row('Step markers', km));
          parts.push(
            designerCheck(
              'Offer a Click checkbox on each step',
              d.controls && d.controls.click === true,
              (on) => {
                if (on) d.controls = Object.assign({}, d.controls, { click: true });
                else if (d.controls) {
                  delete d.controls.click;
                  if (!Object.keys(d.controls).length) delete d.controls;
                }
                changed();
              },
              'click'
            )
          );
        }

        parts.push(
          designerCheck(
            'Optional: leave its line out of the output when blank',
            d.optional === true,
            (on) => {
              setFieldProp(d, 'optional', on);
              changed();
            },
            'optional'
          )
        );
        const widthIn = el('input', {
          type: 'text',
          value: d.width ? String(d.width) : '',
          placeholder: '45%',
          dataset: { prop: 'width' },
        });
        const widthRow = row('Width', widthIn, 'A percentage such as 45% or a size such as 240px.');
        widthRow.hidden = !d.inline;
        widthIn.addEventListener(
          'input',
          wrapHandler(() => {
            const v = widthIn.value.trim();
            setFieldProp(d, 'width', /^\\d+(\\.\\d+)?(%|px|em|rem|ch)$/.test(v) ? v : '');
            changed();
          })
        );
        parts.push(
          designerCheck(
            'Side by side with the next field',
            !!d.inline,
            (on) => {
              setFieldProp(d, 'inline', on);
              if (!on) delete d.width;
              widthRow.hidden = !on;
              changed();
            },
            'inline'
          )
        );
        parts.push(widthRow);
        return parts;
      }

      /**
       * A labelled checkbox for the inspector.
       *
       * @param {string} text Label text.
       * @param {boolean} checked Initial state.
       * @param {function(boolean): void} onChange Receives the new state.
       * @param {string} prop Property name, for tests and focus.
       * @returns {HTMLElement} The checkbox row.
       */
      function designerCheck(text, checked, onChange, prop) {
        const box = el('input', { type: 'checkbox', checked: !!checked, dataset: { prop } });
        box.addEventListener(
          'change',
          wrapHandler(() => onChange(box.checked))
        );
        return el('label', { className: 'dz-check' }, box, el('span', { text }));
      }

      /**
       * Editor for a dropdown's options: one row per option, reorderable.
       *
       * @param {Object} d Field definition.
       * @returns {HTMLElement} The editor.
       */
      function designerOptionsEditor(d) {
        if (!Array.isArray(d.options)) d.options = [];
        const wrap = el(
          'div',
          { className: 'dz-prop dz-options' },
          el('label', { text: 'Options' })
        );
        const redraw = () => {
          const fresh = designerOptionsEditor(d);
          wrap.replaceWith(fresh);
          designerRefreshAround();
          return fresh;
        };
        d.options.forEach((o, i) => {
          const isObj = o && typeof o === 'object';
          const text = String(isObj ? o.label ?? o.value ?? '' : o);
          const value =
            isObj && o.value !== undefined && o.value !== o.label ? String(o.value) : '';
          const textIn = el('input', {
            type: 'text',
            value: text,
            'aria-label': \`Option \${i + 1} text\`,
            dataset: { option: String(i) },
          });
          const valIn = el('input', {
            type: 'text',
            value,
            placeholder: 'same',
            'aria-label': \`Option \${i + 1} output value\`,
            title: 'What the output shows when this option is picked; leave blank to use the text',
          });
          const sync = wrapHandler(() => {
            const t = textIn.value;
            const v = valIn.value;
            d.options[i] = v && v !== t ? { label: t, value: v } : t;
            designerRefreshAround();
          });
          textIn.addEventListener('input', sync);
          valIn.addEventListener('input', sync);
          wrap.appendChild(
            el(
              'div',
              { className: 'dz-option' },
              textIn,
              valIn,
              designerIconButton('\u2191', \`Move option \${i + 1} up\`, i === 0, () => {
                d.options.splice(i - 1, 0, d.options.splice(i, 1)[0]);
                redraw();
              }),
              designerIconButton(
                '\u2715',
                \`Remove option \${i + 1}\`,
                false,
                () => {
                  d.options.splice(i, 1);
                  redraw();
                },
                true
              )
            )
          );
        });
        wrap.appendChild(
          el('button', {
            type: 'button',
            className: 'btn ghost',
            text: '+ Option',
            onclick: wrapHandler(() => {
              d.options.push('Option ' + (d.options.length + 1));
              const fresh = redraw();
              safe(() => {
                const inputs = qAll(fresh, '[data-option]');
                inputs[inputs.length - 1].focus();
                inputs[inputs.length - 1].select();
              });
            }),
          })
        );
        wrap.appendChild(
          el('div', {
            className: 'small',
            text: 'Left: text in the list. Right: what the output shows, if different.',
          })
        );
        return wrap;
      }

      /**
       * The Output section: output type, insert palette, lines and piece settings.
       *
       * @returns {HTMLElement} The section.
       */
      function designerOutputSection() {
        const section = el('section', {
          className: 'dz-section dz-output',
          'aria-label': 'Output',
        });
        section.appendChild(el('h2', { className: 'dz-heading', text: '2. Output' }));
        const modeRow = el('div', {
          className: 'action-row',
          role: 'radiogroup',
          'aria-label': 'Output type',
        });
        [
          ['template', 'Text laid out below'],
          ['json', 'Raw JSON of every value'],
        ].forEach(([mode, text]) => {
          const radio = el('input', {
            type: 'radio',
            name: 'dz-mode',
            value: mode,
            checked: designer.mode === mode,
            dataset: { designer: 'mode-' + mode },
          });
          radio.addEventListener(
            'change',
            wrapHandler(() => {
              if (!radio.checked) return;
              designer.mode = mode;
              if (mode === 'template' && !designer.lines.length) designerAddFieldLines();
              else designerRender();
            })
          );
          modeRow.appendChild(el('label', { className: 'dz-check' }, radio, el('span', { text })));
        });
        if (designer.mode === 'template') {
          const styleSel = el(
            'select',
            { id: 'dz-style', dataset: { designer: 'style' } },
            Object.keys(DESIGNER_TOKEN_STYLES).map((k) =>
              createOption(k, DESIGNER_TOKEN_STYLES[k].label)
            )
          );
          styleSel.value = designer.format;
          styleSel.addEventListener(
            'change',
            wrapHandler(() => {
              designer.format = styleSel.value;
              designerRender();
            })
          );
          modeRow.appendChild(
            el(
              'span',
              { className: 'dz-style' },
              el('label', { htmlFor: 'dz-style', className: 'dz-inline-label', text: 'Saved as' }),
              styleSel
            )
          );
        }
        section.appendChild(modeRow);
        if (designer.mode === 'template' && designer.format !== 'template') {
          section.appendChild(
            el('p', {
              className: 'small',
              text:
                designer.format === 'sprintf'
                  ? 'Saved with %(name)s placeholders. Steps are joined with commas; choose "{name} template" to list them one per line.'
                  : 'Saved as plain text. Steps are joined with commas; choose "{name} template" to list them one per line.',
            })
          );
        }
        if (designer.mode === 'json') {
          section.appendChild(
            el('p', {
              className: 'small',
              text: 'The output lists every value as JSON. Blank optional fields are left out.',
            })
          );
          return section;
        }
        section.appendChild(
          el(
            'div',
            { className: 'dz-grid' },
            designerOutputPalette(),
            designerLines(),
            el(
              'div',
              { className: 'dz-inspector', 'aria-label': 'Piece settings' },
              designerPieceInspector()
            )
          )
        );
        return section;
      }

      /**
       * Palette of things that can go into an output line.
       *
       * @returns {HTMLElement} The palette.
       */
      function designerOutputPalette() {
        const tool = (text, spec, title, extra) => {
          const b = el(
            'button',
            {
              type: 'button',
              className: 'dz-tool' + (extra ? ' ' + extra : ''),
              draggable: true,
              title,
              dataset: { designerInsert: spec.kind === 'field' ? spec.ref : spec.kind },
              onclick: wrapHandler(() => designerInsertPiece(spec)),
            },
            text
          );
          b.addEventListener(
            'dragstart',
            wrapHandler((ev) => designerDragStart(ev, { kind: 'piece', from: 'palette', spec }))
          );
          b.addEventListener('dragend', wrapHandler(designerDragEnd));
          return b;
        };
        const named = designer.fields.filter((f) => f.def.type !== 'header' && f.def.name);
        return el(
          'div',
          { className: 'dz-palette', role: 'group', 'aria-label': 'Insert into the output' },
          el('h3', { text: 'Insert' }),
          el('p', {
            className: 'small',
            text: 'Drag into a line, or click to add to the selected line.',
          }),
          named.length
            ? named.map((f) =>
                tool(
                  f.def.label || f.def.name,
                  { kind: 'field', ref: f.key },
                  \`Insert the value of \${f.def.name}\`,
                  'dz-chip-tool'
                )
              )
            : el('p', { className: 'small', text: 'Add fields to the form first.' }),
          tool('Text', { kind: 'text' }, 'Fixed text such as a label or separator'),
          tool(
            'Optional group',
            { kind: 'group' },
            'Text and fields kept only when every field inside has a value'
          ),
          el('button', {
            type: 'button',
            className: 'btn ghost dz-fill',
            text: 'Add a line per field',
            title: 'Adds "Label: value" lines for fields the output does not show yet',
            dataset: { designer: 'fill' },
            onclick: wrapHandler(designerAddFieldLines),
          })
        );
      }

      /**
       * Add a palette piece to the line holding the selected piece, or a new line.
       *
       * @param {Object} spec Palette piece spec.
       * @returns {void}
       */
      function designerInsertPiece(spec) {
        const piece = designerNewPiece(spec);
        const sel = designer.piece;
        let list = sel ? designerListOf(sel) : null;
        if (sel && sel.kind === 'group') list = sel.pieces;
        if (!list) {
          list = [];
          designer.lines.push(list);
        }
        const at = sel && list !== sel.pieces ? list.indexOf(sel) + 1 : list.length;
        list.splice(at, 0, piece);
        designer.piece = piece;
        designerRender();
        if (piece.kind === 'text') designerFocus(\`[data-piece="\${piece.uid}"] input\`);
      }

      /**
       * The output lines editor.
       *
       * @returns {HTMLElement} The editor.
       */
      function designerLines() {
        const wrap = el('div', { className: 'dz-lines', dataset: { designer: 'lines' } });
        designer.lines.forEach((line, li) => {
          const pieces = designerPieceList(line, 'dz-line-pieces');
          const row = el(
            'div',
            { className: 'dz-line', dataset: { line: String(li) } },
            el('span', {
              className: 'dz-grip',
              draggable: true,
              title: 'Drag to move this line',
              'aria-hidden': 'true',
              text: '\u22EE\u22EE',
            }),
            pieces,
            line.length ? null : designerIfAboveCheck(line),
            designerIconButton('\u2191', \`Move line \${li + 1} up\`, li === 0, () => {
              designer.lines.splice(li - 1, 0, designer.lines.splice(li, 1)[0]);
              designerRender();
            }),
            designerIconButton(
              '\u2193',
              \`Move line \${li + 1} down\`,
              li === designer.lines.length - 1,
              () => {
                designer.lines.splice(li + 1, 0, designer.lines.splice(li, 1)[0]);
                designerRender();
              }
            ),
            designerIconButton(
              '\u2715',
              \`Remove line \${li + 1}\`,
              false,
              () => {
                designer.lines.splice(li, 1);
                if (designer.piece && !designerListOf(designer.piece)) designer.piece = null;
                designerRender();
              },
              true
            )
          );
          const grip = row.firstChild;
          grip.addEventListener(
            'dragstart',
            wrapHandler((ev) => {
              designerDragStart(ev, { kind: 'line', index: li }, row);
              row.classList.add('dz-dragging');
            })
          );
          grip.addEventListener('dragend', wrapHandler(designerDragEnd));
          wrap.appendChild(row);
        });
        designerDropZone(
          wrap,
          (d) => d.kind === 'line',
          () => childrenWith(wrap, 'dz-line'),
          (d, index) => {
            let to = index;
            if (d.index < to) to -= 1;
            designer.lines.splice(to, 0, designer.lines.splice(d.index, 1)[0]);
            designerRender();
          }
        );
        const tail = el(
          'div',
          { className: 'dz-tail', dataset: { designer: 'new-line' } },
          el('span', { className: 'small', text: 'Drop here to start a new line' }),
          el('button', {
            type: 'button',
            className: 'btn ghost',
            text: '+ Line',
            onclick: wrapHandler(() => {
              const line = [designerNewPiece({ kind: 'text' })];
              designer.lines.push(line);
              designer.piece = line[0];
              designerRender();
              designerFocus(\`[data-piece="\${line[0].uid}"] input\`);
            }),
          }),
          el('button', {
            type: 'button',
            className: 'btn ghost',
            text: '+ Blank line',
            title: 'Adds an empty line, which can be kept only when the field above it is included',
            dataset: { designer: 'blank-line' },
            onclick: wrapHandler(() => {
              designer.lines.push([]);
              designerRender();
            }),
          })
        );
        designerDropZone(
          tail,
          (d) => d.kind === 'piece',
          () => [],
          (d) => {
            const line = [];
            designer.lines.push(line);
            designerDropPiece(d, line, 0);
          }
        );
        wrap.appendChild(tail);
        if (!designer.lines.length) {
          wrap.insertBefore(
            el(
              'div',
              { className: 'dz-empty' },
              'The output is empty. Use "Add a line per field" or drop pieces below.'
            ),
            tail
          );
        }
        return wrap;
      }

      /**
       * Checkbox on a blank output line that keeps the line only when the field
       * above it was included, saved as a \`[[?]]\` line.
       *
       * @param {Object[]} line Blank output line.
       * @returns {HTMLElement} The checkbox row.
       */
      function designerIfAboveCheck(line) {
        const check = designerCheck(
          'Only if the field above is included',
          line.ifAbove === true,
          (on) => {
            if (on) line.ifAbove = true;
            else delete line.ifAbove;
            designerRender();
          },
          'ifAbove'
        );
        check.title =
          'Keeps this blank line only when the nearest field above it is in the output; an optional field left blank drops it';
        return check;
      }

      /**
       * Place a dropped piece, creating it first when it came from the palette.
       *
       * @param {Object} d Drag payload.
       * @param {Object[]} list Target list.
       * @param {number} index Insert index.
       * @returns {void}
       */
      function designerDropPiece(d, list, index) {
        const piece = d.from === 'palette' ? designerNewPiece(d.spec) : d.piece;
        const source = d.from === 'palette' ? null : designerListOf(piece);
        if (!designerPlacePiece(piece, list, index)) return;
        if (source && !source.length && designer.lines.includes(source))
          designer.lines.splice(designer.lines.indexOf(source), 1);
        designer.piece = piece;
        designerRender();
        if (d.from === 'palette' && piece.kind === 'text')
          designerFocus(\`[data-piece="\${piece.uid}"] input\`);
      }

      /**
       * A horizontal list of pieces that accepts drops.
       *
       * @param {Object[]} list Pieces.
       * @param {string} className Container class.
       * @returns {HTMLElement} The list element.
       */
      function designerPieceList(list, className) {
        const box = el('div', { className });
        list.forEach((p) => box.appendChild(designerPiece(p)));
        if (!list.length)
          box.appendChild(
            el('span', {
              className: 'dz-blank',
              text: className === 'dz-line-pieces' ? 'blank line' : 'drop pieces here',
            })
          );
        designerDropZone(
          box,
          (d) => d.kind === 'piece' && !(d.piece && groupContainsList(d.piece, list)),
          () => childrenWith(box, 'dz-piece'),
          (d, index) => designerDropPiece(d, list, index)
        );
        return box;
      }

      /**
       * One output piece: an editable text chip, a field chip, or an optional group.
       *
       * @param {Object} p Piece.
       * @returns {HTMLElement} The chip.
       */
      function designerPiece(p) {
        const selected = designer.piece === p;
        const chip = el('div', {
          className: 'dz-piece dz-' + p.kind + (selected ? ' selected' : ''),
          draggable: true,
          dataset: { piece: p.uid },
        });
        chip.addEventListener(
          'dragstart',
          wrapHandler((ev) => {
            designerDragStart(ev, { kind: 'piece', from: 'output', piece: p }, chip);
            chip.classList.add('dz-dragging');
          })
        );
        chip.addEventListener('dragend', wrapHandler(designerDragEnd));
        const pick = (ev) => {
          ev.stopPropagation();
          if (designer.piece === p) return;
          designer.piece = p;
          qAll(designer.root, '.dz-piece.selected').forEach((n) => n.classList.remove('selected'));
          chip.classList.add('selected');
          const panel = q(designer.root, '.dz-output .dz-inspector');
          if (panel) {
            panel.innerHTML = '';
            designerPieceInspector().forEach((n) => panel.appendChild(n));
          }
        };
        chip.addEventListener('click', wrapHandler(pick));
        if (p.kind === 'text') {
          const shown = String(p.text || '').replace(/\\n/g, '\u21B5');
          const input = el('input', {
            type: 'text',
            value: shown,
            size: Math.max(2, shown.length + 1),
            'aria-label': 'Text',
            placeholder: 'text',
            draggable: false,
          });
          input.addEventListener('focus', wrapHandler(pick));
          chip.addEventListener('mousedown', (ev) => {
            chip.draggable = !ev.target.closest('input');
          });
          input.addEventListener(
            'input',
            wrapHandler(() => {
              p.text = input.value.replace(/\u21B5/g, '\\n');
              input.size = Math.max(2, input.value.length + 1);
              designerRefreshPreview();
            })
          );
          chip.appendChild(input);
          return chip;
        }
        if (p.kind === 'group') {
          chip.appendChild(el('span', { className: 'dz-group-tag', text: 'if filled' }));
          chip.appendChild(designerPieceList(p.pieces, 'dz-group-pieces'));
          return chip;
        }
        const f = p.ref ? designerField(p.ref) : null;
        const name = f ? f.def.label || f.def.name : p.name;
        if (!f) chip.classList.add('dz-missing');
        chip.tabIndex = 0;
        chip.setAttribute('role', 'button');
        chip.setAttribute('aria-label', \`Field \${name}\`);
        if (p.before) chip.appendChild(el('span', { className: 'dz-sep', text: p.before }));
        chip.appendChild(
          el('span', {
            className: 'dz-field-name',
            text: name + (p.variant === '_combined' ? ' (as typed)' : ''),
          })
        );
        if (p.after) chip.appendChild(el('span', { className: 'dz-sep', text: p.after }));
        chip.addEventListener(
          'keydown',
          wrapHandler((ev) => {
            if (ev.key === 'Enter' || ev.key === ' ') {
              ev.preventDefault();
              pick(ev);
            }
          })
        );
        return chip;
      }

      /**
       * Settings for the selected output piece.
       *
       * @returns {HTMLElement[]} Panel contents.
       */
      function designerPieceInspector() {
        const p = designer.piece;
        if (!p || !designerListOf(p)) {
          return [
            el('h3', { text: 'Piece settings' }),
            el('p', {
              className: 'small',
              text: 'Each line is text and field values. Select a field to add a separator that only shows when it has a value, so " - " never dangles.',
            }),
            el('p', {
              className: 'small',
              text: 'An optional group keeps everything inside only when every field in it has a value. Mark a field optional to drop its whole line when blank, and tick "Only if the field above is included" on a blank line to drop it with that field.',
            }),
          ];
        }
        const list = designerListOf(p);
        const idx = list.indexOf(p);
        const out = [el('h3', { text: 'Piece settings' })];
        const move = (delta) => {
          const to = idx + delta;
          if (to < 0 || to >= list.length) return;
          list.splice(to, 0, list.splice(idx, 1)[0]);
          designerRender();
        };
        const remove = () => {
          list.splice(idx, 1);
          designer.piece = null;
          designerRender();
        };
        const sepInput = (prop, labelText) => {
          const input = el('input', {
            type: 'text',
            value: p[prop] || '',
            dataset: { prop: 'piece-' + prop },
            placeholder: prop === 'before' ? ' - ' : ', ',
          });
          input.addEventListener(
            'input',
            wrapHandler(() => {
              p[prop] = input.value;
              const chip = q(designer.root, \`[data-piece="\${p.uid}"]\`);
              if (chip) chip.replaceWith(designerPiece(p));
              designerRefreshPreview();
            })
          );
          const id = 'dz-sep-' + prop;
          input.id = id;
          return el(
            'div',
            { className: 'dz-prop' },
            el('label', { htmlFor: id, text: labelText }),
            input
          );
        };
        if (p.kind === 'field') {
          const f = p.ref ? designerField(p.ref) : null;
          out.push(
            el(
              'p',
              null,
              el('strong', { text: f ? f.def.label || f.def.name : p.name }),
              ' ',
              el('code', {
                text: DESIGNER_TOKEN_STYLES[designer.format].wrap(designerPieceName(p)),
              })
            )
          );
          if (!f)
            out.push(el('p', { className: 'small', text: 'No field in this form has this name.' }));
          if (f && f.def.type === 'steps') {
            const show = el(
              'select',
              { id: 'dz-steps-show', dataset: { prop: 'piece-variant' } },
              createOption('', 'One per line, with step markers'),
              createOption('_combined', 'Exactly as typed (A > B > C)')
            );
            show.value = p.variant === '_combined' ? '_combined' : '';
            show.addEventListener(
              'change',
              wrapHandler(() => {
                if (show.value) p.variant = show.value;
                else delete p.variant;
                designerRender();
              })
            );
            out.push(
              el(
                'div',
                { className: 'dz-prop' },
                el('label', { htmlFor: 'dz-steps-show', text: 'Show steps' }),
                show
              )
            );
          }
          out.push(sepInput('before', 'Text before, only when filled'));
          out.push(sepInput('after', 'Text after, only when filled'));
          if (f && f.def.optional !== true) {
            out.push(
              el('button', {
                type: 'button',
                className: 'btn ghost',
                text: 'Make this field optional',
                title: 'Drops this whole line from the output when the field is blank',
                onclick: wrapHandler(() => {
                  f.def.optional = true;
                  designerRender();
                }),
              })
            );
          }
        } else if (p.kind === 'text') {
          out.push(
            el('p', { className: 'small', text: 'Fixed text. Edit it directly in the line.' })
          );
        } else {
          out.push(
            el('p', {
              className: 'small',
              text: 'Shown only when every field inside has a value. Drag text and fields into it.',
            })
          );
          out.push(
            el('button', {
              type: 'button',
              className: 'btn ghost',
              text: 'Ungroup',
              onclick: wrapHandler(() => {
                list.splice(idx, 1, ...p.pieces);
                designer.piece = null;
                designerRender();
              }),
            })
          );
        }
        out.push(
          el(
            'div',
            { className: 'action-row' },
            el('button', {
              type: 'button',
              className: 'btn ghost',
              text: '\u2190 Move',
              disabled: idx === 0,
              onclick: wrapHandler(() => move(-1)),
            }),
            el('button', {
              type: 'button',
              className: 'btn ghost',
              text: 'Move \u2192',
              disabled: idx === list.length - 1,
              onclick: wrapHandler(() => move(1)),
            }),
            el('button', {
              type: 'button',
              className: 'btn warn',
              text: 'Remove',
              onclick: wrapHandler(remove),
            })
          )
        );
        return out;
      }

      /**
       * The preview: problems, the generated output for the sample values, and the
       * template text the design compiles to.
       *
       * @returns {HTMLElement} The section.
       */
      function designerPreviewSection() {
        const { errors, warnings } = designerProblems();
        const section = el('section', {
          className: 'dz-section dz-preview',
          'aria-label': 'Preview',
        });
        section.appendChild(el('h2', { className: 'dz-heading', text: '3. Preview' }));
        if (errors.length || warnings.length) {
          section.appendChild(
            el(
              'ul',
              { className: 'dz-problems', role: 'alert' },
              errors.map((m) => el('li', { className: 'error', text: m })),
              warnings.map((m) => el('li', { text: m }))
            )
          );
        }
        section.appendChild(
          el('p', {
            className: 'small',
            text: 'Type sample values into the form above to see what Generate will produce.',
          })
        );
        const out = el('textarea', {
          className: 'output dz-result',
          readOnly: true,
          rows: 6,
          'aria-label': 'Generated output preview',
          dataset: { designer: 'result' },
        });
        out.value = designerPreviewOutput();
        out.rows = Math.max(4, Math.min(30, out.value.split('\\n').length + 1));
        section.appendChild(out);
        if (designer.mode === 'template') {
          section.appendChild(
            el(
              'details',
              { className: 'help' },
              el('summary', { text: 'Template text' }),
              el(
                'pre',
                null,
                el('code', {
                  dataset: { designer: 'template' },
                  text: designerTemplate() || '(empty)',
                })
              )
            )
          );
        }
        return section;
      }

      /**
       * Add the dev-mode Designer tab and pane, loading a definition the first time.
       *
       * @returns {void}
       */
      function addDesignerTab() {
        if (!devMode) return;
        const index = formConfig.length + 2;
        tabbar.appendChild(
          el('div', {
            className: 'tab right',
            text: 'Designer',
            dataset: { index, designer: 'true' },
            onclick: wrapHandler(() => activateTab(index)),
          })
        );
        const root = el('div', { className: 'designer' });
        contents.appendChild(
          el(
            'div',
            {
              className: 'tab-pane',
              dataset: { index, designer: 'true' },
              style: { display: 'none' },
            },
            el(
              'div',
              { className: 'tab-content' },
              el('label', { text: 'Designer' }),
              el('p', {
                className: 'meta dz-intro',
                text: 'Build a form and its output by dragging pieces into place. Nothing here needs code.',
              }),
              root
            )
          )
        );
        designer.root = root;
        if (!designer.loaded) {
          const rec = storageGet(KEYS.imported, null);
          if (rec && Array.isArray(rec.tabs)) designer.imported = rec;
          const first = forms.find((r) => r && r.id !== '__json__');
          designerLoad('forms', first ? first.id : null);
        }
        designerRender();
      }

      build();

      (function () {
        const key = KEYS.theme;
        const btn = document.getElementById('themeToggle');

        /**
         * Apply a colour theme and update the toggle's label.
         *
         * @param {string} t 'dark' or 'light'.
         * @returns {void}
         */
        function applyTheme(t) {
          if (t === 'dark') document.documentElement.classList.add('dark');
          else document.documentElement.classList.remove('dark');
          if (btn) btn.textContent = t === 'dark' ? 'Light' : 'Dark';
        }
        const saved =
          storageGet(key) ||
          (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light');
        applyTheme(saved);
        if (btn)
          btn.addEventListener(
            'click',
            wrapHandler(() => {
              const isDark = document.documentElement.classList.toggle('dark');
              const next = isDark ? 'dark' : 'light';
              storageSet(key, next);
              if (btn) btn.textContent = isDark ? 'Light' : 'Dark';
            })
          );
      })();
    <\/script>
  </body>
</html>
`});var c=o((exports,module)=>{function loadHtml(){try{let n=l();if(typeof n=="string"&&n.indexOf("<script")!==-1)return n}catch{}try{let nodeRequire=eval('typeof require === "function" ? require : null');if(nodeRequire){let n=nodeRequire("fs"),e=nodeRequire("path");return n.readFileSync(e.join(__dirname,"form-generator.html"),"utf8")}}catch{}return""}var html=loadHtml();function mount(n,e){let a=e||{};if(typeof n=="string"&&(n=document.querySelector(n)),!n||typeof n.appendChild!="function")throw new Error("mount(): first argument must be a DOM element or a selector that resolves to one");if(!html)throw new Error("mount(): runtime HTML is unavailable \u2014 run `npm run build:html`");let r=html;if(Array.isArray(a.formConfig)){let d="<script>window.formConfig = "+JSON.stringify(a.formConfig).replace(/</g,"\\u003c")+";<\/script>";r=r.replace(/<head(\s[^>]*)?>/i,p=>p+d)}let i=n.ownerDocument||(typeof document<"u"?document:null);if(!i)throw new Error("mount(): no document available to create the iframe");let t=i.createElement("iframe");return t.setAttribute("title","Note Form Generator"),t.style.border="0",t.style.width="100%",t.style.height=a.height||"100%",t.srcdoc=r,n.innerHTML="",n.appendChild(t),t}module.exports={html,mount};module.exports.default=module.exports});return c();})();
