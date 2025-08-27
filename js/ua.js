// 检测是否为移动设备
function isMobileDevice() {
    // 检测常见的移动设备用户代理字符串
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    return /android|iphone|ipod|ipad|blackberry|iemobile|opera mini/i.test(userAgent.toLowerCase());
}

// 当页面加载完成后执行
window.addEventListener('load', function() {
    // 如果是移动设备，显示公告弹窗
    if (isMobileDevice()) {
        // 这里可以替换为你的公告内容
        const announcement = "本站对手机端优化存在问题，正在尝试修复...";
        
        // 显示原生弹窗
        alert(announcement);
    }
});