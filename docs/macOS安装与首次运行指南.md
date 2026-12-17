# 声学觉醒（Acoustic Wake）v2.0.0 — macOS 通用版安装与使用指南

> **官方出品**：声学觉醒（Acoustic Wake） · **开发者**：何岸文  
> **官方网站**：[https://sxjx.fun](https://sxjx.fun) · **数据解析实验室**：[https://sxjx.fun/lab.html](https://sxjx.fun/lab.html)  
> **系统要求**：macOS 11.0 (Big Sur) 及以上，原生 **Universal Binary（Apple Silicon M1 / M2 / M3 / M4 + Intel）**

---

## 一、安装包包含的全部组件（安装时可自由勾选）

下载并打开 **`声学觉醒-macOS-Universal-v2.0.0.dmg`**，双击其中的 **`声学觉醒-v2.0.0-安装程序.pkg`**，默认勾选全部 4 项组件（也可点击「自定」按需选择）：

| 组件 | 安装路径 | 适用场景 |
| :--- | :--- | :--- |
| **声学觉醒 独立版** | `/Applications/声学觉醒.app` | 全系统声学校准控制中心、顶部菜单栏驻留、离线导入 `sxjx.fun` 报告、214 条曲线试听与 660×270 精简条 |
| **CoreAudio HAL 虚拟音频驱动** | `/Library/Audio/Plug-Ins/HAL/AcousticWakeAudio.driver` | 纯用户态 AudioServerPlugIn（**免内核扩展、免降级 SIP**），让 Apple Music / 网易云 / Safari / B 站 / 剪辑软件全部实时校准 |
| **VST3 插件（Universal）** | `/Library/Audio/Plug-Ins/VST3/AcousticWakeCurve.vst3` | Cubase / Studio One / Ableton Live / REAPER / FL Studio 监听与母带总线（通过官方 `vst3validator` 验证） |
| **Audio Unit (AU) 插件（Universal）** | `/Library/Audio/Plug-Ins/Components/AcousticWakeCurve.component` | Apple Logic Pro / GarageBand / MainStage 原生插件（通过官方 `auval -v aufx AwCr Awke` 验证） |

---

## 二、安装步骤（含 Apple Gatekeeper 首次打开放行）

1. 双击挂载 **`声学觉醒-macOS-Universal-v2.0.0.dmg`**。
2. 双击运行其中的 **`声学觉醒-v2.0.0-安装程序.pkg`**，按向导完成安装。
3. **如遇 macOS 提示“无法验证开发者”或“来自身份不明的开发者”**（本版本采用 Ad-Hoc 签名，尚未提交 Apple 公证）：
   - **方法 A（推荐）**：按住键盘 `Control` 键（或右键点击 `.pkg` 安装程序）→ 选择 **「打开」** → 在弹窗中点击 **「打开」**。
   - **方法 B**：前往 **系统设置 → 隐私与安全性**，滑到最底部点击 **「仍要打开」**。
   - **方法 C（终端一步放行全部组件）**：
     ```bash
     sudo xattr -cr \
       /Applications/声学觉醒.app \
       /Library/Audio/Plug-Ins/HAL/AcousticWakeAudio.driver \
       /Library/Audio/Plug-Ins/VST3/AcousticWakeCurve.vst3 \
       /Library/Audio/Plug-Ins/Components/AcousticWakeCurve.component
     ```
4. 安装结束时，安装器会自动平滑重启 CoreAudio 音频服务（静音约 1 秒），虚拟声卡即刻就绪，**无需重启电脑**。

---

## 三、独立版全系统声学校准（2 步即用）

1. 打开「应用程序」中的 **「声学觉醒」**，点击顶部 **「音频引擎」** 标签页。
2. 点击顶部绿色按钮 **「一键设为系统默认输出」**（将 macOS 默认输出切换为 `声学觉醒系统音频`），然后在左栏物理设备列表中选中您实际正在听的音箱、耳机或外接声卡。
3. 切换至 **「前置校准」** 导入您在 **[https://sxjx.fun](https://sxjx.fun)** 测得的报告（二维码图片 / `_rep.json` / 粘贴 `s.html?d=...` 链接），或进入 **「目标试听」** 实时试听 214 条参考曲线！

> **贴心保护**：关闭主窗口会自动最小化至顶部菜单栏持续在后台工作；彻底退出「声学觉醒」App 时，软件会自动将 macOS 系统默认输出还原为您选中的物理设备，绝不会让电脑没声音。

---

## 四、Logic Pro / Cubase 等 DAW 混音建议

- 在 DAW 混音或母带监听时，**推荐直接在监听总线 / 母带总线挂载已安装的 AU（Logic Pro / GarageBand）或 VST3（Cubase / Studio One / REAPER / Live）插件**，延迟最低且由 DAW 自动完成精准 PDC 延时补偿。
- 使用 DAW 插件时，请将 macOS 系统输出保持在您的实体声卡，或在独立版菜单栏点击 **「直通（Bypass）」**，避免独立版与插件双重叠加校准曲线。
- 导出混音成品前，请记得将挂载在 Master 总线上的插件点击 **「直通」**（挂在 Control Room / Monitoring FX / Listen Bus 则无需手动关闭）。

---

## 五、单独插件版安装（仅需 DAW 插件时）

如果不需要全系统校准，也可以直接下载 Releases 中的单独插件包：
- **VST3**：解压 `声学觉醒-macOS-Universal-VST3-v2.0.0.zip`，将 `AcousticWakeCurve.vst3` 复制到 `/Library/Audio/Plug-Ins/VST3/`（或 `~/Library/Audio/Plug-Ins/VST3/`）。
- **Audio Unit (AU)**：解压 `声学觉醒-macOS-Universal-AU-v2.0.0.zip`，将 `AcousticWakeCurve.component` 复制到 `/Library/Audio/Plug-Ins/Components/`（或 `~/Library/Audio/Plug-Ins/Components/`）。

---

## 六、如何彻底卸载

如需完整移除所有组件，在终端执行以下命令即可：

```bash
sudo rm -rf /Applications/声学觉醒.app
sudo rm -rf /Library/Audio/Plug-Ins/HAL/AcousticWakeAudio.driver
sudo rm -rf /Library/Audio/Plug-Ins/VST3/AcousticWakeCurve.vst3
sudo rm -rf /Library/Audio/Plug-Ins/Components/AcousticWakeCurve.component
sudo killall -9 coreaudiod
```

---

如需进行车载音响、桌面音箱、耳机声学实测并生成校准报告，请访问声学觉醒官网：**[https://sxjx.fun](https://sxjx.fun)**
