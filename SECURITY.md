# Security

## Update verification

ORLITHEN installs an update only when all of these hold:

1. **Signed feed.** `releases.win.json.sig` is a valid Ed25519 signature,
   made with the ORLITHEN release key, over the domain string
   `ORLITHEN-UPDATE-FEED-v1\n` followed by the exact bytes of
   `releases.win.json`. The matching public key is compiled into the browser.
   The private key is never stored in any repository.
2. **Listed package.** The package chosen for download has exactly the file
   name and SHA-256 hash listed in that signed feed.
3. **Matching download.** The downloaded file's SHA-256 matches the hash
   (checked again by the Velopack updater before installing).
4. **No downgrades.** An older version is never installed automatically.

If any check fails the update is discarded and the browser keeps running the
installed version. Downloads use HTTPS only.

Installer and executables are not yet Authenticode code-signed, so Windows
SmartScreen may warn on first download.

## Reporting a vulnerability

Please do not open a public issue for security problems. Use GitHub's
**Report a vulnerability** button on this repository (Security tab) to report
privately.
