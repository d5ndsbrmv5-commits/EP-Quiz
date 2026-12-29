# EP Quiz v1.1

不整脈・心臓電気生理学の心電図判読問題集。旧版の24問をすべて波形ベースに改訂（起源診断8、VT vs SVT 7、SVT機序5、EPS 4）。

## GitHub Pages
ZIPを解凍し、EP-Quizフォルダ内の index.html、questions.js、diagrams.js、app.js、README.md をリポジトリのルートに配置。既存ファイルを上書きし、Settings → Pages → Deploy from a branch → main / (root) とする。外部ライブラリ不要。

## 学習・成績
4択、カテゴリー別ランダム出題、未回答・誤答復習、選択カテゴリーの成績リセット。旧バージョンの問題IDと localStorage キーを維持しているため、同じURL・ブラウザなら履歴を引き継ぐ。別端末間の同期なし。

## 波形
12誘導、リズムストリップ、心内電位を独自の関数で合成。紙送り25/50 mm/s、体表心電図のモデル振幅10 mm/mV、方眼付き（画面の物理的なmmは端末依存）。心内電位振幅は非定量。拡大・横スクロールに対応。刺激時相や診断所見を示すための簡略化した波形であり、実症例の心電図ではない。鑑別の候補を提示する教育用で、実臨床の診断を確定する目的では使用しない。各問題の解説に文献リンクあり。全波形の専門家による外部レビューは未実施。

## 参考文献
- Xiong Y, Zhu H. Ann Noninvasive Electrocardiol. 2020;25:e12782. https://pmc.ncbi.nlm.nih.gov/articles/PMC7679832/
- Electrocardiographic Criteria for Differentiating Left from Right Idiopathic Outflow Tract Ventricular Arrhythmias. https://pmc.ncbi.nlm.nih.gov/articles/PMC8076969/
- 2019 ESC guidelines for SVT. https://academic.oup.com/eurheartj/article/41/5/655/5556821
- Nagashima K et al. SVT quest: The adventure diagnosing narrow QRS tachycardia. https://pmc.ncbi.nlm.nih.gov/articles/PMC11317754/
