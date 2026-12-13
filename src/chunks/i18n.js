// Language support for the app shell.
//
// Which language is used is decided from what the browser says it prefers
// (`navigator.languages` first, then `navigator.language`), and the user can
// override it with the switch next to the quick links. The override is stored
// with the rest of the settings so it survives a reload; leaving it unset means
// "follow the browser".
export const LANGUAGES = [{
  code: "en",
  label: "English",
  short: "EN"
}, {
  code: "ja",
  label: "日本語",
  short: "JA"
}];
export const DEFAULT_LANG = "en";

// Every user-visible string, keyed by a short id.
const STRINGS = {
  loading: {
    en: "Loading...",
    ja: "読み込み中..."
  },
  addShortcut: {
    en: "Add shortcut",
    ja: "ショートカットを追加"
  },
  editShortcut: {
    en: "Edit shortcut",
    ja: "ショートカットを編集"
  },
  cancel: {
    en: "Cancel",
    ja: "キャンセル"
  },
  confirm: {
    en: "Confirm",
    ja: "確認"
  },
  save: {
    en: "Save",
    ja: "保存"
  },
  edit: {
    en: "Edit",
    ja: "編集"
  },
  remove: {
    en: "Remove",
    ja: "削除"
  },
  newShortcut: {
    en: "New",
    ja: "新規"
  },
  zoom: {
    en: "Zoom",
    ja: "ズーム"
  },
  searchPlaceholder: {
    en: "Search with Google or enter address",
    ja: "Google で検索、またはアドレスを入力"
  },
  searchIcon: {
    en: "Search icon",
    ja: "検索アイコン"
  },
  noBookmarks: {
    en: "No bookmarks yet.",
    ja: "ブックマークはまだありません。"
  },
  requestFailed: {
    en: "Uh oh, the request failed!",
    ja: "リクエストに失敗しました。"
  },
  requestFailedHint: {
    en: "Please try again later or consider setting your own Wisp server in Settings > Advanced.",
    ja: "時間をおいて再試行するか、設定 > 詳細設定 から独自の Wisp サーバーを設定してください。"
  },
  wispFinding: {
    en: "Finding a Wisp server to route your request...",
    ja: "リクエストを中継する Wisp サーバーを探しています..."
  },
  wispNotFound: {
    en: "No working Wisp server was found to route your request.",
    ja: "リクエストを中継できる Wisp サーバーが見つかりませんでした。"
  },
  broke: {
    en: "Whoops, something broke!",
    ja: "問題が発生しました。"
  },
  refreshHere: {
    en: "Please refresh here",
    ja: "ここをクリックして再読み込み"
  },
  offlineGames: {
    en: "You're offline, but you can still play your downloaded games:",
    ja: "オフラインですが、ダウンロード済みのゲームは遊べます:"
  },
  noLocalGames: {
    en: "No downloaded local games found yet. Connect once and open a local game to save it. Note: Some games may not work offline.",
    ja: "ダウンロード済みのゲームはまだありません。一度オンラインで接続してゲームを開くと保存されます。一部のゲームはオフラインで動作しない場合があります。"
  },
  supportUs: {
    en: "Support us",
    ja: "支援する"
  },
  discord: {
    en: "Discord",
    ja: "Discord"
  },
  disableAds: {
    en: "Ads disabled",
    ja: "広告無効化中"
  },
  aboutBlank: {
    en: "about:blank",
    ja: "about:blank"
  },
  bookmarks: {
    en: "Bookmarks",
    ja: "ブックマーク"
  },
  disableAdsIntro: {
    en: "Follow these steps to disable ads:",
    ja: "広告を無効化する手順:"
  },
  joinDiscord: {
    en: "Join our Discord",
    ja: "Discord に参加"
  },
  obtainAdKey: {
    en: "Obtain an ad key",
    ja: "広告キーを取得"
  },
  askAdKey: {
    en: "Ask in Discord and copy your ad key",
    ja: "Discord で質問して広告キーをコピー"
  },
  addKeyInSettings: {
    en: "Add key in Settings",
    ja: "設定からキーを追加"
  },
  adKeyHint: {
    en: "Go to Settings > Advanced and paste your ad key to disable ads.",
    ja: "設定 > 詳細設定 を開き、広告キーを貼り付けると広告が無効になります。"
  },
  internalSwError: {
    en: "Internal Service Worker Error",
    ja: "Service Worker 内部エラー"
  },
  swDisconnected: {
    en: "This page is no longer connected to the proxy",
    ja: "このページはプロキシに接続されていません"
  },
  iconUrl: {
    en: "Icon URL",
    ja: "アイコンの URL"
  },
  editBookmark: {
    en: "Edit Bookmark",
    ja: "ブックマークを編集"
  },
  createBookmark: {
    en: "Create Bookmark",
    ja: "ブックマークを作成"
  },
  bookmarkName: {
    en: "Bookmark Name",
    ja: "ブックマーク名"
  },
  bookmarkUrl: {
    en: "Bookmark URL",
    ja: "ブックマークの URL"
  },
  bookmarkIcon: {
    en: "Bookmark Icon (URL)",
    ja: "アイコン (URL)"
  },
  saveChanges: {
    en: "Save Changes",
    ja: "変更を保存"
  },
  clearTabs: {
    en: "Clear Tabs",
    ja: "タブを閉じる"
  },
  hideUi: {
    en: "Hide UI",
    ja: "UI を隠す"
  },
  returnHome: {
    en: "Return Home",
    ja: "ホームに戻る"
  },
  chooseOption: {
    en: "Choose an option",
    ja: "選択してください"
  },
  enterText: {
    en: "Enter text",
    ja: "テキストを入力"
  },
  filterSettings: {
    en: "Filter settings",
    ja: "設定を絞り込む"
  },
  mayContain: {
    en: "May contain what you're looking for",
    ja: "お探しの項目があるかも"
  },
  foundCount: {
    en: "Found ",
    ja: "検索結果: "
  },
  setSiteTitle: {
    en: "Site Title",
    ja: "サイト名"
  },
  setSiteTitleDesc: {
    en: "This setting allows you to change the site's tab title and icon.",
    ja: "サイトのタブ名とアイコンを変更できます。"
  },
  customTabTitle: {
    en: "Custom Tab Title",
    ja: "タブ名をカスタム"
  },
  customTabTitleDesc: {
    en: "Set a custom title for the site tab.",
    ja: "サイトのタブに表示する名前を設定します。"
  },
  customTabIcon: {
    en: "Custom Tab Icon",
    ja: "タブアイコンをカスタム"
  },
  customTabIconDesc: {
    en: "Set a custom tab icon (URL) for the site.",
    ja: "サイトのタブアイコン (URL) を設定します。"
  },
  autoCloak: {
    en: "Auto Cloak",
    ja: "自動クローク"
  },
  autoCloakDesc: {
    en: "Automatically apply the selected cloak when you switch tabs, restore original when you return.",
    ja: "タブを切り替えると選択中のクロークを自動適用し、戻ると元に戻します。"
  },
  openBlankOnStart: {
    en: "Open about:blank on startup",
    ja: "起動時に about:blank を開く"
  },
  openBlankOnStartDesc: {
    en: "When enabled, the about:blank tab opens automatically when you visit.",
    ja: "有効にすると、アクセス時に about:blank のタブが自動で開きます。"
  },
  panicKey: {
    en: "Panic Key",
    ja: "パニックキー"
  },
  panicKeyDesc: {
    en: "Enable or disable the panic key option.",
    ja: "パニックキー機能の有効/無効を切り替えます。"
  },
  panicShortcut: {
    en: "Panic Shortcut",
    ja: "パニックショートカット"
  },
  panicShortcutDesc: {
    en: "Set a keybind/shortcut that redirects you to a page when pressed.",
    ja: "押すと指定ページへ移動するキーを設定します。"
  },
  siteTheme: {
    en: "Site Theme",
    ja: "サイトテーマ"
  },
  siteThemeDesc: {
    en: "Customize the appearance of the website by selecting a theme.",
    ja: "テーマを選択して見た目を変更します。"
  },
  backgroundDesign: {
    en: "Background Design",
    ja: "背景デザイン"
  },
  backgroundDesignDesc: {
    en: "Customize the site's background design.",
    ja: "サイトの背景デザインを変更します。"
  },
  appsPerPage: {
    en: "Apps per Page",
    ja: "1ページのアプリ数"
  },
  navScale: {
    en: "Navigation Scale",
    ja: "ナビの大きさ"
  },
  navApps: {
    en: "Apps",
    ja: "アプリ"
  },
  navGames: {
    en: "Games",
    ja: "ゲーム"
  },
  navSettings: {
    en: "Settings",
    ja: "設定"
  },
  tabPrivacy: {
    en: "Privacy",
    ja: "プライバシー"
  },
  tabCustomize: {
    en: "Customize",
    ja: "カスタマイズ"
  },
  tabBrowsing: {
    en: "Browsing",
    ja: "ブラウジング"
  },
  tabAdvanced: {
    en: "Advanced",
    ja: "詳細設定"
  },
  appsPerPageDesc: {
    en: "Number of apps to show per page (\"All\" will show everything).",
    ja: "1ページに表示するアプリの数（「すべて」で全件表示）。"
  },
  donationButtonDesc: {
    en: "Toggle whether you want the \"Support us\" button to show.",
    ja: "「支援する」ボタンを表示するかどうかを切り替えます。"
  },
  foundMatches: {
    en: "Found",
    ja: "一致:"
  },
  matchingSettings: {
    en: "matching settings",
    ja: "件の設定"
  },
  navScaleDesc: {
    en: "Scale navigation bar size (logo & font) globally.",
    ja: "ナビゲーションバー（ロゴと文字）の大きさを全体的に変更します。"
  },
  tabsBar: {
    en: "Tabs Bar",
    ja: "タブバー"
  },
  tabsBarDesc: {
    en: "Show the tabs bar, allowing you to open multiple sites when browsing.",
    ja: "タブバーを表示し、複数のサイトを同時に開けるようにします。"
  },
  donationButton: {
    en: "Donation button",
    ja: "支援ボタン"
  },
  compactHeader: {
    en: "Compact App Header",
    ja: "ヘッダーを小さく"
  },
  compactHeaderDesc: {
    en: "Shrink the app/game header to a single line.",
    ja: "アプリ/ゲームのヘッダーを1行に縮めます。"
  },
  searchEngine: {
    en: "Search Engine",
    ja: "検索エンジン"
  },
  searchEngineDesc: {
    en: "Choose the default search engine used for queries.",
    ja: "検索に使う既定のエンジンを選択します。"
  },
  backendEngine: {
    en: "Backend Engine",
    ja: "バックエンド"
  },
  backendEngineDesc: {
    en: "Choose the default engine used for browsing.",
    ja: "閲覧に使う既定のエンジンを選択します。"
  },
  confirmLeave: {
    en: "Confirm Leave",
    ja: "離脱の確認"
  },
  confirmLeaveDesc: {
    en: "Show a confirmation when attempting to leave the site.",
    ja: "サイトから離れようとすると確認を表示します。"
  },
  wispConfig: {
    en: "Wisp Config",
    ja: "Wisp 設定"
  },
  wispConfigDesc: {
    en: "Configure the websocket server location.",
    ja: "WebSocket サーバーの接続先を設定します。"
  },
  disableAdsDesc: {
    en: "Enter a key to disable all ads. Given to Premium Supporters & Beta Testers.",
    ja: "広告をすべて無効にするキーを入力します。プレミアム支援者とベータテスターに配布されます。"
  },
  exportSettings: {
    en: "Export Settings",
    ja: "設定をエクスポート"
  },
  exportSettingsDesc: {
    en: "Download your current settings as a JSON file.",
    ja: "現在の設定を JSON ファイルとしてダウンロードします。"
  },
  exportJson: {
    en: "Export JSON",
    ja: "JSON を書き出す"
  },
  importSettings: {
    en: "Import Settings",
    ja: "設定をインポート"
  },
  importSettingsDesc: {
    en: "Load settings from a JSON file and reload the site.",
    ja: "JSON ファイルから設定を読み込み、サイトを再読み込みします。"
  },
  importJson: {
    en: "Import JSON",
    ja: "JSON を読み込む"
  },
  resetInstance: {
    en: "Reset Instance",
    ja: "リセット"
  },
  resetInstanceDesc: {
    en: "Clear your site data if you are having issues.",
    ja: "問題が起きている場合にサイトのデータを消去します。"
  },
  resetData: {
    en: "Reset Data",
    ja: "データを消去"
  },
  setPanicKey: {
    en: "Set Panic Key",
    ja: "パニックキーを設定"
  },
  shortcutKey: {
    en: "Shortcut Key",
    ja: "ショートカットキー"
  },
  redirectUrl: {
    en: "Redirect URL",
    ja: "移動先 URL"
  }
};
const norm = aV => {
  const b2 = String(aV || "").trim().toLowerCase().replace(/_/g, "-");
  if (!b2) return null;
  // Japanese first: "ja", "ja-JP" and "ja_JP" all land here.
  if (b2 === "ja" || b2.startsWith("ja-")) return "ja";
  if (b2 === "en" || b2.startsWith("en-")) return "en";
  return null;
};

// What the browser prefers, in its own priority order. This is the "which
// language is preferred right now" lookup the switch starts from.
export const detectLanguage = () => {
  let aV = [];
  try {
    if (typeof navigator !== "undefined") {
      if (Array.isArray(navigator.languages) && navigator.languages.length) {
        aV = navigator.languages;
      } else if (navigator.language) {
        aV = [navigator.language];
      }
    }
  } catch {}
  for (const b2 of aV) {
    const b3 = norm(b2);
    if (b3) return b3;
  }
  return DEFAULT_LANG;
};
export const isSupported = aV => LANGUAGES.some(b2 => b2.code === aV);
// A stored override wins; anything unrecognised falls back to detection, so a
// stale value cannot lock the UI into a language the browser never asked for.
export const resolveLanguage = aV => isSupported(aV) ? aV : detectLanguage();
export const t = (aV, aW) => {
  const b2 = STRINGS[aV];
  if (!b2) return aV;
  const b3 = isSupported(aW) ? aW : DEFAULT_LANG;
  return b2[b3] ?? b2[DEFAULT_LANG] ?? aV;
};
export const nextLanguage = aV => LANGUAGES[(LANGUAGES.findIndex(b2 => b2.code === aV) + 1) % LANGUAGES.length] || LANGUAGES[0];
export const languageLabel = aV => LANGUAGES.find(b2 => b2.code === aV) || LANGUAGES[0];
