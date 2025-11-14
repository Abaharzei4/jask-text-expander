# Contributing to Jask Text Expander

Thank you for your interest in contributing! 

## Ways to Contribute

### 🐛 Report Bugs
- Open an issue on GitHub
- Describe the problem clearly
- Include browser version and steps to reproduce

### 💡 Suggest Features
- Open an issue with "[FEATURE]" in the title
- Explain the use case
- Show examples if possible

### 🌍 Translations
Help translate the extension to other languages:
1. Fork the repository
2. Create a new file: `i18n/[language].json`
3. Translate all strings
4. Submit a pull request

### 📝 Documentation
- Improve README or comments
- Add troubleshooting sections
- Write tutorials

### 💻 Code Contributions
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Follow the code style (see below)
4. Test thoroughly
5. Commit: `git commit -am 'Add my feature'`
6. Push: `git push origin feature/my-feature`
7. Create a Pull Request

## Code Style

### JavaScript
```javascript
// Use descriptive names
const getUserSnippets = async () => {
  // Comments for complex logic
  const data = await browser.storage.local.get(['snippets']);
  return data.snippets || {};
};

// Use const by default, let if needed
// Avoid var

// Use arrow functions for callbacks
setTimeout(() => {
  // do something
}, 100);

// Comment non-obvious code
function tryExpandImmediate(element) {
  // ...
}
```

### File Organization
```
- manifest.json          # No changes unless necessary
- content_script.js      # Core functionality
- background.js          # Storage & initialization
- options.html/js        # UI
- styles.css            # Styling
- sounds/                # Assets
- README.md             # Documentation
```

## Testing

Before submitting:
1. ✅ Test on Firefox Latest
2. ✅ Test in different websites (Gmail, Twitter, etc.)
3. ✅ Test with IME (Persian/Arabic input)
4. ✅ Check browser console for errors
5. ✅ Verify no data is sent externally

## Performance Guidelines

- Keep bundle size < 50KB
- Avoid external dependencies
- Use native APIs only
- Optimize MutationObserver usage
- Test on low-end devices

## Security

- Never request `<all_urls>` unless necessary
- Don't eval() or innerHTML from user input
- Validate all storage data
- Use CSP headers
- Sanitize user input in UI

## Release Process

1. Update `version` in manifest.json
2. Update CHANGELOG.md
3. Tag release: `git tag v1.0.0`
4. Submit to Firefox Add-ons Store as "Jask Text Expander"

---

Thank you for making Jask Text Expander better! 🎉
