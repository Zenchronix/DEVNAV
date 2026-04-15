// WebShelf - 模块化应用主逻辑

// 全局状态
let currentView = 'modules'; // 'modules' | 'all' | 'search'
let currentSearchQuery = '';

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
    renderModules();
    setupEventListeners();
    loadSavedSites();
    setupKeyboardShortcuts();
});

// ==================== 事件监听 ====================
function setupEventListeners() {
    // 搜索框
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', debounce((e) => {
        handleSearch(e.target.value);
    }, 300));

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch(e.target.value);
        }
    });

    // 导航按钮
    document.getElementById('btnModules').addEventListener('click', () => switchView('modules'));
    document.getElementById('btnAll').addEventListener('click', () => switchView('all'));
    document.getElementById('btnPopular').addEventListener('click', () => switchView('popular'));
}

// ==================== 视图切换 ====================
function switchView(view) {
    currentView = view;

    // 更新按钮状态
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`btn${view.charAt(0).toUpperCase() + view.slice(1)}`).classList.add('active');

    // 渲染对应视图
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = '';

    switch(view) {
        case 'modules':
            renderModules();
            break;
        case 'all':
            renderAllSites();
            break;
        case 'popular':
            renderPopularSites();
            break;
    }
}

// ==================== 模块视图 ====================
function renderModules() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = '';

    // 按顺序渲染每个模块
    const moduleOrder = ['frontend', 'backend', 'mobile', 'design', 'devtools', 'ai', 'cloud', 'learning', 'community', 'api'];

    moduleOrder.forEach(moduleId => {
        const module = MODULES[moduleId];
        if (!module) return;

        const sites = getSitesByModule(moduleId);
        if (sites.length === 0) return;

        const moduleSection = createModuleSection(module, sites);
        mainContent.appendChild(moduleSection);
    });
}

function createModuleSection(module, sites) {
    const section = document.createElement('section');
    section.className = 'module-section';
    section.dataset.moduleId = module.id;

    // 检查是否已折叠（从localStorage读取）
    const collapsedModules = JSON.parse(localStorage.getItem('devnav_collapsed') || '[]');
    const isCollapsed = collapsedModules.includes(module.id);

    // 获取双语翻译
    const translation = getModuleTranslation(module.id);

    // 模块头部（可点击折叠）- 使用双语
    const header = document.createElement('div');
    header.className = 'module-header collapsible';
    if (isCollapsed) header.classList.add('collapsed');
    header.dataset.module = module.id;
    header.innerHTML = `
        <div class="module-title">
            <h2><span class="icon">${module.title.split(' ')[0]}</span> ${translation.title}</h2>
            <div class="module-meta">
                <span class="module-count">${sites.length} ${t('units.sites')}</span>
                <span class="collapse-icon">▾</span>
            </div>
        </div>
        <p class="module-desc">${translation.desc}</p>
    `;

    // 点击头部折叠/展开
    header.addEventListener('click', () => {
        toggleModuleCollapse(module.id, section, header);
    });

    // 网站网格容器（用于动画）
    const contentWrapper = document.createElement('div');
    contentWrapper.className = 'module-content-wrapper';
    if (isCollapsed) contentWrapper.classList.add('collapsed');

    // 网站网格
    const grid = document.createElement('div');
    grid.className = 'module-grid';

    // 限制初始显示数量，添加"展开"功能
    const initialDisplay = 8;
    const displaySites = sites.slice(0, initialDisplay);
    const hasMore = sites.length > initialDisplay;

    displaySites.forEach(site => {
        const card = createSiteCard(site);
        grid.appendChild(card);
    });

    contentWrapper.appendChild(grid);

    // 添加"展开更多"按钮
    if (hasMore) {
        const expandBtn = document.createElement('button');
        expandBtn.className = 'expand-btn';
        expandBtn.innerHTML = `展开更多 (${sites.length - initialDisplay}) ▼`;
        expandBtn.onclick = (e) => {
            e.stopPropagation();
            const remainingSites = sites.slice(initialDisplay);
            remainingSites.forEach(site => {
                const card = createSiteCard(site);
                grid.appendChild(card);
            });
            expandBtn.remove();
        };
        contentWrapper.appendChild(expandBtn);
    }

    section.appendChild(header);
    section.appendChild(contentWrapper);

    return section;
}

// 切换模块折叠状态
function toggleModuleCollapse(moduleId, section, header) {
    const contentWrapper = section.querySelector('.module-content-wrapper');
    const isCurrentlyCollapsed = contentWrapper.classList.contains('collapsed');

    // 获取当前所有折叠的模块
    let collapsedModules = JSON.parse(localStorage.getItem('devnav_collapsed') || '[]');

    if (isCurrentlyCollapsed) {
        // 展开
        contentWrapper.classList.remove('collapsed');
        header.classList.remove('collapsed');
        collapsedModules = collapsedModules.filter(id => id !== moduleId);
        showToast(t('toast.expanded'));
    } else {
        // 折叠
        contentWrapper.classList.add('collapsed');
        header.classList.add('collapsed');
        if (!collapsedModules.includes(moduleId)) {
            collapsedModules.push(moduleId);
        }
        showToast(t('toast.collapsed'));
    }

    // 保存到localStorage
    localStorage.setItem('devnav_collapsed', JSON.stringify(collapsedModules));
}

// 展开所有模块
function expandAllModules() {
    document.querySelectorAll('.module-section').forEach(section => {
        const contentWrapper = section.querySelector('.module-content-wrapper');
        const header = section.querySelector('.module-header');
        contentWrapper.classList.remove('collapsed');
        header.classList.remove('collapsed');
    });
    localStorage.removeItem('devnav_collapsed');
    showToast(t('toast.expandAll'));
}

// 折叠所有模块
function collapseAllModules() {
    const collapsedModules = [];
    document.querySelectorAll('.module-section').forEach(section => {
        const moduleId = section.dataset.moduleId;
        const contentWrapper = section.querySelector('.module-content-wrapper');
        const header = section.querySelector('.module-header');
        contentWrapper.classList.add('collapsed');
        header.classList.add('collapsed');
        collapsedModules.push(moduleId);
    });
    localStorage.setItem('webshelf_collapsed', JSON.stringify(collapsedModules));
    showToast('All modules collapsed');
}

// ==================== 所有网站视图 ====================
function renderAllSites() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = '';

    const title = document.createElement('h2');
    title.className = 'view-title';
    title.textContent = t('views.all');
    mainContent.appendChild(title);

    // 添加字母索引
    const indexBar = document.createElement('div');
    indexBar.className = 'alpha-index';

    // 按首字母分组
    const grouped = {};
    SITES_DATABASE.forEach(site => {
        const firstChar = site.name.charAt(0).toUpperCase();
        if (!grouped[firstChar]) grouped[firstChar] = [];
        grouped[firstChar].push(site);
    });

    Object.keys(grouped).sort().forEach(char => {
        const link = document.createElement('a');
        link.href = `#alpha-${char}`;
        link.textContent = char;
        link.onclick = (e) => {
            e.preventDefault();
            document.getElementById(`alpha-${char}`).scrollIntoView({ behavior: 'smooth' });
        };
        indexBar.appendChild(link);
    });

    mainContent.appendChild(indexBar);

    // 渲染分组
    Object.keys(grouped).sort().forEach(char => {
        const group = document.createElement('div');
        group.className = 'alpha-group';
        group.id = `alpha-${char}`;

        const title = document.createElement('h3');
        title.className = 'alpha-title';
        title.textContent = char;
        group.appendChild(title);

        const grid = document.createElement('div');
        grid.className = 'module-grid';

        grouped[char].forEach(site => {
            const card = createSiteCard(site);
            grid.appendChild(card);
        });

        group.appendChild(grid);
        mainContent.appendChild(group);
    });
}

// ==================== 热门网站视图 ====================
function renderPopularSites() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = '';

    const title = document.createElement('h2');
    title.className = 'view-title';
    title.textContent = t('views.popular');
    mainContent.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'module-grid';

    const popularSites = getPopularSites();
    popularSites.forEach(site => {
        const card = createSiteCard(site);
        grid.appendChild(card);
    });

    mainContent.appendChild(grid);
}

// ==================== 搜索功能 ====================
function handleSearch(query) {
    currentSearchQuery = query.trim();

    if (!currentSearchQuery) {
        switchView('modules');
        return;
    }

    const results = searchSites(currentSearchQuery);
    renderSearchResults(results);
}

function renderSearchResults(results) {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = '';

    // 更新导航按钮
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    const title = document.createElement('h2');
    title.className = 'view-title';
    title.innerHTML = `${t('views.search')}: "${escapeHtml(currentSearchQuery)}" <span class="count">${results.length}</span>`;
    mainContent.appendChild(title);

    if (results.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.innerHTML = `
            <div class="empty-icon">⌘</div>
            <p>${t('search.noResults')}</p>
            <p class="empty-tip">${t('search.tryKeywords')}</p>
        `;
        mainContent.appendChild(empty);
        return;
    }

    const grid = document.createElement('div');
    grid.className = 'module-grid';

    results.forEach(site => {
        const card = createSiteCard(site);
        grid.appendChild(card);
    });

    mainContent.appendChild(grid);
}

// ==================== 网站卡片 ====================
function createSiteCard(site) {
    const card = document.createElement('div');
    card.className = 'site-card';
    card.dataset.id = site.id;

    // 生成标签显示
    const tagLabels = site.tags.slice(0, 3).map(tag =>
        `<span class="tag">${getTagLabel(tag)}</span>`
    ).join('');

    card.innerHTML = `
        <div class="card-header">
            <div class="card-icon">${site.icon || '🔗'}</div>
            <div class="card-actions">
                <button class="action-btn" onclick="event.stopPropagation(); copyUrl('${site.url}')" title="复制链接">📋</button>
                <button class="action-btn" onclick="event.stopPropagation(); toggleFavorite('${site.id}')" title="收藏">${isFavorite(site.id) ? '⭐' : '☆'}</button>
            </div>
        </div>
        <h3 class="card-title">${escapeHtml(site.name)}</h3>
        <p class="card-desc">${escapeHtml(site.desc)}</p>
        <div class="card-tags">${tagLabels}</div>
    `;

    card.onclick = () => {
        window.open(site.url, '_blank');
    };

    return card;
}

// ==================== 工具函数 ====================
function copyUrl(url) {
    navigator.clipboard.writeText(url).then(() => {
        showToast('URL copied');
    });
}

function toggleFavorite(siteId) {
    let favorites = JSON.parse(localStorage.getItem('devnav_favorites') || '[]');

    if (favorites.includes(siteId)) {
        favorites = favorites.filter(id => id !== siteId);
        showToast(t('toast.removedFromFavorites'));
    } else {
        favorites.push(siteId);
        showToast(t('toast.addedToFavorites'));
    }

    localStorage.setItem('devnav_favorites', JSON.stringify(favorites));

    // 刷新当前视图
    if (currentView === 'modules') {
        renderModules();
    }
}

function isFavorite(siteId) {
    const favorites = JSON.parse(localStorage.getItem('devnav_favorites') || '[]');
    return favorites.includes(siteId);
}

function getTagLabel(tag) {
    const labels = {
        frontend: '前端',
        backend: '后端',
        mobile: '移动',
        design: '设计',
        devtools: '工具',
        learning: '学习',
        community: '社区',
        cloud: '云',
        api: 'API',
        ai: 'AI',
        javascript: 'JS',
        python: 'Python',
        framework: '框架',
        database: '数据库'
    };
    return labels[tag] || tag;
}

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==================== 本地存储 ====================
function loadSavedSites() {
    // 可以在这里加载用户自定义添加的网站
    const customSites = JSON.parse(localStorage.getItem('devnav_custom_sites') || '[]');
    if (customSites.length > 0) {
        SITES_DATABASE.push(...customSites);
    }
}

function saveCustomSite(site) {
    const customSites = JSON.parse(localStorage.getItem('devnav_custom_sites') || '[]');
    customSites.push(site);
    localStorage.setItem('devnav_custom_sites', JSON.stringify(customSites));
}

// ==================== 键盘快捷键 ====================
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Cmd/Ctrl + K 聚焦搜索
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            document.getElementById('searchInput').focus();
        }

        // Esc 清除搜索
        if (e.key === 'Escape') {
            const searchInput = document.getElementById('searchInput');
            if (searchInput.value) {
                searchInput.value = '';
                handleSearch('');
            }
            searchInput.blur();
        }

        // 数字键切换视图
        if (!e.metaKey && !e.ctrlKey && !e.altKey) {
            switch(e.key) {
                case '1':
                    e.preventDefault();
                    switchView('modules');
                    break;
                case '2':
                    e.preventDefault();
                    switchView('popular');
                    break;
                case '3':
                    e.preventDefault();
                    switchView('all');
                    break;
            }
        }
    });
}

// ==================== 平滑滚动到顶部 ====================
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== 随机推荐 ====================
function getRandomRecommendation() {
    const randomSites = getRandomSites(3);
    const siteNames = randomSites.map(s => s.name).join(', ');
    showToast(`💡 试试: ${siteNames}`);
}
