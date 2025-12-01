// Background Service Worker - 处理图片下载

/**
 * 从URL提取文件扩展名
 * @param {string} url 图片URL
 * @returns {string} 扩展名
 */
function getFileExtension(url) {
    try {
        const urlObj = new URL(url);
        const pathname = urlObj.pathname;
        const match = pathname.match(/\.(jpg|jpeg|png|gif|webp)$/i);
        return match ? match[0] : '.jpg'; // 默认jpg
    } catch (e) {
        return '.jpg';
    }
}

/**
 * 清理文件夹名称（移除Windows/Mac非法字符）
 * @param {string} name 原始文件夹名
 * @returns {string} 清理后的文件夹名
 */
function sanitizeFolderName(name) {
    return name
        .replace(/[<>:"/\\|?*]/g, '-')  // 移除非法字符
        .replace(/\s+/g, ' ')            // 合并空格
        .replace(/\.+$/, '')             // 移除末尾的点
        .trim()
        .substring(0, 100);              // 限制长度
}

// 监听来自popup的下载请求
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === 'DOWNLOAD_IMAGES') {
        handleDownload(request, sendResponse);
        return true; // 保持消息通道打开以支持异步响应
    }
});

/**
 * 处理批量下载 - v1.1.0 使用序号命名
 * @param {Object} request 请求对象
 * @param {Function} sendResponse 响应函数
 */
async function handleDownload(request, sendResponse) {
    const { urls, productName } = request;
    const folderName = sanitizeFolderName(productName || 'NexDropper商品');

    let successCount = 0;
    let errorCount = 0;
    const errors = [];

    console.log(`📥 NexDropper v1.1.0 - 开始下载 ${urls.length} 张图片`);
    console.log(`📁 目标文件夹: NexDropper/${folderName}/`);
    console.log(`🏷️ 命名方式: 序号 (1.jpg, 2.jpg, ...)`);

    // 使用Promise.all同时下载所有图片
    const downloadPromises = urls.map((url, index) => {
        return new Promise((resolve) => {
            // 使用序号命名：1.jpg, 2.jpg, 3.jpg...
            const extension = getFileExtension(url);
            const sequentialNumber = index + 1;
            const filename = `${sequentialNumber}${extension}`;
            const filepath = `NexDropper/${folderName}/${filename}`;

            chrome.downloads.download({
                url: url,
                filename: filepath,
                saveAs: false,
                conflictAction: 'overwrite' // 覆盖重名文件（因为用序号，不应该重复）
            }, (downloadId) => {
                if (chrome.runtime.lastError) {
                    const error = chrome.runtime.lastError.message;
                    console.error(`❌ 下载失败 [${filename}]:`, error);
                    errorCount++;
                    errors.push({ filename, error });
                } else {
                    successCount++;
                    console.log(`✅ 下载成功 [${filename}]: ID=${downloadId}`);
                }
                resolve();
            });
        });
    });

    // 等待所有下载完成
    await Promise.all(downloadPromises);

    // 返回结果
    const result = {
        success: errorCount === 0,
        successCount,
        errorCount,
        total: urls.length,
        errors: errors
    };

    console.log('📊 下载完成:', result);
    console.log(`✨ 成功: ${successCount}/${urls.length}, 失败: ${errorCount}`);
    sendResponse(result);
}

// 监听下载状态变化（可选：用于更详细的进度追踪）
chrome.downloads.onChanged.addListener((delta) => {
    if (delta.state) {
        if (delta.state.current === 'complete') {
            console.log(`✅ 文件下载完成: ID=${delta.id}`);
        } else if (delta.state.current === 'interrupted') {
            console.error(`❌ 文件下载中断: ID=${delta.id}`);
        }
    }
});

console.log('✅ NexDropper v1.1.0 Background Service Worker 已启动');
