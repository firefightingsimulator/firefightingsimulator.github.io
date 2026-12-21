# Firefighting Simulator | Ziegler Z-Class Z8 8×8 ARFF

基于原始 HTML 的 GitHub Pages 静态网站，支持桌面浏览器键盘和手机触控。

## 发布到 GitHub Pages

1. 打开 GitHub 仓库 `firefightingsimulator`（如果这是账号名称，则创建 `firefightingsimulator.github.io` 仓库作为个人主页）。
2. 将 ZIP 解压后，把 `index.html`、`three.min.js`、`.nojekyll` 和 `README.md` 上传到**仓库根目录**，不要上传外层文件夹。
3. 在仓库 **Settings → Pages → Build and deployment** 中选择 **Deploy from a branch**，分支 `main`，文件夹 `/ (root)`，保存。
4. 等待 GitHub Pages 发布完成，在 Pages 设置中查看实际网址。

## 操作

- 电脑：WASD 驾驶，方向键或 IJKL 瞄准，空格喷水，1–5 切换视角，E 警笛，H 气笛。
- 手机：建议横屏。左下控制方向，右下油门、刹车和喷水；右上角菜单切换视角、炮塔和灭火介质。
- 手机性能：默认关闭实时阴影、降低粒子数量与渲染分辨率，以改善中低端设备表现。

## 运行要求及限制

- 使用 WebGL 的现代 Chrome、Edge、Safari、Firefox；手机需支持 WebGL。
- Three.js r128 已打包为本地 `three.min.js`，无需访问外部 CDN。网站发布后可直接从同一站点加载引擎。
- GitHub Pages 仅托管静态文件，无需 Node.js、构建或后端。
- 这是非官方互动演示，不代表真实车辆性能参数或操作培训。

## 自动化测试记录

- Chromium + Playwright：桌面 1366×768、手机横屏 844×390、手机竖屏 390×844，WebGL 2.0 与 3D Canvas 成功渲染，未发现页面脚本异常。
- 桌面端调试测试：按住 W 后车辆速度状态从 0 增至 2.17 m/s；按住 Space 后水量从 100% 降至 99.595%；按键 3 和菜单视角 5 分别切换至驾驶室和无人机。
- 手机模拟：按钮及菜单响应，方向控制模式切换成功；尚未在真实 iOS / Android 硬件上验证帧率、音频和多点触控。
- 测试使用 Chromium 软件 WebGL 渲染，不能代表实际手机 GPU 性能。
