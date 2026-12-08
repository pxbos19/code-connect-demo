import { useState } from 'react'
import catalog from '../figma/catalog.json'
import { IconSearch, IconArrowRight, IconCheck } from './components/Icon'
import { DemoPreview } from './demo/Preview'
import { usages } from './demo/usage'
import './App.css'

const templates = import.meta.glob<string>('./components/**/*.figma.*', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const tabs = [
  { id: 'usage', title: 'React 用法' },
  { id: 'template', title: 'Code Connect 模板' },
  { id: 'design', title: 'Figma 设计准备' },
] as const

function App() {
  const [selected, setSelected] = useState('Button')
  const [exampleId, setExampleId] = useState('Button')
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('usage')
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)
  const component = catalog.components.find((item) => item.name === selected)!
  const examples = catalog.examples.filter(
    (item) => item.component === selected
  )
  const example = examples.find((item) => item.id === exampleId) ?? examples[0]
  const source = templates[example.file.replace(/^src\//, './')] ?? ''
  const batchFile = example.file.replace(/\.ts$/, '.json')
  const batchSource = templates[batchFile.replace(/^src\//, './')] ?? ''
  const visibleComponents = catalog.components.filter((item) =>
    `${item.name} ${item.title} ${item.description} ${catalog.examples
      .filter((entry) => entry.component === item.name)
      .flatMap((entry) => entry.apis)
      .join(' ')}`
      .toLowerCase()
      .includes(query.toLowerCase())
  )

  function selectComponent(name: string) {
    setSelected(name)
    setExampleId(catalog.examples.find((item) => item.component === name)!.id)
    setCopied(false)
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(
        tab === 'template' ? source : usages[example.id]
      )
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#main">
          <span className="brand-symbol">↗</span>
          <span>
            Code Connect<small>组件练习场</small>
          </span>
        </a>
        <label className="search-field">
          <IconSearch size="16" />
          <input
            aria-label="搜索组件或 API"
            placeholder="搜索组件或 API"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <p className="nav-label">
          通用组件 <span>{catalog.components.length}</span>
        </p>
        <nav aria-label="组件列表">
          {visibleComponents.map((item, index) => (
            <button
              key={item.name}
              type="button"
              className={`nav-item ${
                selected === item.name ? 'is-active' : ''
              }`}
              onClick={() => selectComponent(item.name)}
              aria-current={selected === item.name ? 'page' : undefined}
            >
              <span className="nav-index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>
                {item.title}
                <small>{item.name}</small>
              </span>
              <IconArrowRight size="14" />
            </button>
          ))}
          {visibleComponents.length === 0 && (
            <p className="empty-search">没有匹配的组件</p>
          )}
        </nav>
        <div className="sidebar-bottom">
          <span className="status-dot" />
          React 本地预览<p>先看组件，再逐步学习映射。</p>
          <a
            href="https://developers.figma.com/docs/code-connect/template-api/"
            target="_blank"
            rel="noreferrer"
          >
            官方模板 API ↗
          </a>
        </div>
      </aside>
      <main id="main" className="workspace">
        <header className="workspace-header">
          <span>PLAYGROUND / COMPONENTS</span>
          <span className="outline-pill">
            <span className="status-dot" />
            模板示例已就绪
          </span>
        </header>
        <div className="page-heading">
          <div>
            <p className="eyebrow">从一个按钮，到完整的映射练习</p>
            <h1>
              少量组件，覆盖关键能力<span>.</span>
            </h1>
            <p>保留 6 类简单组件；Dialog 属性参考 SDS，Icon 使用 SDS 图标。</p>
          </div>
          <div className="metrics">
            <span>
              <strong>7</strong>组件
            </span>
            <span>
              <strong>{catalog.features.length}</strong>能力分类
            </span>
            <span>
              <strong>{catalog.examples.length}</strong>模板练习
            </span>
          </div>
        </div>
        <section className="component-panel" aria-labelledby="component-title">
          <div className="component-heading">
            <div>
              <span className="eyebrow">{component.name.toUpperCase()}</span>
              <h2 id="component-title">
                {component.title}
                <small>{component.name}</small>
              </h2>
              <p>{component.description}</p>
            </div>
            <span className="soft-pill">{examples.length} 个场景</span>
          </div>
          {examples.length > 1 && (
            <div className="scenario-tabs" aria-label="练习场景">
              {examples.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={example.id === item.id ? 'is-selected' : ''}
                  aria-pressed={example.id === item.id}
                  onClick={() => {
                    setExampleId(item.id)
                    setCopied(false)
                  }}
                >
                  {item.title}
                </button>
              ))}
            </div>
          )}
          <div className="example-intro">
            <strong>{example.title}</strong>
            <p>{example.description}</p>
          </div>
          <DemoPreview key={example.id} example={example.id} />
          <div className="api-strip">
            {example.apis.map((api) => (
              <code key={api}>{api}</code>
            ))}
          </div>
        </section>
        <section className="code-panel" aria-label="用法和模板">
          <div className="code-toolbar">
            <div role="tablist" aria-label="代码与设计说明">
              {tabs.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  role="tab"
                  aria-selected={tab === item.id}
                  aria-controls={`panel-${item.id}`}
                  id={`tab-${item.id}`}
                  className={tab === item.id ? 'is-selected' : ''}
                  onClick={() => {
                    setTab(item.id)
                    setCopied(false)
                  }}
                >
                  {item.title}
                </button>
              ))}
            </div>
            {tab !== 'design' && (
              <button type="button" className="copy-button" onClick={copyCode}>
                {copied ? '已复制' : '复制代码'}
              </button>
            )}
          </div>
          <div
            role="tabpanel"
            id={`panel-${tab}`}
            aria-labelledby={`tab-${tab}`}
          >
            {tab === 'usage' && (
              <>
                <p className="code-caption">
                  src/components/{component.name}/{component.name}.tsx ·
                  实际组件的使用方式
                </p>
                <pre className="code-block">
                  <code>{usages[example.id]}</code>
                </pre>
              </>
            )}
            {tab === 'template' && (
              <>
                <p className="code-caption">
                  {example.file} · URL 是待替换标记，尚未连接真实设计
                </p>
                <pre className="code-block">
                  <code>{source}</code>
                </pre>
                {example.kind === 'batch' && (
                  <>
                    <p className="code-caption">{batchFile}</p>
                    <pre className="code-block">
                      <code>{batchSource}</code>
                    </pre>
                  </>
                )}
              </>
            )}
            {tab === 'design' && (
              <div className="design-guide">
                <div>
                  <h3>组件属性</h3>
                  {example.properties.length ? (
                    <ul>
                      {example.properties.map((property) => (
                        <li key={property}>{property}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>本例从子实例或文字图层读取，不要求额外的组件属性。</p>
                  )}
                </div>
                <div>
                  <h3>图层 / 插槽结构</h3>
                  {example.layers.length ? (
                    <ul>
                      {example.layers.map((layer) => (
                        <li key={layer}>{layer}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>直接使用顶层组件或组件集即可。</p>
                  )}
                  {example.requires.length > 0 && (
                    <p className="dependency-note">
                      先连接这些子模板：{example.requires.join('、')}
                    </p>
                  )}
                </div>
                <p className="binding-note">
                  当前模板均为学习参考。准备好真实组件后，再通过 MCP 和 Skill
                  读取属性、生成对应模板，随后一步一步学习官方 CLI。
                </p>
              </div>
            )}
          </div>
        </section>
        <details className="coverage">
          <summary>
            查看当前练习内容{' '}
            <span>{catalog.features.length} 项分类均有对应例子</span>
          </summary>
          <div>
            {catalog.features.map((feature) => (
              <button
                key={feature.id}
                type="button"
                onClick={() => {
                  const target = catalog.examples.find(
                    (item) => item.id === feature.examples[0]
                  )!
                  setSelected(target.component)
                  setExampleId(target.id)
                  setTab('template')
                  document
                    .getElementById('component-title')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }}
              >
                <IconCheck size="16" />
                <span>{feature.title}</span>
                <small>{feature.examples.join(' / ')}</small>
              </button>
            ))}
          </div>
        </details>
        <footer className="workspace-footer">
          <span>
            当前为 React 演示与模板参考；真实 Figma 预览需节点链接与 Token。
          </span>
          <span>Button · Dialog · Input · Tag · Switch · Icon</span>
        </footer>
      </main>
    </div>
  )
}

export default App
