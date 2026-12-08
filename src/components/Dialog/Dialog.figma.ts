// url=FIGMA_DIALOG_URL
// source=src/components/Dialog/Dialog.tsx
// component=Dialog
// The outer SDS design node delegates to its Dialog Body reference template.
import figma from 'figma'

const body = figma.selectedInstance.findInstance('Dialog Body')
const bodyCode =
  body.type === 'INSTANCE' ? body.executeTemplate().example : undefined

export default {
  id: 'demo-dialog',
  imports: [],
  example: figma.code`${bodyCode}`,
  metadata: { nestable: true },
}
