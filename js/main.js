// =============================================================
// AI国风绘画创意工坊 - 主交互脚本
// 功能：画风卡片动态渲染、创意工坊互动、滚动动画等
// =============================================================

'use strict';

// =============================================================
// 1. 画风数据
// =============================================================
const paintingStyles = [
    {
        id: 'shanshui',
        name: '山水画',
        nameEn: 'Shanshui · Landscape',
        description: '以自然山水为描绘对象，讲究"气韵生动"和"意境深远"。通过墨色浓淡、线条虚实来表现山川的雄浑与灵秀，追求天人合一的哲学境界。',
        image: 'https://picsum.photos/seed/shanshui/400/300',
        badges: ['水墨晕染', '意境深远', '虚实相生']
    },
    {
        id: 'huanniao',
        name: '花鸟画',
        nameEn: 'Flower-and-Bird',
        description: '以花卉、鸟虫、蔬果为题材，注重写生与传神。工笔细腻或写意洒脱，将自然生灵的生机与灵动跃然纸上，寓意吉祥美好。',
        image: 'https://picsum.photos/seed/huaniao/400/300',
        badges: ['精微传神', '自然生机', '吉祥寓意']
    },
    {
        id: 'renwu',
        name: '人物画',
        nameEn: 'Figure Painting',
        description: '以人物形象和活动为主题，追求"以形写神"。通过线条勾勒和色彩渲染，表现人物的身份、性格与情感，是中华文明的生动写照。',
        image: 'https://picsum.photos/seed/renwu/400/300',
        badges: ['传神写照', '线条勾勒', '色彩渲染']
    },
    {
        id: 'shuimo',
        name: '水墨画',
        nameEn: 'Ink Wash Painting',
        description: '纯以水墨为媒介，通过墨色的浓、淡、干、湿变化来塑造形象。追求"墨分五色"的境界，以最纯粹的形式表达东方美学的深邃。',
        image: 'https://picsum.photos/seed/shuimo/400/300',
        badges: ['墨分五色', '浓淡干湿', '纯粹美学']
    },
    {
        id: 'gongbi',
        name: '工笔画',
        nameEn: 'Gongbi · Meticulous',
        description: '以精细工整的笔法著称，线条细腻流畅，色彩富丽堂皇。需多层渲染，一丝不苟，展现出极致的工匠精神和华丽美感。',
        image: 'https://picsum.photos/seed/gongbi/400/300',
        badges: ['工整细腻', '富丽堂皇', '多层渲染']
    },
    {
        id: 'xieyi',
        name: '写意画',
        nameEn: 'Freehand Style',
        description: '用简练豪放的笔墨表现物象的神韵，不拘泥于形似而重在意趣。笔随意走，水墨淋漓，是中国画中最具表现力的风格之一。',
        image: 'https://picsum.photos/seed/xieyi/400/300',
        badges: ['简练豪放', '注重神似', '笔墨情趣']
    }
];

// =============================================================
// 2. 画作名称生成词库
// =============================================================
const paintingNameParts = {
    prefixes: ['', '新', '古', '雅', '清', '幽', '翠', '碧', '玉', '金'],
    subjects: [
        '青山', '绿水', '明月', '清风', '白云', '翠竹', '红梅', '幽兰',
        '秋菊', '春桃', '夏荷', '冬雪', '松柏', '流泉', '飞瀑', '烟雨',
        '晨雾', '夕阳', '孤舟', '远帆', '古寺', '小桥', '人家', '牧童',
        '渔翁', '山居', '林隐', '溪行', '云游', '鹤舞', '鹿鸣', '雁归'
    ],
    suffixes: ['图', '卷', '意', '韵', '趣', '景', '境', '吟', '赏', '谱']
};

const styleNames = {
    shanshui: '山水画',
    huanniao: '花鸟画',
    renwu: '人物画',
    shuimo: '水墨画',
    gongbi: '工笔画',
    xieyi: '写意画'
};

// =============================================================
// 3. 工具函数
// =============================================================

/** 随机取数组中的元素 */
function randomPick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

/** 生成随机画作名称，如《青山明月图》 */
function generatePaintingName() {
    var useSimple = Math.random() < 0.6;
    var subject = randomPick(paintingNameParts.subjects);
    var suffix = randomPick(paintingNameParts.suffixes);
    if (useSimple) {
        return '《' + subject + suffix + '》';
    } else {
        var prefix = randomPick(paintingNameParts.prefixes);
        return '《' + prefix + subject + suffix + '》';
    }
}

/** 生成随机占位图URL */
function generateRandomImage() {
    var seed = Date.now() + Math.random() * 10000;
    return 'https://picsum.photos/seed/' + Math.floor(seed) + '/600/400';
}

/** 模拟延迟 */
function sleep(ms) {
    return new Promise(function(resolve) {
        setTimeout(resolve, ms);
    });
}

// =============================================================
// 4. 渲染画风卡片
// =============================================================
function renderGalleryCards() {
    var grid = document.getElementById('galleryGrid');
    if (!grid) return;

    var html = '';
    for (var i = 0; i < paintingStyles.length; i++) {
        var style = paintingStyles[i];
        var badgesHtml = '';
        for (var j = 0; j < style.badges.length; j++) {
            badgesHtml += '<span class="style-badge">' + style.badges[j] + '</span>';
        }

        html +=
            '<article class="style-card fade-in">' +
                '<div class="style-card-image">' +
                    '<img src="' + style.image + '" alt="' + style.name + '" loading="lazy" onerror="this.classList.add(\'error\')">' +
                    '<div class="img-fallback">🎨</div>' +
                    '<div class="style-badges">' + badgesHtml + '</div>' +
                '</div>' +
                '<div class="style-card-body">' +
                    '<h3 class="style-card-title">' + style.name +
                        '<span class="style-card-en">' + style.nameEn + '</span>' +
                    '</h3>' +
                    '<p class="style-card-desc">' + style.description + '</p>' +
                '</div>' +
            '</article>';
    }
    grid.innerHTML = html;
}

// =============================================================
// 5. 创意工坊交互
// =============================================================
function handleGenerate() {
    var styleSelect = document.getElementById('styleSelect');
    var keywordInput = document.getElementById('keywordInput');
    var placeholder = document.getElementById('resultPlaceholder');
    var loading = document.getElementById('resultLoading');
    var display = document.getElementById('resultDisplay');

    // 如果正在加载中，忽略重复点击
    if (!loading.classList.contains('hidden')) return;

    // 隐藏所有结果区
    placeholder.classList.add('hidden');
    display.classList.add('hidden');
    loading.classList.remove('hidden');

    // 获取选中的风格和关键字
    var selectedStyle = styleSelect.value;
    var keywords = keywordInput.value.trim() || '青山 明月';

    // 模拟AI生成延迟
    var delay = 1500 + Math.random() * 1000;
    sleep(delay).then(function() {
        // 生成结果
        var paintingName = generatePaintingName();
        var imageUrl = generateRandomImage();
        var styleName = styleNames[selectedStyle] || '山水画';

        // 更新展示区
        var resultImage = document.getElementById('resultImage');
        var resultTitle = document.getElementById('resultTitle');
        var resultStyle = document.getElementById('resultStyle');
        var resultKeywords = document.getElementById('resultKeywords');

        resultImage.src = imageUrl;
        resultImage.classList.remove('error');
        resultTitle.textContent = paintingName;
        resultStyle.textContent = styleName;
        resultKeywords.textContent = keywords;

        // 切换到展示区
        loading.classList.add('hidden');
        display.classList.remove('hidden');
    });
}

// =============================================================
// 6. 导航栏交互
// =============================================================
function initNavbar() {
    var navbar = document.getElementById('navbar');
    var navToggle = document.getElementById('navToggle');
    var navMenu = document.getElementById('navMenu');
    var navLinks = document.querySelectorAll('.nav-link');

    // 滚动时导航栏添加阴影
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });

    // 汉堡菜单切换
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // 点击导航链接后关闭菜单并高亮
    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('click', function() {
            if (navToggle) navToggle.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
            for (var j = 0; j < navLinks.length; j++) {
                navLinks[j].classList.remove('active');
            }
            this.classList.add('active');
        });
    }

    // 滚动时高亮对应导航项
    window.addEventListener('scroll', function() {
        var sections = ['hero', 'gallery', 'workshop', 'about'];
        var scrollPos = window.scrollY + 200;

        for (var i = 0; i < sections.length; i++) {
            var section = document.getElementById(sections[i]);
            if (section) {
                var offsetTop = section.offsetTop;
                var offsetBottom = offsetTop + section.offsetHeight;
                if (scrollPos >= offsetTop && scrollPos < offsetBottom) {
                    for (var j = 0; j < navLinks.length; j++) {
                        navLinks[j].classList.remove('active');
                        if (navLinks[j].getAttribute('href') === '#' + sections[i]) {
                            navLinks[j].classList.add('active');
                        }
                    }
                }
            }
        }
    }, { passive: true });
}

// =============================================================
// 7. 滚动淡入动画 (Intersection Observer)
// =============================================================
function initFadeInAnimation() {
    var fadeElements = document.querySelectorAll('.fade-in');

    if (!('IntersectionObserver' in window)) {
        // 降级处理：不支持时直接显示
        for (var i = 0; i < fadeElements.length; i++) {
            fadeElements[i].classList.add('visible');
        }
        return;
    }

    var observer = new IntersectionObserver(function(entries) {
        for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
                entries[i].target.classList.add('visible');
                observer.unobserve(entries[i].target);
            }
        }
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    for (var j = 0; j < fadeElements.length; j++) {
        observer.observe(fadeElements[j]);
    }
}

// =============================================================
// 8. 页面初始化
// =============================================================
function init() {
    renderGalleryCards();
    initNavbar();
    initFadeInAnimation();

    // 生成按钮
    var generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
        generateBtn.addEventListener('click', handleGenerate);
    }

    // 重新生成按钮
    var regenerateBtn = document.getElementById('regenerateBtn');
    if (regenerateBtn) {
        regenerateBtn.addEventListener('click', handleGenerate);
    }

    // 回车键触发生成
    var keywordInput = document.getElementById('keywordInput');
    if (keywordInput) {
        keywordInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleGenerate();
            }
        });
    }
}

// DOM 加载完成后初始化
document.addEventListener('DOMContentLoaded', init);
