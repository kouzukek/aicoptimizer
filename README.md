# AIC Optimizer

*A production planner for the AIC in Arknights: Endfield. Japanese UI only.*

**https://aicoptimizer.vercel.app**

『アークナイツ：エンドフィールド』の AIC（集成工業システム）で、
拠点取引の売上が最大になる設備構成を求めるブラウザツール。

地域を選び、必要なら資源ごとに収支・産出量の下限／上限を指定して実行すると、
売上の内訳、レシピごとの設置台数と稼働率、資源・電力の収支、生産フローが出る。

## 開発

```sh
npm install
npm run dev      # 開発サーバー
npm run build    # 型チェック + 本番ビルド
npm run lint     # oxlint (--type-aware) + tsc
npm run format   # prettier
```

| ライブラリ | 用途 |
| --- | --- |
| React / jotai | UI・状態管理 |
| Base UI | UI コンポーネント |
| HiGHS (WebAssembly) | ソルバー |
| Cytoscape | 生産フローのグラフ描画 |
| zod | ソルバー入出力のスキーマ |
| Vite / oxlint / Prettier | ビルド・lint・整形 |

## モデル

混合整数計画。量は毎分に正規化する（電力のみ瞬時値）。
`k` はレシピ、`n` は資源、`g` は設置数上限グループのインデックス。

| 変数 | |
| --- | --- |
| `c{k}` | 設置台数（整数） |
| `r{k}` | 稼働数 |
| `in{n}` / `out{n}` | 投入量 / 産出量 |
| `fc{n}` | 固定コスト（消費電力・補助資材・環境要件） |
| `i{n}` | 収支 |
| `p{n}` | 売上 |

```
max  Σ p{n}

s.t. p{n}   = price{n} * i{n}
     i{n}   = out{n} - in{n} - fc{n}
     out{n} = Σ output{k,n} * r{k}
     in{n}  = Σ input{k,n}  * r{k}
     fc{n}  = Σ cost{k,n}   * c{k}

     c{k} - 1 <= r{k} <= c{k}

     i{n} = 0                                  if n ∈ 流体資源
     Σ[k∈g] c{k} <= limit{g}
```

追加指示は `i{n}` と `out{n}` の上下界として入る。

## ライセンス

コードは [MIT License](LICENSE)。

レシピ・価格などの数値はゲーム内から自分で調べてまとめたもの。
アイテム名・設備名はゲーム内表記に準じる。

本プロジェクトは非公式のファンメイドツールであり、Hypergryph / Gryphline とは無関係。
