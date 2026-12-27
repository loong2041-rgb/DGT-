# DGT Master · 西班牙驾照 Permiso B 三端互动学习软件

一款专为准备 **西班牙 DGT Permiso B 理论考试** 的中文考生打造的全功能、离线可用、支持 **iPhone / iPad / 电脑三端自动同步（含原题截图）** 的现代 Web/PWA 学习软件。

---

## 核心功能亮点

1. **EN 英文题 / ES 西语题随时切换 + 中文辅助开关**：全站题库、教材、路标与词典均提供精准中文辅助与浏览器语音朗读（TTS）。
2. **1,893 道精选真题库**（872 道 EN+ES 双语题 + 1,021 道 ES 西语大题库，持续可导入扩展）：
   - 完整吸收参考仓库 [tensam/driving-test-notes](https://github.com/tensam/driving-test-notes) 的全部 **59 道真实高频错题与陷阱剖析**；
   - 全面覆盖 DGT 官方 **17 章考纲**，严格对齐 **2025–2026 最新 BOE 法规**（RD 465/2025 新国标路标与 S-28 限速 10 km/h、2026.1.1 强制联网 V-16、RD 518/2026 超车保护 6 类弱势对象与取消出租/送货/教练城区安全带豁免、MOV 2026/30 冬季雪天新四色等级）。
3. **备考仪表盘 & 贝叶斯通过率预测**：内置 `pass_probability.py` 的完整前端复现（Beta-Binomial 贝叶斯后验预测曲线 + 频率学派估计 + 6 大错因画像）。
4. **17 章可展开完整教材 & 可视化实验室**：交互式「道路 × 车型限速模拟器」、酒精/ITV 年检/扣分速查器、必背记忆口诀。
5. **38 枚官方标准 SVG 交通标志图鉴 & 10 组「易混标志并排 PK」**：严格对齐 RD 465/2025 新国标图形与比例，绝不拉伸变形。
6. **551 词零基础三语高频交通词典**：按 Ch.0 审题必背 + Ch.1–17 章节归纳，含冠词、动词短语、假朋友陷阱词与语音朗读。
7. **章节刷题冲刺 + 30 题/30 分钟全真模拟考 + SM-2 错题本 + WebP 截图录题**。
8. **多用户分目录隔离（`users/{userId}/`）三端自动同步 + Google Drive 手动兜底**：通过你自己的 GitHub 私有仓库按用户档案分目录双向无冲突同步进度与 WebP 截图。

---

## 电脑端立即试玩（零安装）

- **方式 A（推荐）**：直接双击文件夹里的 `start-app.bat`，会自动启动本地服务并打开浏览器。
- **方式 B**：直接双击 `index.html` 即可在浏览器中完整使用（离线也可用）。

---

## 零基础三端配置保姆级教程（全程免费、不写代码）

### 第 1 步：发布到 GitHub Pages（获得永久免费三端网址）

1. 打开浏览器登录你的 [GitHub 账号](https://github.com)。
2. 点击右上角 **+** → **New repository**（新建仓库）：
   - **Repository name** 填写：`dgt-master`
   - 权限选择 **Public**（GitHub Pages 免费版需要公开代码仓库，放心，这里只放软件本身，不含你的任何个人数据）
   - 勾选 **Add a README file**，点击绿色按钮 **Create repository**。
3. 进入刚建好的 `dgt-master` 仓库，点击 **Add file → Upload files**。
4. 打开电脑上本软件的文件夹 `dgt-master-spain`，**全选里面的所有文件和文件夹**（包含 `index.html`、`styles.css`、`sw.js`、`manifest.webmanifest`、`data/`、`js/`、`icons/`、`.github/`）直接拖进网页上传框，等进度条走完后点击底部绿色 **Commit changes**。
5. 点击仓库顶部菜单的 **Settings** → 左侧栏点击 **Pages**：
   - 在 **Build and deployment → Source** 下拉框选择 **Deploy from a branch** → **Branch** 选 **`main`** 和 **`/ (root)`** → 点击 **Save**（最稳妥，无需配置任何脚本）。
6. 等待约 1 分钟刷新 Pages 页面，顶部会出现绿色提示和你的专属网址：
   `https://你的GitHub用户名.github.io/dgt-master/`

---

### 第 2 步：在 iPhone 和 iPad 上安装为原生离线 App（PWA）

1. 在 iPhone 或 iPad 上，**务必使用苹果自带的 Safari 浏览器**打开 `https://你的GitHub用户名.github.io/dgt-master/`。
2. 点击屏幕底部中间（iPad 在右上角）的 **分享按钮**（方框带向上箭头 `⬆️`）。
3. 向下滑动菜单，点击 **「添加到主屏幕 (Add to Home Screen)」** → 点击右上角 **「添加」**。
4. 桌面会出现蓝色 DGT 图标！点击打开就是全屏无地址栏的原生 App 体验，打开过一次后**断网/地铁/飞机也能完整刷题、看教材、查路标**。

---

### 第 3 步：配置 GitHub 私有仓库实现三端含图自动同步

为了保护你的个人学习记录和错题截图隐私，我们把**数据单独存在一个只有你能看到的私有仓库**中：

1. 在 GitHub 再新建一个仓库：
   - **Repository name** 填写：`dgt-my-data`
   - 权限**务必选择 Private（私有）**
   - 勾选 **Add a README file**，点击 **Create repository**。
2. 为这个私有仓库生成一把专属钥匙（Fine-Grained PAT）：
   - 点击 GitHub 页面右上角你的头像 → **Settings**
   - 滑到最左侧底部，点击 **Developer settings**
   - 展开 **Personal access tokens** → 点击 **Fine-grained tokens** → **Generate new token**
   - **Token name** 填：`dgt-sync`
   - **Expiration**（有效期）选：`1 year` 或 `No expiration`
   - **Repository access** 选：**Only select repositories** → 下拉勾选刚才新建的 **`dgt-my-data`**
   - 展开 **Permissions** → **Repository permissions** → 找到 **Contents** → 右侧改为 **Read and write**
   - 拉到页面最底端，点击 **Generate token**，立刻复制生成的以 `github_pat_` 开头的密钥（它只显示这一次，建议暂存到苹果 iCloud 备忘录方便在 iPhone/iPad 上粘贴）。
3. 在 **电脑、iPhone、iPad** 的 DGT Master 软件里，分别进入 **「☁️ 同步 / 录题 / 教程 → GitHub 三端自动同步」**：
   - 先在上方 **多用户档案** 选择或新建你的用户 ID（例如 `longlong`，不同家人/朋友填不同 ID 会自动隔离存在私有仓库的 `users/{userId}/` 目录下，互不干扰）
   - **GitHub 用户名**：填你的 GitHub 用户名
   - **私有数据仓库名**：填 `dgt-my-data`
   - **Token**：粘贴刚才复制的 `github_pat_...`
   - 点击 **「💾 保存配置并测试」**，看到绿色「连接成功 & 双向同步完成」就大功告成了！

> 🔒 **安全说明**：你的 Token 只保存在每台设备自己的浏览器本地，绝不会写入备份文件，也绝不会上传到你的公开代码仓库。

---

### 第 4 步：Google Drive 手动备份兜底

进入软件的 **「☁️ 同步 / 录题 / 教程 → 💾 JSON 备份 / 批量导题」**：
- 点击 **「⬇️ 导出全量备份 (.json)」**，即可把所有进度、模拟考成绩、SM-2 复习记录以及压缩后的 WebP 原题截图打包成一个 `.json` 文件，直接上传到你的 **Google Drive** 永久留底。
- 任何时候换新设备，点击 **「⬆️ 从备份文件恢复」** 选择该文件即可秒级还原！
