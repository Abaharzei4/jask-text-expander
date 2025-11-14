/**
 * Simple Text Expander - Content Script
 * Watches for keyboard input in text fields and expands shortcuts.
 */

let snippets = {};
let isComposing = false;
let prefix = "/";
let expandPending = false;

/**
 * Load snippets and prefix from browser storage
 */
async function loadSnippets() {
  try {
    const data = await browser.storage.local.get(["snippets", "prefix"]);
    snippets = data.snippets || {};
    prefix = data.prefix || "/";
    console.log('Loaded snippets:', snippets);
  } catch (error) {
    console.error("Error loading snippets:", error);
  }
}

/**
 * Initialize content script
 */
async function init() {
  await loadSnippets();
  attachHandlers();
  observeNewElements();
  listenToStorageChanges();
}

/**
 * Get the word before the cursor in input/textarea
 */
function getWordBeforeCursorInput(element) {
  const text = element.value;
  const cursorPos = element.selectionStart;
  
  // Find the last space/delimiter before cursor
  let wordStart = cursorPos - 1;
  while (wordStart >= 0 && text[wordStart] !== " " && text[wordStart] !== "\n" && text[wordStart] !== "\t") {
    wordStart--;
  }
  wordStart++;
  
  return text.substring(wordStart, cursorPos);
}

/**
 * Get the word before the cursor in contentEditable
 */
function getWordBeforeCursorContentEditable() {
  const selection = window.getSelection();
  if (!selection.rangeCount) return "";
  
  const range = selection.getRangeAt(0).cloneRange();
  range.collapse(true); // collapse to start of selection
  
  const preCaretRange = range.cloneRange();
  preCaretRange.selectNodeContents(range.commonAncestorContainer);
  preCaretRange.setEnd(range.endContainer, range.endOffset);
  
  const text = preCaretRange.toString();
  
  // Find the last space/delimiter
  let wordStart = text.length - 1;
  while (wordStart >= 0 && text[wordStart] !== " " && text[wordStart] !== "\n" && text[wordStart] !== "\t") {
    wordStart--;
  }
  wordStart++;
  
  return text.substring(wordStart);
}

/**
 * Expand text in input/textarea element
 */
function expandInInput(element, word, replacement) {
  const cursorPos = element.selectionStart;
  const text = element.value;
  
  // Find word start
  let wordStart = cursorPos - word.length;
  
  // Replace text
  const newText = text.substring(0, wordStart) + replacement + text.substring(cursorPos);
  element.value = newText;
  
  // Move cursor after replacement
  const newCursorPos = wordStart + replacement.length;
  element.selectionStart = newCursorPos;
  element.selectionEnd = newCursorPos;
  
  // Trigger input event for any listeners
  element.dispatchEvent(new Event("input", { bubbles: true }));
  element.dispatchEvent(new Event("change", { bubbles: true }));
  
  // Show animation
  showLeafAnimation(element);
}

/**
 * Expand text in contentEditable element
 */
function expandInContentEditable(element, word, replacement) {
  const selection = window.getSelection();
  if (!selection.rangeCount) return;
  
  const range = selection.getRangeAt(0);
  const cursorPos = range.startOffset;
  const node = range.startContainer;
  
  if (node.nodeType !== Node.TEXT_NODE) return;
  
  const text = node.textContent;
  const wordStart = cursorPos - word.length;
  
  // Replace text
  const newText = text.substring(0, wordStart) + replacement + text.substring(cursorPos);
  node.textContent = newText;
  
  // Restore cursor position
  range.setStart(node, wordStart + replacement.length);
  range.collapse(true);
  selection.removeAllRanges();
  selection.addRange(range);
  
  // Trigger input event
  element.dispatchEvent(new Event("input", { bubbles: true }));
  
  // Show animation
  showLeafAnimation(element);
}

/**
 * Check if a word matches a snippet and expand it
 */
function tryExpandImmediate(element) {
  if (isComposing) return;
  
  let word = "";
  
  if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
    word = getWordBeforeCursorInput(element);
  } else if (element.contentEditable === "true") {
    word = getWordBeforeCursorContentEditable();
  }
  
  if (word.startsWith(prefix)) {
    const snippetKey = word.substring(prefix.length);
    
    if (snippets[snippetKey]) {
      const replacement = snippets[snippetKey];
      
      if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
        expandInInput(element, word, replacement);
      } else if (element.contentEditable === "true") {
        expandInContentEditable(element, word, replacement);
      }
    }
  }
}

/**
 * Handle keyboard events on editable elements
 */
function handleKeydown(e) {
  const element = e.target;
  
  // Only handle text inputs, textareas, and contentEditable
  if (
    (element.tagName === "INPUT" && element.type === "text") ||
    element.tagName === "TEXTAREA" ||
    element.contentEditable === "true"
  ) {
    // Check immediately after each keystroke
    setTimeout(() => {
      if (!expandPending) {
        expandPending = true;
        tryExpandImmediate(element);
        expandPending = false;
      }
    }, 0);
  }
}

/**
 * Handle composition start (IME input beginning)
 */
function handleCompositionStart() {
  isComposing = true;
}

/**
 * Handle composition end (IME input complete)
 */
function handleCompositionEnd() {
  isComposing = false;
}

/**
 * Attach event handlers to existing editable elements
 */
function attachHandlers() {
  const editableElements = document.querySelectorAll(
    'input[type="text"], textarea, [contenteditable="true"]'
  );
  
  editableElements.forEach((element) => {
    element.addEventListener("keydown", handleKeydown);
    element.addEventListener("compositionstart", handleCompositionStart);
    element.addEventListener("compositionend", handleCompositionEnd);
  });
}

/**
 * Observe for dynamically created editable elements
 */
function observeNewElements() {
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.addedNodes.length) {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            // Check if the node itself is an editable element
            if (
              (node.tagName === "INPUT" && node.type === "text") ||
              node.tagName === "TEXTAREA" ||
              node.contentEditable === "true"
            ) {
              node.addEventListener("keydown", handleKeydown);
              node.addEventListener("compositionstart", handleCompositionStart);
              node.addEventListener("compositionend", handleCompositionEnd);
            }
            
            // Also check for editable elements within the node
            const editableInNode = node.querySelectorAll(
              'input[type="text"], textarea, [contenteditable="true"]'
            );
            editableInNode.forEach((element) => {
              element.addEventListener("keydown", handleKeydown);
              element.addEventListener("compositionstart", handleCompositionStart);
              element.addEventListener("compositionend", handleCompositionEnd);
            });
          }
        });
      }
    });
  });
  
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
}

/**
 * Listen for storage changes to update snippets live
 */
function listenToStorageChanges() {
  browser.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === "local") {
      if (changes.snippets) {
        snippets = changes.snippets.newValue || {};
        console.log('Storage updated - snippets:', snippets);
      }
      if (changes.prefix) {
        prefix = changes.prefix.newValue || "/";
        console.log('Storage updated - prefix:', prefix);
      }
    }
  });
}

/**
 * Show animated falling leaves on expansion
 */
function showLeafAnimation(element) {
  playSound();
  
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'];
  const rect = element.getBoundingClientRect();
  
  // Create 5-8 leaves
  const leafCount = Math.floor(Math.random() * 4) + 5;
  
  for (let i = 0; i < leafCount; i++) {
    const leaf = document.createElement('div');
    leaf.style.cssText = `
      position: fixed;
      pointer-events: none;
      font-size: ${Math.random() * 20 + 15}px;
      z-index: 10000;
      left: ${rect.left + Math.random() * rect.width}px;
      top: ${rect.top}px;
      opacity: 0.9;
    `;
    
    const leafEmojis = ['🍂', '🍁', '🌸', '✨', '⭐'];
    leaf.textContent = leafEmojis[Math.floor(Math.random() * leafEmojis.length)];
    
    document.body.appendChild(leaf);
    
    // Animation parameters
    const duration = Math.random() * 1000 + 1000; // 1-2 seconds
    const xOffset = (Math.random() - 0.5) * 200; // Horizontal drift
    const rotations = Math.random() * 720 + 360; // Spin
    
    let startTime = null;
    
    function animate(currentTime) {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing: ease-out
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      leaf.style.transform = `
        translateY(${progress * 300}px)
        translateX(${xOffset * easeProgress}px)
        rotate(${rotations * progress}deg)
        scale(${1 - progress * 0.5})
      `;
      leaf.style.opacity = 1 - progress * 1.2;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        leaf.remove();
      }
    }
    
    requestAnimationFrame(animate);
  }
}

/**
 * Play pop sound effect
 */
function playSound() {
  try {
    const soundUrl = browser.runtime.getURL('sounds/pop.wav');
    const audio = new Audio(soundUrl);
    audio.volume = 0.3;
    audio.play().catch(e => console.log('Sound play failed:', e));
  } catch (e) {
    console.log('Sound initialization failed:', e);
  }
}

// Start the script
init();
