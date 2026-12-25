# ORLITHEN releases

*A browser beyond the ordinary.*

**[Official website](https://userplaytor.github.io/orlithen-updates/)** · **[ORLITHEN on the Microsoft Store](https://apps.microsoft.com/detail/9ndrv0w99c2n)** · [ORLITHEN browser](https://github.com/UserPlayTor/orlithen-updates) · [Orlithen Connect](https://github.com/UserPlayTor/Orlithen-Connect)

This repository hosts **compiled releases and update metadata only** for the
ORLITHEN browser for Windows. The source code is kept elsewhere and is not
published here.

## Download

Open the [Releases](../../releases) page and download
`OrlithenBrowser-win-Setup.exe` from the newest release. ORLITHEN installs per
user (no administrator rights needed) and updates itself from this page.

Requirements: Windows 10 or 11 (x64) and the Microsoft Edge WebView2 Runtime
(preinstalled on Windows 11).

## What each release contains

| File | Purpose |
|---|---|
| `OrlithenBrowser-win-Setup.exe` | Installer |
| `OrlithenBrowser-win-Portable.zip` | Portable copy |
| `OrlithenBrowser-<version>-full.nupkg` | Full update package |
| `OrlithenBrowser-<version>-delta.nupkg` | Smaller update from the previous version (when available) |
| `releases.win.json` | Update feed: package names, sizes and SHA-256 hashes |
| `releases.win.json.sig` | Ed25519 signature of the update feed |

## How updates are verified

See [SECURITY.md](SECURITY.md).

## Third-party software

See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
