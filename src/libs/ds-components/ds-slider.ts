import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/slider/slider.js';
import { MdSlider } from '@material/web/slider/slider.js';

@customElement('ds-slider')
export class DsSlider extends LitElement {
  @property({ type: Number }) min = 0;
  @property({ type: Number }) max = 100;
  @property({ type: Number }) step = 1;
  @property({ type: Number }) value = 50;
  @property({ type: Boolean }) disabled = false;

  static styles = css`
    :host { display: block; margin: 8px 0; width: 100%; }
    md-slider { width: 100%; }
  `;

  render() {
    const handleChange = (e: Event) => {
      const target = e.target as MdSlider;
      this.dispatchEvent(new CustomEvent('dsChange', { detail: target.value, bubbles: true, composed: true }));
    };

    return html`
      <md-slider 
        min=${this.min} 
        max=${this.max} 
        step=${this.step} 
        value=${this.value} 
        ?disabled=${this.disabled} 
        @change=${handleChange}
      ></md-slider>
    `;
  }
}