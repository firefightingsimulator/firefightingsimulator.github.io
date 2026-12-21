<div align="center">

# 🚒 FIREFIGHTING SIMULATOR
### ZIEGLER Z-CLASS · Z8 8×8 · ARFF

**An interactive airport rescue and firefighting experience**  
*Drive. Respond. Aim. Suppress.*

[![Platform](https://img.shields.io/badge/Platform-WebGL%20%7C%20Browser-202b38?style=for-the-badge)](#requirements)
[![Mobile](https://img.shields.io/badge/Controls-Desktop%20%2B%20Touch-e3000f?style=for-the-badge)](#controls)
[![License](https://img.shields.io/badge/License-Proprietary-343a40?style=for-the-badge)](LICENSE)

**[Overview](#overview) · [Features](#highlights) · [Controls](#controls) · [Deployment](#deployment) · [Deutsch](#deutsch) · [中文](#中文说明)**

</div>

---

## Overview

**Firefighting Simulator | Ziegler Z-Class Z8 ARFF** is a browser-based 3D experience inspired by airport rescue and firefighting operations. Take control of a Z8 8×8-style airport fire vehicle, navigate a modeled airfield, position water and foam monitors, and respond to a simulated aircraft fire.

Built for accessibility across desktop and touch-enabled browsers, the simulator combines a detailed vehicle model, interactive systems, dynamic firefighting effects, and multiple camera perspectives in a lightweight static website.

> **Simulation notice:** This is an interactive visualization, not an operational training system. Vehicle specifications, equipment behavior, fire dynamics, and performance figures shown in the experience must not be relied upon for real-world emergency operations.

## Highlights

| Area | Capabilities |
|:--|:--|
| **Vehicle** | Z-Class Z8 8×8-inspired ARFF vehicle, steering, acceleration, braking, reverse, parking brake |
| **Firefighting** | Roof monitor, front monitor, dual discharge, Z-Attack-style piercing boom, selectable water / foam / dry powder |
| **Incident** | Aircraft fire scenario, multiple fire zones, extinguishing effects, refill and incident reset |
| **Environment** | Airport runway, taxiways, terminal, aircraft, jet bridges, lighting and weather modes |
| **Views** | Chase, orbit, cab, nozzle aiming and drone perspectives |
| **Systems** | Emergency lighting, siren, horn, thermal-style overlay, wipers and self-protection spray |
| **Devices** | Keyboard and mouse on desktop; touch steering, pedals and action buttons on mobile |

## Controls

### Desktop

| Input | Action |
|:--|:--|
| `W` / `S` | Accelerate / brake or reverse |
| `A` / `D` | Steer |
| `Space` | Discharge selected agent while held |
| `←` `→` `↑` `↓` or `J` `L` `I` `K` | Aim monitor |
| `1`–`5` | Change camera |
| `E` | Cycle siren |
| `H` | Horn |
| `P` | Parking brake |
| `M` | Cycle extinguishing agent |
| `R` | Refill tanks |
| `F` | Toggle automatic fire targeting |

### Mobile / tablet

- **Landscape orientation recommended.**
- **Left:** proportional steering slider, virtual wheel, or directional buttons.
- **Right:** throttle, brake/reverse, discharge, and agent selection.
- **Top right:** open **Menu** to change cameras, equipment, turret modes and environmental settings.
- Drag on the 3D scene to orbit the camera or aim the monitor, depending on the selected drag mode.

## Requirements

- Modern browser with **WebGL** enabled (recent Chrome, Edge, Safari or Firefox).
- Desktop, laptop, tablet or smartphone with adequate graphics capability.
- A static HTTP(S) server for reliable hosting. **GitHub Pages** is supported.
- The packaged website can serve **Three.js r128 locally** as `three.min.js`, without runtime CDN requests.

> Actual frame rate and audio behavior depend on the device, browser and GPU. Mobile browser emulation is not a substitute for physical-device QA.

## Deployment

### GitHub Pages

1. Extract the release ZIP.
2. Upload **all** website files to the root of your repository, including `index.html`, `three.min.js`, `README.md`, `LICENSE` and `.nojekyll` (where included).
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`.
5. Save and open the published address displayed in GitHub Pages settings.

**Important:** Upload the *contents* of the ZIP, not the ZIP itself. Keep `three.min.js` next to `index.html` so the local engine path resolves correctly.

### Local preview

Serve the directory using any local static server, then open the local URL in your browser. No application backend or build pipeline is required for the supplied static distribution.

## Project structure

```text
/
├── index.html        # Simulator, interface and game logic
├── three.min.js      # Locally hosted Three.js r128 runtime
├── README.md         # Project documentation
├── LICENSE           # Proprietary rights notice
└── .nojekyll         # GitHub Pages static-file support
```

## Validation and limitations

The packaged version has been exercised in a Chromium WebGL test environment using desktop and mobile-sized viewports. Scene initialization, rendering, desktop driving input, discharge state changes, camera switching and mobile menu/control-mode interactions were checked. **This does not constitute certification on physical iOS or Android devices.**

Known limitations:
- Browser-based physics and fire behavior are simplified.
- Touch layout and performance can vary with device resolution and browser UI.
- Audio may require a user gesture before the browser allows playback.
- This project does not provide real emergency response guidance.

## Deutsch

**Firefighting Simulator | Ziegler Z-Class Z8 ARFF** ist eine interaktive 3D-Simulation für den Webbrowser. Sie zeigt ein Flughafenlöschfahrzeug, eine Flughafenumgebung sowie verschiedene Löschsysteme und Kameraperspektiven.

- **Desktop:** Fahren mit WASD, Löschen mit der Leertaste, Kameras mit 1–5 wechseln.
- **Smartphone:** Querformat empfohlen; Lenken links, Gas/Bremse und Löschfunktion rechts.
- **Bereitstellung:** Statische Dateien im Hauptverzeichnis eines GitHub-Pages-Repositories veröffentlichen.
- **Hinweis:** Keine Schulungssoftware und keine Grundlage für reale Einsatzentscheidungen.

## 中文说明

**Firefighting Simulator | Ziegler Z-Class Z8 ARFF** 是一款基于浏览器 WebGL 的交互式机场消防车 3D 模拟器，提供机场场景、车辆驾驶、水炮控制、灭火介质切换及多种视角。

- **电脑：** WASD 驾驶、空格喷水、数字键 1–5 切换视角。
- **手机：** 建议横屏，左侧转向、右侧油门/刹车/喷水，右上角菜单控制系统。
- **部署：** 解压发布包，将 `index.html` 和 `three.min.js` 等文件上传到 GitHub Pages 仓库根目录。
- **说明：** 仅用于交互展示，不作为真实消防操作或培训依据。

## Copyright & licensing

**Copyright © 2026 Albert Ziegler GmbH. All rights reserved.**

The original simulator code, interface, and project-specific assets are designated as proprietary under the accompanying [LICENSE](LICENSE). **No open-source license is granted for those original components.**

Third-party dependencies, including **Three.js**, remain subject to their respective licenses. In particular, Three.js is distributed under the **MIT License**; the company's proprietary notice does not replace or restrict that third-party license. Include the applicable third-party license notice with any redistributed engine file.

Use of company names, logos, product identifiers, and trademarks is subject to the rights of their respective owners. Publication of this repository does not itself establish official product endorsement.
