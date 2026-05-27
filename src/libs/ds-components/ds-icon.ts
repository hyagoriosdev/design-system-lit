import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/icon/icon.js';

@customElement('ds-icon')
export class DsIcon extends LitElement {
  @property({ type: String }) icon = 'star';
  @property({ type: String }) color = 'primary';

  static styles = css`
    :host { display: inline-flex; vertical-align: middle; }
    md-icon { color: inherit; }
    .primary { color: #3f51b5; }
    .accent { color: #ff4081; }
    .warn { color: #f44336; }
  `;

  render() {
    return html`<md-icon class=${this.color}>${this.icon}</md-icon>`;
  }
}