# Changelog

All notable changes to NexDropper will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.4.0] - 2024-12-01

### Added
- Precise image selector using Shadow DOM and `usemap` attributes
- Automatic filtering of non-description images (excludes `usemap="#_sdmap_0"`)
- Enhanced console logging for debugging
- Detailed image collection information display

### Changed
- Updated DOM selector strategy to use `v-detail-p → shadowRoot → #detail` path
- Improved image detection accuracy by targeting specific `usemap` attributes
- Enhanced error messages with more context

### Fixed
- Resolved issues with incorrect image selection from non-description areas
- Fixed compatibility with 1688's Web Components structure

### Technical Details
```javascript
// New selector strategy
v-detail-p → shadowRoot → #detail → img[usemap^="#_sdmap_"]

// Attributes matched
- style*="display: block"
- style*="width: 100.0%"
- usemap^="#_sdmap_" (excluding #_sdmap_0)
```

---

## [1.3.0] - 2024-11-28

### Added
- Multi-level DOM selector fallback strategy
- Automatic original image URL retrieval
- Folder name sanitization for file system compatibility

### Changed
- Improved selector list to cover more page structure variations
- Enhanced image URL processing to remove thumbnail parameters

### Fixed
- Issues with certain product pages using different DOM structures

---

## [1.2.0] - 2024-11-25

### Added
- Error counting and detailed logging system
- Download statistics (success/failure counts)
- File extension detection improvements

### Changed
- Optimized concurrent download handling
- Improved error reporting in console

### Fixed
- Download callback handling for better reliability
- File extension detection for various image formats

---

## [1.1.0] - 2024-11-20

### Changed
- **BREAKING**: Switched from original filenames to sequential numbering (1.jpg, 2.jpg, ...)
- Simplified file management to avoid filename conflicts
- Changed conflict action to 'overwrite' for sequential numbers

### Why This Change?
Original filenames from 1688 CDN were often cryptic and could cause conflicts. Sequential numbering provides:
- Consistent ordering
- No name conflicts
- Easier file management
- Predictable file structure

---

## [1.0.0] - 2024-11-15

### Added
- Initial release of NexDropper
- One-click download of 1688 product description images
- Automatic folder creation using product name
- Support for 1688.com and alicdn.com domains
- Chrome Manifest V3 compatibility
- Service Worker based background processing
- Content script for DOM manipulation
- Popup interface with status detection

### Features
- Precise description area image targeting
- Batch download support
- Original filename preservation (changed in v1.1.0)
- Comprehensive error handling
- User-friendly status messages

### Permissions
- `activeTab`: Access current tab
- `scripting`: Inject content scripts
- `downloads`: Download files locally
- Host permissions for `*.1688.com` and `*.alicdn.com`

---

## Future Plans

### v1.5.0 (Planned)
- [ ] Image preview before download
- [ ] Selective image download (checkbox selection)
- [ ] Download progress bar
- [ ] ZIP archive download option
- [ ] Duplicate image detection

### v2.0.0 (Planned)
- [ ] Support for Taobao/Tmall platforms
- [ ] Batch download multiple products
- [ ] Cloud sync configuration
- [ ] Download history
- [ ] Custom folder templates

### v3.0.0 (Planned)
- [ ] AI-powered image analysis and tagging
- [ ] Built-in image editing (crop, watermark, compress)
- [ ] Data export (Excel, JSON)
- [ ] Team collaboration features
- [ ] Multi-language support (English, Japanese)

---

## Links
- [GitHub Repository](https://github.com/lihaoz-barry/NexDropper)
- [Report Issues](https://github.com/lihaoz-barry/NexDropper/issues)
- [Contributing Guide](README.md#-贡献指南)
