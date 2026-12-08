// url=FIGMA_DIALOG_BODY_URL
// source=src/components/Dialog/Dialog.tsx
// component=Dialog
// SDS Dialog Body properties and nesting; Button retains this demo's API.
import figma from 'figma'

const instance = figma.selectedInstance
const type = instance.getEnum('Type', { Card: 'card', Sheet: 'sheet' })
const heading = instance.getString('Heading')
const body = instance.getString('Body')
const group = instance.findInstance('Button Group')
const buttons =
  group.type === 'INSTANCE'
    ? group
        .findLayers((node) => node.type === 'INSTANCE')
        .map((node) =>
          node.type === 'INSTANCE' ? node.executeTemplate().example : undefined
        )
    : []

export default {
  id: 'demo-dialog-body',
  imports: ['import { Dialog } from "./components"'],
  example: figma.code`<Dialog open type="${type}" heading={${JSON.stringify(
    heading
  )}} body={${JSON.stringify(body)}} onClose={() => {}}${
    buttons.length ? figma.code` actions={<>${buttons}</>}` : ''
  } />`,
  metadata: { nestable: true },
}
