import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sdk = fs.realpathSync(path.join(root, 'node_modules/@figma/code-connect'))
const ts = require('typescript')
const { parseRawFile } = require(path.join(
  sdk,
  'dist/connect/raw_templates.js'
))
const { parseBatchFile } = require(path.join(
  sdk,
  'dist/connect/batch_templates.js'
))
const catalog = JSON.parse(
  fs.readFileSync(path.join(root, 'figma/catalog.json'), 'utf8')
)
const sources = new Map(
  catalog.examples.map((item) => [
    item.id,
    fs.readFileSync(path.join(root, item.file), 'utf8'),
  ])
)
const batches = catalog.examples
  .filter((item) => item.kind === 'batch')
  .map((item) => ({
    id: item.id,
    file: item.file.replace('.ts', '.json'),
    ...JSON.parse(
      fs.readFileSync(
        path.join(root, item.file.replace('.ts', '.json')),
        'utf8'
      )
    ),
  }))
const defaults = {
  Label: '提交 "测试"',
  Variant: 'Primary',
  Size: 'Medium',
  Disabled: false,
  Loading: false,
  Placeholder: '请输入',
  'Max Length': '40',
  Checked: true,
  label: '标签文字',
  类型: '浅色',
  颜色: '主色',
  'Show Icon': true,
  Type: 'Card',
  Heading: '发布这个项目？',
  Body: '这里是 SDS 对话框正文。',
}

// Local fixtures exercise public template calls; they do not simulate Figma rendering.
class Instance {
  constructor(template, name = template, props = {}, children = [], swap) {
    Object.assign(this, {
      type: 'INSTANCE',
      template,
      name,
      props: { ...defaults, ...props },
      children,
      swap,
    })
  }
  getString(name) {
    assert.ok(name in this.props, `missing property: ${name}`)
    return String(this.props[name])
  }
  getBoolean(name) {
    return this.props[name] === true
  }
  getEnum(name, mapping) {
    return mapping[this.getString(name)]
  }
  getPropertyValue(name) {
    return this.props[name]
  }
  getInstanceSwap() {
    return this.swap
  }
  findLayers(predicate) {
    const found = []
    const visit = (children) => {
      for (const node of children) {
        if (predicate(node)) found.push(node)
        if (node.children && node.type !== 'INSTANCE') visit(node.children)
      }
    }
    visit(this.children)
    return found
  }
  findInstance(name) {
    return (
      this.findLayers(
        (node) => node.type === 'INSTANCE' && node.name === name
      )[0] ?? { type: 'ERROR' }
    )
  }
  findText(name) {
    return (
      this.findLayers(
        (node) => node.type === 'TEXT' && node.name === name
      )[0] ?? { type: 'ERROR' }
    )
  }
  executeTemplate() {
    return sources.has(this.template)
      ? execute(this.template, this)
      : { example: [{ type: 'INSTANCE' }], id: null }
  }
}

function tag(strings, ...values) {
  const sections = []
  const append = (value) => {
    if (value === undefined || value === null) return
    if (Array.isArray(value)) value.forEach(append)
    else if (value.sections) value.sections.forEach(append)
    else if (typeof value === 'object' && value.type) sections.push(value)
    else sections.push({ type: 'CODE', code: String(value) })
  }
  strings.forEach((part, index) => {
    append(part)
    append(values[index])
  })
  return { sections }
}

function execute(key, instance = new Instance(key), batch) {
  const figma = { selectedInstance: instance, batch, code: tag }
  const compiled = ts.transpileModule(sources.get(key), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText
  const module = { exports: {} }
  new Function('require', 'exports', 'module', compiled)(
    (name) => {
      assert.equal(name, 'figma')
      return figma
    },
    module.exports,
    module
  )
  const result = module.exports.default
  const example = result.example.sections.map((section) => ({ ...section }))
  if (example[0]) example[0].nestedImports = result.imports ?? []
  return { ...result, example }
}

function flatten(sections) {
  const imports = new Set()
  const visit = (items) =>
    items
      .map((item) => {
        for (const statement of item.nestedImports ?? []) imports.add(statement)
        if (item.type === 'CODE') return item.code
        if (item.type === 'INSTANCE') return '<span data-unconnected="true" />'
        throw new Error(`Unexpected section ${item.type}`)
      })
      .join('')
  return { code: visit(sections), imports: [...imports] }
}

function buttonFixture(label, props = {}, layerName = '按钮名称') {
  const instance = new Instance('Button', 'Button', {}, [
    { type: 'TEXT', name: layerName, textContent: label },
  ])
  // Only properties exposed by the real Figma component set are available.
  instance.props = { State: 'Normal', Size: '32px', variant: 'primary', ...props }
  return instance
}

function fixture(key, type = 'Card') {
  const group = new Instance(null, 'Button Group', {}, [
    buttonFixture('确认'),
    buttonFixture('取消'),
  ])
  const body = new Instance('DialogBody', 'Dialog Body', { Type: type }, [
    group,
  ])
  if (key === 'Dialog') return new Instance(key, key, {}, [body])
  if (key === 'DialogBody') return body
  if (key === 'Button') return buttonFixture('提交 "测试"')
  if (key === 'ButtonSwap')
    return new Instance(key, key, {}, [], new Instance('Icon'))
  return new Instance(key)
}

test('官方 CLI 解析当前单文件与 SDS Icon 批量模板', async () => {
  for (const example of catalog.examples.filter(
    (item) => item.kind !== 'batch'
  )) {
    const doc = await parseRawFile(
      path.join(root, example.file),
      'React',
      { label: 'React', language: 'jsx' },
      root
    )
    assert.equal(doc.templateData.isParserless, true)
    if (example.id === 'Button') {
      const url = new URL(doc.figmaNode)
      assert.equal(url.hostname, 'www.figma.com')
      assert.equal(url.pathname.split('/')[2], 'JUw11jdWsS2ucmGDwhemqo')
      assert.equal(url.searchParams.get('node-id'), '1-30')
    } else {
      assert.ok(doc.figmaNode.startsWith('FIGMA_'))
    }
  }
  for (const batch of batches) {
    const docs = await parseBatchFile(
      path.join(root, batch.file),
      'React',
      undefined,
      root
    )
    assert.equal(docs.length, batch.components.length)
  }
})

test('嵌套与批量模板输出通过实际 React 组件 Props 类型检查', () => {
  const samples = catalog.examples
    .filter((item) => item.kind !== 'batch')
    .map((item) => ({
      name: item.id,
      result: execute(item.id, fixture(item.id)),
    }))
  samples.push({
    name: 'DialogSheet',
    result: execute('Dialog', fixture('Dialog', 'Sheet')),
  })
  for (const batch of batches)
    for (const entry of batch.components) {
      samples.push({
        name: `${batch.id}-${entry.id ?? entry.component}`,
        result: execute(batch.id, new Instance(batch.id), entry),
      })
    }
  const outputDir = path.join(root, 'node_modules/.cache/template-tests')
  fs.mkdirSync(outputDir, { recursive: true })
  const files = samples.map(({ name, result }) => {
    const rendered = flatten(result.example)
    assert.doesNotMatch(rendered.code, /\[object Object\]|="undefined"/)
    const imports = rendered.imports.map((value) =>
      value.replace(
        '"./components"',
        JSON.stringify(
          path.join(root, 'src/components/index').replaceAll('\\', '/')
        )
      )
    )
    const file = path.join(outputDir, `${name}.tsx`)
    fs.writeFileSync(file, `${imports.join('\n')}\n${rendered.code}\n`)
    return file
  })
  const config = ts.readConfigFile(
    path.join(root, 'tsconfig.app.json'),
    ts.sys.readFile
  )
  const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root)
  const program = ts.createProgram(files, {
    ...parsed.options,
    strict: true,
    noUnusedLocals: false,
    noUnusedParameters: false,
  })
  const errors = ts
    .getPreEmitDiagnostics(program)
    .filter((item) => item.category === ts.DiagnosticCategory.Error)
  assert.equal(
    errors.length,
    0,
    ts.formatDiagnosticsWithColorAndContext(errors, {
      getCanonicalFileName: (value) => value,
      getCurrentDirectory: () => root,
      getNewLine: () => '\n',
    })
  )
})

test('Button 映射真实设计稿的全部变体，并兼容两种文字图层名', () => {
  const label = '提交 "审核"\n继续'
  for (const variant of ['primary', 'danger']) {
    for (const [Size, size] of [['28px', 'sm'], ['32px', 'md'], ['40px', 'lg']]) {
      for (const State of ['Normal', 'Hover', 'Press', 'Focus', 'Disable']) {
        const layerName = State === 'Focus' && Size === '32px' && variant === 'primary'
          ? '按钮'
          : '按钮名称'
        const instance = buttonFixture(label, { State, Size, variant }, layerName)
        const result = execute('Button', instance)
        const code = flatten(result.example).code
        assert.ok(code.includes('label={' + JSON.stringify(label) + '}'))
        assert.ok(code.includes('variant="' + variant + '"'))
        assert.ok(code.includes('size="' + size + '"'))
        assert.equal(/\bdisabled\b/.test(code), State === 'Disable')
        assert.doesNotMatch(code, /loading|undefined|\[object Object\]/)
        assert.equal(result.metadata.props.label, label)
      }
    }
  }
  const instance = buttonFixture('')
  instance.children = []
  assert.match(flatten(execute('Button', instance).example).code, /label=\{""\}/)
})

test('按钮动态使用 SDS 子图标模板，隐藏时省略 icon 属性', () => {
  const instance = fixture('ButtonSwap')
  const rendered = flatten(execute('ButtonSwap', instance).example)
  assert.match(rendered.code, /icon=\{<IconSearch/)
  assert.ok(rendered.imports.some((value) => value.includes('IconSearch')))
  instance.swap = new Instance('Tag')
  assert.match(flatten(execute('ButtonSwap', instance).example).code, /<Tag/)
  instance.props['Show Icon'] = false
  assert.doesNotMatch(
    flatten(execute('ButtonSwap', instance).example).code,
    /icon=/
  )
})

test('对话框按 SDS 属性生成 Card / Sheet、正文与按钮', () => {
  for (const [type, codeType] of [
    ['Card', 'card'],
    ['Sheet', 'sheet'],
  ]) {
    const rendered = flatten(execute('Dialog', fixture('Dialog', type)).example)
    assert.match(rendered.code, /<Dialog open/)
    assert.ok(rendered.code.includes(`type="${codeType}"`))
    assert.match(rendered.code, /heading=/)
    assert.match(rendered.code, /body=/)
    assert.match(rendered.code, /SDS 对话框正文/)
    assert.match(rendered.code, /label=\{"确认"\}/)
    assert.match(rendered.code, /label=\{"取消"\}/)
  }
  assert.doesNotThrow(() => execute('Dialog', new Instance('Dialog')))
  assert.doesNotThrow(() => execute('DialogBody', new Instance('DialogBody')))
  const instance = fixture('DialogBody')
  instance.children[0].children.push(new Instance(null, 'Unconnected'))
  assert.match(
    flatten(execute('DialogBody', instance).example).code,
    /data-unconnected/
  )
})

test('Input 数字转换保留回退值', () => {
  const instance = new Instance('Input', 'Input', { 'Max Length': 'invalid' })
  assert.match(
    flatten(execute('Input', instance).example).code,
    /maxLength=\{40\}/
  )
})

test('Tag 覆盖浅色 / 实色与八种颜色，并读取小写 label', () => {
  const colors = {
    主色: 'primary',
    绿色: 'green',
    红色: 'red',
    橙色: 'orange',
    灰色: 'gray',
    紫色: 'purple',
    蓝色: 'blue',
    黄色: 'yellow',
  }
  for (const [类型, type] of [
    ['浅色', 'light'],
    ['实色', 'solid'],
  ]) {
    for (const [颜色, color] of Object.entries(colors)) {
      const label = '审核 "通过"'
      const result = execute(
        'Tag',
        new Instance('Tag', 'Tag', {
          类型,
          颜色,
          label,
          Label: '旧属性不应使用',
        })
      )
      const code = flatten(result.example).code
      assert.ok(code.includes(`type="${type}"`))
      assert.ok(code.includes(`color="${color}"`))
      assert.ok(code.includes(`label={${JSON.stringify(label)}}`))
      assert.doesNotMatch(code, /tone=|subtle|旧属性不应使用/)
    }
  }
})

test('SDS 图标使用独立组件名和默认尺寸，仅在声明尺寸变体时读取 Size', () => {
  const batch = batches.find((item) => item.id === 'BatchIcons')
  for (const entry of batch.components) {
    const result = execute('BatchIcons', new Instance('BatchIcons'), entry)
    assert.equal(result.id, entry.component)
    assert.match(
      flatten(result.example).code,
      new RegExp(`<${entry.component}`)
    )
    assert.doesNotMatch(flatten(result.example).code, /size=/)
    assert.ok(result.imports[0].includes(entry.component))
  }
  const entry = { ...batch.components[0], hasSizeVariants: true }
  for (const Size of ['20', '24', '32', '40', '48']) {
    const result = execute(
      'BatchIcons',
      new Instance('BatchIcons', 'Icon', { Size }),
      entry
    )
    assert.ok(flatten(result.example).code.includes(`size="${Size}"`))
  }
})
