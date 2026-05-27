import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/checkbox/checkbox.js';
import { MdCheckbox } from '@material/web/checkbox/checkbox.js';

@customElement('ds-checkbox')
export class DsCheckbox extends LitElement {
  @property({ type: Boolean }) checked = false;
  @property({ type: Boolean }) disabled = false;
  @property({ type: String }) label = '';

  static styles = css`
    :host { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; }
  `;

  render() {
    const handleChange = (e: Event) => {
      const target = e.target as MdCheckbox;
      this.dispatchEvent(new CustomEvent('dsChange', { detail: target.checked, bubbles: true, composed: true }));
    };

    return html`
      <md-checkbox ?checked=${this.checked} ?disabled=${this.disabled} @change=${handleChange}></md-checkbox>
      ${this.label ? html`<span>${this.label}</span>` : ''}
    `;
  }
}