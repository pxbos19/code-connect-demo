import { useState } from 'react'
import {
  Button,
  Dialog,
  IconArrowRight,
  IconCheck,
  IconInfo,
  IconPlus,
  IconSearch,
  IconStar,
  IconX,
  Input,
  Switch,
  Tag,
} from '../components'
import type { ButtonProps } from '../components/Button'
import type { IconSize } from '../components/Icon'
import type { TagProps } from '../components/Tag'

const icons = {
  IconSearch,
  IconCheck,
  IconStar,
  IconPlus,
  IconArrowRight,
  IconX,
  IconInfo,
}

export function DemoPreview({ example }: { example: string }) {
  const [label, setLabel] = useState('邀请成员')
  const [variant, setVariant] =
    useState<NonNullable<ButtonProps['variant']>>('primary')
  const [size, setSize] = useState<NonNullable<ButtonProps['size']>>('md')
  const [disabled, setDisabled] = useState(false)
  const [loading, setLoading] = useState(false)
  const [checked, setChecked] = useState(true)
  const [showIcon, setShowIcon] = useState(true)
  const [swap, setSwap] = useState('search')
  const [open, setOpen] = useState(false)
  const [dialogType, setDialogType] = useState<'card' | 'sheet'>('card')
  const [iconSize, setIconSize] = useState<IconSize>('24')
  const [value, setValue] = useState('')
  const [actionCount, setActionCount] = useState(0)
  const [tagLabel, setTagLabel] = useState('标签文字')
  const [tagType, setTagType] = useState<NonNullable<TagProps['type']>>('light')
  const [tagColor, setTagColor] =
    useState<NonNullable<TagProps['color']>>('primary')

  switch (example) {
    case 'Button':
      return (
        <>
          <div className="preview-stage">
            <Button
              label={label}
              variant={variant}
              size={size}
              disabled={disabled}
              loading={loading}
              onClick={() => setActionCount((count) => count + 1)}
            />
            <span className="preview-note" aria-live="polite">
              已点击 {actionCount} 次
            </span>
          </div>
          <div className="preview-controls">
            <label>
              文案
              <input
                value={label}
                onChange={(event) => setLabel(event.target.value)}
              />
            </label>
            <label>
              样式
              <select
                value={variant}
                onChange={(event) =>
                  setVariant(event.target.value as typeof variant)
                }
              >
                {['primary', 'secondary', 'danger', 'ghost'].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              尺寸
              <select
                value={size}
                onChange={(event) => setSize(event.target.value as typeof size)}
              >
                {['sm', 'md', 'lg'].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <Switch
              label="Disabled"
              checked={disabled}
              onChange={setDisabled}
            />
            <Switch label="Loading" checked={loading} onChange={setLoading} />
          </div>
        </>
      )
    case 'ButtonSwap':
      return (
        <>
          <div className="preview-stage">
            <Button
              label="邀请成员"
              icon={
                showIcon ? (
                  swap === 'search' ? (
                    <IconSearch />
                  ) : (
                    <IconStar />
                  )
                ) : undefined
              }
            />
          </div>
          <div className="preview-controls">
            <Switch
              label="Show Icon"
              checked={showIcon}
              onChange={setShowIcon}
            />
            <label>
              替换前缀实例
              <select
                value={swap}
                onChange={(event) => setSwap(event.target.value)}
              >
                <option value="search">IconSearch</option>
                <option value="star">IconStar</option>
              </select>
            </label>
          </div>
        </>
      )
    case 'Input':
      return (
        <>
          <div className="preview-stage">
            <Input
              label="项目名称"
              placeholder="输入一个名称"
              hint={`${value.length}/40 个字符`}
              maxLength={40}
              value={value}
              onChange={setValue}
              disabled={disabled}
            />
          </div>
          <div className="preview-controls">
            <Switch
              label="Disabled"
              checked={disabled}
              onChange={setDisabled}
            />
          </div>
        </>
      )
    case 'Switch':
      return (
        <>
          <div className="preview-stage">
            <Switch
              label="接收项目通知"
              checked={checked}
              onChange={setChecked}
              disabled={disabled}
            />
            <span className="preview-note" aria-live="polite">
              checked = {String(checked)}
            </span>
          </div>
          <div className="preview-controls">
            <Switch
              label="Disabled"
              checked={disabled}
              onChange={setDisabled}
            />
          </div>
        </>
      )
    case 'Tag':
      return (
        <>
          <div className="preview-stage">
            <Tag label={tagLabel} type={tagType} color={tagColor} />
          </div>
          <div className="preview-controls">
            <label>
              label
              <input
                value={tagLabel}
                onChange={(event) => setTagLabel(event.target.value)}
              />
            </label>
            <label>
              类型
              <select
                value={tagType}
                onChange={(event) =>
                  setTagType(event.target.value as typeof tagType)
                }
              >
                <option value="light">浅色</option>
                <option value="solid">实色</option>
              </select>
            </label>
            <label>
              颜色
              <select
                value={tagColor}
                onChange={(event) =>
                  setTagColor(event.target.value as typeof tagColor)
                }
              >
                <option value="primary">主色</option>
                <option value="green">绿色</option>
                <option value="red">红色</option>
                <option value="orange">橙色</option>
                <option value="gray">灰色</option>
                <option value="purple">紫色</option>
                <option value="blue">蓝色</option>
                <option value="yellow">黄色</option>
              </select>
            </label>
          </div>
        </>
      )
    case 'Dialog':
    case 'DialogBody':
      return (
        <>
          <div className="preview-stage">
            <Button
              label="打开对话框"
              icon={<IconPlus />}
              onClick={() => setOpen(true)}
            />
            <span className="preview-note">简单 Dialog · Card / Sheet</span>
            <Dialog
              open={open}
              onClose={() => setOpen(false)}
              type={dialogType}
              heading="发布这个项目？"
              body="确认后将保存本次更新内容。"
              actions={
                <>
                  <Button
                    label="确认"
                    onClick={() => {
                      setOpen(false)
                      setActionCount((count) => count + 1)
                    }}
                  />
                  <Button
                    label="取消"
                    variant="secondary"
                    onClick={() => setOpen(false)}
                  />
                </>
              }
            >
              <Input label="发布说明" placeholder="输入本次更新内容" />
            </Dialog>
            <span className="preview-note" aria-live="polite">
              已确认 {actionCount} 次
            </span>
          </div>
          <div className="preview-controls">
            <label>
              Type
              <select
                value={dialogType}
                onChange={(event) =>
                  setDialogType(event.target.value as typeof dialogType)
                }
              >
                <option value="card">Card 居中对话框</option>
                <option value="sheet">Sheet 底部面板</option>
              </select>
            </label>
          </div>
        </>
      )
    case 'Icon':
    case 'BatchIcons':
      return (
        <>
          <div className="preview-stage">
            <div className="icon-grid icon-preview">
              {Object.entries(icons).map(([name, Component]) => (
                <figure key={name}>
                  <Component size={iconSize} />
                  <figcaption>{name}</figcaption>
                </figure>
              ))}
            </div>
            <span className="preview-note">
              SDS 原始 SVG · size="{iconSize}" · 默认 size="16"
            </span>
          </div>
          <div className="preview-controls">
            <label>
              图标尺寸
              <select
                value={iconSize}
                onChange={(event) =>
                  setIconSize(event.target.value as IconSize)
                }
              >
                {['14', '16', '20', '24', '32', '40', '48'].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
        </>
      )
    default:
      return null
  }
}
