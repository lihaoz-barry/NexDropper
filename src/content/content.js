// Content Script - NexDropper v1.4.0
// 使用用户提供的精确选择器

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === 'COLLECT_IMAGES') {
        try {
            const result = collectDescriptionImages();
            sendResponse({
                success: true,
                data: result
            });
        } catch (error) {
            console.error('❌ 图片采集失败:', error);
            sendResponse({
                success: false,
                error: error.message
            });
        }
        return true;
    }
});

/**
 * 采集商品描述区域的图片
 * 使用精确的v-detail-p + shadowRoot + usemap选择器
 */
function collectDescriptionImages() {
    const imageUrls = [];
    const productName = getProductName();

    console.log('🔍 NexDropper v1.4.0 - 开始搜索描述图片');
    console.log('📦 商品名称:', productName);
    console.log('📄 页面URL:', window.location.href);

    // 1. 锁定v-detail-p容器（注意：是v-detail-p，不是v-detail-z）
    const detailContainers = Array.from(document.querySelectorAll("v-detail-p"));
    let targetRoot = null;

    console.log(`🔎 找到 ${detailContainers.length} 个 v-detail-p 元素`);

    // 找到包含描述图片的那个v-detail-p
    for (const vd of detailContainers) {
        const shadow = vd.shadowRoot;
        if (!shadow) continue;

        const detailDiv = shadow.querySelector("#detail");
        if (!detailDiv) continue;

        // 检查是否包含usemap="#_sdmap_1"的图片
        const imgsInDetail = Array.from(detailDiv.querySelectorAll("img"));
        const hasUsemapImg = imgsInDetail.some(img => img.getAttribute("usemap") === "#_sdmap_1");

        if (hasUsemapImg) {
            targetRoot = detailDiv;
            console.log('✅ 找到包含描述图的v-detail-p容器');
            break;
        }
    }

    if (!targetRoot) {
        throw new Error('未找到包含描述图的v-detail-p / #detail容器！请确认页面已完全加载。');
    }

    // 2. 使用精确选择器抓取描述图片
    // 特征：display: block + width: 100.0% + usemap="#_sdmap_X"
    const imgs = Array.from(
        targetRoot.querySelectorAll('img[style*="display: block"][style*="width: 100.0%"][usemap^="#_sdmap_"]')
    );

    console.log(`📸 原始选到的图片数量: ${imgs.length}`);

    if (imgs.length === 0) {
        throw new Error('容器中未找到符合条件的描述图片！');
    }

    // 3. 列出所有图片信息（用于调试）
    const rawList = imgs.map((img, index) => ({
        index: index,
        src: img.src,
        usemap: img.getAttribute("usemap"),
        alt: img.alt || '',
        className: img.className || ''
    }));

    console.table(rawList);

    // 4. 可选：排除不需要的图片（如果有的话）
    // 根据观察，第一张可能是不需要的，通常usemap="#_sdmap_0"
    const unwantedUsemap = "#_sdmap_0";  // 排除usemap为_sdmap_0的图片

    const filteredImgs = imgs.filter(img => {
        const usemap = img.getAttribute("usemap") || "";
        return usemap !== unwantedUsemap;
    });

    console.log(`✅ 排除不需要的图片后数量: ${filteredImgs.length}`);

    if (filteredImgs.length === 0) {
        console.warn('⚠️ 过滤后没有图片了，使用原始列表');
        filteredImgs.push(...imgs);
    }

    const finalList = filteredImgs.map((img, index) => ({
        index: index,
        src: img.src,
        usemap: img.getAttribute("usemap")
    }));

    console.table(finalList);

    // 5. 提取图片URL
    filteredImgs.forEach((img, index) => {
        let src = img.src;

        if (src && !src.startsWith('data:')) {
            // 确保是https协议
            if (src.startsWith('//')) {
                src = 'https:' + src;
            }

            // 获取原图URL
            src = getOriginalImageUrl(src);

            imageUrls.push(src);

            const usemap = img.getAttribute("usemap");
            console.log(`   ${index + 1}. usemap=${usemap} | ${src.substring(src.lastIndexOf('/') + 1, src.lastIndexOf('/') + 40)}...`);
        }
    });

    console.log(`✨ 采集完成: ${imageUrls.length} 张图片`);
    console.log(`📁 保存到: NexDropper/${productName}/`);
    console.log(`🏷️  命名: 1.jpg, 2.jpg, ..., ${imageUrls.length}.jpg`);

    return {
        urls: imageUrls,
        count: imageUrls.length,
        productName: productName,
        selector: 'v-detail-p > shadowRoot > #detail > img[usemap^="#_sdmap_"]'
    };
}

function getProductName() {
    const selectors = ['h1', 'meta[property="og:title"]', 'title'];

    for (const selector of selectors) {
        try {
            if (selector.startsWith('meta')) {
                const el = document.querySelector(selector);
                if (el) return sanitizeProductName(el.getAttribute('content'));
            } else if (selector === 'title') {
                return sanitizeProductName(document.title.replace(/\s*[-_|]\s*阿里巴巴.*$/, ''));
            } else {
                const el = document.querySelector(selector);
                if (el && el.textContent.trim()) {
                    return sanitizeProductName(el.textContent.trim());
                }
            }
        } catch (e) { }
    }

    const match = window.location.pathname.match(/(\d+)/);
    return match ? `商品_${match[1]}` : 'NexDropper商品';
}

function sanitizeProductName(name) {
    return name.replace(/[<>:"/\\|?*]/g, '-').replace(/\s+/g, ' ').trim().substring(0, 50);
}

function getOriginalImageUrl(url) {
    try {
        const urlObj = new URL(url);
        ['_sum', '_thumbnail', '_small', '_medium'].forEach(param => {
            urlObj.searchParams.delete(param);
        });

        let pathname = urlObj.pathname;
        pathname = pathname.replace(/_\d+x\d+\.(jpg|png|gif|webp)$/i, '');
        urlObj.pathname = pathname;

        return urlObj.toString();
    } catch (e) {
        return url;
    }
}

console.log('✅ NexDropper v1.4.0 已加载 (使用精确usemap选择器)');
