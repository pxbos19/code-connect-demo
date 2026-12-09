// url=https://www.figma.com/design/JUw11jdWsS2ucmGDwhemqo/2026-12-8-ljx设计系统?node-id=1-30
// source=src/components/Button/Button.tsx
// component=Button
import figma from 'figma';

const instance = figma.selectedInstance;
// Focus / 32px / primary 的文字图层名为“按钮”，其余变体为“按钮名称”。
let labelLayer = instance.findText('按钮名称');
if (labelLayer.type !== 'TEXT') {
  labelLayer = instance.findText('按钮');
}
const label = labelLayer.type === 'TEXT' ? labelLayer.textContent : '';
const variant = instance.getEnum('variant', {
  primary: 'primary',
  danger: 'danger',
});
const size = instance.getEnum('Size', {
  '28px': 'sm',
  '32px': 'md',
  '40px': 'lg',
});
const disabled = instance.getEnum('State', {
  Normal: false,
  Hover: false,
  Press: false,
  Focus: false,
  Disable: true,
});

export default {
  example: figma.code`<Button label={${JSON.stringify(
    label,
  )}} variant="${variant}" size="${size}"${disabled ? ' disabled' : ''} />`,
  imports: ['import { Button } from "./components"'],
  id: 'demo-button',
  metadata: { nestable: true, props: { label } },
};
