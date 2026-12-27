---
title: 下载与安装
description: 获取 GitHub 网盘安装包，或从源代码运行。
outline: deep
---

# 下载与安装 {#download-and-install}

最新安装包与版本说明统一发布在 GitHub Releases。

<p><a class="VPButton medium alt download-release-link no-icon" href="https://github.com/XiaoshuDeXiaowo/GitHub-NetDisk/releases" target="_blank" rel="noreferrer">查看全部版本</a></p>

<LatestReleaseCard locale="zh" />

## 选择安装方式 {#choose-an-installation-method}

| 方式 | 适合人群 | 运行要求 |
| --- | --- | --- |
| 安装包 | 大多数用户 | 受支持的 Windows、macOS 或 Linux 系统 |
| 源代码 | 开发与测试 | Python 3.8–3.11 |

## 使用安装包 {#packaged-app}

1. 打开最新发布页面。
2. 下载适合当前系统的软件包。
3. 解压或安装，然后启动 GitHub 网盘。

如果当前平台没有安装包，可以从源代码运行。

> [!WARNING] macOS 未签名提示
> macOS 安装包暂未进行代码签名。如果系统提示无法验证开发者，或提示应用“已损坏，无法打开”，请先确认安装包来自项目的 GitHub Releases 页面，然后尝试以下步骤：
>
> 1. 打开“终端”，执行：
>
>    ```shell
>    sudo spctl --master-disable
>    ```
>
> 2. 打开“系统设置”>“隐私与安全性”，如果出现“任何来源”选项，请允许从“任何来源”打开应用。
>
> 3. 将 GitHub 网盘移到“应用程序”，然后执行：
>
>    ```shell
>    sudo xattr -dr com.apple.quarantine /Applications/GitHub-NetDisk.app
>    ```
>
> 命令执行完成后，重新打开 GitHub 网盘。

## 从源代码运行 {#run-from-source}

下载或克隆仓库，在仓库根目录执行：

```shell
python -m venv .venv
source .venv/bin/activate        # Windows：.venv\Scripts\activate
python -m pip install .
python GitHub-NetDisk.py
```

## 可选的 aria2 组件 {#optional-aria2-component}

发行版里的安装包已自带 aria2。从源代码运行或使用自定义打包版本时，如需下载加速，请将 `aria2c` 放入应用的 `tools` 目录，或确保它位于 `PATH` 中。GitHub 网盘会直接调用 `aria2c` 命令行，并发下载多个 Release 资产；未安装 aria2 时会使用基于 requests 的内置下载器。

## 源代码与许可证 {#source-and-license}

- [源代码](https://github.com/XiaoshuDeXiaowo/GitHub-NetDisk)
- [发布记录](https://github.com/XiaoshuDeXiaowo/GitHub-NetDisk/releases)
- [GPL-3.0 许可证](https://github.com/XiaoshuDeXiaowo/GitHub-NetDisk/blob/main/LICENSE)
