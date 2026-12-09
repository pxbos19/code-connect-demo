# Code Connect 入门练习

这个项目只保留 Button、Dialog、Input、Tag、Switch、Icon 六类组件。入门先学习 Button。

| 组件 | 实现来源 |
| --- | --- |
| Button、Input、Switch | 保留现有实现 |
| Tag | 按自有设计稿的“类型”“颜色”“label”配置 |
| Dialog | 普通 React + 原生 dialog，属性参考 SDS，支持 Card / Sheet |
| Icon | 移植 SDS 的 Icon 基础组件和 7 个常用 SVG 图标 |

Dialog 只有一个组件：`type`（card / sheet）、`heading`、`body`、`dismissible` 对应 SDS 设计属性；`open` 和 `onClose` 控制显示与关闭。`children` 放 Slot 内已关联的子组件，显示在标题和正文之后；`actions` 放默认按钮组。实现采用 React 和原生 `<dialog>`，不依赖第三方 UI 组件库。SDS 图标与样式变量的来源及 MIT 许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

Button、Dialog、Dialog Body 模板已填写真实 Figma 链接并加入配置。发布由你手动执行；其余组件仍使用 `FIGMA_..._URL` 占位标记。

## 1. 先运行组件页面

在 PowerShell 中执行：

```powershell
cd E:\project-ai-app\figma\code-connect-demo
npm.cmd install
npm.cmd run dev
```

打开终端显示的网址。侧栏可以切换组件，页面下方可以查看 React 用法、模板源码和 Figma 设计准备。

本地组件页面不需要 Figma Token。

组件按目录组织，组件文件、样式、Code Connect 模板和导出入口放在一起：

```text
src/components/
  Button/  Button.tsx · Button.css · Button.figma.ts · ButtonSwap.figma.ts · index.ts
  Dialog/  Dialog.tsx · Dialog.css · Dialog.figma.ts · DialogBody.figma.ts · index.ts
  Input/   Input.tsx · Input.css · Input.figma.ts · index.ts
  Tag/     Tag.tsx · Tag.css · Tag.figma.ts · index.ts
  Switch/  Switch.tsx · Switch.css · Switch.figma.ts · index.ts
  Icon/    Icon.tsx · Icon.css · Icon.figma.ts · icons.figma.batch.* · index.ts · icons/
  index.ts
src/styles/sds-tokens.css   Dialog 与 Icon 共用的 SDS 样式变量
```

## 2. 使用官方 CLI

按[官方入门文档](https://developers.figma.com/docs/code-connect/quickstart-guide/)安装：

```powershell
npm.cmd install --global @figma/code-connect@latest
figma.cmd --version
figma.cmd connect --help
```

本项目当前使用官方 npm 发布的 `2.1.1`。项目开发依赖中也安装了同一个官方包，用于 TypeScript 类型检查和离线模板测试；不再链接相邻的源码项目。

这里使用 `.cmd` 是为了直接调用 Windows 的命令程序。`E:\project-ai-app\figma\code-connect` 源码目录只用来分析原理，运行 demo 不需要构建它。

## 3. 入门只认识三个文件

| 文件 | 用途 |
| --- | --- |
| `src/components/Button/Button.tsx` | 真正运行在网页里的 React 按钮 |
| `src/components/Button/Button.figma.ts` | 描述 Figma 属性如何生成按钮用法代码 |
| `figma.config.json` | 告诉 CLI 读取哪个模板、显示什么语言 |

`figma.config.json` 只读取已填写真实节点链接的 Button 和两个 Dialog 模板：

```json
{
  "codeConnect": {
    "include": [
      "src/components/Button/Button.figma.ts",
      "src/components/Dialog/Dialog.figma.ts",
      "src/components/Dialog/DialogBody.figma.ts"
    ],
    "label": "React",
    "language": "jsx"
  }
}
```

- `include`：CLI 要读取的模板文件。
- `label`：Figma 中显示的代码标签。
- `language`：代码高亮语言，React 示例使用 `jsx`。

这个配置是按照官方文档手写的。现有 `tsconfig.app.json` 中加入了官方模板类型，没有另外增加模板专用的 TypeScript 配置文件。

## 4. 后续接入的学习顺序

接下来先准备 Figma Button 的属性和变体，再学习模板。真实接入时才需要节点链接、Token 和相应的 Figma 权限；以[官方要求](https://developers.figma.com/docs/code-connect/quickstart-guide/)为准。

后续优先通过 Figma MCP + `figma-code-connect` Skill，读取真实设计组件和本地源码，再生成属性映射模板。Button 和 Dialog 已完成本地关联，其余模板仍是使用占位链接的练习材料。[官方 AI 工作流](https://developers.figma.com/docs/code-connect/quickstart-guide/#write-template-files-with-an-ai-coding-agent)

官方 `figma connect create "组件链接"` 也可以生成模板骨架，之后仍需填写组件用法。命令细节见[官方 CLI 文档](https://developers.figma.com/docs/code-connect/cli-reference/)。

完整顺序是：准备设计组件 → 生成或编写模板 → 本地解析 → 使用真实节点预览 → 检查发布 → 正式发布。后续逐步操作，当前不需要执行发布命令。

项目不再提供自定义 `figma:bind` 或 `figma:*` 包装命令，也不需要节点链接 JSON、生成目录或多套 Code Connect 配置。

## 5. 项目检查

```powershell
npm.cmd run build
npm.cmd run lint
npm.cmd test
```

`build` 检查组件和模板的 TypeScript 类型并构建页面。`test` 使用项目中安装的官方包和本地模拟节点，检查模板解析、图标替换、对话框嵌套、批量图标和输出代码。这些离线检查不能替代真实 Figma 的预览和权限验证。

## 进阶材料

- `src/components/`：当前六类组件的参考模板；Button 和 Dialog 已加入 CLI 的读取范围。
- [figma/CAPABILITIES.md](figma/CAPABILITIES.md)：能力与例子对照。
- `figma/catalog.json`：每个练习的设计属性和图层要求，也是预览页面的数据源。

本次对话框关联的两个节点是 `9:488`（本地 Dialog Body）和 `9:588`（本地 Dialog）。外层 Dialog 内部引用了 SDS 库的 Dialog 和 Dialog Body，内部 Body 与本地 `9:488` 是不同节点。因此外层模板使用 `findInstance('Dialog Body', { traverseInstances: true, path: ['Dialog'] })` 直接读取内部属性。

| Figma 属性 | React 属性 |
| --- | --- |
| Type：Card / Sheet | type：card / sheet |
| Heading | heading |
| Body | body |
| Dismissible | dismissible：控制关闭按钮和 Esc |
| Slot：Card 内容区域中的已关联组件 | children |
| Slot 2：Sheet 内容区域中的已关联组件 | children |

模板通过 `getSlot(...).connectedInstances` 读取直接放在 Slot 内、已关联 Code Connect 的组件，再逐个调用 `executeTemplate()` 展开为 JSX。例如放入已关联的本地 Button，就会生成 `<Dialog ...><Button label="按钮" ... /></Dialog>`，并带上 Button 的导入语句。Slot 本身的粉色引用不再插入示例代码。

默认标题和正文通过 `heading / body` 显示，默认 Button Group 的按钮通过 `actions` 保留；如果 Button Group 自己已在 Slot 中关联，则只展开一次。当前 SDS 自带的两个按钮尚未关联，仍显示为组件引用；后来放入的本地蓝色 Button 已有关联，可以展开。这个功能不会自动将普通文字、Frame 或未关联的任意组件转换为 JSX；嵌套内容应由对应子组件的模板继续展开。

`open / onClose` 是代码端显示控制，不要求设计稿增加对应属性；示例中的回调由业务代码补充。

Icon 使用独立组件，例如 `<IconSearch size="24" />`；默认尺寸为 `"16"`。React 代码支持设置尺寸，不代表设计端必须有 Size 变体。图标批量模板仅在真实设计存在尺寸变体时启用相应映射。

Tag 使用一份 `Tag.figma.ts`，设计端 `类型` 为“浅色 / 实色”，`颜色` 为“主色 / 绿色 / 红色 / 橙色 / 灰色 / 紫色 / 蓝色 / 黄色”，文字属性名为小写 `label`。代码端对应 `type`、`color`、`label`，例如 `<Tag type="solid" color="green" label="已完成" />`。颜色值目前为简单演示配色。
