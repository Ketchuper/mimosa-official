# AI検索・来店行動の計測

現在の公開対象は Bar REPLICA、El, france、MIMO$A KOZA、MIMO$A GATE2。計測行は Bar REPLICA と El, france のまま残しており、KOZA と GATE2 の計測値は未取得。サイト修正前の計測値は保存されていない。権限接続後の最初の取得値を「修正後の初回基準値」として扱い、実際に取得した日を起点に30・60・90日レビュー日を設定し、その後は毎月記録する。未取得値は空欄のままにし、0とは記載しない。

| 指標 | 取得元 | 記録単位 |
|---|---|---|
| Google生成AI検索の表示回数 | Search Console の「生成AIパフォーマンス」レポート。AI Overviews / AI Mode等の表示回数をURL別に確認 | 店舗ページ別・月次 |
| Bing/Copilotの引用 | Bing Webmaster Tools の AI Performance。総引用数、引用ページ、grounding queries | 店舗ページ別・月次 |
| 地図経路、電話、Webクリック | Googleビジネスプロフィールのパフォーマンス | 店舗別・月次 |
| 予約・注文 | 各店で実際に使う予約・注文台帳 | 店舗別・月次。導線がない店は空欄 |

### 指標の読み方

- Search Consoleの生成AIパフォーマンスはGoogle検索のAI OverviewsとAI Modeでの表示回数を計測する。URL別のページ表を使い、対象2ページを個別に記録する。最新データは後から変わる場合があり、少ない表示回数ではレポートが現れない可能性もある。2026-08-31時点で全世界のウェブサイトに展開済み。[Google公式ヘルプ](https://support.google.com/webmasters/answer/16984139?hl=en-GB)
- Bing AI PerformanceはCopilot等での可視引用を集計する指標で、訪問数・クリック・順位・個々の回答すべてを示さない。変化を施策の因果効果と断定せず、傾向として読む。[Bing公式ヘルプ](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c)
- Google Search ConsoleとBingの指標は母集団・算出方法が異なるため合算しない。露出と来店・予約行動は同じ重みで見つつ、別々の数値としてレビューする。

露出と来店・予約行動を同じ重みでレビューする。単純な合計スコアにはしない。両側の推移と、掲載情報の誤り・問い合わせの内容を合わせて判断する。

## 初回接続と確認

1. Search Console管理者が対象Googleアカウントを「制限付きユーザー」で追加する（設定 → ユーザーと権限 → ユーザーを追加）。接続後、「生成AIパフォーマンス」で2つの店舗URLの表示回数を保存する。Googleは同レポートを2026-08-31までに全サイトへ展開済みと案内している。[公式案内](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) [権限の説明](https://support.google.com/webmasters/answer/7687615?hl=en)
2. Bing Webmaster Tools管理者が対象サイトのユーザー管理から「Read only」でアカウントを追加する。接続後、AI Performance の総引用数・引用ページ・grounding queries を保存する。[公式ヘルプ](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c) [ユーザー追加方法](https://www2.bing.com/webmasters/help/how-to-add-users-to-your-site-account-d5d00364)。引用数は表示された引用を集計するもので、検索順位や回答内での重要度を表すものではない。
3. Googleビジネスプロフィールは現在のアカウントに対象店舗が表示されていない。管理者権限はプロフィール編集も可能なため、ユーザーが手動管理する方針を優先し、追加招待は行わず、経路・電話・Webクリックの月次値をユーザーから共有してもらう。
4. プロフィールのWebリンクが各店舗ページを指すか確認する。予約や注文の導線が確定した店だけ、その件数を記録する。
5. 30・60・90日レビューでは、2つの公開URLのインデックス状態、検索露出、地図行動、実際の予約・注文を同じ店舗順に比較する。
6. El, franceはGoogleマップ上の営業状態表示に不一致がある。ユーザーが実際の営業状態を確認するまで、プロフィール指標・サイト情報の正誤確認事項として毎回注記する。

Search Console、Bing Webmaster Tools、Googleビジネスプロフィールの管理権限は未接続のため、このリポジトリ内では実測値を取得していない。`baseline.csv` の空欄は未取得を表す。権限接続と初回値の転記が未完了。

## 2026-10-06〜10-07のアクセス確認

- Search Console: 2026-10-06 18:34にログイン中のアカウントでトップを再度開いたところ「Google Search Console へようこそ」と「ウェブサイトを追加」が表示され、登録済みプロパティがない状態だった。`m-i-m-o-s-a.com` を含む既存サイトは閲覧できない。
- Bing Webmaster Tools: 未ログイン。対象サイトの登録・AI Performanceデータは未確認。
- Googleビジネスプロフィール管理画面: 2026-10-06 18:31に現在のGoogleアカウントで再確認し、「0件のビジネス」「まだビジネスが追加されていません」と表示。対象プロフィールを管理できない。
- 2026-10-07にSearch Consoleで `sc-domain:m-i-m-o-s-a.com` を再確認。ログイン中の `contact.m.i.m.o.s.a.japan@gmail.com` は引き続きアクセス権なし。Bing Webmaster Toolsもサインイン前の案内画面で、AI Performanceは閲覧できなかった。

## 2026-10-10の再確認

- Search Console・Bing・GBPの管理画面には接続していないため、店舗別指標の初回値は引き続き未取得。
- ブラウザーの検索取得では最新の本番トップとニュースを確認できた。`sitemap.xml` と `robots.txt` はブラウザーの `ERR_BLOCKED_BY_CLIENT`、シェルからはDNS解決不可で、公開内容を確認できなかった。
- 2026-10-06に取得した本番サイトマップは `/news` を含まず、作業ブランチの生成サイトマップは `/news` を含む。公開環境の差分は再取得できた時点で確認する。

Search ConsoleとBingは各サービスの管理者による閲覧権限の付与が必要。GBPの指標は、ユーザーが管理画面から共有する。Bing AI Performanceは引用数の集計で、順位や個々のAI回答全体を表す指標ではないため、検索行動や来店行動と分けて解釈する。

### 19:00 JST 再確認

- Search Consoleで `sc-domain:m-i-m-o-s-a.com` を直接指定。ログイン中の `contact.m.i.m.o.s.a.japan@gmail.com` には「このプロパティへのアクセス権がありません」と表示され、閲覧できなかった。
- Bing Webmaster Toolsはサインイン前の案内画面へ遷移し、登録サイト・AI Performanceレポートを確認できなかった。
- 権限の追加・所有権確認・サイト登録はいずれも行っていない。Search Console管理者は制限付きユーザー、Bing管理者はRead onlyで招待する必要がある。
