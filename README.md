<div align="center">

# 🚒 Firefighting Simulator

**基于 Three.js 的机场消防与地面保障场景模拟器**

<p>
  <a href="https://firefightingsimulator.github.io/">
    <img src="https://img.shields.io/badge/Live_Demo-Online-success?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white" alt="WebGL" />
  <img src="https://img.shields.io/badge/Touch_Ready-Supported-blue?style=for-the-badge&logo=materialdesign&logoColor=white" alt="Touch Ready" />
  <a href="https://github.com/firefightingsimulator/firefightingsimulator.github.io">
    <img src="https://img.shields.io/github/stars/firefightingsimulator/firefightingsimulator.github.io?style=for-the-badge&logo=github" alt="GitHub Stars" />
  </a>
</p>

<br />

<table>
  <tr>
    <td width="50%" align="center">
      <img src="resource/demo1.png" alt="Demo 1" width="100%" />
    </td>
    <td width="50%" align="center">
      <img src="resource/demo2.png" alt="Demo 2" width="100%" />
    </td>
  </tr>
</table>

</div>

---

## 📖 项目简介

基于 Three.js 的机场消防与地面保障场景模拟器。项目以中集集团（A股代码：000039，H股代码：02039）成员，中集天达全资子公司德国齐格勒集团 ZIEGLER Z-Class Z8 8×8 为车辆参考，提供浏览器驾驶、场景巡览、设备示意动画和触屏控制。航站楼与登机桥的外观参考中集天达资料。

> **⚠️ 使用范围** 项目用于交互展示和软件开发。车辆动力学、灭火效果及登机桥姿态均为简化示意，未经过制造商认证，不适用于真实消防培训或机场运行决策。

## 功能

- **Z8 车辆**　四轴八轮车身、驾驶室、五种涂装和简化驾驶响应。
- **车顶设备**　可切换 Z-Turret 顶部水炮与 Z-Attack 选装臂，提供外观细节和示意姿态。
- **机场场景**　跑道、滑行道、T1 航站楼、六座登机桥、停机位、飞机和可重置的火情。
- **登机桥巡览**　选择机位，环视桥体，调整水平转角和伸缩偏移，或复位当前桥。
- **客机展示**　使用无品牌的曲面机身、分片驾驶舱玻璃、后掠机翼、发动机和起落架。各机位采用抽象配色与模拟编号。
- **地勤展示**　机场巴士和飞机除冰车作为静态场景模型出现。
- **交互体验**　五种车辆视角、键鼠和触屏控制、场景光照、声音及状态显示。

## 快速开始

需要支持 WebGL 的现代浏览器。运行网站无需 CDN，Three.js 和场景脚本均随项目提供。

```bash
npm run dev
$env:Path = "C:\Users\li.jil\AppData\Roaming\fnm\node-versions\v26.15.1\installation;$env:Path"; npm run dev
```

使用浏览器打开 [http://localhost:8000](http://localhost:8000)。此命令需要 Node.js 和 Python 3，也可用其他静态 HTTP 服务器提供项目根目录。

### GitHub Pages

1. 将 `index.html`、`three.min.js`、`vehicle-config.js`、`airport-assets.js`、`aircraft-model.js`、`favicon.svg` 和 `.nojekyll` 放在同一目录。
2. 在仓库 **Settings → Pages** 中选择 **Deploy from a branch**。
3. 选择包含网站文件的分支和目录，保存后访问 Pages 提供的地址。

参考资料、项目许可和第三方许可声明应随仓库保留。网站运行时不读取 PDF。

## 操作

| 输入 | 操作 |
| --- | --- |
| `W` / `S` | 加速 / 制动，停车后持续按住 `S` 可倒车 |
| `A` / `D` | 左转 / 右转 |
| `Space` | 按住以启动所选介质效果 |
| 方向键或 `I` `J` `K` `L` | 调整瞄准方向 |
| `1`–`5` | 切换车辆视角 |
| `P` / `M` / `R` | 驻车 / 切换介质 / 补充余量 |
| `E` / `H` / `F` | 切换警笛 / 气笛 / 切换自动瞄准 |
| **机场巡览** | 选择 GATE 101–106，切换登机桥或飞机视图，拖动环视。106 号机位暂无飞机 |
| `Esc` | 退出机场巡览，返回驾驶 |

点击仪表上的 **D/R** 可在停车后切换挡位。手机竖屏和横屏均可使用左侧转向、右侧踏板及操作按钮。拖动场景环视，双指捏合缩放。右上角的 **视角** 可依次切换车辆视角。菜单和巡览面板支持滚动，巡览面板可收起。进入机场巡览时，车辆会停下。

## 参考资料与实现范围

| 资料 | 用途 |
| --- | --- |
| [Z8 数据表](resource/ziegler-datenblatt-z8-deu-web.pdf)，第 1 页 | Z8 参考尺寸、轴距、性能和设备选项 |
| [Z-Class 产品手册](resource/ziegler-broschuere-z-class-deu-web.pdf)，第 16–17 页 | Z-Turret 与 Z-Attack 的外观参考 |
| [中集天达资料](resource/cimc%20tianda.pdf)，PDF 第 3–6 页 | 登机桥、桥载设备和机场地勤产品的场景参考 |

Z8 数据表列出 ZT-6000 屋顶水炮，以及选装的 ZT-8000 和 Z-Attack 17。模型中的标识、几何细节、运动范围和响应采用示意设计。机场巴士与除冰车为通用场景模型，未按具体产品型号或工程尺寸复刻。桥体滑块不会模拟真实设备的联锁或靠桥流程。

客机为通用程序化模型，参考 [NASA 飞机部件介绍](https://www.nasa.gov/aeronautics/aeronautics-stem/bga/airplane-parts-and-function/)和[机翼几何介绍](https://www.nasa.gov/aeronautics/aeronautics-stem/bga/wing-geometry/)。机身不显示真实航空公司名称、飞机制造商名称或真实注册号。外形和尺寸仅供场景展示。

## 项目结构

```text
.
├── index.html           # 场景装配、界面、控制与渲染循环
├── vehicle-config.js    # Z8 参考数据与简化驾驶参数
├── airport-assets.js    # 航站楼、登机桥、地勤模型与产品目录
├── aircraft-model.js    # 匿名客机曲面、配色与场景模型
├── three.min.js         # 本地 Three.js r128
├── favicon.svg         # 网站图标
├── resource/           # 车辆和机场设备参考资料
├── tests/              # Node.js 自动化测试
├── AGENTS.md           # Codex 工作指引
├── package.json        # 开发与测试命令
├── LICENSE             # 项目许可声明
└── THIRD_PARTY_LICENSES.md
```

## 扩展机场设备

`airport-assets.js` 的 `catalog` 记录产品名称、类别和实现状态。当前登机桥支持示意交互，巴士与除冰车仅作为场景模型。其他机场消防车、航空食品车、货物装载设备和桥载电源与空调保留为后续开发项目。

新增地勤模型时，先在 `catalog` 中补充条目，再通过 `registerGroundVehicle` 注册构建函数。函数接收模型组、几何辅助方法、共享材质和车轮辅助函数。构建函数应在 `index.html` 创建场景前完成注册。

```js
AirportAssets.registerGroundVehicle('cateringTruck', function (group, shapes, materials, wheels) {
  shapes.box(group, materials.white, 0, 1.8, 2.8, 2.6, 2.2, 2.5);
  wheels([-2.5, 2.8], 1.3, 0.6);
});
```

上例仅展示注册接口。完整模型可单独放入脚本，在 `airport-assets.js` 之后、场景初始化之前加载。场景布置位于 `index.html` 的地勤模型列表。登机桥通过 `createBoardingBridge` 创建，提供 `setPose`、`advance`、`getPose` 和 `getTarget`，各机位独立保存姿态。可驾驶的新车型还需接入驾驶参数、输入、摄像机和测试。

## 开发与验证

使用 Node.js 20 或更新版本运行

```bash
npm test
```

测试覆盖脚本加载、控件引用、车辆参数、驾驶状态、机场模型、匿名飞机几何、桥体独立姿态与巡览交互。运行时测试使用模拟渲染器覆盖桌面、手机横竖屏、触控释放与缩放。模型变更后，建议在 WebGL 浏览器中检查车辆视角、涂装、桥体巡览和触屏布局。真实移动设备仍需单独验证。

Codex 工作约定见 [AGENTS.md](AGENTS.md)。更新模型或参数时，请同步维护测试和资料说明。

## 许可与商标

项目原有的专有权利声明见 [LICENSE](LICENSE)。Three.js 采用 MIT 许可证，声明见 [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)。ZIEGLER、CIMC Tianda 等名称、标识和参考资料的权利归各自权利人所有。此项目不表示获得制造商认可。

---

## English

Firefighting Simulator is a static Three.js airport rescue visualization inspired by the ZIEGLER Z-Class Z8 and CIMC Tianda airport equipment. It includes driving, terminal and boarding-bridge exploration, and stationary ground-support models. Run `npm run dev` for local preview and `npm test` for validation. The scene and equipment motion are illustrative and are unsuitable for operational training.

## Deutsch

Der Firefighting Simulator ist eine statische WebGL-Visualisierung eines Flughafenlöschfahrzeugs und einer Flughafenszene. Die Anwendung enthält eine interaktive Fluggastbrücke und dargestellte Bodenabfertigungsfahrzeuge. Mit `npm run dev` lässt sich die Website lokal öffnen. Die Darstellung ist für Demonstrationszwecke bestimmt.
