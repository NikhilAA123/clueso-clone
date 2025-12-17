// Background Service Worker

chrome.runtime.onInstalled.addListener(() => {
    console.log('Clueso Clone Extension Installed');
});

// Listener for messages from content script or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === 'CAPTURE_SCREEN') {
        // Logic to capture screen would go here
        console.log('Capture screen requested');
        sendResponse({ status: 'started' });
    }
});
