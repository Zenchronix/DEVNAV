#!/bin/bash
# DevNav 一键部署脚本

echo "🚀 DevNav Netlify 部署助手"
echo "=========================="
echo ""

# 检查是否在正确目录
if [ ! -f "index.html" ]; then
    echo "❌ 错误：请在 WebShelf 目录下运行此脚本"
    exit 1
fi

# 方式选择
echo "选择部署方式："
echo "1) Git + GitHub + Netlify (推荐，自动更新)"
echo "2) 打包 ZIP 拖拽上传 (最快)"
echo "3) Netlify CLI 命令行"
echo ""
read -p "输入数字 (1-3): " choice

case $choice in
    1)
        echo ""
        echo "📦 方式一：Git 部署"
        echo "-------------------"

        # 检查 Git
        if ! command -v git &> /dev/null; then
            echo "❌ 请先安装 Git: https://git-scm.com"
            exit 1
        fi

        # 初始化 Git
        if [ ! -d ".git" ]; then
            echo "📝 初始化 Git 仓库..."
            git init
            git add .
            git commit -m "🎉 DevNav v1.0 Initial Release"
        else
            echo "✅ Git 仓库已存在"
        fi

        echo ""
        echo "📋 接下来请按以下步骤操作："
        echo ""
        echo "1. 访问 https://github.com/new 创建新仓库"
        echo "   仓库名建议: devnav"
        echo "   选择 Public 或 Private"
        echo ""
        echo "2. 创建后复制仓库地址，运行："
        echo "   git remote add origin https://github.com/YOUR_USERNAME/devnav.git"
        echo "   git push -u origin main"
        echo ""
        echo "3. 访问 https://app.netlify.com"
        echo "   点击 'Add new site' → 'Import from Git'"
        echo "   选择你的 devnav 仓库"
        echo "   直接点击 Deploy（无需修改设置）"
        echo ""
        echo "✨ 完成！每次 git push 都会自动更新网站"
        ;;

    2)
        echo ""
        echo "📦 方式二：ZIP 打包"
        echo "-------------------"

        # 创建部署包
        echo "📦 正在打包..."
        zip -r devnav-deploy.zip index.html css/ js/ netlify.toml README.md -x "*.DS_Store" -x "*/.git/*"

        echo ""
        echo "✅ 打包完成: devnav-deploy.zip"
        echo ""
        echo "📋 接下来："
        echo "1. 打开 https://app.netlify.com/drop"
        echo "2. 将 devnav-deploy.zip 拖入页面"
        echo "3. 等待上传完成，立即获得网站链接"
        echo ""
        echo "💡 提示：拖拽方式不支持自动更新"
        echo "   建议后续使用 Git 方式重新部署"
        ;;

    3)
        echo ""
        echo "📦 方式三：Netlify CLI"
        echo "----------------------"

        # 检查 Node.js
        if ! command -v node &> /dev/null; then
            echo "❌ 请先安装 Node.js: https://nodejs.org"
            exit 1
        fi

        # 安装 CLI
        if ! command -v netlify &> /dev/null; then
            echo "📥 安装 Netlify CLI..."
            npm install -g netlify-cli
        fi

        echo ""
        echo "🔐 登录 Netlify..."
        netlify login

        echo ""
        echo "🏗️ 初始化站点..."
        netlify init

        echo ""
        echo "🚀 部署..."
        netlify deploy --prod

        echo ""
        echo "✅ 完成！"
        ;;

    *)
        echo "❌ 无效选择"
        exit 1
        ;;
esac

echo ""
echo "🎉 DevNav 即将上线！"
