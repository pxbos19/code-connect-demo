# 当前保留的组件与练习

项目保留 Button、Dialog、Input、Tag、Switch、Icon 六类组件。范围按当前入门练习收敛，不再宣称覆盖所有 Code Connect API。

模板与组件放在同一个目录中，例如 `src/components/Button/Button.figma.ts`；Icon 的批量模板与 JSON 清单也放在对应组件目录。Tag 使用单文件模板。

| 类别 | 当前参考模板 | 练习内容 |
| --- | --- | --- |
| Button | Button、ButtonSwap | 文本、枚举、布尔、嵌套图标实例替换 |
| Dialog | Dialog、DialogBody | 自写 Dialog，属性参考 SDS：Card / Sheet、标题、正文与按钮 |
| Input | Input | 保留原属性、数字转换练习 |
| Tag | Tag | 类型（浅色 / 实色）、八种颜色、小写 label |
| Switch | Switch | 布尔状态、受控回调示例 |
| Icon | Icon、BatchIcons | SDS 独立 SVG 图标、批量模板与可选尺寸映射 |

## SDS 实现来源

代码参考本地 `../sds`，对应官方仓库 https://github.com/figma/sds，版本为 `05525f75192a3aa5d5690c5e41277ebd19d2efe1`。许可与适配说明见 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)。

- Dialog 用普通 React 和原生 `<dialog>` 实现，只提供基本显示与关闭、Card / Sheet、标题、正文及内容和按钮区域。
- Dialog 模板参考 SDS 的外层 Dialog 与内层 Dialog Body；设计稿的嵌套结构最终生成单个 React Dialog，使用 `findInstance` / `executeTemplate` API。
- Dialog Body 的属性是 `Type`（Card / Sheet）、`Heading`（文本）、`Body`（文本）；`Button Group` 是嵌套实例。
- Icon 基础组件与七个图标的 SVG 来自 SDS：Search、Check、Star、Plus、ArrowRight、X、Info。
- Icon 的代码尺寸为 `14 / 16 / 20 / 24 / 32 / 40 / 48`，默认 `16`。所选 SDS 源节点没有尺寸变体时，模板输出默认尺寸，不要求设计端新增 Size。

## 当前接入状态

所有模板中的 `FIGMA_..._URL` 都是占位标记，没有绑定真实 Figma 组件，也没有发布。入门配置 `figma.config.json` 仍只读取 Button。

后续给出真实设计组件链接后，通过 MCP 和 `figma-code-connect` Skill 读取实际属性，再生成或调整模板。尤其是四个自有组件，现有模板属性仅作练习，不要求设计稿照着补齐。

图标提供单个 Search 示例和批量示例，真实接入时选择合适的一个，避免同一个节点重复映射。

## 验证

```powershell
npm.cmd run build
npm.cmd run lint
npm.cmd test
```

测试覆盖官方包解析、生成代码的真实 Props 类型、图标替换、对话框嵌套、缺失或未连接子实例、数字回退和批量图标。真实 Figma 渲染和权限需要后续用官方 CLI 预览验证。
