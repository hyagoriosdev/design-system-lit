import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/progress/linear-progress.js';

@customElement('ds-progress-bar')
export class DsProgressBar extends LitElement {
  @property({ type: Number }) value = 50;

  static styles = css`
    :host { display: block; width: 100%; }
    md-linear-progress { width: 100%; --md-linear-progress-track-height: 8px; }
  `;

  render() {
    const progress = this.value / 100;
    return html`<md-linear-progress .value=${progress}></md-linear-progress>`;
  }
}