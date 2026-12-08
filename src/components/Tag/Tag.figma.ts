// url=FIGMA_TAG_URL
// source=src/components/Tag/Tag.tsx
// component=Tag
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('label')
const type = instance.getEnum('类型', {
  浅色: 'light',
  实色: 'solid',
})
const color = instance.getEnum('颜色', {
  主色: 'primary',
  绿色: 'green',
  红色: 'red',
  橙色: 'orange',
  灰色: 'gray',
  紫色: 'purple',
  蓝色: 'blue',
  黄色: 'yellow',
})

export default {
  example: figma.code`<Tag type="${type}" color="${color}" label={${JSON.stringify(
    label
  )}} />`,
  imports: ['import { Tag } from "./components"'],
  id: 'demo-tag',
  metadata: { nestable: true },
}
