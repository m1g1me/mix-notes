const notes = `
# drums

## https://www.youtube.com/watch?v=oJlsUsgPVnY&t=993s
## パラレルコンプ
- アタックを生音、コンプかけたので余韻を担当
- 76全押し
- 対象：OverHead, Room
  - コンプ：Fat Channel  Fet
    - OutputとRatioをmax
    - 裏の音だからAttackつぶした
    - Releseは針が戻る程度
  - EQ
    - ローカット ? 100とか
    - midの処理 ? 600当たりへこませる
    - きらきら ? 4k持ち上げ
## Kickの処理
- 低音の厚み
  - 今回はEqで無理やり処理
  - 倍音増やすプラグイン(サブマリン等)があればよし
- Saturation : Saturation Knob
  - 適当　低音軸で光る程度に設定
- Eq
  - Satuで上のカチカチが増えたからそこを削っている。 4K ~ のイメージ
  - ついでに200 ~ 500もへこませた 他楽器のおいしいところ
- Comp ? 1176でいいって
  - 目的：ダイナミクス合わせ　目的的にCompなんでもよさそう
  - Ratio : 8 ~ 20
  - Attack : 早め
  - Max 3に針が振れる程度でかける
  - on・offで音量差が出ないようにInput, Outputを調整
- (アナログEq)
  - 上でざらざらさせるといいらしい
  - パルテック系で8Kあたりのブースト
## Snareの処理
- CompかReverbか悩む
- Reverb
  - mid hallを選択　割と適当
- Eq
  - 150ぐらいと4k前を持ち上げた　500ぐらいが大きかったら削ってよし
- Comp : 1176
  - 4:1で音量が変わらない程度　6に振れる具体で調整
## Over Head
- Saturation
  - Saturationをうっすらかける
- Compressor
  - マジ適当
## バス
- バスコンプ
  - SSLのバスコンプを利用
  - 閾値調整してMakeupで音量戻し
  - Ratioは4とか
- Eq
  - Fat ChannelのPassiveを利用(Pultec系らしい)

# bass

## Eq
- ベースとの帯域のすみわけができればok
- 30以下出すのも流行らしい
## Comp
- FatのTubeを利用　モデルはLA-2A

# Vocal

## ハモリ
- ダイナミクスを平たんにする
- 後ろにもっていく
- ダブリング
  - 同じやつをタイミングずらして左右に置く
  - ディエッサー
  - コンプ
    - アタックはやめ
  - Eq
    - 上下カット
    - 5K ~ 6K だけ残してへこませてok した重点で削る
  - コンプ
  - ダブラー
  - リミッター

# プラグイン

## サブマリン
- キックの下倍音強化
## Vitamin
- ハーモニックエンハンサー
- ドラムのバスとかに刺す
`
