import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/elevation/elevation.js';

@customElement('ds-card')
export class DsCard extends LitElement {
  @property({ type: String }) title = '';
  @property({ type: String }) subtitle = '';

  static styles = css`
    :host {
      display: block;
      margin-bottom: 16px;
    }
    .card {
      position: relative;
      border-radius: 16px;
      background: var(--md-sys-color-surface, var(--fallback-bg, #ffffff));
      color: var(--md-sys-color-on-surface, var(--fallback-text, #1f1f1f));
      padding: 24px;
      overflow: hidden;
      border: 1px solid var(--md-sys-color-outline-variant, #e2e8f0);
    }
    :host-context(html.dark) .card {
      --fallback-bg: #18181b;
      --fallback-text: #fafafa;
      border-color: #27272a;
    }
    .header {
      margin-bottom: 16px;
    }
    .title {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 600;
      line-height: 1.6;
    }
    .subtitle {
      margin: 0;
      font-size: 0.875rem;
      opacity: 0.8;
    }
    ::slotted(*) {
      display: block;
    }
  `;

  render() {
    return html`
      <div class="card">
        <div class="header">
          <h2 class="title">${this.title}</h2>
          ${this.subtitle ? html`<p class="subtitle">${this.subtitle}</p>` : ''}
        </div>
        <div class="content">
          <slot></slot>
        </div>
      </div>
    `;
  }
}