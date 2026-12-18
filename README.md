<div align="center">
  <img src="docs/assets/images/banner-hero.svg" alt="声学觉醒 · Acoustic Wake" width="100%">

  **用实测报告校准耳机和音箱，用熟悉的音乐比较 214 条目标曲线。**

  [下载 v2.2.1](https://github.com/KeenyHo/AcousticWake/releases/tag/v2.2.1)　 · 　[浏览界面](https://keenyho.github.io/AcousticWake/)　 · 　[测量频响](https://sxjx.fun)　 · 　[常见问题](FAQ.md)
</div>

![声学觉醒曲线试听界面](docs/assets/images/curve.png)

## 下载

| 你的设备 | 日常听歌、视频 | 音乐工作站 |
| --- | --- | --- |
| Windows x64 | [免安装版，含 VST3](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.1/AcousticWake-v2.2.1-Windows-x64.zip) · [配置指南](docs/Windows-APO与虚拟ASIO配置教程.md) | [仅 VST3](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.1/AcousticWake-v2.2.1-Windows-x64-VST3.zip) |
| macOS 11+ · Apple Silicon / Intel | [通用安装包](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.1/AcousticWake-v2.2.1-macOS-Universal.dmg) · [安装指南](docs/macOS安装与首次运行指南.md) | [AU](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.1/AcousticWake-v2.2.1-macOS-Universal-AU.zip) · [VST3](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.1/AcousticWake-v2.2.1-macOS-Universal-VST3.zip) |
| Linux x64 | 仅提供插件 | [VST3](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.1/AcousticWake-v2.2.1-Linux-x64-VST3.zip) |

[核对 SHA-256](https://github.com/KeenyHo/AcousticWake/releases/download/v2.2.1/SHA256SUMS.txt)　·　Windows 版未签名，Mac 版采用本地临时签名，未经 Apple 公证。请按设备的安全策略安装。

> 从 Windows 旧版升级时，先用旧版还原已启用的设备音效，关闭登录启动并退出旧程序。解压新版后双击 `AcousticWake.exe`。

## 第一次听

1. **选设备。** 在「配置」里选接着耳机或音箱的输出。Windows 用系统回送时，需要独立的声音来源和输出设备。Mac 听系统声音时，请安装包内的 HAL 驱动。
2. **先小声试一下。** 调低音量，按页面提示点「播放测试音 5 s」。听到声音后，用常用的播放器放一段音乐，确认听得见且 IN 和 OUT 电平都在动。
3. **对比声音。** 打开「曲线目录」，选分类或搜索。用 A 和 B 存放两种设置，点「原声」听处理前的声音。没有测量报告也能直接试听。

<table>
<tr><td width="50%"><img src="docs/assets/images/directory.png" alt="按分类和名称筛选曲线"></td><td width="50%"><img src="docs/assets/images/edit.png" alt="在频响图上拖动调整"></td></tr>
<tr><td><b>曲线目录</b><br>按设备和场景找曲线，收藏常用选择。</td><td><b>31 段微调</b><br>在图上拖动调整，另存为自己的曲线。</td></tr>
</table>

## 测量一次，再听听还有哪里需要调整

在 [sxjx.fun](https://sxjx.fun) 完成测量，到「校准」导入 JSON、二维码图片或报告链接。**新导入的报告默认关闭 1 kHz 对齐**，可按需打开。

![初次测量、最新回测与合成响应](docs/assets/images/retest.png)

**叠加回测** 会保留初始报告。让测量信号经过当前校准，保持位置、设备、音量和目标曲线不变，测完再导入新结果。确认前能看到累计最大提升和触发保护的频点。次数没有固定上限，可以逐次撤销。

- 每轮按剩余偏差最多修正 ±3 dB。校准累计提升最多 +6 dB，在 40 Hz 及以下、16 kHz 及以上最多 +3 dB。这两端比目标低 9 dB 或更多时，停止追加提升。
- 已超出上限的补偿会降到上限内。叠加后自动开启防削波，补偿强度设为 100% 并以此为上限。目标曲线和输出增益另计，请先调低音量。
- 用插件做监听校准时，确认播放信号经过插件，避免系统和工作站重复校准。导出作品前检查监听处理是否会写入成品。

[查看回测确认界面](docs/assets/images/review.png)　·　[精简模式](docs/assets/images/compact.png)　·　[Windows 托盘菜单](docs/assets/images/tray.png)

## 资料与反馈

[214 条曲线完整目录](docs/214条内置声学曲线完整目录.md)　·　[自定义曲线示例](docs/assets/sample-custom-curve-rew.txt)　·　[更新日志](CHANGELOG.md)　·　[报告问题](https://github.com/KeenyHo/AcousticWake/issues)

何岸文 · [声学觉醒](https://sxjx.fun)　/　[数据解析实验室](https://sxjx.fun/lab.html)  
本仓库提供正式发行包和文档，软件源码由开发者在私有仓库维护。
