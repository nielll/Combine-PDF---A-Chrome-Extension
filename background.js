// Background Service Worker für Chrome Extension
// Öffnet die Extension als vollständige Seite in einem neuen Tab

chrome.action.onClicked.addListener((tab) => {
  // Öffne die Extension-Seite in einem neuen Tab
  chrome.tabs.create({
    url: chrome.runtime.getURL('index.html')
  });
});

