# Firefighting Simulator

基于 Three.js 的浏览器端机场消防车 3D 交互模拟器。项目以 ZIEGLER Z-Class Z8 8×8 为参考，提供车辆驾驶、机场场景、视角切换和简化的灭火效果。

> 本项目用于交互展示和软件开发。车辆动力学、火情与设备效果均经过简化，不能用于真实消防培训或现场决策。

## 功能

- **车辆** 四轴八轮模型、轮拱、轮胎纹理、模块化车身、驾驶室和多种涂装。
- **驾驶** 加速、制动、倒车、驻车和随速度变化的转向响应。
- **场景** 机场跑道、滑行道、航站楼、飞机及可重置的火情。
- **交互** 五种视角、桌面键盘与鼠标、触控方向盘或滑块、踏板和系统菜单。
- **显示** 车辆状态、介质余量、场景光照和声音。

## 快速开始

运行模拟器需要支持 WebGL 的现代浏览器。项目使用本地 `three.min.js`，运行时无需加载 CDN。

在项目目录运行

```bash
npm run dev
```

使用浏览器打开 [http://localhost:8000](http://localhost:8000)。此命令需要 Python 3 和 Node.js。也可以直接用其他静态 HTTP 服务器提供项目根目录。

### GitHub Pages

1. 将 `index.html`、`three.min.js`、`vehicle-config.js`、`favicon.svg` 和 `.nojekyll` 保持在同一目录。
2. 在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**。
3. 选择包含这些文件的分支和目录，保存后访问 Pages 提供的地址。

README、许可及第三方许可声明应随发布包一同保留。参考 PDF 不参与运行。

## 操作

| 输入 | 操作 |
| --- | --- |
| `W` / `S` | 加速 / 制动，停车后持续按住 `S` 可倒车 |
| `A` / `D` | 左转 / 右转 |
| `Space` | 按住以启动所选介质效果 |
| 方向键或 `I` `J` `K` `L` | 调整瞄准方向 |
| `1`–`5` | 切换视角 |
| `P` / `M` / `R` | 驻车 / 切换介质 / 补充余量 |
| `E` / `H` / `F` | 切换警笛 / 气笛 / 切换自动瞄准 |

点击仪表上的 **D/R** 可在停车后切换挡位。触屏建议横屏，使用左侧转向、右侧踏板和操作按钮。右上角菜单提供视角、操控模式、涂装与场景设置。拖动场景可调整视角或瞄准，具体取决于当前拖拽模式。

## 车辆资料与实现范围

参考资料保存在 `resource/`。Z8 数据表用于车型规格，Z-Class 手册用于理解车身和驾驶室外观。设备配置可能随订购方案变化。

| 项目 | 资料所示 | 模拟中的处理 |
| --- | --- | --- |
| 外形尺寸 | 12.5 × 3.0 × 3.8 m | 作为参考外廓，附件和视角按场景简化 |
| 车轴 | 永久 8×8；图示轴间距 1.6 / 4.5 / 1.6 m | 按图示间距布置四轴 |
| 驾驶室 | Z-Cab AiR，最多 1+5 人 | 六座示意布局 |
| 动力 | 双 Scania DC16，Stage V 合计 1,132 kW，七挡自动变速 | 采用简化加速曲线和七挡音效分段 |
| 性能 | 0–80 km/h 小于 20 秒，最高 140 km/h | 按资料约束加速曲线和速度上限 |
| 储量 | 水最多 17,000 L，泡沫剂最多 2,000 L | 界面以百分比显示；模拟消耗为简化效果 |

数据表列出 ZT-6000 屋顶水炮，以及选装的 ZT-8000 和 Z-Attack 17。初始模型采用屋顶水炮示意外观，菜单中可切换选装臂。

资料来源

- [Z8 数据表](resource/ziegler-datenblatt-z8-deu-web.pdf)，第 1 页。
- [Z-Class 产品手册](resource/ziegler-broschuere-z-class-deu-web.pdf)，第 5–8、14、18 页。

轮胎尺寸、座椅具体位置、涂装、车辆响应和画面效果为示意设计。模型未经过制造商认证或工程尺寸验证。

## 项目结构

```text
.
├── index.html           # 场景、界面、控制与渲染循环
├── vehicle-config.js    # 参考规格、模型布置和简化驾驶参数
├── three.min.js         # 本地 Three.js r128
├── favicon.svg          # 网站图标
├── resource/            # 车辆参考资料
├── tests/               # 无需安装依赖的自动化测试
├── AGENTS.md            # Codex 工作指引
├── package.json         # 开发与测试命令
├── LICENSE              # 项目许可声明
└── THIRD_PARTY_LICENSES.md  # 第三方许可声明
```

## 开发与验证

使用 Node.js 20 或更新版本运行

```bash
npm test
```

测试检查脚本语法、静态控件引用、车辆规格、轴距和驾驶状态。运行时测试使用模拟渲染器覆盖桌面与移动尺寸下的场景初始化、驾驶和视角切换。修改模型后，请在支持 WebGL 的浏览器检查外观、驾驶、驾驶室视角、涂装切换与触控布局。真实移动设备的表现仍需单独验证。

Codex 工作约定见 [AGENTS.md](AGENTS.md)。车辆参数集中在 `vehicle-config.js`，修改时请同步更新测试与资料说明。

## 许可与商标

项目原有的专有权利声明见 [LICENSE](LICENSE)。Three.js 采用 MIT 许可证，声明见 [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)。ZIEGLER 等名称、标识和参考资料的权利归各自权利人所有。此项目不表示获得制造商认可。

---

## English

Firefighting Simulator is a static WebGL experience inspired by the ZIEGLER Z-Class Z8 airport rescue vehicle. It includes a modeled airfield, driving controls, multiple cameras and touch controls.

Run `npm run dev` and open [localhost:8000](http://localhost:8000). Run `npm test` to validate the scripts and reference data. Node.js 20+ and Python 3 are required for these commands. The site can also be hosted directly on GitHub Pages.

The Z8 data sheet and Z-Class brochure in `resource/` inform the model. Geometry and driving behavior include illustrative assumptions. The simulator is not certified for emergency training or operational use.

## Deutsch

Der Firefighting Simulator ist eine interaktive WebGL-Darstellung eines Flughafenlöschfahrzeugs nach dem Vorbild des ZIEGLER Z-Class Z8. Die Anwendung läuft als statische Website. Referenzunterlagen liegen in `resource/`. Die Darstellung ist für Demonstrationszwecke bestimmt und nicht für den realen Einsatz zertifiziert.
