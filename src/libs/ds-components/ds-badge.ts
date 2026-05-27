import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/icon/icon.js';

@customElement('ds-badge')
export class DsBadge extends LitElement {
  @property({ type: String }) value = '0';
  @property({ type: String }) color = 'accent';
  @property({ type: String }) icon = 'notifications';

  static styles = css`
    :host {
      display: inline-flex;
      position: relative;
      padding: 4px;
      align-items: center;
      justify-content: center;
    }
    .badge {
      position: absolute;
      top: -4px;
      right: -8px;
      background: #f44336;
      color: white;
      border-radius: 999px;
      padding: 2px 6px;
      font-size: 0.75rem;
      font-weight: 500;
      z-index: 1;
    }
    .badge.primary { background: #3f51b5; }
    .badge.accent { background: #ff4081; }
  `;

  render() {
    return html`
      ${this.value ? html`<div class="badge ${this.color}">${this.value}</div>` : ''}
      <md-icon>${this.icon}</md-icon>
    `;
  }
}