# NexDropper

<div align="center">

![Version](https://img.shields.io/badge/version-1.4.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Chrome](https://img.shields.io/badge/Chrome-Extension-yellow.svg)
![Manifest](https://img.shields.io/badge/Manifest-V3-orange.svg)

**一键下载1688商品描述图片的Chrome浏览器扩展**

智能分类 · 批量下载 · 精准定位 · 原图保存

[功能特点](#-功能特点) · [安装使用](#-安装方法) · [技术架构](#-技术架构) · [常见问题](#-常见问题)

</div>

---

## 📋 项目简介

NexDropper 是一个专为电商从业者和选品人员设计的Chrome浏览器扩展工具。它能够快速、准确地从1688商品详情页提取商品描述图片，并自动保存到以商品名称命名的文件夹中，极大提升工作效率。

### 核心优势

- 🎯 **精准定位**：使用Shadow DOM技术，精确锁定商品描述区域图片
- 📦 **智能管理**：自动创建商品文件夹，序号命名（1.jpg, 2.jpg...）
- 🚀 **高效批量**：一键下载所有描述图片，支持并发下载
- 🔍 **原图质量**：自动去除缩略图参数，获取高清原图
- 🛡️ **稳定可靠**：基于Manifest V3标准，兼容最新Chrome版本

---

## ✨ 功能特点

### 1. 精确的图片识别

使用多层级DOM选择器策略：

```javascript
v-detail-p → shadowRoot → #detail → img[usemap^="#_sdmap_"]
```

- 穿透Shadow DOM结构
- 精确匹配描述区域图片
- 自动过滤无关图片（如usemap="#_sdmap_0"）
- 确保只下载商品描述图

### 2. 智能文件管理

**文件夹结构：**
```
Downloads/
└── NexDropper/
    ├── 手机自拍杆C17智能AI跟拍防抖可伸缩云台/
    │   ├── 1.jpg
    │   ├── 2.jpg
    │   ├── 3.jpg
    │   └── ...
    └── 另一个商品名称/
        ├── 1.jpg
        └── ...
```

**命名规则：**
- 文件夹：使用商品标题，自动清理非法字符
- 图片：使用序号（1.jpg, 2.jpg...），保持顺序一致
- 冲突处理：自动覆盖（overwrite），确保最新版本

### 3. 原图下载优化

自动处理图片URL，获取最高质量：

```javascript
// 移除缩略图参数
https://cbu01.alicdn.com/img/xxx_300x300.jpg
  → https://cbu01.alicdn.com/img/xxx.jpg

// 删除尺寸后缀
pathname.replace(/_\d+x\d+\.(jpg|png)$/i, '')
```

### 4. 实时状态反馈

- ✅ 页面类型检测
- 📸 图片数量统计
- 🔄 下载进度提示
- ✨ 成功/失败计数
- 🔍 详细的控制台日志

---

## 📦 安装方法

### 方法一：开发者模式加载（推荐）

#### 步骤1：下载项目

```bash
git clone https://github.com/lihaoz-barry/NexDropper.git
cd NexDropper
```

#### 步骤2：加载扩展

1. 打开Chrome浏览器
2. 访问扩展管理页面：
   - 地址栏输入：`chrome://extensions/`
   - 或：菜单 → 更多工具 → 扩展程序
3. 启用右上角的**开发者模式**开关
4. 点击**加载已解压的扩展程序**
5. 选择项目中的 `src` 文件夹
6. 确认加载

#### 步骤3：验证安装

- 扩展图标应出现在浏览器工具栏
- 图标为蓝色渐变的📦包裹标志
- 鼠标悬停显示："NexDropper - 1688图片采集"

### 方法二：打包安装（可选）

```bash
# 1. 进入src目录
cd src

# 2. 在Chrome扩展页面点击"打包扩展程序"
# 3. 选择src文件夹
# 4. 生成.crx文件
# 5. 拖拽.crx文件到扩展页面安装
```

---

## 📖 使用指南

### 快速开始

#### 1️⃣ 访问1688商品页

访问任意1688商品详情页，例如：
```
https://detail.1688.com/offer/829909782895.html
```

#### 2️⃣ 打开扩展弹窗

点击浏览器工具栏的NexDropper图标

**状态检测：**
- ✅ 绿色："检测到1688商品详情页" → 可以下载
- ⚠️ 黄色："请在1688商品详情页使用" → 无法下载

#### 3️⃣ 开始下载

点击"下载描述图片"按钮

**处理流程：**
```
1. 采集中... → 注入content script
2. 📸 找到 X 张图片 → 显示图片数量
3. 下载中 (X张)... → 后台批量下载
4. ✅ 下载完成 (X张) → 显示成功数量
```

#### 4️⃣ 查看结果

打开下载文件夹：
```
Windows: C:\Users\你的用户名\Downloads\NexDropper\商品名称\
Mac: ~/Downloads/NexDropper/商品名称/
```

### 高级使用

#### 查看详细日志

按 `F12` 打开开发者工具 → Console标签

**日志示例：**
```javascript
🔍 NexDropper v1.4.0 - 开始搜索描述图片
📦 商品名称: 手机自拍杆C17智能AI跟拍防抖可伸缩云台
🔎 找到 1 个 v-detail-p 元素
✅ 找到包含描述图的v-detail-p容器
📸 原始选到的图片数量: 15
✅ 排除不需要的图片后数量: 14
✨ 采集完成: 14 张图片
📥 NexDropper v1.1.0 - 开始下载 14 张图片
📁 目标文件夹: NexDropper/手机自拍杆C17智能AI跟拍防抖可伸缩云台/
✅ 下载成功 [1.jpg]: ID=12345
...
📊 下载完成: {success: true, successCount: 14, errorCount: 0}
```

---

## 🔧 技术架构

### 组件结构

```
src/
├── manifest.json           # 扩展配置文件（Manifest V3）
├── icons/                  # 扩展图标
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── popup/                  # 弹窗界面
│   ├── popup.html         # UI结构
│   ├── popup.css          # 样式表
│   └── popup.js           # 页面检测 + 下载触发
├── content/               # 内容脚本
│   └── content.js         # 页面注入 + 图片采集
└── background/            # 后台服务
    └── background.js      # 文件下载处理
```

### 核心技术

| 技术 | 用途 | 版本 |
|------|------|------|
| **Manifest V3** | Chrome扩展标准 | 最新 |
| **Service Worker** | 后台持久化服务 | ES6+ |
| **Content Script** | 页面DOM操作 | ES6+ |
| **Shadow DOM** | 穿透封装组件 | Web Components |
| **Chrome Downloads API** | 文件下载管理 | chrome.downloads |
| **Chrome Scripting API** | 动态脚本注入 | chrome.scripting |

### 工作流程

```mermaid
sequenceDiagram
    participant User as 用户
    participant Popup as popup.js
    participant Content as content.js
    participant Background as background.js
    participant Chrome as Chrome API

    User->>Popup: 点击扩展图标
    Popup->>Chrome: 检测当前URL
    Chrome-->>Popup: 返回页面信息
    Popup->>User: 显示状态（是否为1688页面）

    User->>Popup: 点击"下载"按钮
    Popup->>Content: 发送COLLECT_IMAGES消息
    Content->>Content: 查找v-detail-p + shadowRoot
    Content->>Content: 过滤usemap图片
    Content-->>Popup: 返回{urls, productName, count}

    Popup->>Background: 发送DOWNLOAD_IMAGES消息
    Background->>Chrome: chrome.downloads.download()
    Background->>Background: 并发下载所有图片
    Chrome-->>Background: 下载完成回调
    Background-->>Popup: 返回{successCount, errorCount}
    Popup->>User: 显示下载结果
```

### 权限说明

```json
{
  "permissions": [
    "activeTab",    // 访问当前活动标签页
    "scripting",    // 动态注入content script
    "downloads"     // 下载文件到本地磁盘
  ],
  "host_permissions": [
    "https://*.1688.com/*",    // 1688网站所有页面
    "https://*.alicdn.com/*"   // 阿里CDN图片资源
  ]
}
```

**安全性说明：**
- ✅ 只访问1688.com域名，不涉及其他网站
- ✅ 仅读取页面图片信息，不修改页面内容
- ✅ 不收集用户隐私数据
- ✅ 所有下载均需用户主动触发

---

## 🔍 DOM选择器策略

### v1.4.0 精确选择器

```javascript
// 1. 定位v-detail-p自定义元素
const detailContainers = document.querySelectorAll("v-detail-p");

// 2. 访问Shadow DOM
const shadow = container.shadowRoot;
const detailDiv = shadow.querySelector("#detail");

// 3. 精确匹配描述图片
const imgs = detailDiv.querySelectorAll(
  'img[style*="display: block"][style*="width: 100.0%"][usemap^="#_sdmap_"]'
);

// 4. 过滤无关图片
const filtered = imgs.filter(img =>
  img.getAttribute("usemap") !== "#_sdmap_0"
);
```

### 选择器特征

| 特征 | 描述 | 示例 |
|------|------|------|
| **Shadow DOM** | 穿透Web Components封装 | `element.shadowRoot` |
| **usemap属性** | 图片热区映射标记 | `usemap="#_sdmap_1"` |
| **样式特征** | 描述图固定样式 | `display: block; width: 100.0%` |
| **容器ID** | 描述区域容器 | `#detail` |

### 兼容性处理

如果1688更新页面结构导致选择器失效：

**临时方案：**
1. 打开浏览器控制台（F12）
2. 手动运行检测脚本：
   ```javascript
   // 查找所有v-detail-p元素
   document.querySelectorAll('v-detail-p');

   // 检查shadowRoot
   document.querySelector('v-detail-p').shadowRoot;
   ```
3. 提Issue反馈新的DOM结构

**长期方案：**
- 开发者会持续监控页面变化
- 及时更新选择器策略
- 发布新版本修复

---

## ⚠️ 常见问题

### Q1: 提示"未找到商品描述区域"？

**可能原因：**
- ❌ 页面还在加载中（JavaScript未完全执行）
- ❌ 商品确实没有描述图片
- ❌ 1688更新了页面结构
- ❌ 页面类型不匹配（如批发市场页、店铺首页）

**解决方法：**
1. 等待页面完全加载（进度条消失）
2. 刷新页面后重试
3. 确认页面URL格式：`https://detail.1688.com/offer/数字.html`
4. 查看控制台错误日志（F12 → Console）
5. 提Issue报告问题页面URL

### Q2: 下载的图片质量不高？

**A：** 扩展已自动获取原图，可能原因：

**情况1：原图本身质量较低**
```javascript
// 1688商家上传的就是低质量图
// 解决：无法改善，建议联系商家
```

**情况2：CDN返回压缩图**
```javascript
// 阿里CDN可能仍返回压缩版本
// 解决：检查下载的图片URL是否包含尺寸参数
```

**验证方法：**
```bash
# 查看下载的图片URL（控制台日志）
# 正常应该是：
https://cbu01.alicdn.com/img/ibank/O1CN01xxx.jpg

# 异常情况：
https://cbu01.alicdn.com/img/ibank/O1CN01xxx_300x300.jpg  # 仍有尺寸后缀
```

### Q3: 部分图片下载失败？

**可能原因：**
- 🔴 图片链接已失效（商家删除）
- 🔴 CDN临时不可用
- 🔴 网络连接问题
- 🔴 Chrome下载权限限制

**诊断步骤：**

1. **查看控制台错误：**
   ```javascript
   ❌ 下载失败 [5.jpg]: FILE_FAILED
   // 可能是权限问题
   ```

2. **检查Chrome下载设置：**
   - chrome://settings/downloads
   - 确保"下载前询问保存位置"已关闭
   - 确保下载文件夹有写入权限

3. **手动测试图片链接：**
   - 复制失败的图片URL
   - 在新标签页打开
   - 查看是否能正常访问

### Q4: 为什么文件夹名称和商品标题不完全一致？

**A：** 为了文件系统兼容性，自动清理了非法字符：

```javascript
// 原标题：
手机自拍杆C17智能AI跟拍|防抖<可伸缩>云台:全自动拍照

// 清理后：
手机自拍杆C17智能AI跟拍-防抖-可伸缩-云台-全自动拍照

// 清理规则：
- 替换非法字符：< > : " / \ | ? *
- 合并多个空格
- 移除末尾的点
- 限制长度100字符
```

### Q5: 可以下载其他电商平台的图片吗？

**A：** 目前仅支持1688.com

**计划支持：**
- [ ] 淘宝（taobao.com）
- [ ] 天猫（tmall.com）
- [ ] 阿里国际站（alibaba.com）
- [ ] 拼多多（pinduoduo.com）

如有需求，请在Issues中投票或提交PR。

### Q6: 扩展占用内存大吗？

**A：** 非常轻量

```
Service Worker: ~2MB（仅下载时激活）
Content Script: ~1MB（仅1688页面注入）
Popup: ~500KB（仅弹窗打开时加载）
```

**优化措施：**
- Service Worker空闲30秒后自动休眠
- Content Script按需注入，不影响其他网页
- 无后台常驻进程

---

## 🚀 开发计划

### 近期计划（v1.5.x）

- [ ] 添加图片预览功能（下载前查看）
- [ ] 支持选择性下载（勾选需要的图片）
- [ ] 下载进度条（实时显示百分比）
- [ ] ZIP打包下载选项（单文件导出）
- [ ] 图片去重功能（跳过重复图片）

### 中期计划（v2.0.x）

- [ ] 支持淘宝/天猫平台
- [ ] 批量下载多个商品（输入URL列表）
- [ ] 云端同步配置
- [ ] 下载历史记录
- [ ] 自定义文件夹模板

### 长期计划（v3.0.x）

- [ ] AI图片分析（自动分类、打标签）
- [ ] 图片编辑功能（裁剪、水印、压缩）
- [ ] 数据导出（Excel表格、JSON格式）
- [ ] 团队协作功能（共享下载任务）
- [ ] 国际化支持（英文、日文界面）

---

## 📝 更新日志

### v1.4.0 (2024-12-01) - 当前版本

**重大改进：**
- ✅ 采用精确usemap选择器，彻底解决图片定位问题
- ✅ 实现Shadow DOM穿透，支持Web Components结构
- ✅ 智能过滤无关图片（排除usemap="#_sdmap_0"）
- ✅ 增强日志输出，便于问题诊断

**技术细节：**
```javascript
// 新选择器
v-detail-p → shadowRoot → #detail → img[usemap^="#_sdmap_"]

// 旧选择器（v1.3.x）
#description img, .od-product-description img  // 不够精确
```

### v1.3.0 (2024-11-28)

**功能更新：**
- ✅ 多层级DOM选择器策略
- ✅ 自动获取原图URL
- ✅ 文件夹名称清理优化

### v1.2.0 (2024-11-25)

**功能更新：**
- ✅ 添加错误统计和详细日志
- ✅ 改进文件扩展名检测
- ✅ 优化下载并发处理

### v1.1.0 (2024-11-20)

**重大变更：**
- ✅ 改用序号命名（1.jpg, 2.jpg...）替代原文件名
- ✅ 简化文件管理，避免文件名冲突

### v1.0.0 (2024-11-15)

**首次发布：**
- ✅ 支持1688商品详情页图片下载
- ✅ 自动创建商品名称文件夹
- ✅ 精准定位描述区域
- ✅ 完善的错误提示

---

## 🤝 贡献指南

欢迎所有形式的贡献！

### 报告Bug

在[Issues页面](https://github.com/lihaoz-barry/NexDropper/issues)提交问题时，请包含：

1. **问题描述**：详细说明遇到的问题
2. **复现步骤**：如何触发该问题
3. **商品URL**：出问题的1688页面链接（如果适用）
4. **错误日志**：控制台截图或文本
5. **环境信息**：
   ```
   Chrome版本：127.0.6533.99
   扩展版本：1.4.0
   操作系统：Windows 11
   ```

### 提交代码

1. **Fork仓库**
   ```bash
   # 点击GitHub页面右上角的Fork按钮
   ```

2. **克隆到本地**
   ```bash
   git clone https://github.com/你的用户名/NexDropper.git
   cd NexDropper
   ```

3. **创建特性分支**
   ```bash
   git checkout -b feature/amazing-feature
   ```

4. **开发和测试**
   ```bash
   # 在Chrome加载src文件夹
   # 测试功能是否正常
   ```

5. **提交更改**
   ```bash
   git add .
   git commit -m "Add: 添加了惊人的新功能"
   ```

6. **推送到GitHub**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **创建Pull Request**
   - 访问你的Fork仓库页面
   - 点击"New Pull Request"
   - 填写PR描述

### 代码规范

- 使用ES6+语法
- 添加必要的注释（中文或英文）
- 遵循现有代码风格
- 确保扩展能正常加载和运行

---

## 📄 许可证

本项目采用 [MIT License](LICENSE) 开源协议。

```
MIT License

Copyright (c) 2024 lihaoz-barry

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## 👨‍💻 作者

**Barry (lihaoz-barry)**

- GitHub: [@lihaoz-barry](https://github.com/lihaoz-barry)
- Email: lihaoz0214@gmail.com

---

## 🙏 致谢

感谢所有使用NexDropper的用户！

特别感谢：
- Chrome扩展开发社区
- 1688平台（提供了丰富的商品资源）
- 所有提交Issue和PR的贡献者

---

## 📞 支持

遇到问题？

- 📖 先查看[常见问题](#-常见问题)
- 🐛 提交[Issue](https://github.com/lihaoz-barry/NexDropper/issues)
- 💬 发送邮件：lihaoz0214@gmail.com

**如果觉得有用，请给个⭐Star支持一下！**

---

<div align="center">

Made with ❤️ by Barry

[⬆ 返回顶部](#nexdropper)

</div>
