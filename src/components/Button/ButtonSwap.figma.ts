// url=FIGMA_BUTTON_SWAP_URL
// source=src/components/Button/Button.tsx
// component=Button
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const showIcon = instance.getBoolean('Show Icon')
const icon = showIcon ? instance.getInstanceSwap('Icon') : undefined
const iconCode =
  icon?.type === 'INSTANCE' ? icon.executeTemplate().example : undefined

export default {
  example: figma.code`<Button label={${JSON.stringify(label)}}${
    iconCode ? figma.code` icon={${iconCode}}` : ''
  } />`,
  imports: ['import { Button } from "./components"'],
  id: 'demo-button-swap',
  metadata: { nestable: true },
}
