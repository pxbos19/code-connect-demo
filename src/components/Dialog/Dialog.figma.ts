// url=https://www.figma.com/design/JUw11jdWsS2ucmGDwhemqo/2026-12-8-ljx设计系统?node-id=9-588
// source=src/components/Dialog/Dialog.tsx
// component=Dialog
// 此节点内部是 SDS 库实例，和本地 9:488 不是同一个 Body，直接读取其属性。
// 展开 Slot 中已关联的组件；标题、正文和默认按钮组分别映射到对应参数。
import figma from 'figma'

const instance = figma.selectedInstance.findInstance('Dialog Body', {
  traverseInstances: true,
  path: ['Dialog'],
})
let example = figma.code``

if (instance.type === 'INSTANCE') {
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

  example = figma.code`<Dialog open type="${type}" heading={${JSON.stringify(
    heading
  )}} body={${JSON.stringify(body)}} dismissible={${dismissible}} onClose={() => {}}${
    actions.length ? figma.code` actions={<>${actions}</>}` : ''
  }${
    children.length ? figma.code`>
  ${children}
</Dialog>` : ' />'
  }`
}

export default {
  id: 'demo-dialog',
  imports: ['import { Dialog } from "./components"'],
  example,
  metadata: { nestable: true },
}
