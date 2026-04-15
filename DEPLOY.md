# DevNav Netlify 部署指南

## 🚀 三种部署方式（任选其一）

---

## 方式一：Git 部署（推荐 ⭐）

最适合持续更新，代码提交自动部署。

### 步骤 1：初始化 Git 仓库

```bash
cd /Users/kangbotao/Desktop/WebShelf

# 初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: DevNav v1.0"
```

### 步骤 2：创建 GitHub 仓库

1. 打开 [github.com/new](https://github.com/new)
2. 仓库名填 `devnav`（或任意名字）
3. 选择 **Public**（免费）或 **Private**
4. 点击 **Create repository**

### 步骤 3：推送代码到 GitHub

```bash
# 添加远程仓库（用你的用户名替换 YOUR_USERNAME）
git remote add origin https://github.com/YOUR_USERNAME/devnav.git

# 推送
git push -u origin main
```

### 步骤 4：连接 Netlify

1. 打开 [app.netlify.com](https://app.netlify.com)
2. 点击 **Add new site** → **Import an existing project**
3. 选择 **GitHub**，授权访问
4. 找到你的 `devnav` 仓库，点击选择
5. **Build settings** 保持默认：
   - Build command: 留空
   - Publish directory: `.`（点，表示根目录）
6. 点击 **Deploy site**

✅ 完成！等待 1-2 分钟，网站就上线了！

### 后续更新（自动部署）

之后只要修改代码并推送，Netlify 会自动重新部署：

```bash
git add .
git commit -m "Update: 新增 XX 功能"
git push
```

---

## 方式二：拖拽部署（最快 ⚡）

适合快速测试，不用 Git。

### 步骤 1：打包项目

```bash
cd /Users/kangbotao/Desktop/WebShelf

# 创建 zip 文件（排除隐藏文件）
zip -r devnav.zip index.html css/ js/ netlify.toml README.md

# 或者在 Finder 中：
# 选中所有文件 → 右键 → 压缩
```

### 步骤 2：上传 Netlify

1. 打开 [app.netlify.com/drop](https://app.netlify.com/drop)
2. 把 `devnav.zip` 直接拖入页面
3. 等待上传完成

✅ 完成！立即获得一个随机域名网站！

---

## 方式三：Netlify CLI（极客 🖥️）

适合命令行爱好者。

### 安装 CLI

```bash
npm install -g netlify-cli
```

### 登录并部署

```bash
cd /Users/kangbotao/Desktop/WebShelf

# 登录
netlify login

# 初始化（选择 "Create & configure a new site"）
netlify init

# 部署
netlify deploy --prod
```

---

## 🌐 配置自定义域名（可选）

### 方法一：使用 Netlify 子域名

1. 进入 [Netlify Dashboard](https://app.netlify.com)
2. 点击你的站点 → **Domain settings**
3. 点击 **Options** → **Edit site name**
4. 改成你喜欢的名字，如 `devnav-tool`
5. 域名变为：`devnav-tool.netlify.app`

### 方法二：绑定自己的域名

1. 在 **Domain settings** 点击 **Add custom domain**
2. 输入你的域名，如 `devnav.yourname.com`
3. 按提示添加 DNS 记录
4. 等待 DNS 生效（通常几分钟到几小时）

---

## 🔧 配置文件说明

项目已包含 `netlify.toml`，功能：

```toml
# 缓存静态资源（加速访问）
# 支持 SPA 路由（刷新不 404）
# 安全响应头
```

---

## 📱 验证部署成功

打开你的域名，检查：

- [ ] 页面正常加载
- [ ] 搜索功能可用
- [ ] 模块折叠/展开正常
- [ ] 语言切换正常
- [ ] 移动端适配良好

---

## 🆘 常见问题

### Q: 部署后显示 404？
**A:** 确保 `netlify.toml` 文件已上传，里面配置了 SPA 路由。

### Q: 样式没生效？
**A:** 检查 CSS 文件路径是否正确，应为相对路径 `./css/`

### Q: 如何更新网站？
**A:** 
- Git 方式：推送新代码自动更新
- 拖拽方式：重新拖拽上传

### Q: 免费版有限制吗？
**A:** 
- 带宽：100GB/月（个人完全够用）
- 构建：300 分钟/月
- 自定义域名：✅ 支持

---

## 🎉 部署成功后的优化

### 1. 配置 HTTPS（自动）
Netlify 自动提供 SSL 证书，无需配置。

### 2. 启用分支预览
在 Git 推送时自动创建预览链接：
```bash
git checkout -b feature/new-ui
git push origin feature/new-ui
```
Netlify 会自动生成预览链接！

### 3. 表单收集（可选）
如果想收集用户反馈，添加表单：
```html
<form name="feedback" netlify>
  <input type="text" name="message" placeholder="建议...">
  <button type="submit">提交</button>
</form>
```

---

## 📞 需要帮助？

- Netlify 文档：[docs.netlify.com](https://docs.netlify.com)
- 社区论坛：[answers.netlify.com](https://answers.netlify.com)

**祝 DevNav 上线顺利！** 🚀✨
