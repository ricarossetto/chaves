Chaves is a local-first Windows, macOS, and Linux vault for API keys, links, and notes.

## What's new in 0.5.0

The vault now has a night side, and the choice can belong to the computer.

### Appearance

- **Dark theme.** A warm charcoal palette built from the same paper system: olive, brass and a faint grain instead of blue-grey panels. Surfaces get darker as they recede, borders stay hairline, and the accent keeps enough contrast to read.
- **Theme switch.** The sidebar footer has a light/dark switch that applies immediately. The lock screen carries the same switch in its header, so the theme can be changed before the vault is opened.
- **Follow the computer.** A checkbox hands the decision back to Windows, macOS or Linux and reacts when the system switches while the app is open. Flipping the switch while the box is checked turns that into an explicit light or dark choice, and the box clears with it.
- **The native title bar follows too.** The window theme is set at runtime, so the frame around the app does not stay white over a dark page.
- **No cream flash on startup.** A tiny inline script applies the saved theme before the bundle loads, so a dark-themed computer never paints the light palette first.
- **Texture and selection retuned for the dark palette.** The paper grain steps back over charcoal, the scrollbar and text selection keep their contrast, and the two soft glows behind the lock screen warm up instead of disappearing.

### Under the hood

- The preference (`light`, `dark` or `system`) is stored locally and survives restarts. System changes are watched live and only take effect while the app is following the computer.
- The theme provider also syncs the Tauri window theme and declares `core:window:allow-set-theme` in the window capability.
- Version bumped to 0.5.0 across `package.json`, `package-lock.json`, `Cargo.toml` and `tauri.conf.json`.

## Downloads

| Platform | File |
| --- | --- |
| Windows 10/11 x64 | `Chaves_*_x64-setup.exe` |
| Windows 11 ARM64 | `Chaves_*_arm64-setup.exe` |
| macOS Apple Silicon | `Chaves_*_aarch64.dmg` |
| macOS Intel | `Chaves_*_x64.dmg` |
| Linux x64 | `*.AppImage` or `*.deb` |

Portable binaries are included for Windows, Linux, and macOS. `SHA256SUMS.txt` contains the checksums for every asset.

## Notes

- The Windows builds are not code-signed. SmartScreen may show a warning; choose **More info** → **Run anyway**.
- The macOS builds are unsigned and not notarized. On first launch, right-click Chaves in Finder and choose **Open**, or run `sudo xattr -dr com.apple.quarantine /Applications/Chaves.app`.
- The Linux AppImage needs WebKitGTK 4.1 and the Ayatana app indicator. On Debian/Ubuntu: `sudo apt install libwebkit2gtk-4.1-0 libayatana-appindicator3-1`.
- Windows Hello is available only on Windows.

## Security

The vault is encrypted with AES-256-GCM. The key is derived from the master password with Argon2id (64 MiB, 3 iterations, 1 lane). Chaves does not use an account, cloud sync, telemetry, or network requests.

## Links

- [English README](https://github.com/ricarossetto/chaves/blob/main/README.md)
- [README em português](https://github.com/ricarossetto/chaves/blob/main/README.pt-BR.md)
- [中文说明](https://github.com/ricarossetto/chaves/blob/main/README.zh-CN.md)
