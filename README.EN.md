# ATHENA Toolkit 2.3 Intelligent Technician Edition

[Português (Brasil)](README.md) · **English** · [Español](README.ES.md)

**Portable technical toolkit for diagnostics, maintenance and recovery.**
[Open the project documentation](https://lorderon34.github.io/athena-toolkit/en.html)

![Actual ATHENA Toolkit 2.3 interface screenshot using entirely fictitious data](assets/painel-23-demo.png)

**Language availability:** this documentation and the website are localized; the application interface and the ZIP package remain in Brazilian Portuguese.

## About

ATHENA Toolkit 2.3 is an independent adaptation of a multiboot toolkit for technical use, with a WPF dashboard, diagnostics, verified backup, reporting, symptom-based guidance and recovery features.

**This repository contains documentation, screenshots and links to the project releases.** The extended package includes code and redistributable components, without ISO images, personal data, private drivers or software subject to redistribution restrictions.

## Download

**[Download ATHENA Toolkit 2.3 (ZIP)](https://github.com/lorderon34/athena-toolkit/releases/download/v2.3.0-kit/ATHENA-Toolkit-2.3-preparador.zip)** · [Release notes and SHA-256](https://github.com/lorderon34/athena-toolkit/releases/tag/v2.3.0-kit)

Includes the dashboard, scripts, guide, component preparation utility and third-party files verified as redistributable, with their corresponding notices and licenses. For other components, the preparation utility guides the operator to the vendor's official download. The catalog has 43 entries: three included components, eleven pinned-version downloads via WinGet and 29 official links for manual acquisition. Extract the ZIP and open PREPARAR-ATHENA.cmd. The menu can verify the package, open official sources and download or import pinned versions of additional components when available. Installation, formatting, acceptance of terms and use of the tools remain under the operator's control. This is not an ISO or a ready-to-boot USB drive. The public edition is a preparation package with code and redistributable components, not the complete reference media.

- [Preparation package 2.1.0](https://github.com/lorderon34/athena-toolkit/releases/tag/v2.1.0-kit).
- [Preparation package 2.0.1](https://github.com/lorderon34/athena-toolkit/releases/tag/v2.0.1-kit).
- [Previous edition: source code and guide only](https://github.com/lorderon34/athena-toolkit/releases/tag/v2.0.0-source).
- [Actual download counter](https://lorderon34.github.io/athena-toolkit/en.html#download): total of official counts for the four ZIP files, not unique individuals.

The package contains **Core** (dashboard 2.3), **Builder** (capacity simulation and catalog) and **Rescue** (original C++ source code, not an ISO). The opening screenshot shows the 2.3 interface with fictitious data; other historical screenshots are identified on the website.

### Documented features

- 88 catalog actions in the complete reference media; restricted components are obtained from their vendors.
- ATHENA Local: 50 specific symptoms plus general diagnostics, temporary session context and similarity-based suggestions, preserving the previous 20 diagnostic paths. Local rules, no generative AI and no automatic repair.
- Four visual modes independent of permissions: Essential, Assisted, Professional and Rescue. Tool search, favorites and quick access via Ctrl+J.
- Quick, complete or customized AutoCheck; Hardware Center and diagnostics with explicit coverage. Per-component comparison when identifiers are available.
- Smart Repair: plans, evidence, risk assessment, backup verification, reassessment and export. Interventions are not automatic and cannot always be reversed.
- Gaming Lab: PresentMon CSV import, shared scale, metric differences and frametime histogram.
- USB Health: incremental and full verification, distinguishing metadata checks from revalidated hashes. The temporary write test is optional and requires confirmation.
- Service Desk: work orders and local reports, with no personal data by default.
- Rescue 2.3: file range selection, verified copying and resumable recovery with SHA-256 verification. The nine reference images are not included in the ZIP.

## User guide

1. [Safe preparation and file verification](https://lorderon34.github.io/athena-toolkit/en.html#primeiros-passos): preserve USB contents, choose the correct drive and confirm capacity and compatibility.
2. For independent multiboot media, obtain [Ventoy](https://www.ventoy.net/en/download.html), verify the hash and follow the [official guide](https://www.ventoy.net/en/doc_start.html). Initial installation erases the selected USB device. Do not run another image writer over an existing multiboot drive.
3. Download compatible images from the [official vendors](https://lorderon34.github.io/athena-toolkit/en.html#links), validate their origin and compare hashes. In PowerShell, from the downloaded file's folder, run Get-FileHash -LiteralPath ".\arquivo.iso" -Algorithm SHA256 (replace the filename and compare with the official SHA-256 for that exact version).
4. If you already have prepared and verified ATHENA media, open **INICIAR-ATHENA.cmd** in Windows or choose the recovery option in the [boot menu](https://lorderon34.github.io/athena-toolkit/en.html#boot). Consult the [assistant](https://lorderon34.github.io/athena-toolkit/en.html#assistente) before attempting any repair.
5. During data recovery, always write results to a separate healthy device. Do not format or benchmark a suspect disk, and preserve the source until the copied data has been verified.

## Official links

**Media preparation:** [Ventoy](https://www.ventoy.net/en/download.html) · [Windows 11 ISO](https://www.microsoft.com/pt-br/software-download/windows11) · [AtlasOS](https://atlasos.net/docs/install/) · [Windows ADK / WinPE](https://learn.microsoft.com/pt-br/windows-hardware/get-started/adk-install).

**Recovery and boot:** [Hiren's BootCD PE](https://www.hirensbootcd.org/download/) · [SystemRescue](https://www.system-rescue.org/download/) · [Rescuezilla](https://rescuezilla.com/download.html) · [GParted Live](https://gparted.org/download.php) · [Linux Mint](https://www.linuxmint.com/download.php) · [Memtest86+](https://memtest.org/) · [PassMark MemTest86](https://www.memtest86.com/download.htm).

**Utilities and dependencies:** see the [grouped list of official downloads](https://lorderon34.github.io/athena-toolkit/en.html#links). Each component is governed by its own terms. The preparation catalog distinguishes included items from those obtained through the official website.

## Validation and limitations

- The nine reference boot entries were verified in an isolated virtual environment in edition 2.0; edition 2.3 received incremental testing of Rescue changes.
- The WPF dashboard, 88 actions, navigation, search, four visual modes and assistant callbacks were checked in an isolated copy. No destructive interventions were performed.
- Copying and resuming synthetic files between virtual disks was verified with SHA-256. Integrity, comparison, context and histogram tests used sample data.
- Full AtlasOS installation was not validated. Preparing the Windows installer does not mean that AtlasOS is already applied.
- There is no stability certification, universal hardware coverage or individual validation of every utility. Compare reports from the same computer. N/D means the reading is unavailable, not that there is no fault.

## Origins and attribution

The project is derived from [Pendrive Kit Técnico, by Felipe Saliba](https://github.com/felipevieiraSR/pendrive-kit-tecnico), whose repository identifies its license as MIT. The ATHENA adaptation is independent and is not officially affiliated with Microsoft, AtlasOS, Ventoy or other vendors. Third-party component licenses and trademarks remain applicable; there is no single license covering the entire collection.

## Static website

index.html, en.html, es.html and assets/ form the Portuguese (Brazil), English and Spanish documentation website. It is responsive and uses no frameworks, tracking scripts or authentication. The download section queries the public GitHub API. The files are prepared for GitHub Pages deployment at this repository's root (.nojekyll).
