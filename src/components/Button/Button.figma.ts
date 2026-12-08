// url=FIGMA_BUTTON_URL
// source=src/components/Button/Button.tsx
// component=Button
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const variant = instance.getEnum('Variant', {
  Primary: 'primary',
  Secondary: 'secondary',
  Danger: 'danger',
  Ghost: 'ghost',
})
const size = instance.getEnum('Size', {
  Small: 'sm',
  Medium: 'md',
  Large: 'lg',
})
const disabled = instance.getBoolean('Disabled')
const loading = instance.getBoolean('Loading')

export default {
  example: figma.code`<Button label={${JSON.stringify(
    label
  )}} variant="${variant}" size="${size}" ${disabled ? 'disabled' : ''} ${
    loading ? 'loading' : ''
  } />`,
  imports: ['import { Button } from "./components"'],
  id: 'demo-button',
  metadata: { nestable: true, props: { label } },
}
