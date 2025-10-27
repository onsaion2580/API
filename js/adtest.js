function checkAdBlock() {
    const testElement = document.createElement('div');
    testElement.id = 'ad-test-element';
    testElement.style.position = 'absolute';
    testElement.style.width = '1px';
    testElement.style.height = '1px';
    testElement.style.visibility = 'hidden';
    document.body.appendChild(testElement);
    const testScript = document.createElement('script');
    testScript.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';
    testScript.type = 'text/javascript';
    const timeout = setTimeout(() => {
        const elementStillExists = document.getElementById('ad-test-element') !== null;
        if (!elementStillExists || typeof window.adsbygoogle === 'undefined') {
            alert('E7-2');
        }
        document.body.removeChild(testElement);
    }, 2000);
    testScript.onload = function() {
        clearTimeout(timeout);
        document.body.removeChild(testElement);
    };
    testScript.onerror = function() {
        clearTimeout(timeout);
        alert('您可能开启了广告拦截(ADguard等)，这不影响正常加载，但没广告费爆米了/(ㄒoㄒ)/~~');
        document.body.removeChild(testElement);
    };
    document.body.appendChild(testScript);
}
if (document.readyState === 'complete') {
    checkAdBlock();
} else {
    window.addEventListener('load', checkAdBlock);
}
