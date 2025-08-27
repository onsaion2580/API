function isMobileDevice() {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    return /android|iphone|ipod|ipad|blackberry|iemobile|opera mini/i.test(userAgent.toLowerCase());
}
window.addEventListener('load', function() {
    if (isMobileDevice()) {
        const announcement = "本站对手机端优化存在问题，正在尝试修复...";
        alert(announcement);
    }
});
