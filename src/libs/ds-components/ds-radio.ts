import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/radio/radio.js';
import { MdRadio } from '@material/web/radio/radio.js';

@customElement('ds-radio')
export class DsRadio extends LitElement {
  @property({ type: String }) options = '';
  @property({ type: String }) value = '';

  static styles = css`
    :host { display: block; }
    .radio-group { display: flex; flex-direction: column; gap: 8px; }
    label { display: flex; align-items: center; gap: 8px; cursor: pointer; }
  `;

  render() {
    const parsedOptions = this.options.split(',').map(s => s.trim()).filter(Boolean);
    
    const handleChange = (e: Event) => {
      const target = e.target as MdRadio;
      if (target.checked) {
        this.dispatchEvent(new CustomEvent('dsChange', { detail: target.value, bubbles: true, composed: true }));
      }
    };

    return html`
      <div class="radio-group" role="radiogroup">
        ${parsedOptions.map(option => html`
          <label>
            <md-radio 
              name="ds-radio-group" 
              value=${option} 
              ?checked=${this.value === option}
              @change=${handleChange}
            ></md-radio>
            <span>${option}</span>
          </label>
        `)}
      </div>
    `;
  }
}