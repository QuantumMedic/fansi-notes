# CURRENT_STATE｜唯一目前有效網站狀態

## 目前階段：正式上線／搜尋引擎索引已開放（2026-12-24）

正式站已完成 [發布 #9](https://github.com/QuantumMedic/fansi-notes/actions/runs/51602694638)，建置 SHA `00804c054fcc278c9acffcaf5b90cfb35e4829e6`，full／index。12 月 17 日的[發布 #8](https://github.com/QuantumMedic/fansi-notes/actions/runs/50078093979)亦已成功，包含柯茵篇及阿富汗篇。

### 2026-12-24 每週同步完成

- [PR #35](https://github.com/QuantumMedic/fansi-notes/pull/35) 加入聖誕篇的核准母稿及單集。[PR #36](https://github.com/QuantumMedic/fansi-notes/pull/36) 加入凡思維〈全世界都在吵，最先被說服的人是誰？〉及單集，採作者此次核准的方格子公開正文。每週規則允許各平台小幅差異，以作品身分及版本授權為準。
- 兩篇同一次發布，兩階段 Environment 審核、建置及部署成功。正式 HTTPS 核對兩篇正文頁、Podcast 互連、Instagram、凡思維分類、索引及 Sitemap。正式留言清冊已更新並實測讀取。

正式網站為 [凡思筆記](https://quantummedic.github.io/fansi-notes/)，目前使用 [發布 #7](https://github.com/QuantumMedic/fansi-notes/actions/runs/45621660851) 的 full／index 版本，建置 SHA `9aad51064540a8728492953cde85ee7e9fd29c7d`。

### 2026-11-25 每週同步（黑密契篇，PR #33 已合併／發布 #7 成功）

- 作者確認本週作品已公開並授權同步。實際讀取私人 Drive 核准書面母稿，與本機核准版本逐字相符。核對 Vocus 與 IG 公開入口後，依分批發布規則只匯入黑密契篇。Vocus 公開版有局部措辭差異，網站正文採用核准書面母稿。
- 新作固定 work_id `vocus-6b03c7e4fd89780001346ba4`，深度內容（前台文章與故事），主題為影視與動畫、歷史與社會。以官方 RSS GUID `41c85aa8-dd7e-4c74-8715-5929fa232f9d` 關聯單集，兩頁共用留言串。匯入後共 59 篇文章、27 集 Podcast、27 組映射。既有文章、單集與人氣資料保持原樣。
- 本機型別檢查 0 錯誤、0 警告，118 頁建置、125 項測試通過。確認新頁、主題、雙向連結、四平台入口、Sitemap 與討論串清冊。[PR #33](https://github.com/QuantumMedic/fansi-notes/pull/33) 已以 merge commit 合併，PR 與 [main CI](https://github.com/QuantumMedic/fansi-notes/actions/runs/45619918601) 皆通過。
- D1 備份已留在私人目錄，兩個 production Worker 已更新討論串清冊並讀回，綁定與預覽設定未變。發布設定沿用既有服務證據，僅更新核准 SHA。作者完成 GitHub Environment 兩次核准，prepare 與 deploy 皆成功。
- 已以正式 HTTPS 核對[黑密契篇](https://quantummedic.github.io/fansi-notes/articles/hunger-games-haymitch-resistance/)與[凡思聲單集](https://quantummedic.github.io/fansi-notes/podcast/episode-2c29ed3ea799ba9ea87a/)。核准正文、四平台入口、雙向連結、兩頁的共用留言讀取、Sitemap、robots 與原始 Google 驗證檔均已驗證。此發布後紀錄為純文件提交，線上建置仍以發布 #7 的 SHA 為準。

### 2026-11-22 每週跨對話交接流程更新（當時的文件與私人備料狀態）

- 創作 SOP v4.2 已於作者私人 Library 與私有 Google Drive 保存；H 階段新增定稿書面母稿／狀態卡的私人投遞與讀回檢查。作者私人 Drive 已有《飢餓遊戲》黑密契、柯茵兩篇核准書面母稿和分批發布索引，原文讀回一致。**尚未公開《飢餓遊戲》、尚未有其正式平台網址或 RSS GUID。**
- 工程端 AGENTS 與每週操作文件補充同一套「作者公開後一句話啟動」規則，優先由助理取得私人原稿、製作技術交接，免作者每週手動搬運。現有網站仍是下述發布 #6，未因此重建或部署。
- **尚待實測**：Codex 端與本 ChatGPT 對話是否能存取同一份私人 Google Drive 文件。真正首次成功讀回後才算完全接通；如不通，使用作者明確核准的公開 Vocus 原文作一次性備援或其他私有傳遞方式。GitHub Environment 的本人核准仍維持。


前次正式版本為[發布 #6](https://github.com/QuantumMedic/fansi-notes/actions/runs/44316672955)，full／index，建置 SHA `ad844ee45fe1aa6b424a2458246608f7900864ee`。本次新增《三個傻瓜》及其 Podcast，並依授權更新首頁 SEO 與作者完整簡介第二段；Google 驗證原檔、手機五場景及既有成果保留。

### 2026-11-18 每週同步（PR #30 已合併／發布 #6 成功）

作者已明確核准本次以公開 Vocus 完整正文作一次性書面母稿交接，網站標題為《三個傻瓜》：十七年後，才懂那些煩惱。深度內容／影視與動畫／哲學與人生，以及指定 GUID 關聯均已核准。既有清冊沒有同一作品，固定 ID 採 `vocus-6afbad5bfd89780001804ea8`；全文、版本及雜湊已依既有每週工具匯入，來源文字逐字一致。原文兩個錯誤宣傳 href 僅在呈現層依核准單集收合，正文不改；兩個圖片位置保留，本次不下載圖片。

分支包含 58 篇文章、26 集 Podcast、26 組核准書音映射及更新留言清冊；原有 57 篇正文、25 集、人氣、圖片與書架不變，新作人氣未知。首頁搜尋／分享 metadata 與作者完整簡介第二段依授權更新，五場景及手機互動保留。Google 所有權驗證檔不變。私人交接與原始來源檔不提交公開儲存庫。

[PR #30](https://github.com/QuantumMedic/fansi-notes/pull/30) 已轉 Ready 並以 merge commit `ad844ee45fe1aa6b424a2458246608f7900864ee` 合併；PR CI 與 [main CI](https://github.com/QuantumMedic/fansi-notes/actions/runs/44315312126) 通過。本地 125 項測試通過、check 0 errors／0 warnings、116 頁 build；1440px／390px 新文章與手機五場景實測通過。兩項合成建置各自隔離快取，原有斷言保留。

本專案 D1 已私下備份，兩個既有 production Worker 的留言允許清冊已更新並實際讀回，bindings／Access AUD／來源限制／preview 關閉狀態未變；健康與新 thread 唯讀檢查皆成功。既有服務 manifest 的公開設定與歷次驗收證據均不變，僅綁定此次 SHA。作者已完成 GitHub Confirm access 及本次 prepare／deploy 兩次 Environment 人工核准；發布 #6 completed/success，並非仍待密碼確認。

發布後 HTTPS 實測：首頁、新文章、新單集、作者頁、sitemap.xml、robots.txt 及 Google 驗證檔均 200；首頁、新文章、新單集與作者頁皆 index,follow 且 canonical 正確。新文章完整來源文字與 repository 核准母稿一致，四平台網址及 Podcast 回到文章的連結正確；Sitemap 已包含兩個新路由。首頁 title／description／OG 及作者第二段逐字符合授權，Google 驗證檔 SHA256 與原檔一致。Chrome 390px 新文章及首頁無水平溢出，五個手機場景連結可見且目的地不變；觸控點選／滑動沿用本輪部署前已完成的真 Chrome 觸控模擬驗收。正式文章按「查看留言」成功顯示 0／0，未建立測試留言。既有 Formspree／GoatCounter 接線不變，不重寄信或聲稱重新驗證私人控制台。

正式新文章：[《三個傻瓜》：十七年後，才懂那些煩惱](https://quantummedic.github.io/fansi-notes/articles/three-idiots-seventeen-years-later/)；[凡思聲單集](https://quantummedic.github.io/fansi-notes/podcast/episode-6bd355141bcc71b6597a/)。本段為成功發布後的純文件提交，不觸發再次發布；workflow 起始 main 為 `0ebb388…`，實際建置目標為上述 `ad844ee…`，兩者不可混淆。新作人氣未知、兩個原文圖片位置尚無本次授權圖檔；其他私人待發表作品未匯入。

以下為索引開放發布 #3 的歷史基線：作者明確授權解除 noindex；[發布 #3](https://github.com/QuantumMedic/fansi-notes/actions/runs/44003350268) prepare／deploy 經作者人工審核後 completed/success，使用 **full／index**。實際建置版本仍為含手機書本點選的 `36d0d4ae3accad11c495eba8b31b7c7b4d1233c2`，不是舊版 `a6e9ccc…`。workflow 從 main 文件版 `c393be7…` 啟動，再依輸入 checkout 指定發布 SHA；兩者不可混淆。

### Google Search Console 驗證檔（已發布，待作者在 Google 按「驗證」）

- 作者提供 `googlee2f2c632a5a88e90.html` 原檔，按 bytes 複製至 `public/`，不重建驗證碼。SHA256：`657f46f8d0eea4175b9b4cfa19e8ff579568a418ea8fc31bf9811d28e4dc5ada`。
- 驗證檔是純文字 HTML，發布／全站 metadata 檢查僅豁免精確檔名及原始雜湊相符的這份檔案；其他 HTML 與私密網址檢查照舊。測試保護原檔與 build 副本一致，不得刪除或修改，未來每週發布長期保留。
- 本輪沒有改文章、Podcast、首頁、手機互動或服務設定。沿用 full／index、PR／CI／merge commit 與 prepare／deploy 人工審核；Google 控制台「驗證」由作者在正式網址可讀後完成，不提前宣稱所有權已通過。
- [PR #29](https://github.com/QuantumMedic/fansi-notes/pull/29) 已依作者授權 merge commit 合併，PR 與 [main CI](https://github.com/QuantumMedic/fansi-notes/actions/runs/44005401965) 通過；新增 2 項原檔／精確例外回歸保障，完整 CI 的 check、build、測試成功。本地 check 0 errors／0 warnings（1 項既有 hint）、114 頁 build、5 項受影響測試通過。
- 發布 #4 prepare／deploy 均經作者人工核准後 success。服務 manifest 僅綁定新 SHA，公開接線及既有證據與前版完全相同，沒有重新部署 Workers 或修改 D1／Access／Formspree／GoatCounter。
- 發布候選共 133 個檔案：前版 132 個 bytes 全部一致，只增加驗證檔。正式[驗證網址](https://quantummedic.github.io/fansi-notes/googlee2f2c632a5a88e90.html) HTTPS 200、無登入／轉址，下載內容與作者附件 SHA256 完全一致；Chrome 已實際開啟。首頁、代表文章、robots.txt、sitemap.xml 正式內容亦與 full／index 候選相符。
- 原檔長期保留在 `public/`，每週建置由測試防止誤刪／改動；無需每次重新加入。本紀錄為發布後純文件提交，不另觸發部署。作者可回既有 Search Console URL-prefix 資源按「驗證」；目前尚未取得 Google 驗證成功／收錄結果，不能宣稱已完成 Google 端驗證。

### 搜尋索引開放驗收與後續發布規則

- 與發布 #2 full／noindex 相比，僅 109 個 HTML 的 robots meta 及 robots.txt 變動。標題、摘要、正文、canonical、內連、圖片、CSS／JS、sitemap 與完整服務接線均保持原樣；沒有更新文章或 Podcast、重新部署 Worker、修改 D1／Access／Formspree／GoatCounter。
- 正式 HTTPS 逐檔比對 **132／132 SHA256 相符**；109 頁為 `index,follow`，無 X-Robots-Tag。5 個舊分類相容轉址（series/longform、series/special、topics/books、topics/history_society、topics/personal）刻意維持 noindex，目的頁正常可索引，不是正式內容遭封鎖。
- sitemap.xml HTTP 成功，94 個網址皆使用 `https://quantummedic.github.io/fansi-notes/`；canonical／標題檢查通過。專案 robots.txt 為 Allow: /fansi-notes/ 並列正式 sitemap。Google 實際讀取的是 host 根目錄 `/robots.txt`，目前為 404；依[Google 官方規範](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec)，此狀態不限制檢索，不能把專案子路徑 robots 誤稱為 host 全域規則。
- Chrome 390px 正式首頁五場景逐一點入凡思維、凡思聲、文章與故事、小說與出版、作者頁；無溢出、下方五入口保留，頁面捲動不跳頁。沿用既有觸控模擬驗收；本輪沒有宣稱實體 iOS Safari 測試。
- 發布 prepare 的輸入／清冊／服務預檢、check、build 及既有測試通過；正式 API 唯讀健康檢查通過。服務 manifest 與目標 SHA 原已相符，未更動其設定或安全證據。
- **持續有效決策：後續獲准的正式內容更新維持 full／index，明確傳入 `AUTHORIZE_INDEXING`；不得因 workflow 的安全預設 noindex 或舊文件而意外關回索引。** 普通本機／CI／staging 預覽仍不索引，發布及 Environment 人工核准照舊。唯一每週操作文件已同步，不改 workflow 或新增 SEO 系統。
- 本輪未核實 Search Console 帳戶的資源所有權或 Sitemap 提交紀錄；公開 HTML 無 Google 驗證 meta，不據此推定沒有其他驗證方法。尚未宣稱 Google 已檢索或收錄。若未設定：新增 URL-prefix 資源（完整正式網址）→ 依 Google 提供的 HTML 驗證方式完成一次驗證 → 在 Sitemap 報告提交正式 sitemap.xml；此段為發布 #3 當時的紀錄；後續作者已交付原始 HTML 並授權發布，進度以上方驗證檔區段為準。

發布 #2（同 SHA、full／noindex）與首次發布 #1 的紀錄保留作歷史及回退依據；日後回退也須保持現行 index 決策，除非作者另行要求關閉索引。當時索引開放結案僅更新操作文件；本輪驗證檔發布及結果以上方發布 #4 為準。

### 首次正式網址驗收（歷史：當時尚未開放索引）

|項目|實際結果|
|---|---|
|公開閱讀與內容完整性|不帶登入Cookie逐檔HTTPS GET：132個發布檔案全200，全部SHA256與核准full/noindex候選一致；114頁包含57篇文章、25集Podcast、7筆出版作品及作者／主題等既有內容。沒有讀者登入要求。|
|路徑與SEO|內部導覽／資源路徑可對應發布檔案；canonical與OG資料保留正式base，sitemap.xml、feed.xml與404.html可讀。404的/404/ canonical屬metadata，不誤判為導覽破鏈。robots.txt保持Disallow:/，HTML維持noindex，不在本輪開放索引。|
|手機與瀏覽器|真Chrome檢查390px首頁、文章列表、Podcast、書架、作者、聯絡與文章詳頁，無水平溢出；文章360px亦無溢出。主要頁面觀察無破圖。保留既有版型，代表性截圖存本機驗收目錄。|
|正式留言|從正式文章按查看留言，成功取得0／0公開留言；正式hostname的Turnstile畫面顯示成功。沿用已通過的production發表／持久化／回覆與跨瀏覽器，以及staging自刪及真SQL回歸；本輪不新增測試留言，也不將未執行的production瀏覽器自刪說成已執行。|
|私人管理與來源保護|現有管理端匿名及偽造JWT請求302至正確Access；正式Origin可讀API，外來源403，公開API管理路由404。後端精確Email與JWT規則未改，沒有公開管理入口。|
|Cloudflare與備份|唯讀確認既有production資源已啟用、preview關閉，D1 0留言、paused=0；原空庫匯出、Worker版本及回退配置存repo外私人目錄。本輪沒有重部署、遷移或清理資料。|
|聯絡|正式聯絡表單可操作，輸出endpoint與已驗證的既有Formspree設定相符；沿用作者已確認Gmail實收，不重寄信或消耗額度。|
|分析|正式瀏覽器已載入gc.zgo.at/count.js，data-goatcounter指向正式fansi-notes站點；不再指向test。沿用隔離事件及隱私驗收，本輪未登入私人控制台核對新增筆數，不把腳本接線宣稱為控制台數字已人工驗證。|
|私人資料|逐一掃描已下載的正式HTML／JS／XML等輸出，沒有實際管理網址、白名單、AUD或Worker秘密。|

**首次發布結案界限（歷史）**：M6正式網站已上線，本輪授權範圍內驗收完成，未發現需要重部署的阻擋故障。保留noindex；搜尋引擎索引開放另行授權。非白名單採官方OTP行為＋精確政策＋後端驗簽及實際觀察的綜合判定，並非虛構第二帳號取得JWT後的拒絕事件；詳細依據及production自刪未執行的更正見下方及M6報告。既有尚未獨立核實的讀墨官網等外站入口仍照原紀錄，不影響現有26個已提供入口。正式統計新增數字未在私人控制台重驗，沒有以此要求作者重做流程。

### 每週同步工程已整合（2026-11-17；PR #27 已合併，未重新發布）

- 已實作私人書面母稿交接驗證與 repo 外變更暫存：版本／SHA256／公開授權／固定 work_id／精確 GUID，保留原文，不從 Vocus 重爬新文章、IG OCR 或 Podcast 逐字稿重建。
- RSS 仍只備料；新增外部輸出模式，保留已核准單集網址、slug、舊集及獨立人工分類／配對資料。排程不回寫或部署。
- 動態數量驗證允許新作品加入，原 57 篇 bytes／25 映射及既有 hash 基準不改。隔離單篇＋新 RSS 建置已驗證首頁、系列、主題、搜尋、平台入口及共用討論串，測試副本已清除。
- 唯一操作入口更新為 [每週更新網站](每週更新網站.md)，保留完整服務發布、Worker 清冊同步與 GitHub Environment 作者核准。私人收件目錄已建立；尚未取得本週核准母稿，並非 ChatGPT 私人專案自動連通。
- 本次公開 RSS 回應為 25 集，未見本週指定新集；不猜 GUID、不匯入未授權稿。無真實內容／圖片變更、無正式重部署、noindex 不變。本地輸入檢查、清冊檢查、服務 local 預檢通過；Astro check 0 errors／0 warnings、114 頁 build、120 項完整測試通過。[PR #27](https://github.com/QuantumMedic/fansi-notes/pull/27) 已經作者授權以 merge commit `9ca28fcb8f5c5e50d968023e1d696982c1917963` 合併；[合併後 main CI](https://github.com/QuantumMedic/fansi-notes/actions/runs/43998264201) completed/success。合併時完整內容樹與核准 HEAD `1d543f8815608d94c856eecbe64ea0459f3cdb1e` 一致（tree `06c0956a4cd64fcd2e00fe32c643f9d3796af76f`）。本紀錄另為僅文件提交，與上述內容樹比對時點分開；未執行 release、未公開新文章，線上仍是既有發布版本，noindex 不變。

### 手機書本場景點選（作者已驗收，PR #28 已合併並發布）

- `feat/mobile-storybook-scenes` 從最新 main 建立；僅在原首頁插畫上增加手機原生連結，五個場景沿用同一份網址資料。原插畫、下方五個入口、桌機互動與內容保持不變。
- 不使用 touch／pointer 攔截、preventDefault 或滑動偵測；瀏覽器原生區分點選與上下滑動。手機熱區至少 44px，保留鍵盤焦點及既有 reduced-motion 規則。
- 已驗證：五場景對應頁面、360／390px 無溢出、Tab／Enter、1440px 桌機隱藏手機熱區且下方入口完整。Chrome iPhone 16 觸控模擬從場景向上滑可捲動且未跳頁；尚非實體 iOS Safari 驗收。
- Astro check：0 errors／0 warnings（1 項既有 hint）；build：114 頁；storybook 3 項針對性測試通過。截圖：[手機](review/mobile-scenes/mobile.jpg)、[桌機](review/mobile-scenes/desktop.jpg)。
- 作者試用確認後，[PR #28](https://github.com/QuantumMedic/fansi-notes/pull/28) 已以 merge commit 合併；合併內容樹與核准 HEAD `3467fee13d583665d82e6db07ac6da241d9ff4e3` 相同。PR／main CI 均成功，發布建置通過 120 項測試、check 與 114 頁 build。
- 發布 #2 第一次由 SHA 綁定檢查安全攔下，沒有部署：GitHub 要求重新確認身分，服務清單尚未更新。作者完成 Confirm access 後已保存本次 SHA 綁定清單；既有 public 設定與 evidence 完全相同，沒有新填驗收旗標。重跑同一 run，prepare／deploy 經作者核准後成功。
- 正式站 132 個發布檔案逐檔 HTTPS／SHA256 比對全部符合本次 full／noindex 候選。Chrome 正式首頁 390px 五個熱區與下方五入口存在、Podcast 點選正常；360／390px 無溢出。正式 noindex 保留。預覽時已測五場景、滑動及鍵盤，不另冒稱實體 iOS Safari 驗收。
- 只更新 Pages 靜態輸出與 SHA 綁定發布清單；沒有重新部署 Cloudflare Worker、修改 D1、寄信、改服務功能或解除 noindex。截圖及發布前後雜湊紀錄留本機發布驗收目錄。

### 日後最簡操作

- 文章：依既有創作SOP核准正文／分類／work_id及公開範圍 → 既有匯入工具新增或更新同一作品 → 檢查差異、討論串清冊、預覽及CI → 經授權手動發布。新增平台版本不新增重複作品。
- Podcast：沿用RSS預覽同步，保留人工分類與GUID配對；確認新集與作品關係後更新一次資料／清冊，再經授權發布。RSS工作流程不會自動公開網站。
- 留言：私人書籤 → Access登入 → 集中回覆／隱藏／刪除；可前往原文定位。公開網站不提供作者管理入口。
- 來信與分析：沿用既有Gmail收件與GoatCounter私人控制台。故障時先使用既有單服務停用及備份回退工具，不刪庫或影響文章閱讀；完整操作入口為docs/review/m6/README.md。

## 以下為PR #26合併前及受控窗口歷史紀錄（停用／待審核均指當時）

## 目前階段：PR #26發布安全收尾／準備完整網站審核（2026-11-17）

作者已更正：production驗證時**沒有按下Mac的刪除留言**。00:41:09讀回主留言為published符合實際操作，前版「自刪成功但資料庫未刪」判斷撤回；不是待修故障。PR #26仍以最新HEAD驗證後merge commit整合，正式發布須經github-pages作者審核。索引維持noindex，不改內容或視覺。

### 已確認的復原與驗收

- 00:41:49已提前完整復原；production兩Worker入口／preview／activation關閉，管理AUD保留，D1 0留言／paused=1／moderation=1。前台恢復受保護staging、Turnstile恢復正式hostname、臨時租期／cron／secret已移除。兩筆合成記錄先私人備份，再按ID清理；行政清理不算讀者自刪。
- 真production Turnstile發表、重整持久化、作者回覆及其parent_id已驗證；宗凡照片／標示／位置由作者確認。手機同作者帳號沒有Mac留言的本人刪除按鈕，跨瀏覽器所有權驗證通過。
- production自刪當次未執行。既有staging自刪實測、相同正式handler／真SQL測試及經gateway的本人／他人憑證測試共同保障自刪與保留回覆；不宣稱production瀏覽器DELETE實測過。沒有實際故障證據，不為此重新開啟測試窗口或要求重做人工流程。
- 非白名單安全判定採綜合證據：保存的官方精確單一Email Allow／OTP／全路徑政策、已部署並讀回的AUD、後端逐次JWT簽章／issuer／audience／期限／精確Email檢查、真SQL管理路由拒絕測試，以及作者實際非白名單無OTP且無管理資料的觀察。這不是另一真實帳號取得JWT後的端到端登入測試。
- [Cloudflare官方OTP說明](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/)確認未獲允許者不收OTP，未提交code不產生authentication log。因此不再強制要求Access denied截圖／不存在的OTP登入紀錄；也不單憑沒收信就判定通過。現有OAuth無Access讀權限，保留最近已保存政策證據及其界限，不重建Token。

本輪本地完整113項測試通過；管理路由矩陣另外同時驗證staging及active production模式，錯帳號／無憑證／錯AUD／過期／假header均拒絕。最新復原唯讀結果再次確認入口關閉、AUD相符、空庫暫停及正式Turnstile hostname。合併前仍等最新GitHub check／build／113項CI完成。

### 發布判定與剩餘步驟

本輪接受上述可稽核的綜合驗收作為LIVE_COMMENTS_VERIFIED及NON_ALLOWLIST_ADMIN_VERIFIED的依據，定義與限制詳見[M6唯一報告](review/m6/README.md)。不修改Worker認證規則、不刪測試、不把未執行的操作填成已執行。私人驗收紀錄與旗標須逐項對應實證，不能只為讓預檢變綠而填值。

依作者本輪授權：最新CI及內容完整性核對 → merge commit PR #26並等main CI → 私人版本／D1備份與精確production設定預檢 → 啟用既有正式服務、核對Access／健康／來源／回退 → Pages Actions來源及綁定main SHA的full release → **由作者親自核准github-pages Environment** → 正式網址冒煙檢查。部署前仍未公開網站；任何真正缺陷停止啟用，不能發布縮減版本。保留noindex，不啟用付費、不重新匯入或更動既有57篇／25集／96圖／7作品及其資料。

## PR #24合併與發布保護（前輪已完成，AUD狀態以頂部為準）

- 作者接受PR #24並授權merge commit。合併前重新讀取Pages：Deploy from a branch／Branch=None／currently disabled；PR最新HEAD `1deb0261d4df4570c3531d9229a1061ad767abd5` CI通過、main未被並行更動，正式內容diff為零。
- merge commit：`745553452f229f359d17989d61dce1c582461e99`；[main CI通過](https://github.com/QuantumMedic/fansi-notes/actions/runs/43845649652)。合併後完整內容樹與PR #24 HEAD同為`6b89a6ae4967ca729d8cfcd174e620b43bbdaad9`。本次現況文件提交在該比較之後，與工程樹核對分開記錄。
- 已建立並儲存`github-pages` Environment：required reviewer=QuantumMedic、禁止管理員bypass、只允許Branch `main`（1 branch／0 tags）。Prevent self-review維持關閉，讓唯一作者可明確審核自己發起的發布；不等於免審核。沒有加入Environment secrets或variables，尚不填未驗證的RELEASE_SERVICES_JSON。
- 完成設定後再看Pages，仍停用；未切換Actions Source、未執行release、未解除noindex。Environment保護已實際儲存，但本輪沒有為測試審核而啟動部署。
- production唯讀核對：兩Worker入口／preview／activation仍關閉；管理Worker已部署AUD仍為空，實際AUD僅在私人設定；D1仍0留言／paused=1／moderation=1。沒有重建資源、覆寫私人設定或部署。

## 前批整合基線（已完成，非本輪部署授權）

作者已接受網站、留言與管理操作及PR #23工程準備。此次僅授權程式碼整合；#19→#20→#21→#22→#23均以merge commit完成，未刪分支、未force push。#20／#21已轉Ready；每次先將下一PR base調整main，核對內容樹並等待main CI成功後才繼續。

|PR|merge commit|main CI|
|---|---|---|
|#19|56a49243d0d3e7a1e25dffdf3735f1129babf4be|[通過](https://github.com/QuantumMedic/fansi-notes/actions/runs/43829334531)|
|#20|0806d833d660b8ef440e9b7c114f5ba23ba444ee|[通過](https://github.com/QuantumMedic/fansi-notes/actions/runs/43829533288)|
|#21|18af226b0cde7b1cdbc608c2a2d17a1521e6127b|[通過](https://github.com/QuantumMedic/fansi-notes/actions/runs/43829749879)|
|#22|eb87ad5c02076a53d3ba43575a39fd19da014d20|[通過](https://github.com/QuantumMedic/fansi-notes/actions/runs/43829954572)|
|#23|47cf2b41d2777382f45ec1f65936a25071ce19cb|[通過](https://github.com/QuantumMedic/fansi-notes/actions/runs/43830150386)|

**內容樹比較時間點（本文件提交之前）**：整合main `47cf2b41d2777382f45ec1f65936a25071ce19cb`與原PR #23 HEAD `f9e3e173ee853f79257707ac8e7bad2fe8f6e3d5`完整樹均為`55c5cb9479ec9d5cc5850d6ad185aa26f37657a3`，git diff為零。57篇文章、25集與映射、96圖、7作品／26入口、作者資料及互動程式完整保留。其後僅本CURRENT_STATE文件更新，與上述工程樹比較分開記錄；工程版本98項測試／check／build由main CI成功確認。

## 發布與服務狀態

- 合併前後均實際讀取GitHub Pages：Source為Deploy from a branch，Branch=None，顯示Pages currently disabled。未按Save或啟用。
- 本輪已建立github-pages審核保護與main-only規則，詳見上段。release僅workflow_dispatch，不隨main push執行；本輪只有驗證CI，沒有執行release。
- 整合當時noindex維持、服務預設關閉、未建立production；本輪已授權資源建立但仍停用，詳見頂部。
- 完整留言、聯絡、分析仍是目標；靜態服務關閉版本只是備案，不代表取消留言。
- 唯一M6操作入口：docs/review/m6/README.md。該報告內「PR待合併」等為準備當時紀錄，最新整合狀態以上表為準。

## PR #25之前的正式啟用待辦（歷史；本輪狀態以頂部為準）

1. 作者另行授權受控啟用驗證及正式發布。Environment保護已設定；Pages Actions來源仍待正式發布授權時切換，不先啟用。
2. D1、Workers與Turnstile已建立並停用；Access政策與實際AUD已私下配置及讀回；AUD已部署並讀回，仍須另行授權受控驗證通道、限時寫入及管理登入實測，之後才可啟用正式服務。初始空庫已備份，不能搬staging合成留言。
3. 兩項安全證據仍未完整完成：非白名單真實帳號的私人管理拒絕、獨立瀏覽器讀者自刪權限。作者本輪暫不追加測試；不重建Access Token、不改寫為通過或已接受所有風險。production預檢門檻保留。
4. 第一次約14:55手機LINE開啟的是一般staging文章，沒有已確認非作者進入管理端證據。後續無OTP不等於拒絕驗收通過；當時authentication logs未取得，未繞過瀏覽器安全限制。
5. 正式分析切換與隱私、索引／SEO／分享圖用途、發布後檢查及回退確認，均在正式授權時進行。Gmail既已實收，不重寄。

## 以下為歷史階段紀錄（未合併／待授權等敘述僅指當時）

## 真實 staging 接線（2026-11-16，作者已接受／安全補驗保留）

- 同一 PR #21 接續工程提交 `8bad741`，保留 PR #20 依賴；未合併、未部署正式官網、未解除 noindex、未升級付費。
- 作者已完成官方 Wrangler OAuth；短期受限 Token 補足 Access 設定權限。實際帳號、既有組織與 One-time PIN 已核對，沒有重建組織。先核對兩個 Access 應用的精確作者允許政策，再部署 staging 前台與私人管理 Worker；公開留言 API 不要求 Access 登入。三個 Worker 均停用 preview URL。
- 本專案 staging D1 已套用 0001／0002；真 Turnstile、發表、重整持久保存、同瀏覽器自刪、作者回覆與原文定位、待審→公開→隱藏→刪除皆已實測。刪除父留言後保留回覆。只有少量明示合成的驗收資料，沒有搬入本地13則示範或任何真實讀者內容；驗收後先審模式與暫停均恢復關閉。
- 作者親自完成 OTP，受控前台及私人管理可操作。匿名與偽造憑證對管理頁／列表／設定／匯出及前台資產均被 Access 阻擋；獨立請求錯誤自刪憑證、跨 origin 與無效 Turnstile 均遭拒，公開 API 無管理路由。**第二個真實非白名單帳號尚未操作驗證**；本地錯誤身分／JWT測試與精確政策查核不能代替這一項。
- 唯一一封「凡思筆記｜接線驗收」合成信已由受控聯絡頁送出，Formspree 接受，**作者已確認 Gmail 實收**；不再重寄。僅增加選填 `PUBLIC_CONTACT_SUBJECT` 隱藏欄位，普通建置未設定即不產生。公開 Email 備援仍關閉。
- GoatCounter **測試站**控制台已看到文章／聯絡頁瀏覽、留言／來信提交及一次 Vocus 外連事件；只含固定路徑、作品ID與事件名稱。正式與測試控制台匿名均只顯示登入頁；沒有向正式站送驗收流量，也沒有公開統計。
- 私人設定、資源ID／實際管理書籤、原始操作紀錄與停用方法均在 Repository 外，目錄0700、設定0600；公開文件僅保留去識別驗收。正式 production 仍未設定，普通 build 三服務預設關閉，公開頁面不輸出管理入口。
- 保留原90項保障，現91項；本輪91項測試全綠、check 114檔零錯誤／警告／提示、114頁build及輸入／64串清冊／local與staging預檢通過；CI結果見PR最新HEAD。57篇文章、25集Podcast與配對、96張圖片、7筆出版／26連結、作者資料與人氣均未修改。
- 作者已親自接受本輪操作與視覺，並確認撤銷 fansi-access-staging-setup；不再要求重驗視覺或重建Token。第二個真實非白名單帳號與獨立瀏覽器自刪仍列安全待驗，接續M5-F，不代表授權合併或production。

## 前輪本地驗收歷史（以下未接線敘述僅指當時）

本輪公開管理入口移除：程式與本地權限測試已完成；90項測試、check零錯誤／警告／提示、114頁build、輸入檢查／服務預檢、兩個Worker dry-run通過。正式Access政策與真實登入尚待接線驗證；GitHub CI以PR #21最新HEAD為準。


**留言介面與管理體驗已實作／本地及CI測試通過／待作者視覺驗收與免費帳號設定、真實接線。** 工程提交 `e5ef26b3d22a0309a1e538675de6784fb2dba7d2`：[CI #123 全綠](https://github.com/QuantumMedic/fansi-notes/actions/runs/43800453776)，88項測試通過；未合併或部署。

更新：2026-11-16。**作者已表示主要展示驗收良好，下一批採零訂閱費互動服務。** 本分支已實作免費互動程式，本地與測試結果見下；未建立外部帳號、未送真信、未啟用正式分析，未合併或部署。

## 持續有效決定：私人書籤管理

公開HTML與JavaScript停止產生作者登入、作者專用回覆連結及管理網址。舊PUBLIC_COMMENTS_ADMIN_URL即使留在環境也忽略。作者保存私人管理書籤，Access驗證後集中管理；只保留管理頁返回原文的單向導航。認證與公開留言功能不變。staging Access政策、作者登入已驗證；production尚未建立。

## 唯一當前開工入口

- Repository：`QuantumMedic/fansi-notes`。
- 已完成M5-D：PR #19，`research/m5c-nine-ig-permalinks-20261115`，HEAD `756e7696e592df4bf0d9cd26013c73cc0ce281b1`，尚未合併。
- 已完成M5-E主要展示：PR #20，`prep/m5e-publication-display-20261115`，本批建立時HEAD `c96ec85f0c69d87647991e95ea534ffa82a3eec1`，尚未合併；原73項測試、check及114頁build通過。
- **新工作分支**：`prep/m5e-free-interactions-20261116`，從上述PR #20精確HEAD分出，規格準備與實作都在新分支，不搶改#19/#20。
- **唯一互動服務交接**：`docs/review/m5e-services/START_HERE.md`。
- **選型、設定及測試邊界**：`docs/review/m5e-services/SERVICE_PLAN.json`。
- 新分支PR以PR #20分支為base。前序經作者另行授權合併後，再整合最新main並調整新PR base；不可從舊main遺失前兩批成果，也不可自行合併或force push。

## 六步工作順序（不另外新增里程碑）

1. ChatGPT完成規格與來源核對：**本次已備妥**。選型與功能邊界固定；程式已在本批實作。
2. Codex已完成留言＋最小作者管理頁＋私人來信＋分析adapter＋本地／CI測試；帳號未設定不阻止本地開發，不能冒稱真服務已接通。
3. 作者集中一次完成免費帳號登入、Gmail驗證、必要服務設定與受控測試部署授權；可與2並行。公開Email備援需分開確認，收件授權不自動變公開個資。
4. Codex在同一互動PR接線，做真實留言／刪除／Access登入、Gmail收件與隔離分析驗證；作者驗收後才結案M5-E互動。
5. M5-F一次全站整合驗收。依明確作者授權，先#19、再#20、再互動PR，逐一確認base與CI後合併；不與正式部署混同。
6. M6另行批准正式上線、SEO與受控同步／回退。M7大型私人後台仍選做。

## 首輪本地實作歷史（真實接線結果以上方為準）

- **留言**：Cloudflare Workers/D1/Turnstile免費方案，免註冊暱稱純文字、預設防垃圾通過後公開、可切先審核、逐則安全管理碼讓讀者自刪。公開API與作者管理Worker分離；管理端Access Free＋Email一次性驗證、精確作者allowlist，預設拒絕無認證請求。
- **管理**：最小留言列表／回覆／隱藏／刪除／審核開關／匯出；第一版不寄留言Email通知，不做會員、附件、即時聊天室或大型後台。這是作者確認的低成本縮減，不是忘記原規格。
- **私人聯絡**：Formspree Free，收件地址已由作者指定，於服務後台私下驗證，不在公開repo放實際地址。準備mailto／複製Email備援，但未核准公開前不寫入地址。未設定不可假成功；遇免費額度不足不自動升級。
- **分析**：GoatCounter免費託管，私人控制台，僅必要頁面與作品外連事件；本地/CI/admin預設不送，不收留言或來信正文，不改原熱門排名。
- 帳號與 Formspree／GoatCounter 端點已有作者確認資料；D1 ID、Worker URL、Turnstile widget、Access 應用及真實登入仍須以授權後的帳號查核與操作結果為準。
- Codex第一批交付後建立一份`docs/review/m5e-services/ACTIVATION_CHECKLIST.md`與配置預檢完整列缺項。該檔、設定樣板與預檢已建立；`local-ready`通過，staging／production仍為not-configured。
- 最新授權允許免費 staging 受控端點與增量遷移，不允許 production、付費升級或額外付款變更；作者已自行完成 Free 開通要求。

## PR #21 留言閱讀與作者管理調整（2026-11-16）

- 本輪取代讀者複製／下載／恢復管理碼UI；瀏覽器自動保存憑證，失敗保留頁面記憶體。後端hash驗證、JWT與冪等仍保留。
- 10則主留言最新在前，作者回覆不占配額、每批10則手動追加。穩定seq游標、前端去重、有限定位查詢；待審與隱藏不可公開定位。
- 作者回覆固定「宗凡」與核准照片、server author徽章；訪客不能取得作者身分。管理頁作品標題、未讀／待審／待回覆全量統計、按需回覆欄及已讀操作。
- 新增0002增量migration；未執行遠端遷移。公開網站不產生管理入口；作者使用私人書籤經Access進入管理頁；canonical_path由清冊產生，支援/fansi-notes。
- 本地反脆弱種子：13公開主留言、4合成作者回覆、1待審；可重跑、只在loopback adapter使用，不進正式HTML或DB。
- 驗收與截圖見同批README。本地check/build通過；GitHub CI以PR #21最新HEAD為準。正式免費帳號與真實接線仍未完成。

## PR #21 第一輪歷史實作與驗收（以下管理碼UI已被本輪取代）


- 分支 `prep/m5e-free-interactions-20261116`，父提交 `8d0819c82d0437c2feeb986f2754c7b14efd3077`，base仍為PR #20；未改#19/#20。
- 公開／管理Worker分離、D1遷移、64個自動產生討論串與25個核准GUID別名。文章與Podcast共串，出版按冊別，不新增作品。
- 純文字／暱稱，256bit瀏覽器私碼、後端hash、同請求ID冪等、持久限流與Turnstile Siteverify。作者Access JWT驗簽與精確Email、同origin寫入，缺設定拒絕；審核、暫停、回覆、隱藏、刪除、分頁匯出已實作。
- Formspree adapter含提交中／接受／錯誤／逾時／額度處理；只有另行批准才顯示Email備援。GoatCounter獨立開關、固定事件、localhost／CI／admin／review排除；正式均維持關閉。
- 輸入檢查通過；check零錯誤／警告／提示、build114頁、原73項＋新增13項＝86項測試通過。使用Miniflare本地D1真SQL與隔離JWT簽章；兩個Worker `--dry-run`打包通過，沒有遠端動作。工程提交 `313d50cada8e8fccde869dedf3b23c67a8284c88` 的 [GitHub CI #121](https://github.com/QuantumMedic/fansi-notes/actions/runs/43796342999) 全綠（輸入檢查、check、build、86項測試）；後續文件提交以PR最新HEAD檢查為準。
- 實際瀏覽器完成發表、作者回覆、先審核、讀者自刪保留回覆、表單接受／429／逾時。1440px／390px八張截圖，360px留言／管理無溢出、鍵盤焦點可見。見 `docs/review/m5e-services/README.md`。
- `npm run services:local`＋`npm run dev:services`提供4335前台、8787 API、8788隔離管理與8789假收件；只綁127.0.0.1。本地管理登入由測試adapter提供合成JWT，不是Cloudflare Access線上登入。
- 唯一下一步清單：`docs/review/m5e-services/ACTIVATION_CHECKLIST.md`。Gmail實收、真Turnstile、Access OTP及隔離線上分析**尚未驗證**。不宣稱M5-E整階段完成。

## 固定成果：禁止重新整理或覆蓋

- 57篇文章（48＋9IG書面）、25集Podcast、25組GUID↔work_id；凡思維8／文章與故事49。文章、分類、日期、平台URL、原文hash與原16組配對完整保留。
- 151筆內文圖處置：96接入、55省略；另外8個無URL歷史位置維持無圖。固定文字卡、IG頁尾、搜尋排序、凡思維純音訊、文章20／Podcast15／主題12分頁正常。
- 56個IG人氣名次＋1null、Podcast首7天播放＋下載順位不變，不冒稱Spotify-only Plays或站內閱讀。
- 七筆出版作品、26媒介入口（含8博客來直達）、六張正式遠端書封、指定作者照片、四段作品介紹與推薦全顯示；近期八筆博客來已經有限瀏覽器驗證匹配，不能再退回「缺網址」。
- 三段作者簡介、首頁短介、13事件／11來源已接入。「經歷與作品」新至舊，歷史獎項與版本稱謂保留，指定照片不改。
- 原驗收證據：`docs/review/m5d/final/README.md`、`docs/review/m5e/README.md`。原文／資料保護基準不得換掉來讓新測試變綠。

## 保留的非阻擋例外

讀墨官網單冊直達未全核實；金石堂通路保持正確標示，不等於作者取消該需求。遠端圖片依供應端可用性，已有失敗回退。《數據風暴》保留已確認的HTTP原發表入口。這些不重開文章或小說工程。

## 階段真實狀態

|階段|狀態|下一步|
|---|---|---|
|M5-D及M5-E主要展示|實作／測試完成，作者表示驗收良好；#19/#20未合併|凍結內容；經獨立授權再依序合併|
|M5-E互動服務|互動程式已實作／本地與CI測試通過／待帳號設定及真實接線|同PR #21集中設定→受控接線實測，不另開架構|
|M5-F|未開始|互動完成後一次全站驗收|
|M6|未授權|正式部署、SEO、同步與回退|
|M7|選做|日後視需求做大型私人管理中心|

準備完畢、已實作、測試通過、作者驗收、合併與部署分開記錄；不把本地mock／離線CI當作Gmail已送達或Access線上認證成功。
