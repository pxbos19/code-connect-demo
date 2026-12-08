export const usages: Record<string, string> = {
  Button: '<Button label="邀请成员" variant="primary" size="md" />',
  ButtonSwap: '<Button label="邀请成员" icon={<IconSearch />} />',
  Input: '<Input label="项目名称" placeholder="输入一个名称" maxLength={40} />',
  Switch:
    '<Switch label="接收项目通知" checked={checked} onChange={setChecked} />',
  Tag: '<Tag type="light" color="primary" label="标签文字" />\n<Tag type="solid" color="green" label="已完成" />',
  Dialog: `<Dialog
  open={open}
  onClose={() => setOpen(false)}
  type="card"
  heading="发布这个项目？"
  body="确认后将保存本次更新内容。"
  actions={<Button label="确认" onClick={() => setOpen(false)} />}
>
  <Input label="发布说明" />
</Dialog>`,
  DialogBody:
    '<Dialog open type="sheet" heading="标题" body="正文内容" onClose={() => setOpen(false)} />',
  Icon: 'import { IconSearch, IconCheck, IconX } from "./components"\n\n<IconSearch />\n<IconCheck size="24" />\n<IconX size="32" />',
  BatchIcons:
    '<IconSearch size="20" />\n<IconStar size="24" />\n<IconPlus size="32" />',
}
