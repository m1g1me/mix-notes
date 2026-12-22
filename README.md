# [MIX座学](https://m1g1me.github.io/mix-notes/)

作業ごとに1つのMarkdownファイルを管理します。各ページの「編集」からGitHubで直接変更できます。

- [Drums](notes/drums/) — パラレルコンプ、Kick、Snare、Over Head、バス
- [Bass](notes/bass/) — EQ、コンプ
- [Vocal](notes/vocal/) — ハモリ
- [プラグイン](notes/plugins/) — サブマリン、Vitamin

## 作業を追加する

例えば notes/drums/toms.md を作成し、次のように記入します。先頭の区切り線からコピーしてください。

```markdown
---
layout: note
title: タムの処理
category: Drums
order: 55
---

## 試した設定

- EQ
  - 気になった帯域と調整量

## 聴き比べた結果

次回試したいことを記入。
```

order が小さい順に表示します。新しい category を指定するとタブも増えます。ファイル名が個別URLに使われるので、タイトルだけ変えるときはファイル名を維持してください。

main にプッシュすると GitHub Pages の Jekyll が一覧、検索対象、個別ページを更新します。公開してよい情報だけを記載してください。Googleスプレッドシートとは同期しません。

ローカルではエディタのMarkdownプレビューで本文を確認できます。サイト全体のプレビューには Jekyll が必要です。
