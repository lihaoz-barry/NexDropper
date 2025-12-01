// Popup Script - NexDropper v1.4.0

document.addEventListener('DOMContentLoaded', async () => {
  const statusEl = document.getElementById('status');
  const statusText = document.getElementById('status-text');
  const downloadBtn = document.getElementById('download-btn');
  const btnText = document.getElementById('btn-text');

  // 检测页面类型
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const is1688Page = tab.url && tab.url.includes('1688.com');

  if (is1688Page) {
    showStatus('✅ 检测到 1688 商品详情页', 'success');
    downloadBtn.disabled = false;
  } else {
    showStatus('⚠️ 请在1688商品详情页使用', 'warning');
    downloadBtn.disabled = true;
  }

  // 下载按钮点击事件
  downloadBtn.addEventListener('click', handleDownload);
});

function showStatus(message, type = 'info') {
  const statusEl = document.getElementById('status');
  const statusText = document.getElementById('status-text');

  statusEl.className = 'status status-' + type;
  statusText.textContent = message;
}

async function handleDownload() {
  const downloadBtn = document.getElementById('download-btn');
  const btnText = document.getElementById('btn-text');

  downloadBtn.disabled = true;
  btnText.textContent = '采集中...';
  showStatus('🔄 正在采集图片...', 'info');

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // 确保content script已注入
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['content/content.js']
      });
      await new Promise(resolve => setTimeout(resolve, 200));
    } catch (e) {
      console.log('Content script可能已存在');
    }

    // 发送采集请求
    const response = await chrome.tabs.sendMessage(tab.id, {
      type: 'COLLECT_IMAGES'
    });

    if (!response || !response.success) {
      throw new Error(response?.error || '采集失败');
    }

    const { urls, productName, count, selector } = response.data;

    showStatus(`📸 找到 ${count} 张图片，开始下载...`, 'info');
    btnText.textContent = `下载中 (${count}张)...`;

    // 发送下载请求到background
    const downloadResponse = await new Promise((resolve) => {
      chrome.runtime.sendMessage({
        type: 'DOWNLOAD_IMAGES',
        urls: urls,
        productName: productName
      }, resolve);
    });

    if (downloadResponse.success) {
      showStatus(
        `✅ 成功下载 ${downloadResponse.successCount} 张图片！\n选择器: ${selector}`,
        'success'
      );
      btnText.textContent = `✅ 下载完成 (${downloadResponse.successCount}张)`;

      setTimeout(() => {
        btnText.textContent = '下载描述图片';
        downloadBtn.disabled = false;
      }, 3000);
    } else {
      throw new Error(`下载失败: ${downloadResponse.errorCount} 个错误`);
    }

  } catch (error) {
    console.error('操作失败:', error);
    showStatus(`❌ ${error.message}`, 'error');
    btnText.textContent = '下载描述图片';
    downloadBtn.disabled = false;
  }
}
