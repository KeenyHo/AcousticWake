<div align="center">
  <img src="docs/assets/images/banner-hero.svg" width="100%" alt="声学觉醒 · Acoustic Wake">
  <p><strong>为耳机与音箱校准频响，在日常播放和工作站监听中比较不同的听感。</strong></p>
  <p><a href="https://keenyho.github.io/AcousticWake/">产品主页</a>　 · 　<a href="https://github.com/KeenyHo/AcousticWake/releases/latest">下载软件</a>　 · 　<a href="https://sxjx.fun/">在线测量</a>　 · 　<a href="FAQ.md">常见问题</a></p>
</div>

[![金色目标曲线、蓝色合成响应和紫色参考曲线](docs/assets/images/curve.png)](https://keenyho.github.io/AcousticWake/#tour)

## 下载

| 平台 | 桌面独立版 | 工作站插件 |
| :--- | :--- | :--- |
| **Windows** · x64 | [独立版 EXE](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.2/AcousticWake.exe) · [免安装包，含 VST3](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.2/AcousticWake-v2.2.2-Windows-x64.zip) | [VST3](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.2/AcousticWake-v2.2.2-Windows-x64-VST3.zip) |
| **macOS** · 11+，Apple Silicon 与 Intel | [通用安装包 DMG](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.2/AcousticWake-v2.2.2-macOS-Universal.dmg) | [AU](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.2/AcousticWake-v2.2.2-macOS-Universal-AU.zip) · [VST3](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.2/AcousticWake-v2.2.2-macOS-Universal-VST3.zip) |
| **Linux** · x86-64 | 仅提供插件 | [VST3](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.2/AcousticWake-v2.2.2-Linux-x64-VST3.zip) |

[核对 SHA-256](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.2/SHA256SUMS.txt)　·　Windows 版未签名。macOS 版使用本地临时签名，未经 Apple 公证。

[Windows 配置指南](docs/Windows-APO与虚拟ASIO配置教程.md)　·　[macOS 安装指南](docs/macOS安装与首次运行指南.md)　·　[历史版本](https://github.com/KeenyHo/AcousticWake/releases)

## 从测量到试听

| 校准播放系统 | 选择目标曲线 |
| :--- | :--- |
| [![校准页](docs/assets/images/calibration.png)](docs/assets/images/calibration.png) | [![曲线目录](docs/assets/images/directory.png)](docs/assets/images/directory.png) |
| 在 [sxjx.fun](https://sxjx.fun/) 测量，导入报告、二维码或链接。按频段查看偏差，调整补偿强度。保持音量和位置不变再次测量，可根据剩余偏差逐次修正。 | 在 213 条内置曲线中搜索、试听。用 A / B 保存两种设置，拖动控制点微调。没有测量报告也可以直接试听。 |

[查看曲线目录](docs/213条内置声学曲线完整目录.md)　·　[自定义曲线示例](docs/assets/sample-custom-curve-rew.txt)　·　[回测预览](docs/assets/images/review.png)　·　[精简模式](docs/assets/images/compact.png)

## 听系统声音

**Windows**　运行 `AcousticWake.exe`，打开「配置」。使用系统回送时，将独立虚拟播放端设为默认输出，再选择实际的声卡 ASIO 或另一台 WASAPI 设备。只有一台设备时，先查看[系统 APO 的适用条件](docs/Windows-APO与虚拟ASIO配置教程.md)。虚拟 ASIO 供工作站选择。

**macOS**　从 DMG 安装独立版和 CoreAudio HAL 驱动。在「配置」选择实际听音设备，再点「设为系统输出」。

先降低音量，播放一段音乐，确认 IN 和 OUT 电平都有变化。进入校准页后可导入测量报告或直接选择目标曲线。切换原声前请留出音量余量。

> Windows 旧版用户请先还原已启用的设备音效、关闭旧版登录启动并从托盘退出，避免两套校准同时处理声音。

## 使用插件

把整个 `AcousticWakeCurve.vst3` 文件夹复制到插件目录，重新扫描插件。Mac 用户也可以通过安装包选择需要的组件。

| 插件 | 目录 |
| --- | --- |
| Windows VST3 | `%CommonProgramFiles%\VST3` |
| Linux VST3 | `~/.vst3` |
| macOS VST3 | `~/Library/Audio/Plug-Ins/VST3` |
| macOS AU | `~/Library/Audio/Plug-Ins/Components` |

将插件放在监听总线上，避免与独立版重复处理。导出作品前请检查监听校准是否会被写入成品。

---

[测量教程](https://sxjx.fun/help.html)　·　[声学工具](https://keenyho.github.io/AcousticWake/#tools)　·　[更新日志](CHANGELOG.md)　·　[反馈问题](https://github.com/KeenyHo/AcousticWake/issues)

何岸文 · [声学觉醒](https://sxjx.fun/)　｜　本仓库提供软件发行包与文档。
