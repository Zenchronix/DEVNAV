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
    document.getElementById('btnWorkflow').addEventListener('click', () => switchView('workflow'));
    document.getElementById('btnProWorkflows').addEventListener('click', () => switchView('proworkflows'));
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

    // 按钮 ID 映射（处理特殊命名）
    const btnIdMap = {
        'modules': 'btnModules',
        'workflow': 'btnWorkflow',
        'proworkflows': 'btnProWorkflows',
        'all': 'btnAll',
        'popular': 'btnPopular'
    };
    const btnId = btnIdMap[view] || `btn${view.charAt(0).toUpperCase() + view.slice(1)}`;
    document.getElementById(btnId).classList.add('active');

    // 渲染对应视图
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = '';

    switch(view) {
        case 'modules':
            renderModules();
            break;
        case 'workflow':
            renderWorkflowView();
            break;
        case 'proworkflows':
            renderProWorkflowsView();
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

    // 按顺序渲染每个模块（不包含大佬工作流，它有自己的独立视图）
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
    // 如果是大佬工作流，使用特殊的卡片渲染
    if (site.tags.includes('proworkflows') && site.proInfo) {
        return createProWorkflowCard(site);
    }

    const card = document.createElement('div');
    card.className = 'site-card';
    card.dataset.id = site.id;

    // 生成标签显示
    const tagLabels = site.tags.slice(0, 3).map(tag =>
        `<span class="tag">${getTagLabel(tag)}</span>`
    ).join('');

    // 检查是否已在工作流中
    const workflows = getWorkflowsForSite(site.id);
    const inWorkflow = workflows.length > 0;

    card.innerHTML = `
        <div class="card-header">
            <div class="card-icon">${site.icon || '🔗'}</div>
            <div class="card-actions">
                <button class="action-btn tooltip-btn" onclick="event.stopPropagation(); copyUrl('${site.url}')" data-tooltip="${t('tooltip.copyUrl')}">📋</button>
                <button class="action-btn ${inWorkflow ? 'active' : ''} tooltip-btn" onclick="event.stopPropagation(); showWorkflowModal('${site.id}')" data-tooltip="${t('tooltip.addToWorkflow')}">${inWorkflow ? '✓' : '+'}</button>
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

// ==================== 大佬工作流卡片 ====================
function createProWorkflowCard(site) {
    const card = document.createElement('div');
    card.className = 'site-card pro-workflow-card';
    card.dataset.id = site.id;

    const proInfo = site.proInfo;

    // 工具标签
    const toolTags = proInfo.tools.slice(0, 4).map(tool =>
        `<span class="pro-tool-tag">${escapeHtml(tool)}</span>`
    ).join('');

    // 检查是否已在工作流中
    const workflows = getWorkflowsForSite(site.id);
    const inWorkflow = workflows.length > 0;

    card.innerHTML = `
        <div class="card-header pro-header">
            <div class="pro-avatar">${site.icon || '👤'}</div>
            <div class="card-actions">
                <button class="action-btn tooltip-btn" onclick="event.stopPropagation(); copyUrl('${site.url}')" data-tooltip="${t('tooltip.copyUrl')}">📋</button>
                <button class="action-btn ${inWorkflow ? 'active' : ''} tooltip-btn" onclick="event.stopPropagation(); showWorkflowModal('${site.id}')" data-tooltip="${t('tooltip.addToWorkflow')}">${inWorkflow ? '✓' : '+'}</button>
            </div>
        </div>
        <div class="pro-info">
            <h3 class="card-title pro-name">${escapeHtml(proInfo.name)}</h3>
            <p class="pro-title">${escapeHtml(proInfo.title)}</p>
        </div>
        <p class="card-desc pro-desc">${escapeHtml(site.desc)}</p>
        <div class="pro-tools">
            <span class="pro-tools-label">工具栈:</span>
            <div class="pro-tools-list">${toolTags}</div>
        </div>
        <div class="pro-philosophy">
            <span class="pro-philosophy-icon">💡</span>
            <span class="pro-philosophy-text">${escapeHtml(proInfo.philosophy)}</span>
        </div>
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

// ==================== 工作流功能 ====================
const MAX_WORKFLOWS = 6;

// 获取工作流数据
function getWorkflows() {
    return JSON.parse(localStorage.getItem('devnav_workflows') || '[]');
}

// 保存工作流数据
function saveWorkflows(workflows) {
    localStorage.setItem('devnav_workflows', JSON.stringify(workflows));
}

// 创建工作流
function createWorkflow(name) {
    const workflows = getWorkflows();
    if (workflows.length >= MAX_WORKFLOWS) {
        showToast(`最多只能创建 ${MAX_WORKFLOWS} 个工作流`);
        return false;
    }

    const workflow = {
        id: 'wf_' + Date.now(),
        name: name,
        sites: [],
        createdAt: new Date().toISOString()
    };

    workflows.push(workflow);
    saveWorkflows(workflows);
    showToast('工作流创建成功');
    return true;
}

// 删除工作流
function deleteWorkflow(workflowId) {
    let workflows = getWorkflows();
    workflows = workflows.filter(wf => wf.id !== workflowId);
    saveWorkflows(workflows);
    showToast('工作流已删除');

    if (currentView === 'workflow') {
        renderWorkflowView();
    }
}

// 添加网站到工作流
function addToWorkflow(siteId, workflowId) {
    const workflows = getWorkflows();
    const workflow = workflows.find(wf => wf.id === workflowId);

    if (!workflow) {
        showToast('工作流不存在');
        return false;
    }

    if (workflow.sites.includes(siteId)) {
        showToast('该网站已在工作流中');
        return false;
    }

    workflow.sites.push(siteId);
    saveWorkflows(workflows);
    showToast(`已添加到 "${workflow.name}"`);
    return true;
}

// 从工作流移除网站
function removeFromWorkflow(siteId, workflowId) {
    const workflows = getWorkflows();
    const workflow = workflows.find(wf => wf.id === workflowId);

    if (!workflow) return;

    workflow.sites = workflow.sites.filter(id => id !== siteId);
    saveWorkflows(workflows);
    showToast('已从工作流移除');

    if (currentView === 'workflow') {
        renderWorkflowView();
    }
}

// 检查网站是否在工作流中
function isInWorkflow(siteId, workflowId) {
    const workflows = getWorkflows();
    const workflow = workflows.find(wf => wf.id === workflowId);
    return workflow ? workflow.sites.includes(siteId) : false;
}

// 获取网站所在的工作流
function getWorkflowsForSite(siteId) {
    const workflows = getWorkflows();
    return workflows.filter(wf => wf.sites.includes(siteId));
}

// 显示工作流选择弹窗
function showWorkflowModal(siteId) {
    const workflows = getWorkflows();
    const existing = document.querySelector('.workflow-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.className = 'workflow-modal';

    let content = `
        <div class="workflow-modal-content">
            <div class="workflow-modal-header">
                <h3>添加到工作流</h3>
                <button class="workflow-modal-close" onclick="closeWorkflowModal()">×</button>
            </div>
            <div class="workflow-modal-body">
    `;

    if (workflows.length === 0) {
        content += `<p class="workflow-empty">还没有工作流，先创建一个吧</p>`;
    } else {
        content += `<div class="workflow-list">`;
        workflows.forEach(wf => {
            const isAdded = isInWorkflow(siteId, wf.id);
            content += `
                <div class="workflow-item ${isAdded ? 'added' : ''}" onclick="toggleSiteInWorkflow('${siteId}', '${wf.id}')">
                    <span class="workflow-name">${escapeHtml(wf.name)}</span>
                    <span class="workflow-count">${wf.sites.length}</span>
                    ${isAdded ? '<span class="workflow-check">✓</span>' : ''}
                </div>
            `;
        });
        content += `</div>`;
    }

    // 创建新工作流
    if (workflows.length < MAX_WORKFLOWS) {
        content += `
            <div class="workflow-create">
                <input type="text" id="newWorkflowName" placeholder="新工作流名称" maxlength="20">
                <button onclick="createWorkflowFromModal('${siteId}')">创建</button>
            </div>
        `;
    }

    content += `
            </div>
        </div>
    `;

    modal.innerHTML = content;
    document.body.appendChild(modal);

    // 点击外部关闭
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeWorkflowModal();
    });

    // 聚焦输入框并添加回车事件
    setTimeout(() => {
        const input = document.getElementById('newWorkflowName');
        if (input) {
            input.focus();
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    createWorkflowFromModal(siteId);
                }
            });
        }
    }, 100);
}

// 关闭工作流弹窗
function closeWorkflowModal() {
    const modal = document.querySelector('.workflow-modal');
    if (modal) modal.remove();
}

// 在弹窗中创建工作流
function createWorkflowFromModal(siteId) {
    const input = document.getElementById('newWorkflowName');
    const name = input.value.trim();

    if (!name) {
        showToast('请输入工作流名称');
        return;
    }

    if (createWorkflow(name)) {
        // 创建成功后自动添加网站
        const workflows = getWorkflows();
        const newWorkflow = workflows[workflows.length - 1];
        addToWorkflow(siteId, newWorkflow.id);
        closeWorkflowModal();
    }
}

// 切换网站在工作流中的状态
function toggleSiteInWorkflow(siteId, workflowId) {
    if (isInWorkflow(siteId, workflowId)) {
        removeFromWorkflow(siteId, workflowId);
    } else {
        addToWorkflow(siteId, workflowId);
    }
    // 刷新弹窗
    showWorkflowModal(siteId);
}

// 渲染工作流视图
function renderWorkflowView() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = '';

    const title = document.createElement('h2');
    title.className = 'view-title';
    title.textContent = '我的工作流';
    mainContent.appendChild(title);

    const workflows = getWorkflows();

    // 创建工作流按钮
    if (workflows.length < MAX_WORKFLOWS) {
        const createSection = document.createElement('div');
        createSection.className = 'workflow-create-section';
        createSection.innerHTML = `
            <input type="text" id="workflowNameInput" placeholder="输入工作流名称" maxlength="20" onkeypress="handleWorkflowInputKeypress(event)">
            <button onclick="createWorkflowFromView()">创建工作流</button>
        `;
        mainContent.appendChild(createSection);
    }

    if (workflows.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.innerHTML = `
            <div class="empty-icon">📁</div>
            <p>还没有工作流</p>
            <p class="empty-tip">创建工作流来整理你的工具</p>
        `;
        mainContent.appendChild(empty);
        return;
    }

    // 渲染每个工作流
    workflows.forEach(workflow => {
        const section = document.createElement('section');
        section.className = 'workflow-folder';

        const header = document.createElement('div');
        header.className = 'workflow-folder-header';
        header.innerHTML = `
            <div class="workflow-folder-info">
                <span class="workflow-folder-icon">📁</span>
                <span class="workflow-folder-name">${escapeHtml(workflow.name)}</span>
                <span class="workflow-folder-count">${workflow.sites.length}</span>
            </div>
            <button class="workflow-delete-btn" onclick="deleteWorkflow('${workflow.id}')" title="删除工作流">🗑</button>
        `;
        section.appendChild(header);

        if (workflow.sites.length === 0) {
            const emptySites = document.createElement('div');
            emptySites.className = 'workflow-sites-empty';
            emptySites.textContent = '暂无网站，从模块中添加';
            section.appendChild(emptySites);
        } else {
            const grid = document.createElement('div');
            grid.className = 'module-grid';

            workflow.sites.forEach(siteId => {
                const site = SITES_DATABASE.find(s => s.id === siteId);
                if (site) {
                    const card = createWorkflowSiteCard(site, workflow.id);
                    grid.appendChild(card);
                }
            });

            section.appendChild(grid);
        }

        mainContent.appendChild(section);
    });
}

// 处理工作流输入框回车事件
function handleWorkflowInputKeypress(e) {
    if (e.key === 'Enter') {
        createWorkflowFromView();
    }
}

// 在工作流视图中创建工作流
function createWorkflowFromView() {
    const input = document.getElementById('workflowNameInput');
    const name = input.value.trim();

    if (!name) {
        showToast('请输入工作流名称');
        return;
    }

    if (createWorkflow(name)) {
        input.value = '';
        renderWorkflowView();
    }
}

// 创建工作流专用卡片（带移除按钮）
function createWorkflowSiteCard(site, workflowId) {
    const card = document.createElement('div');
    card.className = 'site-card';
    card.dataset.id = site.id;

    const tagLabels = site.tags.slice(0, 3).map(tag =>
        `<span class="tag">${getTagLabel(tag)}</span>`
    ).join('');

    card.innerHTML = `
        <div class="card-header">
            <div class="card-icon">${site.icon || '🔗'}</div>
            <div class="card-actions">
                <button class="action-btn tooltip-btn" onclick="event.stopPropagation(); copyUrl('${site.url}')" data-tooltip="${t('tooltip.copyUrl')}">📋</button>
                <button class="action-btn tooltip-btn" onclick="event.stopPropagation(); removeFromWorkflow('${site.id}', '${workflowId}')" data-tooltip="${t('tooltip.removeFromWorkflow')}">✕</button>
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

// ==================== 大佬工作流视图 ====================
function renderProWorkflowsView() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = '';

    const title = document.createElement('h2');
    title.className = 'view-title';
    title.textContent = t('views.proworkflows');
    mainContent.appendChild(title);

    // 添加介绍文字
    const intro = document.createElement('p');
    intro.className = 'proworkflows-intro';
    intro.innerHTML = t('proworkflows.intro');
    mainContent.appendChild(intro);

    // 获取所有大佬工作流网站
    const proSites = SITES_DATABASE.filter(site => site.tags.includes('proworkflows'));

    const grid = document.createElement('div');
    grid.className = 'module-grid';

    proSites.forEach(site => {
        const card = createProWorkflowCard(site);
        grid.appendChild(card);
    });

    mainContent.appendChild(grid);
}
