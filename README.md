<div align="center">
  <img src="Assets/icon300.png" alt="Multi-SNS Share Launcher Icon" width="128" height="128">
  <h1>Multi-SNS Share Launcher</h1>
  <p>
    <strong>Browser extension (Manifest V3) to share the current page title and URL to multiple SNS platforms at once.</strong><br>
    現在のページタイトルとURLを複数SNSの共有画面へまとめて渡せるブラウザ拡張機能
  </p>
  <p>
    📖 <a href="https://mustangtis.wjg.jp/apps-manual/Multi-SNS-Share-Launcher/"><strong>公式オンラインマニュアル / Official Manual</strong></a>
  </p>
</div>

---

## 📖 概要 / Overview

**Multi-SNS Share Launcher** は、閲覧中のWebページや検索結果のタイトル・URLを自動取得し、複数のSNS共有画面へ一括で渡せる軽量なManifest V3ブラウザ拡張機能です。
APIキーの取得やOAuth認証を一切使わず、各SNS公式のWeb共有画面（Web Intent）を開く設計のため、安全かつシンプルに利用できます。

**Multi-SNS Share Launcher** is a lightweight Manifest V3 browser extension that fetches the active tab's title and URL, copies the formatted text to your clipboard, and opens official web share dialogs for multiple SNS platforms simultaneously—without requiring any API keys or account authentication.

---

## 📸 スクリーンショット / Screenshots

### ポップアップ画面 / Popup UI
<img src="Assets/ScreenShot01.jpg" alt="Popup UI Screenshot" width="720">

### 送信先・文字数リミット設定画面 / Options Page
<img src="Assets/ScreenShot02.jpg" alt="Options UI Screenshot" width="720">

---

## ✨ 主な機能 / Key Features

- **複数SNSへの一括共有 / Multi-SNS Batch Share**
  - **X (Twitter)**・**Bluesky**・**Facebook（URL共有）** の共有ページをワンクリックで同時に開きます。
  - Opens web share dialogs for **X (Twitter)**, **Bluesky**, and **Facebook (URL share)** simultaneously with one click.
- **Mastodon / Fediverse サーバー追加対応 / Mastodon & Fediverse Support**
  - 設定画面のプリセットから主要インスタンス（`mastodon.social`、`mstdn.jp`、`Fedibird`、`Pawoo`、`Vivaldi Social`、`Misskey.io`）を簡単に追加できるほか、任意のURLと文字数上限を指定したカスタム登録にも対応しています。
  - Easily add major Fediverse instances from built-in presets or register custom servers with custom character limits on the options page.
- **リアルタイム文字数カウンター＆リミットゲージ / Real-time Character Counter & Limit Gauges**
  - 送信先ごとの文字数上限に対する割合をゲージ表示し、残り1割以内で黄色警告、超過で赤色警告を表示します。
  - Displays per-target progress bars with yellow warnings (≥90%) and red alerts when the character limit is exceeded.
- **自動クリップボードコピー＆長文502エラー対策 / Auto-Clipboard Copy & Long-URL Fallback**
  - 送信ボタンを押すと本文が自動的にクリップボードへコピーされるため、Discordやメモ帳への貼り付けにもそのまま使えます。共有URLが長すぎる場合は、サーバー側の502エラーを防ぐためベースURLのみを開くフォールバック動作を備えています。
  - Automatically copies the formatted post text to the clipboard on sending (handy for pasting into Discord or editors). If the generated share URL exceeds safe length limits, it automatically falls back to opening the base URL to prevent 502 Bad Gateway errors.
- **日英自動切り替え / Bilingual UI (Japanese & English)**
  - ブラウザの表示言語が日本語の場合は日本語UI、それ以外の環境では英語UIに自動で切り替わります。
  - Automatically switches between Japanese (for Japanese locales) and English (for all other locales).

---

## 📦 ダウンロードとインストール方法 / Download & Installation

### 1. リリース版のダウンロード / Download Release
1. **[Latest Release（最新リリースページ）](https://github.com/MustangTIS/multi-sns-launcher/releases/latest)** を開きます。
2. ページ下部の **「Assets」** 欄にある **`multi-sns-launcher.zip`** をクリックしてダウンロードします。
   - ※ `Source code (zip)` ではなく、配布用パッケージの `multi-sns-launcher.zip` を選択してください。
3. ダウンロードした `multi-sns-launcher.zip` を右クリックし、「すべて展開」などで任意のフォルダに解凍します（`manifest.json` が入っているフォルダをそのまま残しておきます）。

1. Open the **[Latest Release page](https://github.com/MustangTIS/multi-sns-launcher/releases/latest)**.
2. Under the **Assets** section at the bottom of the release notes, click **`multi-sns-launcher.zip`** to download it.
   - *Note: Please download `multi-sns-launcher.zip` rather than `Source code (zip)`.*
3. Extract `multi-sns-launcher.zip` to a permanent local folder (keep the extracted folder containing `manifest.json`, as the browser loads the extension from there).

### 2. ブラウザへの読み込み / Load into Browser
1. Chrome や Vivaldi などの拡張機能管理画面（アドレスバーに `chrome://extensions` または `vivaldi://extensions` と入力）を開きます。
2. 画面右上の **「デベロッパー モード」** をオンにします。
3. 左上に表示される **「パッケージ化されていない拡張機能を読み込む」** をクリックし、手順1で解凍したフォルダ（`manifest.json` が入っているフォルダ）を選択します。
4. ツールバーの拡張機能アイコンからピン留めすると、ワンクリックで呼び出せるようになります。

1. Open your browser's extensions management page (`chrome://extensions` or `vivaldi://extensions`).
2. Enable **Developer mode** in the top-right corner.
3. Click **Load unpacked** in the top-left corner and select the extracted folder containing `manifest.json`.
4. Pin the extension icon to your browser toolbar for one-click access.

---

## 🛠️ 使い方 / Usage

> 📖 **画像付きの詳しい操作手順や設定方法は、[公式オンラインマニュアル](https://mustangtis.wjg.jp/apps-manual/Multi-SNS-Share-Launcher/) をご覧ください。**  
> For detailed visual guides and configuration instructions, please visit the **[Official Online Manual](https://mustangtis.wjg.jp/apps-manual/Multi-SNS-Share-Launcher/)** (Japanese).

1. 共有したいWebページや検索結果を開いた状態で、ツールバーの拡張機能アイコンをクリックします。
2. 自動的に入力された「ページタイトル＋URL」を必要に応じて編集し、文字数ゲージを確認します。
3. 送信したいSNSにチェックを入れ、**「コピーしてSNSを開く（Copy & Open SNS）」** をクリックします。
4. サーバーの追加・編集や文字数上限の変更を行いたい場合は、右下の **「設定（Settings）」** ボタンから設定画面を開きます。

1. Click the extension icon in your browser toolbar while viewing any webpage or search result.
2. Edit the auto-filled page title and URL if needed while checking the per-platform character gauges.
3. Check the platforms you want to post to and click **Copy & Open SNS**.
4. Click **Settings** to add Mastodon/Fediverse servers or customize labels and character limits.

---

## 🔒 プライバシーと権限 / Privacy & Permissions

- **`activeTab`**：拡張機能アイコンをクリックした瞬間のタブのタイトルとURLを取得するためだけに使用します。バックグラウンドでの閲覧履歴収集や外部サーバーへのデータ送信は一切行いません。
- **`storage`**：選択した送信先やカスタム追加したサーバー設定をブラウザのローカルストレージに保存するために使用します。

- **`activeTab`**: Used solely to read the title and URL of the active tab when you click the extension icon. No browsing history is tracked, and no data is sent to external servers.
- **`storage`**: Used to save your target checkboxes and custom server configurations locally in your browser.