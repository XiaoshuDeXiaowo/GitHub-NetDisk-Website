---
title: Download & Install
description: Get GitHub NetDisk as a packaged app or run it from source.
outline: deep
---

# Download & Install {#download-and-install}

The latest builds and release notes are published on GitHub Releases.

[Download the latest release](https://github.com/XiaoshuDeXiaowo/GitHub-NetDisk/releases){ .VPButton .brand }

> [!TIP] Tip
> Open the release's **Assets** section and choose the package for your operating system. Available packages may vary by version.

## Choose an installation method {#choose-an-installation-method}

| Option | Best for | Requirements |
| --- | --- | --- |
| Packaged app | Most users | A supported Windows, macOS, or Linux system |
| Source code | Development and testing | Python 3.8–3.11 |

## Packaged app {#packaged-app}

1. Open the latest release.
2. Download the package for your system.
3. Extract or install it, then launch GitHub NetDisk.

If your platform has no packaged build, use the source installation below.

> [!WARNING] Warning
> The macOS installer package has not been code-signed yet. If the system says the developer cannot be verified, or indicates that the app is “damaged and cannot be opened”, please first confirm that the installer package comes from a trusted source, then try right‑clicking the App → hold down the Option key and select “Open” (this is only required the first time you open it). If that still doesn’t work, try the following steps:
>
> 1. Open **Terminal** and run:
>
>    ```shell
>    sudo spctl --master-disable
>    ```
>
> 2. Open **System Settings** > **Privacy & Security**, and allow apps downloaded from **Anywhere** if the option is shown.
>
> 3. Move GitHub NetDisk to **Applications**, then run:
>
>    ```shell
>    sudo xattr -dr com.apple.quarantine /Applications/GitHub-NetDisk.app
>    ```
>
> Open GitHub NetDisk again after the command finishes.

## Run from source {#run-from-source}

Download or clone the repository, then run these commands from its root directory:

```shell
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
python -m pip install .
python GitHub-NetDisk.py
```

## Optional aria2 component {#optional-aria2-component}

Release packages already include aria2. When running from source or using a custom package, place `aria2c` in the app's `tools` directory or make it available on `PATH` to enable accelerated downloads. GitHub NetDisk invokes the `aria2c` command line directly and can download multiple Release assets concurrently. Without aria2, it uses the built-in requests downloader.

## Source and license {#source-and-license}

- [Source code](https://github.com/XiaoshuDeXiaowo/GitHub-NetDisk)
- [Release history](https://github.com/XiaoshuDeXiaowo/GitHub-NetDisk/releases)
- [GPL-3.0 license](https://github.com/XiaoshuDeXiaowo/GitHub-NetDisk/blob/main/LICENSE)
