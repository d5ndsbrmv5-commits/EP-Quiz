# EP Quiz v1.4

不整脈・心臓電気生理学の心電図判読問題集。全150問（起源診断60、VT vs SVT 45、SVT機序41、EPS 4）。

## GitHub Pages
ZIPを解凍し、EP-Quizフォルダ内の index.html、questions.js、diagrams.js、expansion.js、app.js、diagnostic.js、README.md をリポジトリのルートに配置。既存ファイルを上書きし、Settings → Pages → Deploy from a branch → main / (root) とする。外部ライブラリ不要。

## 学習・成績
4択、カテゴリー別ランダム出題、未回答・誤答復習、選択カテゴリーの成績リセット。旧バージョンの問題IDと localStorage キーを維持しているため、同じURL・ブラウザなら履歴を引き継ぐ。別端末間の同期なし。

## 波形
12誘導、リズムストリップ、心内電位を独自の関数で合成。紙送り25/50 mm/s、体表心電図のモデル振幅10 mm/mV、方眼付き（画面の物理的なmmは端末依存）。心内電位振幅は非定量。拡大・横スクロールに対応。刺激時相や診断所見を示すための簡略化した波形であり、実症例の心電図ではない。鑑別の候補を提示する教育用で、実臨床の診断を確定する目的では使用しない。各問題の解説に文献リンクあり。全波形の専門家による外部レビューは未実施。

## 参考文献
- Xiong Y, Zhu H. Ann Noninvasive Electrocardiol. 2020;25:e12782. https://pmc.ncbi.nlm.nih.gov/articles/PMC7679832/
- Electrocardiographic Criteria for Differentiating Left from Right Idiopathic Outflow Tract Ventricular Arrhythmias. https://pmc.ncbi.nlm.nih.gov/articles/PMC8076969/
- 2019 ESC guidelines for SVT. https://academic.oup.com/eurheartj/article/41/5/655/5556821
- Nagashima K et al. SVT quest: The adventure diagnosing narrow QRS tachycardia. https://pmc.ncbi.nlm.nih.gov/articles/PMC11317754/

## v1.2 の変更
- 脚枝起源VTの前額面QRSベクトルを時間変化させ、aVRの完全平坦化を修正。
- 起源診断、SVT機序、Brugada関連、早期興奮AFでは12誘導を標準表示。必要に応じ、洞調律時12誘導・頻拍時12誘導・拡大計測・長時間モニターを切替可能。房室解離・捕捉・融合・Ashman現象は連続モニター、EPSは心内電位図。
- 解説欄の固定問題番号（Q001〜Q024）はランダム順と独立し、旧版IDを維持。

## v1.3（150問）
- 既存24問は番号・正解・履歴を維持。新規 Q025〜Q150 の126問を追加。
- VPC・VT起源60問、VT vs SVT 45問、SVT機序41問、EPS4問（変更なし）。
- EPSを保留するため、初期表示は心電図カテゴリー146問。全カテゴリー・EPS単独も選べる。
- 解説の固定IDと参考文献、12誘導・拡大計測・比較・リズムモニターを維持。
- 定量問題は合成波形モデルの値を用いる。形態が近い起源の局在は推定であり、同一の所見を反復する練習も含む。
- 追加参考文献: https://pmc.ncbi.nlm.nih.gov/articles/PMC7675136/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11956854/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12755234/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11095842/

## v1.4 診断ツール

問題集の上部に「診断ツール」を追加。150問と問題ID・学習履歴の保存方式はv1.3から維持。
- **SVT vs VT**：規則正しい単形性wide QRS頻拍について、Brugada法（RS型の有無、RS間隔、房室解離、V1/V2・V6の形態）を模式波形で選択。VT支持・SVT＋変行伝導支持・判定保留・適用外を表示。
- **VPC起源**：V1の脚ブロック様形態、II・I・aVFの極性、移行帯に続いて、必要に応じてV6形態、QRS幅、ノッチ、V2 transition ratio・V2S/V3R indexなどを確認。RVOT/LVOT・弁輪・乳頭筋・脚枝系などの候補と根拠を表示。
- 選択した所見一覧、前の手順への戻り、最初からの再判定。不明・未計測も選択可能。
- 診断ツールは学習用の手動判読補助。VPCの定性的な組み合わせは独自であり臨床診断精度は未検証。実患者の診断確定・治療判断には使用しない。模式図は患者波形の転載ではない。
- GitHub Pagesへの配置は、従来の6ファイルに加え `diagnostic.js` も含める。
