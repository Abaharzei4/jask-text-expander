/**
 * Simple Text Expander - Options Page Script
 * Manages snippet add/edit/delete and prefix settings
 */

let snippets = {};
let prefix = "/";
let editingKey = null;

const shortcutInput = document.getElementById("shortcutInput");
const replacementInput = document.getElementById("replacementInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const prefixInput = document.getElementById("prefixInput");
const snippetContainer = document.getElementById("snippetContainer");
const successMessage = document.getElementById("successMessage");

/**
 * Load snippets and prefix from storage
 */
async function loadData() {
  try {
    const data = await browser.storage.local.get(["snippets", "prefix"]);
    snippets = data.snippets || {};
    prefix = data.prefix || "/";
    
    prefixInput.value = prefix;
    renderSnippets();
  } catch (error) {
    console.error("Error loading data:", error);
  }
}

/**
 * Save snippets to storage
 */
async function saveSnippets() {
  try {
    await browser.storage.local.set({ snippets });
  } catch (error) {
    console.error("Error saving snippets:", error);
  }
}

/**
 * Save prefix to storage
 */
async function savePrefix(newPrefix) {
  try {
    prefix = newPrefix;
    await browser.storage.local.set({ prefix: newPrefix });
  } catch (error) {
    console.error("Error saving prefix:", error);
  }
}

/**
 * Show success message
 */
function showSuccess(message) {
  successMessage.textContent = message;
  successMessage.classList.add("show");
  setTimeout(() => {
    successMessage.classList.remove("show");
  }, 3000);
}

/**
 * Add or update a snippet
 */
function addOrUpdateSnippet() {
  const shortcut = shortcutInput.value.trim();
  const replacement = replacementInput.value.trim();
  
  if (!shortcut) {
    alert("Please enter a shortcut key");
    return;
  }
  
  if (!replacement) {
    alert("Please enter replacement text");
    return;
  }
  
  // If editing an existing key and the key changed, delete the old one
  if (editingKey && editingKey !== shortcut) {
    delete snippets[editingKey];
  }
  
  snippets[shortcut] = replacement;
  saveSnippets().then(() => {
    const isNew = editingKey === null;
    showSuccess(isNew ? "✓ Snippet added!" : "✓ Snippet updated!");
    clearForm();
    renderSnippets();
  });
}

/**
 * Delete a snippet
 */
function deleteSnippet(key) {
  if (confirm(`Delete snippet "${key}"?`)) {
    delete snippets[key];
    saveSnippets().then(() => {
      showSuccess("✓ Snippet deleted!");
      renderSnippets();
    });
  }
}

/**
 * Edit a snippet
 */
function editSnippet(key) {
  editingKey = key;
  shortcutInput.value = key;
  replacementInput.value = snippets[key];
  clearBtn.style.display = "inline-block";
  shortcutInput.focus();
}

/**
 * Clear the form
 */
function clearForm() {
  shortcutInput.value = "";
  replacementInput.value = "";
  clearBtn.style.display = "none";
  editingKey = null;
}

/**
 * Render snippets list
 */
function renderSnippets() {
  const keys = Object.keys(snippets).sort();
  
  if (keys.length === 0) {
    snippetContainer.innerHTML = '<div class="empty-message">No snippets yet. Create your first one above!</div>';
    return;
  }
  
  snippetContainer.innerHTML = keys
    .map(
      (key) => `
      <div class="snippet-item">
        <div class="snippet-info">
          <div class="snippet-key">${prefix}${key}</div>
          <div class="snippet-value">${escapeHtml(snippets[key])}</div>
        </div>
        <div class="snippet-actions">
          <button type="button" class="delete-btn danger" data-key="${key}">🗑️ Delete</button>
          <button type="button" class="edit-btn edit" data-key="${key}">✏️ Edit</button>
        </div>
      </div>
    `
    )
    .join("");
  
  // Attach event listeners to edit and delete buttons
  document.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      editSnippet(e.target.dataset.key);
    });
  });
  
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      deleteSnippet(e.target.dataset.key);
    });
  });
}

/**
 * Escape HTML special characters for safe display
 */
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

/**
 * Listen for storage changes from content script
 */
function listenToStorageChanges() {
  browser.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === "local") {
      if (changes.snippets) {
        snippets = changes.snippets.newValue || {};
        renderSnippets();
      }
      if (changes.prefix) {
        prefix = changes.prefix.newValue || ";";
        prefixInput.value = prefix;
      }
    }
  });
}

/**
 * Event Listeners
 */
addBtn.addEventListener("click", addOrUpdateSnippet);

clearBtn.addEventListener("click", clearForm);

prefixInput.addEventListener("change", (e) => {
  const newPrefix = e.target.value.trim() || "/";
  prefixInput.value = newPrefix;
  savePrefix(newPrefix).then(() => {
    renderSnippets();
  });
});

shortcutInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addOrUpdateSnippet();
  }
});

/**
 * Export snippets to JSON file
 */
function exportSnippets() {
  const data = {
    version: '1.0.0',
    exported: new Date().toISOString(),
    snippets: snippets,
    prefix: prefix,
    count: Object.keys(snippets).length
  };
  
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `text-expander-backup-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  showSuccess(`✓ Exported ${data.count} snippets!`);
}

/**
 * Import snippets from JSON file
 */
function importSnippets() {
  document.getElementById('importFile').click();
}

/**
 * Handle file import
 */
document.getElementById('importFile').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  
  try {
    const text = await file.text();
    const data = JSON.parse(text);
    
    if (!data.snippets || typeof data.snippets !== 'object') {
      alert('Invalid backup file format');
      return;
    }
    
    // Ask for confirmation
    const count = Object.keys(data.snippets).length;
    if (!confirm(`Import ${count} snippets? This will replace your current snippets.`)) {
      return;
    }
    
    // Update snippets
    snippets = data.snippets;
    if (data.prefix) {
      prefix = data.prefix;
      prefixInput.value = prefix;
      savePrefix(prefix);
    }
    
    saveSnippets().then(() => {
      showSuccess(`✓ Imported ${count} snippets!`);
      renderSnippets();
      document.getElementById('importFile').value = ''; // Reset input
    });
  } catch (error) {
    console.error('Import error:', error);
    alert('Error importing file: ' + error.message);
  }
});

/**
 * Initialize options page
 */
async function init() {
  await loadData();
  listenToStorageChanges();
  
  // Attach backup/restore listeners
  document.getElementById('exportBtn').addEventListener('click', exportSnippets);
  document.getElementById('importBtn').addEventListener('click', importSnippets);
}

init();
