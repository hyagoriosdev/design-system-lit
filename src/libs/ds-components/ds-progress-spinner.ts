import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/progress/circular-progress.js';

@customElement('ds-progress-spinner')
export class DsProgressSpinner extends LitElement {
  @property({ type: Number }) diameter = 40;

  static styles = css`
    :host { display: inline-flex; }
  `;

  render() {
    return html`<md-circular-progress indeterminate style="width: ${this.diameter}px; height: ${this.diameter}px"></md-circular-progress>`;
  }
}