# How to Submit Jask Text Expander to Firefox Add-ons Store

## Prerequisites
- Firefox Add-ons account (free): https://addons.mozilla.org/
- GitHub account (for source code link)
- Your extension files ready

## Step-by-Step Submission

### 1. Create Add-ons Account
- Go to https://addons.mozilla.org/
- Click "Log In" → "Create Account"
- Verify your email

### 2. Prepare Extension Files
```
simple-text-expander/
├── manifest.json
├── content_script.js
├── background.js
├── options.html
├── options.js
├── styles.css
├── sounds/pop.wav
├── README.md
├── LICENSE
└── PRIVACY.md
```

### 3. Create ZIP File
**Windows (PowerShell):**
```powershell
Compress-Archive -Path "c:\xampp\htdocs\lab\ex firefox\*" -DestinationPath "jask-text-expander-1.0.0.zip"
```

**Linux/Mac:**
```bash
cd "/path/to/ex firefox"
zip -r jask-text-expander-1.0.0.zip . -x ".*" "node_modules/*"
```

### 4. Submit to Store
1. Go to: https://addons.mozilla.org/developers/
2. Click "Submit a New Add-on"
3. Select **"Browser Extensions"** → **"Web Extension"**
4. Upload your ZIP file
5. Accept distribution agreement

### 5. Fill in Details

**Basic Information:**
- **Name**: Jask Text Expander
- **Version**: 1.0.0
- **Category**: Productivity
- **Firefox Compatibility**: Firefox 60+ (latest)
- **Description**: 
```
Jask Text Expander - Instantly expand text shortcuts into longer saved text. 
Type shortcuts like /sig and watch them transform into your saved text, 
with a beautiful animation and satisfying sound effect!
```

**Features:**
- Instant expansion on any website
- Custom trigger character
- Beautiful sound & animation effects
- Persian/Arabic and RTL support
- Privacy-first: all data stored locally

**Detailed Description:**
```
Jask Text Expander helps you type faster by turning short shortcuts 
into full text snippets.

FEATURES:
• Instant expansion - Type /shortcut and watch it transform
• Animation & Sound - Beautiful falling particles effect with pop sound
• Works Everywhere - Gmail, Twitter, Discord, Facebook, forums, etc.
• Customizable - Create unlimited snippets with custom trigger character
• Global Support - Full RTL support including Persian/Arabic with IME
• Private - Zero tracking, all data stored on your device
• Backup & Restore - Export/import snippets anytime

EXAMPLES:
• /sig → Your email signature
• /email → Your contact email
• /addr → Your address
• /thanks → Thank you message
• /url → Your website

PERMISSIONS:
• storage - To save your snippets locally
• <all_urls> - To work on any website

No account needed, no cloud sync, no data collection. 
100% open source. Made by Jask.
```

**Keywords**: text expander, shortcuts, productivity, typing, efficiency, backup, snippets

**Screenshots** (recommended):
1. Options page showing snippets
2. Animation effect in action
3. Text expansion example

### 6. Select License
- Choose **MIT License** (or GPL-2.0)

### 7. Source Code
- Link your GitHub repository
- Make it public for review

### 8. Submit for Review
- Review all information
- Accept terms & conditions
- **Click "Submit for Review"**

### 9. Review Process
- **Duration**: Usually 1-7 days
- Firefox reviewers check for:
  - Security issues
  - Data collection policies
  - Code quality
  - User experience
  - Compliance with guidelines

- **You may need to**:
  - Answer reviewer questions
  - Make minor changes
  - Resubmit if issues found

### 10. Approval & Listing
Once approved:
- Your extension appears on AMO (Add-ons Mozilla Organization)
- Users can download and install
- You can manage versions and updates

## Tips for Approval

✅ **DO:**
- Keep permissions minimal
- Document privacy clearly
- Use native APIs only
- Test thoroughly
- Respond quickly to reviewer questions
- Include good screenshots

❌ **DON'T:**
- Request unnecessary permissions
- Collect user data without consent
- Use obfuscated code
- Include ads or malware
- Mislead about functionality
- Ignore reviewer feedback

## After Approval

### Update Your Extension
1. Update manifest.json version: `"version": "1.0.1"`
2. Update CHANGELOG.md
3. Create new ZIP
4. Upload new version to AMO
5. Firefox reviews updates quickly

### Marketing
- Share on social media
- Post on Reddit (/r/firefox)
- Add to product hunt
- Write blog post
- Create YouTube demo

### Get Reviews
- Encourage users to leave ratings
- Respond to reviews professionally
- Fix issues based on feedback

## Resources

- **Firefox Add-ons Guidelines**: https://extensionworkshop.com/
- **Manifest V3 Docs**: https://developer.mozilla.org/docs/Mozilla/Add-ons/WebExtensions/
- **Policy**: https://addons.mozilla.org/policies/
- **Extension Workshop**: https://extensionworkshop.com/documentation/develop/

## Common Issues

**Problem**: "Permission denied for unknown add-on"
- **Solution**: Make sure you're logged in and have verified email

**Problem**: "Invalid manifest.json"
- **Solution**: Validate JSON syntax at jsonlint.com

**Problem**: "Review rejected"
- **Solution**: Check reviewer comments, fix issues, resubmit

---

Need help? Check the Firefox Developer Hub or open a GitHub issue!
