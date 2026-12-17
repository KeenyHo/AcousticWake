<div align="center">

<img src="docs/assets/images/logo.png" alt="声学觉醒 Acoustic Wake 官方图标" width="96" height="96" />

# 声学觉醒 · Acoustic Wake

**声学觉醒官方全平台声学校准与母带参考软件（Windows / macOS Universal / Linux）**  
*需配合声学觉醒官方网页端 **[https://sxjx.fun](https://sxjx.fun)** 测量报告使用*

[![Official](https://img.shields.io/badge/Official-声学觉醒%20sxjx.fun-e5bd5b?style=flat-square&labelColor=11131a)](https://sxjx.fun)
[![Latest Release](https://img.shields.io/github/v/release/KeenyHo/AcousticWake?color=22c55e&label=Release&style=flat-square&labelColor=11131a)](https://github.com/KeenyHo/AcousticWake/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Win%20x64%20%7C%20macOS%20Universal%20%7C%20Linux-38bdf8?style=flat-square&labelColor=11131a)](https://github.com/KeenyHo/AcousticWake/releases/latest)
[![Format](https://img.shields.io/badge/Format-Standalone%20%7C%20APO%20%7C%20HAL%20%7C%20ASIO%20%7C%20VST3%20%7C%20AU-a78bfa?style=flat-square&labelColor=11131a)](https://github.com/KeenyHo/AcousticWake/releases/latest)

**开发者：何岸文** · 🌐 官方网站：**[https://sxjx.fun](https://sxjx.fun)** · 🧪 数据解析实验室：**[https://sxjx.fun/lab.html](https://sxjx.fun/lab.html)** · ✨ 官方展示页：**[keenyho.github.io/AcousticWake](https://keenyho.github.io/AcousticWake/)**

<br/>

<img src="docs/assets/images/banner-hero.svg" alt="声学觉醒官方闭环工作流：配合 sxjx.fun 使用" width="100%" />

</div>

---

> **官方声明**：**声学觉醒（Acoustic Wake）** 桌面独立版与 VST3 / AU 插件套装为 **[声学觉醒官网（sxjx.fun）](https://sxjx.fun)** 官方出品软件。软件专为承接 `sxjx.fun` 实测声学报告而设计——在官网完成音箱、车载或耳机扫频检测后，只需将报告离线导入本软件，即可实现全系统或 DAW 母带总线的 **64-bit 零相位实时校准**；同时也内置 **214 条实测与行业标准声学曲线**，支持直接进行母带多设备参考试听与 31 段拖拽微调。

<div align="center">
  <img src="docs/assets/images/preview-2-precal.png" alt="声学觉醒 v2.0 — 前置校准与六段声学诊断" width="100%" />
  <br/><br/>
  <img src="docs/assets/images/preview-3-targets.png" alt="声学觉醒 v2.0 — 214 条目标曲线试听与 31 段拖拽微调" width="100%" />
</div>

---

## 📦 下载与安装（v2.0.0 正式版）

前往 **[GitHub Releases 最新版本](https://github.com/KeenyHo/AcousticWake/releases/latest)** 或点击下方直链下载对应平台安装包：

| 平台 | 推荐安装包 | 包含组件 | 安装与路由说明 |
| :--- | :--- | :--- | :--- |
| **Windows 10/11 (64 位)** | [`AcousticWake-v2.0.0-Windows-x64-Setup.exe`](https://github.com/KeenyHo/AcousticWake/releases/download/v2.0.0/AcousticWake-v2.0.0-Windows-x64-Setup.exe) | 独立桌面版 (`AcousticWake.exe`)<br/>Windows APO 系统引擎<br/>Virtual ASIO 虚拟驱动<br/>64 位 VST3 (`AcousticWakeCurve.vst3`) | 双击运行向导（支持自由勾选）；无 ASIO 声卡一键开启 **Windows APO**，有专业 ASIO 声卡推荐在 DAW 挂 **VST3** 或用 **Virtual ASIO**。<br/>详见 [Windows APO & 虚拟 ASIO 教程](./docs/Windows-APO与虚拟ASIO配置教程.md) |
| **macOS 11+ (Universal)**<br/>Apple Silicon M1–M4 + Intel | [`AcousticWake-v2.0.0-macOS-Universal.dmg`](https://github.com/KeenyHo/AcousticWake/releases/download/v2.0.0/AcousticWake-v2.0.0-macOS-Universal.dmg) | 独立桌面版 (`声学觉醒.app`)<br/>CoreAudio HAL 虚拟驱动（免降级 SIP）<br/>通用 VST3 (`AcousticWakeCurve.vst3`)<br/>通用 AU (`AcousticWakeCurve.component`) | 打开 `.dmg` 运行 `.pkg` 安装器（已通过官方 `vst3validator` & `auval` 验证）；如遇未公证拦截请右键 → 打开。<br/>详见 [macOS 安装与使用指南](./docs/macOS安装与首次运行指南.md) |
| **单独插件版（仅需 DAW）** | [`Windows x64 VST3`](https://github.com/KeenyHo/AcousticWake/releases/download/v2.0.0/AcousticWake-v2.0.0-Windows-x64-VST3.zip) · [`macOS Universal VST3`](https://github.com/KeenyHo/AcousticWake/releases/download/v2.0.0/AcousticWake-v2.0.0-macOS-Universal-VST3.zip)<br/>[`macOS Universal AU`](https://github.com/KeenyHo/AcousticWake/releases/download/v2.0.0/AcousticWake-v2.0.0-macOS-Universal-AU.zip) · [`Linux x64 VST3`](https://github.com/KeenyHo/AcousticWake/releases/download/v2.0.0/AcousticWake-v2.0.0-Linux-x64-VST3.zip) | 对应平台独立插件包<br/>（含说明书与 214 条曲线完整目录） | Win 复制至 `C:\Program Files\Common Files\VST3\`；<br/>macOS 复制至 `/Library/Audio/Plug-Ins/VST3/` 或 `Components/`；<br/>Linux 复制至 `~/.vst3/` 或 `/usr/lib/vst3/` |

---

## ✨ 全平台引擎架构与核心特性

<div align="center">
  <img src="docs/assets/images/features-overview.svg" alt="声学觉醒 v2.0.0 核心架构总览" width="100%" />
</div>

### 1. 深度配合声学觉醒（sxjx.fun）使用 · 纯本地离线导入
- **三路零上传离线导入**：
  1. **黑金二维码报告海报**（`JPG / PNG / BMP`）：内置离线 QR 识别引擎，拖入或选择图片即刻还原完整频响曲线；
  2. **声学觉醒 JSON 报告**（`_rep.json`）：同步解析检测评分、信噪比 SNR、时钟漂移与扫频次数；
  3. **报告分享链接 / 编码**（`https://sxjx.fun/s.html?d=...` 或 Base36 编码）：软件任意界面按 `Ctrl+V` / `Cmd+V` 即可读取。
- **1:1 同步 [sxjx.fun/lab.html](https://sxjx.fun/lab.html)**：完整一致的 `PCHIP` / `1/6 Oct` / `1/3 Oct` 平滑算法、1 kHz 基准对齐、曲线匹配度 / RMSE 评估与六段频响诊断。
- **二次校准单级合并与导出**：可将「前置校准」与任意「214 条目标曲线」合并为单次线性相位卷积（**零额外延迟**），并一键导出合成后的 **声学觉醒 JSON** 或 **Equalizer APO / Peace `.txt`** 文件。

### 2. 214 条内置声学曲线库与 31 段拖拽微调
- 涵盖 **15 大分类、48 个子分类共 214 条声学曲线**（完整索引见 [214 条内置声学曲线完整目录](./docs/214条内置声学曲线完整目录.md)）：包含 15 条声学觉醒官方推荐曲线、B&K / 哈曼 / Dirac / 影院 X-Curve、ISO 226 等响度、专业监听音箱、现场扩声、头戴/入耳耳机、车载音响、手机/平板/笔记本与家用 Hi-Fi。
- 支持 **A / B 槽位盲测、叠加对比、外部曲线导入（REW / AutoEQ / GraphicEQ）**，点击「微调曲线」即可用 **点调 / 柔和 / 宽带** 三种画笔直接在频响图拖拽 31 段控制点并另存至「自定义曲线」，绝不覆盖原厂预设。

### 3. 全链路 64-bit 五档相位引擎与智能自动防爆音
| 相位档位 | 卷积抽头 | 延迟 @ 48 kHz | 相位特性 | 推荐场景 |
| :--- | :---: | :---: | :---: | :--- |
| **试听 1024（默认）** | 1024 taps | 10.7 ms | 严格 `0.000°` 零相位 | 日常听歌、看视频、DAW 快速试听与音画同步 |
| **均衡 2048** | 2048 taps | 21.3 ms | 严格 `0.000°` 零相位 | 混音细调与低频精准参考 |
| **标准 4096** | 4096 taps | 42.7 ms | 严格 `0.000°` 零相位 | 严肃声学校准与录音室高精度参考 |
| **母带 8192** | 8192 taps | 85.3 ms | 严格 `0.000°` 零相位 | 极限 20 Hz 超低频分辨率与终版母带检验 |
| **零延迟 0ms** | 最小相位核 | **0.0 ms** | 希尔伯特 / 实倒谱最小相位 | 实时录人声、乐器演奏与竞技游戏零延迟监听 |

- **智能自动防爆音（默认开启）**：超 `-0.3 dBFS` 瞬态无失真稳压（零抽吸），切换或微调曲线后以 `+1.5 dB/秒` 平稳回升；关闭可解锁 `-24.0 dB ~ +12.0 dB` 手动输出控制。
- **ITU-R BS.1770-4 K 计权自动响度匹配** + **30 ms 无缝交叉渐变**，切换曲线零爆音。

---

## 🖼 更多界面预览

<table>
  <tr>
    <td width="50%">
      <img src="docs/assets/images/preview-1-welcome.png" alt="前置校准欢迎与三路导入" width="100%" />
      <p align="center"><sub>① 前置校准欢迎页：二维码海报 / JSON / sxjx.fun 链接离线导入</sub></p>
    </td>
    <td width="50%">
      <img src="docs/assets/images/preview-4-compact.png" alt="660x270 精简常驻总线模式" width="100%" />
      <p align="center"><sub>② 660×270 精简常驻母带总线模式（一键展开/收起）</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/assets/images/preview-5-win-engine.png" alt="Windows 独立版音频引擎向导" width="100%" />
      <p align="center"><sub>③ Windows 独立版：Windows APO 一键接管 + Virtual ASIO 桥接</sub></p>
    </td>
    <td width="50%">
      <img src="docs/assets/images/preview-6-mac-engine.png" alt="macOS 独立版音频引擎向导" width="100%" />
      <p align="center"><sub>④ macOS 独立版：CoreAudio HAL 免降级 SIP 系统级接管</sub></p>
    </td>
  </tr>
</table>

---

## 📚 官方文档与参考资料

- ✨ [**声学觉醒官方介绍页（精美独立页面）**](https://keenyho.github.io/AcousticWake/)
- 🪟 [**Windows APO 与虚拟 ASIO 详尽配置教程**](./docs/Windows-APO与虚拟ASIO配置教程.md)
- 🍎 [**macOS 通用版安装与首次运行指南**](./docs/macOS安装与首次运行指南.md)
- 🎛 [**214 条内置声学曲线完整目录**](./docs/214条内置声学曲线完整目录.md)
- 📄 [**自定义曲线示例文件（REW 车内参考）**](./docs/assets/sample-custom-curve-rew.txt)
- 📖 [**更新日志（CHANGELOG）**](./CHANGELOG.md) · ❓ [**常见问题排查（FAQ）**](./FAQ.md) · 💬 [**问题反馈（Issues）**](https://github.com/KeenyHo/AcousticWake/issues)

---

## ⚖️ 官方发布与版权说明

- 本仓库为 **声学觉醒（Acoustic Wake）官方软件发布与文档仓库**，用于托管全平台正式安装包（Releases）、使用指南、曲线目录与社区问题反馈（Issues）。
- 为保护核心声学算法与避免未经授权的二次打包篡改，软件源代码托管于内部私有仓库，不对外公开提交。
- 如需获取声学检测服务、在线声学解析实验室或联系开发者 **何岸文**，请访问官方网站：**[https://sxjx.fun](https://sxjx.fun)**。
