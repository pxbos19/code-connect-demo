// url=FIGMA_SWITCH_URL
// source=src/components/Switch/Switch.tsx
// component=Switch
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const checked = instance.getBoolean('Checked')
const disabled = instance.getBoolean('Disabled')

export default {
  example: figma.code`<Switch label={${JSON.stringify(
    label
  )}} checked={${checked}} ${
    disabled ? 'disabled' : ''
  } onChange={(checked) => console.log(checked)} />`,
  imports: ['import { Switch } from "./components"'],
  id: 'demo-switch',
  metadata: { nestable: true },
}
