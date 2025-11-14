/**
 * Simple Text Expander - Background Script
 * Handles storage and initialization
 */

// Initialize storage with default values if empty
browser.storage.local.get(['snippets', 'prefix']).then((data) => {
  if (!data.snippets) {
    browser.storage.local.set({
      snippets: {},
      prefix: '/'
    });
  }
});

// Listen for messages from content and options scripts
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getSnippets') {
    browser.storage.local.get(['snippets', 'prefix']).then((data) => {
      sendResponse({
        snippets: data.snippets || {},
        prefix: data.prefix || '/'
      });
    });
    return true; // Keep channel open for async response
  }
});
