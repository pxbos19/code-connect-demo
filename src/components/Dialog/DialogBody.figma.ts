// url=https://www.figma.com/design/JUw11jdWsS2ucmGDwhemqo/2026-12-8-ljx设计系统?node-id=9-488
// source=src/components/Dialog/Dialog.tsx
// component=Dialog
// 展开 Slot 中已关联的组件；标题、正文和默认按钮组分别映射到对应参数。
import figma from 'figma'

const instance = figma.selectedInstance
const type = instance.getEnum('Type', { Card: 'card', Sheet: 'sheet' })
const heading = instance.getString('Heading')
const body = instance.getString('Body')
const dismissible = instance.getBoolean('Dismissible')
const slot = instance.getSlot(type === 'sheet' ? 'Slot 2' : 'Slot')
const connected = slot?.connectedInstances ?? []
const children = connected.map((child) => child.executeTemplate().example)
const group = instance.findInstance('Button Group')
const actions =
  group.type === 'INSTANCE' && !connected.some((child) => child.id === group.id)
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
  )}} body={${JSON.stringify(body)}} dismissible={${dismissible}} onClose={() => {}}${
    actions.length ? figma.code` actions={<>${actions}</>}` : ''
  }${
    children.length ? figma.code`>
  ${children}
</Dialog>` : ' />'
  }`,
  metadata: { nestable: true },
}
