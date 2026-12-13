# dsh-sidenote（个人 DSH 0.3 兼容 fork）

[English](#english) | 简体中文

DeepSeek Harness 的「侧边聊天 + 划选批注 + 结论回流」插件，让思路可以在旁边分叉、主线继续推进。

**这是个人自用的 fork**：代码来自上游 [g-yixuan/dsh-sidenote](https://github.com/g-yixuan/dsh-sidenote)（MIT），以本机验证可用的 **0.8.3 构建产物**为基线，加上一组 DeepSeek Harness `0.3` 兼容补丁；不是上游官方仓库，也不向上游提交。

## 功能

- **侧边聊天**：在不会打断主线的前提下另开一条对话，继承主线上下文；回答可以「整段回流」到主输入框，或保存为正式会话。
- **划选批注**：选中正文或回复的任意一段，写问题/修改意见，作为上下文气泡随下一条消息发出。
- **上下文引用**：侧聊、批注、回流都在原生聊天界面里完成，不改动主界面的渲染。

## 兼容性

- DeepSeek Harness `^0.3.0-rc.1`（已在 `0.3.0-rc.1` 桌面端实测：侧边可打开、可发送、可回复）。
- `web` 与 `desktop` profile。
- 不兼容 DSH 0.2.x（补丁针对 0.3 的会话保留分面、嵌套服务注入等行为）。

## 安装（本机 profile）

插件已在本机以本地目录方式安装。若要在其他 profile / 机器上安装：

```bash
# 从本仓库安装（需要能访问 github.com；本机直连受限时请改用本地目录）
dsh plugin --profile <profile> add github:Drifter-yh/dsh-sidenote

# 或把仓库 clone/下载到本地后按目录安装
dsh plugin --profile <profile> add file:C:\path\to\dsh-sidenote
```

安装后重启一次 Harness；侧边入口在会话右上角的「侧边」按钮。

## 补丁说明

本仓库相对上游 0.8.3 做了 4 处兼容修改（`lib/client.js` 与对应 `src` 同步修改），详见 [LOCAL-PATCHES.md](LOCAL-PATCHES.md)：

1. 声明 `engines.dsh` / `dsh.compatibility.dsh` 为 `^0.3.0-rc.1`；
2. `uiSession.sessionStatus` 改为按全名读取（0.3 的 `ctx.get(name)` 返回可追踪代理，读嵌套服务会触发注入检查而抛错）；
3. 会话快照未就绪时的 `timeline` 空值防护（侧边面板打开瞬间会崩）；
4. `sessions.retain` 补 `facets: { conversation: true }`（0.3 只有保留该分面的引用才会装配会话历史，否则侧边收到空消息流，表现为"发不了消息"）。

版本号 `0.8.4-dsh0.3`：比上游 0.8.3 新，标识本 fork 的修订。

## 目录

- `lib/`：构建产物（安装入口，已提交，便于直接从仓库安装/运行）。
- `src/`：与构建产物对应的 TypeScript 源码。
- `cordis.patch.yml`：插件包插入的 bundle patch。
- `LOCAL-PATCHES.md`：本地补丁清单。

## 许可与致谢

- 上游项目：[g-yixuan/dsh-sidenote](https://github.com/g-yixuan/dsh-sidenote)，MIT。
- 本仓库保留上游 `LICENSE` 与版权声明；修改同样以 MIT 发布。
- 上游声明的主线支持范围是 DSH 0.2.2 系列；0.3 兼容补丁由本 fork 维护，未经验证的上游版本请谨慎替换。

<a id="english"></a>

## English

Personal, unaffiliated fork of [g-yixuan/dsh-sidenote](https://github.com/g-yixuan/dsh-sidenote) (MIT), rebased on the locally verified **0.8.3 build** with four DeepSeek Harness `0.3` compatibility patches (see [LOCAL-PATCHES.md](LOCAL-PATCHES.md)). It adds a side-chat panel, inline annotation of selected text, and answer reflow into the main composer. Requires DSH `^0.3.0-rc.1`; verified on `0.3.0-rc.1` desktop. Not an upstream release.
