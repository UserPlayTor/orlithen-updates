# Third-party notices

ORLITHEN includes or uses the following third-party components. This list
covers components with notice requirements; see each project for its full
license text.

| Component | License | Use |
|---|---|---|
| Microsoft Edge WebView2 Runtime | Microsoft software license | Web rendering engine (installed separately, not redistributed) |
| [webview2-com](https://github.com/wravery/webview2-rs), [windows-rs](https://github.com/microsoft/windows-rs) | MIT | Windows and WebView2 bindings |
| [adblock-rust](https://github.com/brave/adblock-rust) | MPL-2.0 | Ad and tracker blocking engine. Source code: https://github.com/brave/adblock-rust (unmodified) |
| [Velopack](https://github.com/velopack/velopack) | MIT | Installer and updater |
| [ed25519-dalek](https://github.com/dalek-cryptography/curve25519-dalek) | BSD-3-Clause | Update signature verification |
| [ureq](https://github.com/algesten/ureq), [rustls](https://github.com/rustls/rustls) | MIT / Apache-2.0 | HTTPS downloads |
| [serde](https://serde.rs), [url](https://github.com/servo/rust-url), [tracing](https://github.com/tokio-rs/tracing) | MIT / Apache-2.0 | Support libraries |

## Filter lists

Filter lists are **not bundled**. The browser downloads them at runtime from
their publishers:

| List | Publisher | License |
|---|---|---|
| EasyList | The EasyList authors, https://easylist.to | GPLv3 or CC BY-SA 3.0 (dual) |
| EasyPrivacy | The EasyList authors, https://easylist.to | GPLv3 or CC BY-SA 3.0 (dual) |
| Fanboy's Annoyance List (Strict mode only) | Fanboy, https://secure.fanboy.co.nz | GPLv3 or CC BY-SA 3.0 (dual) |
