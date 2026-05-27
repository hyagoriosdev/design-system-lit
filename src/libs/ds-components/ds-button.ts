import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/button/filled-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/button/elevated-button.js';

@customElement('ds-button')
export class DsButton extends LitElement {
  @property({ type: String }) label = 'Button';
  @property({ type: String }) color = 'primary';
  @property({ type: Boolean }) disabled = false;

  static styles = css`
    :host { display: inline-flex; margin-right: 8px; }
  `;

  render() {
    const handleClick = (e: Event) => {
      if (!this.disabled) {
        this.dispatchEvent(new CustomEvent('dsClick', { detail: this.label, bubbles: true, composed: true }));
      }
    };
    
    if (this.color === 'accent') {
      return html`<md-outlined-button ?disabled=${this.disabled} @click=${handleClick}>${this.label}</md-outlined-button>`;
    } else if (this.color === 'warn') {
      return html`<md-elevated-button ?disabled=${this.disabled} @click=${handleClick}>${this.label}</md-elevated-button>`;
    }
    return html`<md-filled-button ?disabled=${this.disabled} @click=${handleClick}>${this.label}</md-filled-button>`;
  }
}