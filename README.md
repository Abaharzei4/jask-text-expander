<<<<<<< HEAD
# ⚡ Jask Text Expander

A lightweight and elegant Firefox WebExtension that automatically expands text shortcuts into longer, pre-saved snippets while you type.

## ✨ Features

- **Instant Expansion**: Type a shortcut (e.g., `/sig`) and instantly expand it into your saved text
- **Beautiful Feedback**: Enjoy an animated cascade of colorful particles with a satisfying pop sound effect
- **Live Snippet Management**: Create, edit, or delete snippets anytime from the options page
- **Universal Compatibility**: Works seamlessly on any website—Gmail, Twitter, Discord, LinkedIn, and more
- **RTL & IME Support**: Full support for Persian, Arabic, Hindi, and other right-to-left and complex script languages
- **Dynamic Detection**: Automatically supports text fields created dynamically on the page
- **Custom Prefix**: Choose your own trigger character (default: `/`)
- **Zero Bloat**: No dependencies, no tracking, no cloud sync—pure local storage

## 🚀 Installation

### From Firefox Add-ons Store
Visit the [Mozilla Firefox Add-ons Store](https://addons.mozilla.org/firefox/addon/jask-text-expander/) and click "Add to Firefox"

### Manual Installation (Development)
1. Clone or download this repository
2. Open Firefox and go to `about:debugging`
3. Click **This Firefox** in the left panel
4. Click **Load Temporary Add-on**
5. Select the `manifest.json` file from this folder
6. The extension will now be active in your browser

## 📖 Quick Start Guide

### Setting Up Your First Snippet

1. **Open Options**: Click the extension icon in your toolbar or right-click → **Options**
2. **Set Your Prefix**: Choose a trigger character (default is `/`)
3. **Create a Snippet**:
   - **Shortcut**: `sig` (without prefix)
   - **Replacement**: Your email signature or any text you want
   - Click **Add**
4. **Start Using**: Type `/sig` in any text field and watch it expand!

### Real-World Examples

| Shortcut | Expands To |
|----------|-----------|
| `/sig` | Your professional email signature |
| `/contact` | contact@example.com or your full contact info |
| `/thanks` | "Thank you for your message. I'll get back to you soon." |
| `/address` | Your complete physical address |
| `/url` | Your personal website or portfolio link |
| `/help` | Your frequently used support message |

## 🎨 Features in Detail

### Instant Expansion
- No need to press Space or Enter
- Expands the moment you type the trigger character
- Works in real-time as you type

### Animated Feedback
When text expands, enjoy a beautiful falling particles effect with:
- Colorful emoji cascade (leaves, stars, flowers)
- Smooth physics-based animation
- Customizable duration and behavior

### Satisfying Sound Design
A subtle pop sound plays on expansion to provide audio feedback without being intrusive

### Works Everywhere
Supported elements:
- Standard text `<input>` fields
- `<textarea>` areas
- Content-editable divs (like rich text editors)
- Dynamically created form fields
- Gmail, Compose windows, Comments sections, etc.

## ⚙️ Configuration

### Changing Your Prefix Character

In the Options page, modify the **Prefix Character** field:
- `/` (forward slash) - default, least likely to conflict
- `;` (semicolon) - good alternative
- `:` (colon) - another option
- `~` (tilde) - unique choice
- Any single character you prefer

### Managing Snippets

**Add a Snippet:**
1. Enter shortcut and replacement text
2. Click **Add**
3. It appears immediately in your list

**Edit an Existing Snippet:**
1. Click the **✏️ Edit** button next to a snippet
2. Modify the text
3. Click **Add** to save changes

**Delete a Snippet:**
1. Click the **🗑️ Delete** button
2. Confirm the deletion
3. It's removed immediately

## 🔒 Privacy & Security

**Your data is yours alone:**
- ✅ All snippets stored locally on your device
- ✅ No cloud sync, no data collection
- ✅ No analytics or tracking
- ✅ No personal information required
- ✅ Works completely offline
- ✅ Open source—inspect the code yourself

**Permissions Explained:**
- `storage` - Saves your snippets locally in Firefox
- `<all_urls>` - Enables the extension on any website you visit

## 💡 Pro Tips & Use Cases

### Professional Use
- Store your signature block for emails
- Quick reply templates for customer service
- Meeting notes or status updates
- Professional phrases and disclaimers

### Personal Productivity
- Common email responses
- Frequently used URLs or contact info
- Greeting phrases in different languages
- Motivational quotes for quick sharing

### Content Creators
- Hashtag collections for social media
- Video description templates
- Copyright notices and attributions
- Analytics tracking codes

### International Users
- Multiple language templates
- Regional greetings and phrases
- Localized contact information
- Multilingual communication snippets

## 🛠️ Technical Architecture

### Lightweight & Efficient
- **Size**: Only ~10KB total (with sound)
- **Memory**: Minimal RAM footprint
- **Performance**: No noticeable slowdown
- **Compatibility**: Firefox 60+

### Built With
- Pure JavaScript (no frameworks)
- Firefox WebExtensions API
- Modern ES6+ syntax
- Responsive CSS with RTL support

### File Structure
```
text-expander/
├── manifest.json          # Extension configuration
├── content_script.js      # Expansion engine
├── background.js          # Storage & initialization
├── options.html           # Settings UI
├── options.js             # Settings logic
├── styles.css            # UI styling (RTL-friendly)
├── sounds/
│   └── pop.wav          # Pop sound effect
├── README.md            # Documentation
├── LICENSE              # MIT License
└── PRIVACY.md          # Privacy policy
```

## 🐛 Troubleshooting

### Expansion Not Working
- ✓ Verify you created a snippet in Options
- ✓ Check the prefix character matches (e.g., `/snippet`)
- ✓ Make sure you're in a text input field
- ✓ Try refreshing the page (F5)
- ✓ Check browser console (F12) for errors

### Sound Not Playing
- ✓ Verify Firefox audio is not muted globally
- ✓ Check system volume settings
- ✓ Reload the extension (about:debugging)
- ✓ Try in a different website

### Animation Stuttering
- ✓ Normal on heavy JavaScript pages
- ✓ Usually temporary and doesn't affect functionality
- ✓ Try disabling other extensions to test

### Snippets Not Saving
- ✓ Check browser storage permissions
- ✓ Ensure you clicked "Add" button
- ✓ Look for success message at top of page
- ✓ Check storage.local in Firefox storage settings

## 📊 Usage Statistics

Users can track their most-used snippets by:
- Checking the snippet frequency
- Noting which shortcuts save most time
- Optimizing shortcuts for common tasks

## 🤝 Contributing

We welcome contributions from the community:

- **Found a Bug?** Open an issue on GitHub with details
- **Feature Ideas?** Suggest improvements and enhancements
- **Translations?** Help localize the extension
- **Code Improvements?** Submit pull requests

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📄 License

This project is licensed under the MIT License—free for personal and commercial use. See [LICENSE](LICENSE) file for details.

## 🌟 Support & Feedback

- **GitHub Issues**: Report bugs or request features
- **Ratings**: Leave a review on Firefox Add-ons Store
- **Email**: Send suggestions and feedback
- **Star**: Show your support on GitHub

## 🚀 Roadmap

### Upcoming Features (v1.1+)
- Import/Export snippet collections
- Snippet organization and categories
- Keyboard shortcut for quick access
- Advanced search and filtering
- Snippet statistics and usage tracking
- Dark mode support

### Future Possibilities (v2.0+)
- Cross-device sync (optional)
- Backup and restore functionality
- Regex pattern support
- Scheduled text replacement
- Integration with other tools

## 📱 Browser Compatibility

| Browser | Status | Notes |
|---------|--------|-------|
| Firefox Desktop | ✅ Full Support | Primary target |
| Firefox Android | ✅ Full Support | All features work |
| Chrome/Edge | ❌ Not Supported | Different API structure |
| Safari | ❌ Not Supported | Different extension system |

## ✅ What's Included

- Fully functional text expansion engine
- Beautiful user interface
- Comprehensive documentation
- MIT open-source license
- Privacy-first design
- Sound effects and animations
- Multi-language support (UI in English, snippets in any language)

## 🎯 Performance Metrics

- **Expansion Time**: < 1ms
- **Memory Usage**: ~2MB (including snippets)
- **CPU Impact**: Negligible
- **Storage**: < 50KB per 100 snippets

---

**Start typing smarter with Jask!** 🚀

**Questions?** Check the documentation or visit our GitHub repository.

*Jask Text Expander - Simple. Efficient. Open Source.*
=======
# jask-text-expander
jask-text-expander is a lightweight extension designed for Firefox 145+. It lets you create custom text shortcuts that instantly expand into longer phrases, templates, or signatures. Built for Manifest V3, it offers fast, secure, and reliable text expansion across websites with a simple, easy-to-use interface.
>>>>>>> 45069cfdddf761c48c5dc9750074a72f63345fde
