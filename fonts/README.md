# fonts/

这个目录里的字体**不属于本项目的 MIT 许可**——版权归 Anthropic 所有，仅供个人安装使用。
它们只是放在这里方便使用者自行下载，不构成任何再授权；请勿再分发或商用。

## 文件对照

| 文件 | 字体族名 | 用途 | 可变轴 |
|---|---|---|---|
| `AnthropicInterfaceBeta26-303-Regular.ttf` | `Anthropic Interface Beta 26-303` | 界面无衬线（插件首选） | `wght 300–700`、`GRAD 0–200`、`opsz 12–16` |
| `AnthropicSansVariableText-Regular.ttf` | `Anthropic Sans Variable Text` | 界面无衬线备用 | `wght 300–800`、`opsz 16–48` |
| `AnthropicSansVariableText-Italic.ttf` | 同上（Italic） | 斜体 | 同上 |
| `AnthropicSerifVariableText-Regular.ttf` | `Anthropic Serif Variable Text` | 模型对话正文（衬线） | `wght 300–700`、`opsz 16–48` |
| `AnthropicSerifVariableText-Italic.ttf` | 同上（Italic） | 斜体 | 同上 |
| `AnthropicMonoWeb-Regular.ttf` | `Anthropic Mono Web` | 代码 / 代码块 | `wght 300–800` |
| `AnthropicMonoWeb-Italic.ttf` | 同上（Italic） | 斜体 | 同上 |

另有三个老版本静态面（`AnthropicSansWebText.ttf`、`AnthropicSerifWebText.ttf`、
`AnthropicMonoVariable.ttf`），仅作为兼容回退保留：它们没有真实中间字重和斜体。

## 安装

Windows：全选 `.ttf` → 右键 → 安装（或逐个双击安装）。
macOS：拖进「字体册」。

安装后刷新 / 重启 DSH Web 生效。这些字体来自 claude.ai 自身的 `@font-face` 资源
（woff2，已转成 TTF，`fvar` 变量轴完整保留）。**它们不含任何中文字形**，
中文由 `Noto Sans SC` / `Noto Serif SC` 承担，无需为本插件另装中文衬线字体。

## 注意

`Source Han Serif SC` 请不要只装 Heavy 一面：claude.ai 的衬线栈会命中它，
中文正文会整段变成粗宋。要么装完整的官方家族，要么只保留 `Noto Serif SC`。
