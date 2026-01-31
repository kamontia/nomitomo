# エンジニア向けセットアップガイド (Drinking Buddy App)

このドキュメントでは、飲み友探しアプリ（Drinking Buddy）の開発環境セットアップ手順について説明します。

## 1. 前提条件 (Prerequisites)

開発を始める前に、以下のツールがインストールされていることを確認してください。

- **Node.js** (LTS推奨)
- **npm** (または yarn)
- **Git**
- **Expo Go** アプリ (実機確認用: iOS/Android) または **シミュレーター/エミュレーター**

## 2. インストール (Installation)

リポジトリをクローンし、依存パッケージをインストールします。

```bash
# リポジトリのクローン
git clone <repository-url>
cd drinking-buddy

# 依存パッケージのインストール
npm install
# または
yarn install
```

## 3. Firebaseの設定 (Configuration)

本アプリはバックエンドに **Firebase** を使用しています。以下の手順でプロジェクトを作成し、設定を行ってください。

### 3.1 Firebaseプロジェクトの作成
1.  [Firebase Console](https://console.firebase.google.com/) にアクセスし、新規プロジェクトを作成します。
2.  **Authentication** を有効にし、サインイン方法として「メール/パスワード」をオンにします。
3.  **Cloud Firestore** を作成し、データベースを作成します（テストモードまたは適切なセキュリティルールを設定）。
4.  **Storage** を有効にします（プロフィール画像の保存に使用）。

### 3.2 アプリ設定とキーの取得
1.  プロジェクト設定から「ウェブアプリ」を追加し、構成オブジェクト (`firebaseConfig`) を取得します。
2.  プロジェクトルートの `.env.example` をコピーして `.env` を作成します。
    ```bash
    cp .env.example .env
    ```
3.  `.env` ファイルを開き、取得した `firebaseConfig` の値を各環境変数に設定します。

```env
# .env
EXPO_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT_ID.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT_ID.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
EXPO_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
```

> **注意**: `.env` ファイルにはAPIキーなどの機密情報が含まれるため、Gitにコミットしないでください（`.gitignore` に追加済み）。

### 3.3 ネイティブ設定 (Optional)
ネイティブビルド (EAS Build等) を行う場合は、Android用の `google-services.json` と iOS用の `GoogleService-Info.plist` をダウンロードし、プロジェクトルートに配置して `app.json` で参照設定を行う必要があります。

## 4. アプリの実行 (Running the App)

以下のコマンドで開発サーバーを起動します。

```bash
npm start
```

- **実機で確認**: 表示されたQRコードをスマホのカメラ (iOS) または Expo Go アプリ (Android) で読み取ります。
- **シミュレーター**: `i` (iOS) または `a` (Android) を押してシミュレーターで起動します。

## 5. ディレクトリ構造

```
/
├── app/                  # Expo Routerによる画面・ルート定義
│   ├── auth/             # 認証画面 (ログイン、登録)
│   └── main/             # メイン機能 (タブ構成)
│       ├── posts/        # 募集機能
│       ├── location/     # マップ機能
│       ├── messages/     # メッセージ機能
│       └── profile/      # プロフィール機能
├── components/           # 共通コンポーネント
├── contexts/             # React Context (AuthContext等)
├── services/             # 外部サービス連携 (Firebase等)
├── .kiro/                # cc-sdd 仕様書・ドキュメント
└── SETUP_GUIDE.md        # 本ガイド
```

## 6. 開発プロセス (cc-sdd)

本プロジェクトは **cc-sdd (Content-Centric Specification-Driven Development)** プロセスを採用しています。
機能追加や修正を行う際は、以下の手順を推奨します。

1.  **仕様の確認/更新**: `.kiro/specs/drinking-buddy/` 内の `requirements.md`, `design.md` を確認・更新します。
2.  **タスクの定義**: `tasks.md` に実装タスクを追加します。
3.  **実装**: 定義された仕様に基づいてコードを実装します。

以上でセットアップは完了です。開発を楽しんでください！
