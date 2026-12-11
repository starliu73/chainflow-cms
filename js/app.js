// ========== ChainFlow CMS App ==========

let currentMode = 'portal';
let currentPage = 'dashboard';
let currentPortalPage = 'home';
let editorTags = [];
let editingArticleId = null;
let portalSearchQuery = '';

// ========== Init ==========
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    initSidebar();
    initNavigation();
    initDatetime();
    initSearch();
    initPortalSearch();
    initReadingProgress();
    renderPortal('home');
});

// ========== Mode Switching ==========
function switchMode(mode) {
    currentMode = mode;
    document.getElementById('portal').style.display = mode === 'portal' ? '' : 'none';
    document.getElementById('admin').style.display = mode === 'admin' ? 'flex' : 'none';
    if (mode === 'admin') {
        renderPage('dashboard');
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        document.querySelector('.nav-item[data-page="dashboard"]')?.classList.add('active');
    } else {
        renderPortal(currentPortalPage || 'home');
    }
}

// ========== Toast ==========
function showToast(msg, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = {
        success: '<svg class="toast-icon" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M7 10L9 12L13 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
        warning: '<svg class="toast-icon" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M10 6V11M10 14V14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
        danger: '<svg class="toast-icon" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M7 7L13 13M13 7L7 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
        info: '<svg class="toast-icon" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M10 9V13M10 7V7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    };
    toast.innerHTML = `${icons[type] || icons.info}<span class="toast-msg">${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'toastOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ========== Reading Progress ==========
function initReadingProgress() {
    window.addEventListener('scroll', () => {
        const bar = document.getElementById('readingProgress');
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = pct + '%';
    });
}

// ========== Portal Navigation ==========
function portalNavigate(page) {
    currentPortalPage = page;
    document.querySelectorAll('.portal-nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector(`.portal-nav-link[data-portal="${page}"]`)?.classList.add('active');
    renderPortal(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
    const nav = document.querySelector('.portal-nav');
    nav.style.display = nav.style.display === 'flex' ? '' : 'flex';
    nav.style.position = 'absolute';
    nav.style.top = 'var(--portal-header-height)';
    nav.style.left = '0';
    nav.style.right = '0';
    nav.style.flexDirection = 'column';
    nav.style.background = 'var(--bg-secondary)';
    nav.style.padding = '12px';
    nav.style.borderBottom = '1px solid var(--border-color)';
}

function initPortalSearch() {
    const search = document.getElementById('portalSearch');
    if (search) {
        search.addEventListener('input', (e) => {
            portalSearchQuery = e.target.value.toLowerCase();
            if (currentPortalPage === 'articles' || currentPortalPage === 'home') {
                renderPortal(currentPortalPage);
            }
        });
    }
}

// ========== Portal Renderer ==========
function renderPortal(page) {
    const main = document.getElementById('portalMain');
    const pages = {
        home: renderPortalHome,
        articles: renderPortalArticles,
        categories: renderPortalCategories,
        about: renderPortalAbout,
        reader: null,
    };
    if (page === 'reader') return;
    const renderer = pages[page] || pages.home;
    main.innerHTML = '';
    main.classList.add('fade-in');
    setTimeout(() => main.classList.remove('fade-in'), 300);
    renderer(main);
}

// ----- Portal: Home -----
function renderPortalHome(c) {
    const published = ARTICLES.filter(a => a.status === 'published');
    const sorted = [...published].sort((a, b) => new Date(b.date) - new Date(a.date));
    const featured = sorted[0];
    const sideFeatured = sorted.slice(1, 4);
    const latest = sorted.slice(0, 6);
    const totalViews = published.reduce((s, a) => s + a.views, 0);

    c.innerHTML = `
        <!-- Hero -->
        <section class="portal-hero">
            <div class="portal-hero-badge">供应链知识平台</div>
            <h1>深度解析<span class="gradient-text">供应链管理</span><br>从策略到落地</h1>
            <p>聚焦供应链优化、数字化转型、物流管理、采购策略等核心领域，分享来自20年一线实战的专业洞察。</p>
            <div class="portal-hero-stats">
                <div class="portal-hero-stat">
                    <div class="portal-hero-stat-value">${published.length}</div>
                    <div class="portal-hero-stat-label">发布文章</div>
                </div>
                <div class="portal-hero-stat">
                    <div class="portal-hero-stat-value">${CATEGORIES.length}</div>
                    <div class="portal-hero-stat-label">专业分类</div>
                </div>
                <div class="portal-hero-stat">
                    <div class="portal-hero-stat-value">${formatNum(totalViews)}</div>
                    <div class="portal-hero-stat-label">总阅读量</div>
                </div>
                <div class="portal-hero-stat">
                    <div class="portal-hero-stat-value">${TAGS.length}</div>
                    <div class="portal-hero-stat-label">关键词标签</div>
                </div>
            </div>
        </section>

        <!-- Featured -->
        ${featured ? `
        <section class="portal-section">
            <div class="portal-section-header">
                <div class="portal-section-title">精选文章</div>
            </div>
            <div class="portal-featured">
                <div class="portal-featured-main" style="--feat-color:${featured.coverColor}" onclick="readArticle('${featured.id}')">
                    <span class="portal-featured-tag">${getCatName(featured.category)}</span>
                    <div class="portal-featured-title">${featured.title}</div>
                    <div class="portal-featured-excerpt">${featured.excerpt}</div>
                    <div class="portal-featured-meta">
                        <span>${featured.author}</span>
                        <span>|</span>
                        <span>${featured.date}</span>
                        <span>|</span>
                        <span>${formatNum(featured.views)} 阅读</span>
                    </div>
                </div>
                <div class="portal-featured-side">
                    ${sideFeatured.map((a, i) => `
                        <div class="portal-featured-item" onclick="readArticle('${a.id}')">
                            <div class="portal-featured-item-num">0${i + 2}</div>
                            <div class="portal-featured-item-content">
                                <div class="portal-featured-item-title">${a.title}</div>
                                <div class="portal-featured-item-meta">${getCatName(a.category)} | ${a.date}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
        ` : ''}

        <!-- Latest Articles -->
        <section class="portal-section">
            <div class="portal-section-header">
                <div class="portal-section-title">最新文章</div>
                <a href="#" class="portal-section-more" onclick="portalNavigate('articles');return false">查看全部 ></a>
            </div>
            <div class="portal-article-grid">
                ${latest.map(a => portalArticleCard(a)).join('')}
            </div>
        </section>

        <!-- Categories -->
        <section class="portal-section">
            <div class="portal-section-header">
                <div class="portal-section-title">浏览分类</div>
                <a href="#" class="portal-section-more" onclick="portalNavigate('categories');return false">全部分类 ></a>
            </div>
            <div class="portal-cat-grid">
                ${CATEGORIES.map(cat => `
                    <div class="portal-cat-card" style="--cat-color:${cat.color};--cat-dim:${cat.color}20" onclick="portalBrowseCategory('${cat.id}')">
                        <div class="portal-cat-icon">
                            <svg width="24" height="24" viewBox="0 0 20 20" fill="none">
                                <path d="${cat.icon}" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <div class="portal-cat-name">${cat.name}</div>
                        <div class="portal-cat-count">${cat.count} 篇文章</div>
                        <div class="portal-cat-desc">${cat.desc}</div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

function portalArticleCard(a) {
    const cat = CATEGORIES.find(c => c.id === a.category);
    return `
        <div class="portal-article-card" style="--card-color:${a.coverColor}" onclick="readArticle('${a.id}')">
            <div class="portal-article-cover">
                <span class="portal-article-cover-cat">${cat ? cat.name : ''}</span>
            </div>
            <div class="portal-article-body">
                <div class="portal-article-title">${a.title}</div>
                <div class="portal-article-excerpt">${a.excerpt}</div>
                <div class="portal-article-foot">
                    <div class="portal-article-tags">
                        ${a.tags.slice(0, 3).map(t => `<span class="portal-article-tag">${t}</span>`).join('')}
                    </div>
                    <span>${formatNum(a.views)} 阅读</span>
                </div>
            </div>
        </div>
    `;
}

// ----- Portal: Articles List -----
function renderPortalArticles(c) {
    let published = ARTICLES.filter(a => a.status === 'published');
    if (portalSearchQuery) {
        published = published.filter(a =>
            a.title.toLowerCase().includes(portalSearchQuery) ||
            a.excerpt.toLowerCase().includes(portalSearchQuery) ||
            a.tags.some(t => t.toLowerCase().includes(portalSearchQuery))
        );
    }
    published.sort((a, b) => new Date(b.date) - new Date(a.date));

    c.innerHTML = `
        <section class="portal-section" style="padding-top:40px">
            <div class="portal-section-header">
                <div class="portal-section-title">全部文章 (${published.length})</div>
            </div>
            ${published.length ? `
                <div class="portal-article-grid">
                    ${published.map(a => portalArticleCard(a)).join('')}
                </div>
            ` : '<div class="empty-state">未找到匹配的文章</div>'}
        </section>
    `;
}

// ----- Portal: Categories -----
function renderPortalCategories(c) {
    c.innerHTML = `
        <section class="portal-section" style="padding-top:40px">
            <div class="portal-section-header">
                <div class="portal-section-title">文章分类</div>
            </div>
            <div class="portal-cat-grid">
                ${CATEGORIES.map(cat => {
                    const count = ARTICLES.filter(a => a.category === cat.id && a.status === 'published').length;
                    return `
                        <div class="portal-cat-card" style="--cat-color:${cat.color};--cat-dim:${cat.color}20" onclick="portalBrowseCategory('${cat.id}')">
                            <div class="portal-cat-icon">
                                <svg width="24" height="24" viewBox="0 0 20 20" fill="none">
                                    <path d="${cat.icon}" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
                                </svg>
                            </div>
                            <div class="portal-cat-name">${cat.name}</div>
                            <div class="portal-cat-count">${count} 篇文章</div>
                            <div class="portal-cat-desc">${cat.desc}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        </section>

        <section class="portal-section">
            <div class="portal-section-header">
                <div class="portal-section-title">标签云</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;padding:8px 0">
                ${TAGS.map(t => {
                    const size = 13 + Math.min(t.count * 2, 8);
                    return `<span class="badge badge-neutral" style="font-size:${size}px;padding:6px 14px;cursor:pointer" onclick="portalBrowseTag('${t.name}')">${t.name} <span style="color:var(--text-tertiary);margin-left:4px">${t.count}</span></span>`;
                }).join('')}
            </div>
        </section>
    `;
}

function portalBrowseCategory(catId) {
    const cat = CATEGORIES.find(c => c.id === catId);
    portalSearchQuery = cat ? cat.name.toLowerCase() : '';
    const search = document.getElementById('portalSearch');
    if (search) search.value = cat ? cat.name : '';
    portalNavigate('articles');
}

function portalBrowseTag(tag) {
    portalSearchQuery = tag.toLowerCase();
    const search = document.getElementById('portalSearch');
    if (search) search.value = tag;
    portalNavigate('articles');
}

// ----- Portal: About -----
function renderPortalAbout(c) {
    const published = ARTICLES.filter(a => a.status === 'published');
    const totalViews = published.reduce((s, a) => s + a.views, 0);

    c.innerHTML = `
        <section class="portal-about">
            <div class="portal-about-hero">
                <h1>关于 ChainFlow</h1>
                <p>ChainFlow 是一个专注于供应链管理领域的知识分享与内容管理平台。在这里，你可以找到从供应链优化、数字化转型到物流管理、采购策略的深度专业内容。</p>
            </div>

            <div class="portal-about-stats">
                <div class="portal-about-stat">
                    <div class="portal-about-stat-value">${published.length}</div>
                    <div class="portal-about-stat-label">发布文章</div>
                </div>
                <div class="portal-about-stat">
                    <div class="portal-about-stat-value">${CATEGORIES.length}</div>
                    <div class="portal-about-stat-label">专业分类</div>
                </div>
                <div class="portal-about-stat">
                    <div class="portal-about-stat-value">${formatNum(totalViews)}</div>
                    <div class="portal-about-stat-label">总阅读量</div>
                </div>
                <div class="portal-about-stat">
                    <div class="portal-about-stat-value">${TAGS.length}</div>
                    <div class="portal-about-stat-label">关键词</div>
                </div>
            </div>

            <div class="portal-about-section">
                <h2>平台定位</h2>
                <p>ChainFlow 致力于打造供应链管理领域的专业知识库。内容覆盖供应链全链路：从需求预测、采购策略到库存管理、物流配送，从数字化转型到行业前沿洞察。</p>
                <p>无论你是供应链从业者、管理者还是研究者，都能在这里找到有价值的内容。</p>
            </div>

            <div class="portal-about-section">
                <h2>内容方向</h2>
                <p><strong>供应链优化</strong> — 流程优化、效率提升、韧性建设</p>
                <p><strong>数字化转型</strong> — SAP/ERP实施、数字孪生、智能制造</p>
                <p><strong>物流管理</strong> — 智能仓储、运输优化、配送策略</p>
                <p><strong>采购策略</strong> — 供应商管理、多源采购、成本控制</p>
                <p><strong>库存管理</strong> — ABC分析、需求预测、安全库存</p>
                <p><strong>行业洞察</strong> — 算力供应链、人形机器人、产业趋势</p>
            </div>

            <div class="portal-about-section">
                <h2>关于作者</h2>
                <p>Willy，上海，AI+硬件产品方向。拥有20年埃森哲供应链优化及SAP项目管理经验，关注AI与硬件结合的产品方向，涉及智能设备、IoT、机器人等领域。</p>
                <p>重点关注字节跳动、阿里、特斯拉Optimus、宇树科技及上游供应商动态，持续推进算力产业链与人形机器人产业链对比研究。</p>
            </div>
        </section>
    `;
}

// ----- Portal: Article Reader -----
function readArticle(id) {
    const a = ARTICLES.find(x => x.id === id);
    if (!a) return;
    a.views = (a.views || 0) + 1;
    saveData();

    const cat = CATEGORIES.find(c => c.id === a.category);
    const related = ARTICLES.filter(x => x.status === 'published' && x.id !== id && x.category === a.category).slice(0, 2);

    const main = document.getElementById('portalMain');
    main.innerHTML = `
        <article class="portal-reader fade-in-up">
            <a href="#" class="portal-reader-back" onclick="portalNavigate('articles');return false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 4L6 8L10 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                返回文章列表
            </a>
            <div class="portal-reader-cat">
                <span class="badge badge-accent" style="color:${cat ? cat.color : 'var(--accent)'}">${cat ? cat.name : ''}</span>
            </div>
            <h1 class="portal-reader-title">${a.title}</h1>
            <p class="portal-reader-excerpt">${a.excerpt}</p>
            <div class="portal-reader-meta">
                <div class="avatar">${a.author[0]}</div>
                <span>${a.author}</span>
                <span>|</span>
                <span>${a.date}</span>
                <span>|</span>
                <span>${formatNum(a.views)} 次阅读</span>
            </div>
            <div class="portal-reader-tags">
                ${a.tags.map(t => `<span class="portal-reader-tag">#${t}</span>`).join('')}
            </div>
            <div class="portal-reader-content" id="portalReaderContent"></div>

            ${related.length ? `
                <div class="portal-related">
                    <div class="portal-related-title">相关文章</div>
                    <div class="portal-related-grid">
                        ${related.map(r => `
                            <div class="portal-related-card" onclick="readArticle('${r.id}')">
                                <div class="portal-related-card-title">${r.title}</div>
                                <div class="portal-related-card-meta">${r.date} | ${formatNum(r.views)} 阅读</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
        </article>
    `;
    document.getElementById('portalReaderContent').innerHTML = marked.parse(a.content);
    currentPortalPage = 'reader';
    document.querySelectorAll('.portal-nav-link').forEach(l => l.classList.remove('active'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========== Admin Sidebar ==========
function initSidebar() {
    document.getElementById('sidebarToggle').addEventListener('click', () => {
        const sidebar = document.getElementById('sidebar');
        if (window.innerWidth <= 768) sidebar.classList.toggle('mobile-open');
        else sidebar.classList.toggle('collapsed');
    });
}

// ========== Admin Navigation ==========
function initNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(item.dataset.page);
        });
    });
}

function navigateTo(page) {
    currentPage = page;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const navItem = document.querySelector(`.nav-item[data-page="${page}"]`);
    if (navItem) navItem.classList.add('active');
    renderPage(page);
    if (window.innerWidth <= 768) document.getElementById('sidebar').classList.remove('mobile-open');
}

// ========== Search ==========
function initSearch() {
    const search = document.getElementById('globalSearch');
    if (search) {
        search.addEventListener('input', (e) => {
            if (currentPage === 'articles') filterArticles(e.target.value);
            if (currentPage === 'published') filterPublished(e.target.value);
        });
    }
}

// ========== Admin Page Router ==========
function renderPage(page) {
    const container = document.getElementById('pageContainer');
    const titleEl = document.getElementById('pageTitle');
    container.innerHTML = '';
    container.classList.add('fade-in');
    setTimeout(() => container.classList.remove('fade-in'), 300);

    const pages = {
        dashboard: { title: '内容概览', render: renderDashboard },
        articles: { title: '文章管理', render: renderArticles },
        editor: { title: '写文章', render: renderEditor },
        categories: { title: '分类标签', render: renderCategories },
        published: { title: '已发布', render: renderPublished },
        settings: { title: '站点设置', render: renderSettings },
    };
    const p = pages[page] || pages.dashboard;
    titleEl.textContent = p.title;
    p.render(container);
}

// ========== Dashboard ==========
function renderDashboard(c) {
    const published = ARTICLES.filter(a => a.status === 'published');
    const drafts = ARTICLES.filter(a => a.status === 'draft');
    const totalViews = published.reduce((sum, a) => sum + a.views, 0);
    const avgViews = published.length ? Math.round(totalViews / published.length) : 0;

    c.innerHTML = `
        <div class="kpi-grid">
            ${kpiCard('已发布文章', published.length, '篇', '+3', '本月', 'up', 'green', '<path d="M4 3H16V17H4V3Z" stroke="currentColor" stroke-width="1.5"/>')}
            ${kpiCard('草稿箱', drafts.length, '篇', '+1', '今日', 'up', 'orange', '<path d="M14 2L18 6L8 16L2 18L4 12L14 2Z" stroke="currentColor" stroke-width="1.5"/>')}
            ${kpiCard('总阅读量', formatNum(totalViews), '次', '+12%', '本周', 'up', 'cyan', '<circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="1.5"/><path d="M10 6V10L13 12" stroke="currentColor" stroke-width="1.5"/>')}
            ${kpiCard('平均阅读', formatNum(avgViews), '次', '+8%', '本周', 'up', 'purple', '<path d="M3 17V8M8 17V4M13 17V11M18 17V7" stroke="currentColor" stroke-width="2"/>')}
        </div>

        <div style="display:grid;grid-template-columns:2fr 1fr;gap:16px;margin-bottom:16px">
            <div class="data-card">
                <div class="data-header">
                    <span class="data-title">最近文章</span>
                    <button class="btn btn-ghost btn-sm" onclick="navigateTo('articles')">全部文章</button>
                </div>
                <table class="data-table">
                    <thead><tr><th>标题</th><th>分类</th><th>状态</th><th>阅读</th><th>日期</th></tr></thead>
                    <tbody>
                        ${ARTICLES.slice(0, 6).map(a => {
                            const cat = CATEGORIES.find(c => c.id === a.category);
                            return `
                                <tr style="cursor:pointer" onclick="viewArticle('${a.id}')">
                                    <td style="max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a.title}</td>
                                    <td><span class="badge badge-accent" style="color:${cat.color}">${cat.name}</span></td>
                                    <td>${a.status === 'published' ? '<span class="badge badge-success">已发布</span>' : '<span class="badge badge-warning">草稿</span>'}</td>
                                    <td>${a.views > 0 ? formatNum(a.views) : '-'}</td>
                                    <td style="color:var(--text-tertiary)">${a.date}</td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
            <div class="data-card">
                <div class="data-header"><span class="data-title">动态</span></div>
                <div style="padding: 16px 20px">
                    ${ACTIVITIES.map(a => `
                        <div class="activity-item">
                            <div class="activity-dot" style="background:${a.color}"></div>
                            <div class="activity-content">
                                <div class="activity-text">${a.text}</div>
                                <div class="activity-time">${a.time}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
            <div class="data-card">
                <div class="data-header"><span class="data-title">分类统计</span></div>
                <div style="padding: 8px 20px">
                    ${CATEGORIES.map(cat => {
                        const pct = (cat.count / CATEGORIES.reduce((s,c) => s+c.count, 0)) * 100;
                        return `
                            <div class="stat-row">
                                <span class="stat-row-label" style="display:flex;align-items:center;gap:8px">
                                    <span style="width:10px;height:10px;border-radius:3px;background:${cat.color}"></span>
                                    ${cat.name}
                                </span>
                                <span style="display:flex;align-items:center;gap:12px">
                                    <span style="width:80px"><div class="progress"><div class="progress-fill" style="width:${pct}%;background:${cat.color}"></div></div></span>
                                    <span class="stat-row-value">${cat.count}篇</span>
                                </span>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
            <div class="data-card">
                <div class="data-header"><span class="data-title">热门标签</span></div>
                <div style="padding: 20px; display:flex;flex-wrap:wrap;gap:8px">
                    ${TAGS.map(t => `
                        <span class="badge badge-neutral" style="font-size:12px;padding:5px 12px">${t.name} <span style="color:var(--text-tertiary);margin-left:4px">${t.count}</span></span>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function kpiCard(label, value, unit, delta, deltaLabel, trend, iconColor, iconPath) {
    return `
        <div class="kpi-card">
            <div class="kpi-header">
                <div>
                    <div class="kpi-label">${label}</div>
                    <div class="kpi-value">${value}<span style="font-size:14px;color:var(--text-secondary);font-weight:400;margin-left:4px">${unit}</span></div>
                </div>
                <div class="kpi-icon ${iconColor}"><svg width="20" height="20" viewBox="0 0 20 20" fill="none">${iconPath}</svg></div>
            </div>
            <div class="kpi-trend ${trend}">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="${trend === 'up' ? 'M2 8L6 4L10 8' : 'M2 4L6 8L10 4'}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                ${delta} <span class="kpi-sub">${deltaLabel}</span>
            </div>
        </div>
    `;
}

// ========== Articles Management ==========
let articleFilter = 'all';
function renderArticles(c) {
    c.innerHTML = `
        <div class="data-card">
            <div class="data-header">
                <span class="data-title">文章列表</span>
                <div class="data-actions">
                    <div class="filter-tabs">
                        <button class="filter-tab ${articleFilter==='all'?'active':''}" onclick="setArticleFilter('all',this)">全部</button>
                        <button class="filter-tab ${articleFilter==='published'?'active':''}" onclick="setArticleFilter('published',this)">已发布</button>
                        <button class="filter-tab ${articleFilter==='draft'?'active':''}" onclick="setArticleFilter('draft',this)">草稿</button>
                    </div>
                    <button class="btn btn-primary btn-sm" onclick="navigateTo('editor')">+ 写文章</button>
                </div>
            </div>
            <table class="data-table">
                <thead>
                    <tr><th>标题</th><th>分类</th><th>标签</th><th>作者</th><th>状态</th><th>阅读</th><th>日期</th><th>操作</th></tr>
                </thead>
                <tbody id="articlesTableBody">
                    ${renderArticleRows(ARTICLES)}
                </tbody>
            </table>
        </div>
    `;
}

function renderArticleRows(articles) {
    if (!articles.length) return '<tr><td colspan="8"><div class="empty-state">暂无文章</div></td></tr>';
    return articles.map(a => {
        const cat = CATEGORIES.find(c => c.id === a.category);
        const tagHtml = a.tags.slice(0, 2).map(t => `<span class="badge badge-neutral" style="font-size:10px;padding:2px 6px">${t}</span>`).join(' ') + (a.tags.length > 2 ? `<span style="font-size:10px;color:var(--text-tertiary)">+${a.tags.length-2}</span>` : '');
        return `
            <tr>
                <td style="max-width:280px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer;color:var(--accent)" onclick="viewArticle('${a.id}')">${a.title}</td>
                <td><span class="badge badge-accent" style="color:${cat.color}">${cat.name}</span></td>
                <td>${tagHtml}</td>
                <td style="color:var(--text-secondary)">${a.author}</td>
                <td>${a.status === 'published' ? '<span class="badge badge-success">已发布</span>' : '<span class="badge badge-warning">草稿</span>'}</td>
                <td>${a.views > 0 ? formatNum(a.views) : '-'}</td>
                <td style="color:var(--text-tertiary)">${a.date}</td>
                <td>
                    <div style="display:flex;gap:4px">
                        <button class="btn btn-ghost btn-sm" onclick="editArticle('${a.id}')" title="编辑">编辑</button>
                        ${a.status === 'draft'
                            ? `<button class="btn btn-primary btn-sm" onclick="publishArticle('${a.id}')" title="发布">发布</button>`
                            : `<button class="btn btn-ghost btn-sm" onclick="unpublishArticle('${a.id}')" title="撤回">撤回</button>`
                        }
                        <button class="btn btn-danger btn-sm" onclick="deleteArticle('${a.id}')" title="删除">删除</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function setArticleFilter(filter, btn) {
    articleFilter = filter;
    btn.parentElement.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    filterArticles(document.getElementById('globalSearch').value);
}

function filterArticles(query = '') {
    const q = (query || document.getElementById('globalSearch')?.value || '').toLowerCase();
    let filtered = ARTICLES;
    if (articleFilter !== 'all') filtered = filtered.filter(a => a.status === articleFilter);
    if (q) filtered = filtered.filter(a => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.tags.some(t => t.toLowerCase().includes(q)));
    const tbody = document.getElementById('articlesTableBody');
    if (tbody) tbody.innerHTML = renderArticleRows(filtered);
}

// ========== Editor ==========
function renderEditor(c) {
    editingArticleId = null;
    editorTags = [];
    c.innerHTML = `
        <div class="editor-layout">
            <div class="editor-main">
                <input type="text" class="editor-title-input" id="editorTitle" placeholder="文章标题..." />
                <div class="editor-meta-row">
                    <div class="editor-meta-item">
                        <div class="editor-meta-label">分类</div>
                        <select class="select" id="editorCategory" style="width:100%">
                            ${CATEGORIES.map(cat => `<option value="${cat.id}">${cat.name}</option>`).join('')}
                        </select>
                    </div>
                    <div class="editor-meta-item">
                        <div class="editor-meta-label">状态</div>
                        <select class="select" id="editorStatus" style="width:100%">
                            <option value="draft">草稿</option>
                            <option value="published">直接发布</option>
                        </select>
                    </div>
                </div>
                <div class="editor-toolbar">
                    <button class="toolbar-btn" onclick="insertMD('# ','#')" title="一级标题">H1</button>
                    <button class="toolbar-btn" onclick="insertMD('## ','##')" title="二级标题">H2</button>
                    <button class="toolbar-btn" onclick="insertMD('### ','###')" title="三级标题">H3</button>
                    <div class="toolbar-divider"></div>
                    <button class="toolbar-btn" onclick="insertMD('**','**bold**')" title="加粗"><b>B</b></button>
                    <button class="toolbar-btn" onclick="insertMD('*','*italic*')" title="斜体"><i>I</i></button>
                    <button class="toolbar-btn" onclick="insertMD('~~','~~del~~')" title="删除线"><s>S</s></button>
                    <div class="toolbar-divider"></div>
                    <button class="toolbar-btn" onclick="insertMD('> ','> quote')" title="引用">"</button>
                    <button class="toolbar-btn" onclick="insertMD('- ','- item')" title="列表">-</button>
                    <button class="toolbar-btn" onclick="insertMD('1. ','1. item')" title="有序列表">1.</button>
                    <div class="toolbar-divider"></div>
                    <button class="toolbar-btn" onclick="insertMD('[','[text](url)')" title="链接">Link</button>
                    <button class="toolbar-btn" onclick="insertMD('\`','`code`')" title="代码"><></button>
                </div>
                <textarea class="editor-textarea" id="editorContent" placeholder="支持 Markdown 格式...&#10;&#10;## 开始写作&#10;在这里输入你的文章内容..."></textarea>
            </div>
            <div class="editor-sidebar">
                <div class="editor-panel">
                    <div class="editor-panel-title">摘要</div>
                    <textarea class="editor-textarea-sm" id="editorExcerpt" placeholder="一句话概述文章核心内容..."></textarea>
                </div>
                <div class="editor-panel">
                    <div class="editor-panel-title">标签</div>
                    <div class="tag-input-wrap" id="tagInputWrap">
                        <input type="text" class="tag-input" id="tagInput" placeholder="输入标签后回车..." />
                    </div>
                </div>
                <div class="editor-panel">
                    <div class="editor-panel-title">预览</div>
                    <div id="editorPreview" style="font-size:12px;line-height:1.7;color:var(--text-secondary);max-height:200px;overflow-y:auto"></div>
                </div>
                <div style="display:flex;gap:8px">
                    <button class="btn btn-ghost" style="flex:1" onclick="saveArticle(false)">保存草稿</button>
                    <button class="btn btn-primary" style="flex:1" onclick="saveArticle(true)">发布</button>
                </div>
            </div>
        </div>
    `;
    initEditorEvents();
}

function initEditorEvents() {
    const tagInput = document.getElementById('tagInput');
    tagInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && tagInput.value.trim()) {
            e.preventDefault();
            editorTags.push(tagInput.value.trim());
            tagInput.value = '';
            renderTags();
        }
    });
    const content = document.getElementById('editorContent');
    content.addEventListener('input', updatePreview);
}

function renderTags() {
    const wrap = document.getElementById('tagInputWrap');
    const chips = editorTags.map((t, i) => `
        <span class="tag-chip">${t}<span class="tag-chip-x" onclick="removeTag(${i})">x</span></span>
    `).join('');
    wrap.innerHTML = chips + '<input type="text" class="tag-input" id="tagInput" placeholder="输入标签后回车..." />';
    const newInput = document.getElementById('tagInput');
    newInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && newInput.value.trim()) {
            e.preventDefault();
            editorTags.push(newInput.value.trim());
            newInput.value = '';
            renderTags();
            document.getElementById('tagInput').focus();
        }
    });
    newInput.focus();
}

function removeTag(idx) {
    editorTags.splice(idx, 1);
    renderTags();
}

function insertMD(prefix, placeholder) {
    const ta = document.getElementById('editorContent');
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = ta.value.substring(start, end) || placeholder;
    let insertion;
    if (prefix.startsWith('1.') || prefix.startsWith('- ') || prefix.startsWith('> ') || prefix.startsWith('#')) {
        insertion = prefix + selected;
    } else {
        insertion = prefix + selected + prefix;
    }
    ta.value = ta.value.substring(0, start) + insertion + ta.value.substring(end);
    ta.focus();
    ta.selectionStart = start + insertion.length;
    ta.selectionEnd = start + insertion.length;
    updatePreview();
}

function updatePreview() {
    const content = document.getElementById('editorContent').value;
    const preview = document.getElementById('editorPreview');
    if (content) {
        preview.innerHTML = marked.parse(content);
    } else {
        preview.innerHTML = '<span style="color:var(--text-tertiary)">预览区...</span>';
    }
}

function saveArticle(publish) {
    const title = document.getElementById('editorTitle').value.trim();
    const content = document.getElementById('editorContent').value.trim();
    if (!title) { showToast('请输入文章标题', 'warning'); return; }
    if (!content) { showToast('请输入文章内容', 'warning'); return; }

    const cat = document.getElementById('editorCategory').value;
    const excerpt = document.getElementById('editorExcerpt').value.trim() || content.substring(0, 100) + '...';
    const status = publish ? 'published' : 'draft';
    const newArticle = {
        id: editingArticleId || 'art-' + String(ARTICLES.length + 1).padStart(3, '0'),
        title, category: cat, tags: [...editorTags], author: 'Willy',
        status, date: new Date().toISOString().slice(0, 10), views: 0,
        excerpt, content, coverColor: CATEGORIES.find(c => c.id === cat)?.color || '#00D4FF'
    };

    if (editingArticleId) {
        const idx = ARTICLES.findIndex(a => a.id === editingArticleId);
        if (idx >= 0) { newArticle.views = ARTICLES[idx].views; ARTICLES[idx] = newArticle; }
    } else {
        ARTICLES.unshift(newArticle);
    }

    // Add activity
    ACTIVITIES.unshift({
        type: publish ? 'publish' : 'draft',
        text: `《${title}》${publish ? '已发布' : '已保存草稿'}`,
        time: '刚刚',
        color: publish ? 'var(--success)' : 'var(--warning)'
    });

    saveData();
    showToast(publish ? '文章发布成功！' : '草稿已保存', 'success');

    setTimeout(() => {
        navigateTo('articles');
    }, 800);
}

function editArticle(id) {
    const a = ARTICLES.find(x => x.id === id);
    if (!a) return;
    navigateTo('editor');
    setTimeout(() => {
        editingArticleId = id;
        editorTags = [...a.tags];
        document.getElementById('editorTitle').value = a.title;
        document.getElementById('editorCategory').value = a.category;
        document.getElementById('editorStatus').value = a.status;
        document.getElementById('editorExcerpt').value = a.excerpt;
        document.getElementById('editorContent').value = a.content;
        renderTags();
        updatePreview();
    }, 100);
}

function publishArticle(id) {
    const a = ARTICLES.find(x => x.id === id);
    if (a) {
        a.status = 'published';
        a.date = new Date().toISOString().slice(0,10);
        saveData();
        showToast('文章已发布', 'success');
        renderPage('articles');
    }
}

function unpublishArticle(id) {
    const a = ARTICLES.find(x => x.id === id);
    if (a) {
        a.status = 'draft';
        saveData();
        showToast('文章已撤回为草稿', 'info');
        renderPage('articles');
    }
}

function deleteArticle(id) {
    showModal('确认删除', `
        <p>确定要删除这篇文章吗？此操作不可撤销。</p>
        <div style="display:flex;gap:8px;margin-top:16px">
            <button class="btn btn-danger" style="flex:1" onclick="confirmDelete('${id}')">确认删除</button>
            <button class="btn btn-ghost" style="flex:1" onclick="closeModal()">取消</button>
        </div>
    `);
}

function confirmDelete(id) {
    const idx = ARTICLES.findIndex(a => a.id === id);
    if (idx >= 0) {
        ARTICLES.splice(idx, 1);
        saveData();
        showToast('文章已删除', 'danger');
    }
    closeModal();
    renderPage('articles');
}

// ========== Categories ==========
function renderCategories(c) {
    c.innerHTML = `
        <div class="data-card">
            <div class="data-header">
                <span class="data-title">文章分类</span>
                <button class="btn btn-primary btn-sm" onclick="showToast('新建分类功能开发中', 'info')">+ 新建分类</button>
            </div>
            <div class="cat-grid">
                ${CATEGORIES.map(cat => `
                    <div class="cat-card">
                        <div class="cat-icon" style="background:${cat.color}20;color:${cat.color}">
                            <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
                                <path d="${cat.icon}" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <div class="cat-name">${cat.name}</div>
                        <div class="cat-count">${cat.count} 篇文章</div>
                        <div class="cat-desc">${cat.desc}</div>
                        <div style="display:flex;gap:4px;margin-top:12px">
                            <button class="btn btn-ghost btn-sm" style="flex:1" onclick="filterByCategory('${cat.id}')">查看文章</button>
                            <button class="btn btn-ghost btn-sm" onclick="showToast('编辑分类功能开发中', 'info')">编辑</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="data-card">
            <div class="data-header"><span class="data-title">标签云</span></div>
            <div style="padding:24px;display:flex;flex-wrap:wrap;gap:10px;justify-content:center">
                ${TAGS.map(t => {
                    const size = 12 + Math.min(t.count * 2, 10);
                    return `<span class="badge badge-neutral" style="font-size:${size}px;padding:6px 14px;cursor:pointer" onclick="filterByTag('${t.name}')">${t.name} <span style="color:var(--text-tertiary);margin-left:4px">${t.count}</span></span>`;
                }).join('')}
            </div>
        </div>
    `;
}

function filterByCategory(catId) {
    navigateTo('articles');
    setTimeout(() => {
        const search = document.getElementById('globalSearch');
        const cat = CATEGORIES.find(c => c.id === catId);
        if (search && cat) { search.value = cat.name; filterArticles(cat.name); }
    }, 100);
}

function filterByTag(tag) {
    navigateTo('articles');
    setTimeout(() => {
        const search = document.getElementById('globalSearch');
        if (search) { search.value = tag; filterArticles(tag); }
    }, 100);
}

// ========== Published View ==========
function renderPublished(c) {
    const published = ARTICLES.filter(a => a.status === 'published');
    c.innerHTML = `
        <div class="data-card" style="margin-bottom:16px">
            <div class="data-header">
                <span class="data-title">已发布文章 (${published.length})</span>
                <div class="filter-tabs" id="pubCatFilter">
                    <button class="filter-tab active" onclick="filterPublishedByCat('',this)">全部</button>
                    ${CATEGORIES.map(cat => `<button class="filter-tab" onclick="filterPublishedByCat('${cat.id}',this)">${cat.name}</button>`).join('')}
                </div>
            </div>
            <div class="article-grid" id="publishedGrid">
                ${renderArticleCards(published)}
            </div>
        </div>
    `;
}

function renderArticleCards(articles) {
    if (!articles.length) return '<div class="empty-state">暂无已发布文章</div>';
    return articles.map(a => {
        const cat = CATEGORIES.find(c => c.id === a.category);
        return `
            <div class="article-card" onclick="viewArticle('${a.id}')">
                <div class="article-cover" style="--cat-color:${a.coverColor}">
                    <span class="article-cover-tag">${cat.name}</span>
                </div>
                <div class="article-body">
                    <div class="article-title">${a.title}</div>
                    <div class="article-excerpt">${a.excerpt}</div>
                    <div class="article-meta">
                        <div class="article-meta-left">
                            <span>${a.author}</span>
                            <span>|</span>
                            <span>${a.date}</span>
                        </div>
                        <span>${formatNum(a.views)} 阅读</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function filterPublishedByCat(catId, btn) {
    btn.parentElement.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    const q = document.getElementById('globalSearch').value.toLowerCase();
    let filtered = ARTICLES.filter(a => a.status === 'published');
    if (catId) filtered = filtered.filter(a => a.category === catId);
    if (q) filtered = filtered.filter(a => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q));
    document.getElementById('publishedGrid').innerHTML = renderArticleCards(filtered);
}

function filterPublished(query) {
    const activeCat = document.querySelector('#pubCatFilter .filter-tab.active');
    filterPublishedByCat(activeCat ? activeCat.getAttribute('onclick').match(/'([^']*)'/)?.[1] || '' : '', activeCat || document.querySelector('#pubCatFilter .filter-tab'));
}

// ========== Article Reader (Admin) ==========
function viewArticle(id) {
    const a = ARTICLES.find(x => x.id === id);
    if (!a) return;
    const cat = CATEGORIES.find(c => c.id === a.category);
    const container = document.getElementById('pageContainer');
    document.getElementById('pageTitle').textContent = '阅读文章';
    container.innerHTML = `
        <div class="reader-view fade-in">
            <div class="reader-cover" style="background:linear-gradient(135deg, ${a.coverColor}30, ${a.coverColor}08)">
                <div style="position:relative;z-index:1">
                    <div class="reader-category"><span class="badge badge-accent" style="color:${cat.color}">${cat.name}</span></div>
                </div>
            </div>
            <h1 class="reader-title">${a.title}</h1>
            <div class="reader-meta">
                <span>作者: ${a.author}</span>
                <span>|</span>
                <span>${a.date}</span>
                <span>|</span>
                <span>${formatNum(a.views)} 次阅读</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:24px">
                ${a.tags.map(t => `<span class="badge badge-neutral" style="font-size:11px">#${t}</span>`).join('')}
            </div>
            <div class="reader-content" id="readerContent"></div>
            <div style="display:flex;gap:12px;margin-top:40px;padding-top:24px;border-top:1px solid var(--border-color)">
                <button class="btn btn-primary" onclick="editArticle('${a.id}')">编辑文章</button>
                <button class="btn btn-ghost" onclick="navigateTo('published')">返回列表</button>
            </div>
        </div>
    `;
    document.getElementById('readerContent').innerHTML = marked.parse(a.content);
    currentPage = 'reader';
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
}

// ========== Settings ==========
function renderSettings(c) {
    c.innerHTML = `
        <div class="settings-group">
            <div class="settings-group-header">站点信息</div>
            <div class="settings-row">
                <div><div class="settings-label">站点名称</div><div class="settings-desc">显示在浏览器标签和侧边栏</div></div>
                <input class="editor-input" value="ChainFlow 供应链内容平台" style="width:280px">
            </div>
            <div class="settings-row">
                <div><div class="settings-label">站点描述</div><div class="settings-desc">SEO meta description</div></div>
                <input class="editor-input" value="专注供应链管理领域的知识分享平台" style="width:280px">
            </div>
            <div class="settings-row">
                <div><div class="settings-label">作者署名</div><div class="settings-desc">默认文章作者名</div></div>
                <input class="editor-input" value="Willy" style="width:280px">
            </div>
        </div>
        <div class="settings-group">
            <div class="settings-group-header">发布设置</div>
            <div class="settings-row">
                <div><div class="settings-label">文章审核</div><div class="settings-desc">发布前需要审核</div></div>
                <div class="toggle" onclick="this.classList.toggle('on')"></div>
            </div>
            <div class="settings-row">
                <div><div class="settings-label">自动生成摘要</div><div class="settings-desc">未填写摘要时自动截取</div></div>
                <div class="toggle on" onclick="this.classList.toggle('on')"></div>
            </div>
            <div class="settings-row">
                <div><div class="settings-label">Markdown渲染</div><div class="settings-desc">支持Markdown语法</div></div>
                <div class="toggle on" onclick="this.classList.toggle('on')"></div>
            </div>
        </div>
        <div class="settings-group">
            <div class="settings-group-header">显示设置</div>
            <div class="settings-row">
                <div><div class="settings-label">每页文章数</div><div class="settings-desc">文章列表分页大小</div></div>
                <select class="select"><option>10</option><option selected>20</option><option>50</option></select>
            </div>
            <div class="settings-row">
                <div><div class="settings-label">封面图样式</div><div class="settings-desc">文章封面默认风格</div></div>
                <select class="select"><option selected>渐变色块</option><option>纯色</option><option>图片</option></select>
            </div>
            <div class="settings-row">
                <div><div class="settings-label">侧边栏默认收起</div><div class="settings-desc">小屏幕下自动收起</div></div>
                <div class="toggle on" onclick="this.classList.toggle('on')"></div>
            </div>
        </div>
        <div class="settings-group">
            <div class="settings-group-header">数据管理</div>
            <div class="settings-row">
                <div><div class="settings-label">数据持久化</div><div class="settings-desc">文章数据存储在浏览器 LocalStorage</div></div>
                <span class="badge badge-success">已启用</span>
            </div>
            <div class="settings-row">
                <div><div class="settings-label">重置数据</div><div class="settings-desc">恢复到默认文章数据</div></div>
                <button class="btn btn-danger btn-sm" onclick="confirmReset()">重置</button>
            </div>
        </div>
        <div style="display:flex;gap:8px;justify-content:flex-end">
            <button class="btn btn-ghost" onclick="showToast('设置已重置', 'info')">重置</button>
            <button class="btn btn-primary" onclick="showToast('站点设置已保存', 'success')">保存设置</button>
        </div>
    `;
}

function confirmReset() {
    showModal('确认重置', `
        <p>确定要重置所有数据吗？这将删除你创建/编辑的所有文章，恢复到默认内容。</p>
        <div style="display:flex;gap:8px;margin-top:16px">
            <button class="btn btn-danger" style="flex:1" onclick="doReset()">确认重置</button>
            <button class="btn btn-ghost" style="flex:1" onclick="closeModal()">取消</button>
        </div>
    `);
}

function doReset() {
    resetData();
    closeModal();
    showToast('数据已重置为默认内容', 'info');
    renderPage('dashboard');
}

// ========== Modal ==========
function showModal(title, body) {
    document.getElementById('modal').innerHTML = `
        <div class="modal-title">${title}</div>
        ${body}
    `;
    document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
}

// ========== Utils ==========
function getCatName(catId) {
    const cat = CATEGORIES.find(c => c.id === catId);
    return cat ? cat.name : '';
}

function formatNum(n) {
    if (n >= 10000) return (n / 10000).toFixed(1) + 'w';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
    return n.toString();
}

function initDatetime() {
    const el = document.getElementById('datetime');
    if (!el) return;
    const update = () => {
        const now = new Date();
        const days = ['日','一','二','三','四','五','六'];
        el.textContent = `${now.getFullYear()}/${String(now.getMonth()+1).padStart(2,'0')}/${String(now.getDate()).padStart(2,'0')} 周${days[now.getDay()]}`;
    };
    update();
    setInterval(update, 60000);
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
    if (e.target.id === 'modalOverlay') closeModal();
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});
