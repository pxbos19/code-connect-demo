// url=FIGMA_INPUT_URL
// source=src/components/Input/Input.tsx
// component=Input
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const placeholder = instance.getString('Placeholder')
const rawLimit = instance.getPropertyValue('Max Length')
const parsedLimit = Number(rawLimit)
const maxLength =
  Number.isFinite(parsedLimit) && parsedLimit > 0 ? parsedLimit : 40
const disabled = instance.getBoolean('Disabled')

export default {
  example: figma.code`<Input label={${JSON.stringify(
    label
  )}} placeholder={${JSON.stringify(placeholder)}} maxLength={${maxLength}} ${
    disabled ? 'disabled' : ''
  } />`,
  imports: ['import { Input } from "./components"'],
  id: 'demo-input',
  metadata: { nestable: true },
}
