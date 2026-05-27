import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import '@material/web/divider/divider.js';

@customElement('ds-divider')
export class DsDivider extends LitElement {
  static styles = css`
    :host { display: block; margin: 16px 0; }
  `;

  render() {
    return html`<md-divider></md-divider>`;
  }
}