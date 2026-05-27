import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/switch/switch.js';
import { MdSwitch } from '@material/web/switch/switch.js';

@customElement('ds-slide-toggle')
export class DsSlideToggle extends LitElement {
  @property({ type: Boolean }) checked = false;
  @property({ type: Boolean }) disabled = false;
  @property({ type: String }) label = '';

  static styles = css`
    :host { display: inline-flex; align-items: center; gap: 8px; font-family: inherit; }
  `;

  render() {
    const handleChange = (e: Event) => {
      const target = e.target as MdSwitch;
      this.dispatchEvent(new CustomEvent('dsChange', { detail: target.selected, bubbles: true, composed: true }));
    };

    return html`
      <md-switch ?selected=${this.checked} ?disabled=${this.disabled} @change=${handleChange}></md-switch>
      ${this.label ? html`<label>${this.label}</label>` : ''}
    `;
  }
}