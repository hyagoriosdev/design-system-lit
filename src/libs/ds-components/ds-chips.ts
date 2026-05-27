import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/chips/chip-set.js';
import '@material/web/chips/assist-chip.js';

@customElement('ds-chips')
export class DsChips extends LitElement {
  @property({ type: String }) items = '';
  @property({ type: String }) color = 'primary';

  static styles = css`
    :host { display: block; }
  `;

  render() {
    const parsedItems = this.items.split(',').map(s => s.trim()).filter(s => s);
    return html`
      <md-chip-set>
        ${parsedItems.map(item => html`<md-assist-chip label=${item}></md-assist-chip>`)}
      </md-chip-set>
    `;
  }
}