// DevNav - Internationalization
// 中英文双语支持

const I18N = {
    zh: {
        // 品牌
        brand: 'DevNav',
        tagline: '开发者导航',

        // 导航
        nav: {
            modules: '模块浏览',
            popular: '热门推荐',
            all: '全部网站',
            workflow: '我的工作流',
            proworkflows: '大佬工作流',
        },

        // 操作
        actions: {
            expandAll: '展开全部',
            collapseAll: '折叠全部',
            copy: '复制链接',
            favorite: '收藏',
            unfavorite: '取消收藏',
        },

        // 统计
        stats: {
            tools: '工具',
            categories: '分类',
        },

        // 搜索
        search: {
            placeholder: '搜索框架、工具、资源...',
            shortcut: '快捷键',
            noResults: '未找到结果',
            tryKeywords: '试试：react, database, api, design...',
        },

        // 模块名称
        modules: {
            frontend: '前端开发',
            backend: '后端开发',
            mobile: '移动端',
            design: '设计资源',
            devtools: '开发工具',
            ai: 'AI / 机器学习',
            cloud: '云服务',
            learning: '学习资源',
            community: '技术社区',
            api: 'API / 数据',
            proworkflows: '大佬工作流',
        },

        // 模块描述
        descriptions: {
            frontend: 'HTML、CSS、JavaScript、框架与构建工具',
            backend: '服务器、数据库、API、后端语言',
            mobile: 'iOS、Android、小程序、跨平台开发',
            design: 'UI/UX设计工具、灵感、图标、配色',
            devtools: '编辑器、IDE、调试工具、效率工具',
            ai: 'AI工具、大模型、机器学习框架',
            cloud: '云服务器、部署平台、CDN、监控',
            learning: '教程、文档、在线课程、技术博客',
            community: '代码托管、技术社区、问答平台',
            api: '第三方API、数据服务、测试工具',
            proworkflows: '知名开发者的工具链、工作流与效率配置推荐',
        },

        // 提示
        toast: {
            expanded: '已展开',
            collapsed: '已折叠',
            expandAll: '已全部展开',
            collapseAll: '已全部折叠',
            urlCopied: '链接已复制',
            addedToFavorites: '已添加到收藏',
            removedFromFavorites: '已取消收藏',
        },

        // 视图标题
        views: {
            search: '搜索结果',
            popular: '热门推荐',
            all: '全部网站',
            proworkflows: '大佬工作流',
        },

        // 单位
        units: {
            sites: '个网站',
        },

        // 工具提示
        tooltip: {
            copyUrl: '复制链接',
            addToWorkflow: '加入工作流',
            removeFromWorkflow: '从工作流移除',
        },

        // 大佬工作流
        proworkflows: {
            intro: '探索知名开发者的工具链、工作流配置和效率哲学。点击卡片访问他们的主页，或加入你的工作流收藏。',
        },
    },

    en: {
        // Brand
        brand: 'DevNav',
        tagline: 'Developer Navigation',

        // Navigation
        nav: {
            modules: 'Modules',
            popular: 'Popular',
            all: 'All Sites',
            workflow: 'My Workflows',
            proworkflows: 'Pro Workflows',
        },

        // Actions
        actions: {
            expandAll: 'Expand All',
            collapseAll: 'Collapse',
            copy: 'Copy URL',
            favorite: 'Favorite',
            unfavorite: 'Unfavorite',
        },

        // Stats
        stats: {
            tools: 'Tools',
            categories: 'Categories',
        },

        // Search
        search: {
            placeholder: 'Search frameworks, tools, resources...',
            shortcut: 'shortcut',
            noResults: 'No results found',
            tryKeywords: 'Try: react, database, api, design...',
        },

        // Module Names
        modules: {
            frontend: 'Frontend',
            backend: 'Backend',
            mobile: 'Mobile',
            design: 'Design',
            devtools: 'DevTools',
            ai: 'AI / ML',
            cloud: 'Cloud',
            learning: 'Learning',
            community: 'Community',
            api: 'API / Data',
            proworkflows: 'Pro Workflows',
        },

        // Module Descriptions
        descriptions: {
            frontend: 'HTML, CSS, JavaScript, frameworks & build tools',
            backend: 'Servers, databases, APIs & backend languages',
            mobile: 'iOS, Android, mini-programs & cross-platform',
            design: 'UI/UX tools, inspiration, icons & color palettes',
            devtools: 'Editors, IDEs, debuggers & productivity tools',
            ai: 'AI tools, LLMs & machine learning frameworks',
            cloud: 'Cloud hosting, deployment, CDN & monitoring',
            learning: 'Tutorials, docs, courses & tech blogs',
            community: 'Code hosting, tech communities & forums',
            api: 'Third-party APIs, data services & testing tools',
            proworkflows: 'Famous developers\' toolchain, workflows & productivity setups',
        },

        // Toast Messages
        toast: {
            expanded: 'Expanded',
            collapsed: 'Collapsed',
            expandAll: 'All modules expanded',
            collapseAll: 'All modules collapsed',
            urlCopied: 'URL copied',
            addedToFavorites: 'Added to favorites',
            removedFromFavorites: 'Removed from favorites',
        },

        // View Titles
        views: {
            search: 'Search Results',
            popular: 'Popular',
            all: 'All Sites',
            proworkflows: 'Pro Workflows',
        },

        // Units
        units: {
            sites: 'sites',
        },

        // Tooltip
        tooltip: {
            copyUrl: 'Copy URL',
            addToWorkflow: 'Add to Workflow',
            removeFromWorkflow: 'Remove from Workflow',
        },

        // Pro Workflows
        proworkflows: {
            intro: 'Explore famous developers\' toolchain, workflow configurations, and productivity philosophies. Click cards to visit their homepages or add to your workflow collection.',
        },
    },
};

// 当前语言
let currentLang = localStorage.getItem('devnav_lang') || 'zh';

// 获取翻译
function t(key) {
    const keys = key.split('.');
    let value = I18N[currentLang];
    for (const k of keys) {
        value = value?.[k];
        if (!value) break;
    }
    return value || key;
}

// 切换语言
function toggleLanguage() {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    localStorage.setItem('devnav_lang', currentLang);
    updateUI();
    return currentLang;
}

// 设置语言
function setLanguage(lang) {
    if (I18N[lang]) {
        currentLang = lang;
        localStorage.setItem('devnav_lang', lang);
        updateUI();
    }
}

// 更新界面
function updateUI() {
    // 更新品牌
    document.querySelector('.logo-text h1').textContent = t('brand');
    document.querySelector('.logo-text p').textContent = t('tagline').toUpperCase();

    // 更新导航
    document.querySelector('#btnModules .nav-text').textContent = t('nav.modules');
    document.querySelector('#btnPopular .nav-text').textContent = t('nav.popular');
    document.querySelector('#btnAll .nav-text').textContent = t('nav.all');

    const btnWorkflowText = document.querySelector('#btnWorkflow .nav-text');
    if (btnWorkflowText) btnWorkflowText.textContent = t('nav.workflow');

    const btnProWorkflowsText = document.querySelector('#btnProWorkflows .nav-text');
    if (btnProWorkflowsText) btnProWorkflowsText.textContent = t('nav.proworkflows');

    // 更新操作按钮
    const actionBtns = document.querySelectorAll('.sidebar-action-btn');
    if (actionBtns[0]) actionBtns[0].textContent = t('actions.expandAll');
    if (actionBtns[1]) actionBtns[1].textContent = t('actions.collapseAll');

    // 更新统计标签
    const statLabels = document.querySelectorAll('.stat-label');
    if (statLabels[0]) statLabels[0].textContent = t('stats.tools');
    if (statLabels[1]) statLabels[1].textContent = t('stats.categories');

    // 更新搜索框
    document.getElementById('searchInput').placeholder = t('search.placeholder');
    document.querySelector('.search-shortcut').textContent = '⌘K';

    // 更新页脚
    document.querySelector('.sidebar-footer p').innerHTML =
        `<kbd>⌘</kbd> <kbd>K</kbd> ${t('search.shortcut')}`;

    // 更新语言切换按钮
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
        langBtn.textContent = currentLang === 'zh' ? 'EN' : '中';
    }

    // 重新渲染当前视图
    if (typeof currentView !== 'undefined') {
        switchView(currentView);
    }
}

// 获取模块翻译
function getModuleTranslation(moduleId) {
    return {
        title: t(`modules.${moduleId}`),
        desc: t(`descriptions.${moduleId}`),
    };
}

// 初始化语言
document.addEventListener('DOMContentLoaded', () => {
    updateUI();
});
