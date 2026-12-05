# ちいかわ お買い物シミュレーター（非公式）

> Fan-made shopping simulator. Not the official store. Nothing is actually sold.<br>
> これはファンが作成した買い物シミュレーターです。公式ストアではなく、実際の商品の販売は行っていません。

**Site / サイト: https://translatesomething.github.io/karichiimake/**

[English](#english) · [日本語](#日本語)

## English

### What is this?

A fan-made simulator of an online shop for ちいかわ character goods. You can browse the products, add them to the cart, go through checkout and see how much you *would* have spent, without spending anything. Nothing is sold or shipped, and no payment is ever taken.

### What's inside

- **10,786 products in 1,156 collections** (data as of 2026-12-05): names, photos, prices, variants, descriptions, sold-out status and per-person purchase limits.
- **220 products no longer sold** are kept and listed under 販売終了.
- **Two shopping modes**, switched from the settings button at the bottom right:
  - 無限モード (infinite): buy anything in any quantity, even sold-out or discontinued items.
  - リアルモード (real): the shop's rules apply. Sold-out and discontinued items can't be bought, and purchase limits are enforced.
- **Cart and mock checkout.** Checkout uses fixed sample details in locked fields; there are no card fields. After each order a message shows how much money you "wasted", plus a running total.
- **Order history** on the account page, **favourites** (お気に入り), **recently viewed** items, **search** and sorting.
- **Prices in many currencies:** pick your country and currency in the footer.

### Your data

- Everything (cart, orders, favourites, settings) is saved only in your own browser (localStorage). There are no accounts, no server and no analytics.
- The settings panel can **back up** your data to a JSON file and **restore** it, **reset** the wasted-money total and **clear** the order history.
- Clearing your browser's site data deletes everything, so make a backup first if you want to keep it.
- The page loads product photos from the original shop's image server and exchange rates from open.er-api.com. Nothing you enter is sent anywhere.

### Please note

- This is an **unofficial** fan project with no connection to the official shop or the rights holders. Character names, product names and photos belong to their respective owners.
- Prices and stock may be out of date. To actually buy something, please use the official shop.

### This repository

It holds only the built site and is published automatically, so its history is always a single commit.

## 日本語

### これは何?

ちいかわグッズのオンラインショップを再現した、ファン作成のシミュレーターです。商品を見て、カートに入れ、レジに進み、いくら使った「ことになるか」を、実際にはお金を使わずに体験できます。商品の販売・発送は行わず、支払いが発生することもありません。

### できること

- **10,786 点の商品、1,156 件のコレクション**(2026-12-05 時点のデータ): 商品名・写真・価格・バリエーション・説明文・売り切れ状況・お一人様の購入制限。
- **販売が終わった 220 点** も削除せず、「販売終了」の一覧にまとめています。
- **2 つの購入モード:** 右下の設定ボタンから切り替えます。
  - 無限モード: 売り切れや販売終了の商品も含め、何でも好きな数だけ買えます。
  - リアルモード: ショップと同じルールです。売り切れ・販売終了の商品は買えず、購入制限も適用されます。
- **カートと模擬レジ:** レジでは変更できない固定のサンプル情報を使い、カード入力欄はありません。注文するたびに「無駄遣い」した金額と、これまでの合計が表示されます。
- マイページの **注文履歴**、**お気に入り**、**最近チェックした商品**、**検索** と並べ替え。
- **さまざまな通貨で価格を表示:** フッターで国と通貨を選べます。

### データについて

- カート・注文・お気に入り・設定はすべて、お使いのブラウザ内(localStorage)にだけ保存されます。アカウント、サーバー、アクセス解析はありません。
- 設定パネルから、データを JSON ファイルに **バックアップ**・**復元** したり、「無駄遣い」の合計を **リセット** したり、注文履歴を **削除** したりできます。
- ブラウザのサイトデータを消すとすべて消えます。残したい場合は先にバックアップしてください。
- 商品写真は元のショップの画像サーバーから、為替レートは open.er-api.com から読み込みます。入力した内容がどこかへ送られることはありません。

### ご注意

- これは **非公式** のファン作品で、公式ショップや権利者とは一切関係ありません。キャラクター名・商品名・写真の権利は各権利者に帰属します。
- 価格や在庫は最新でない場合があります。実際の購入は公式ショップをご利用ください。

### このリポジトリについて

ビルド済みのサイトだけが入っています。自動で公開しているため、履歴は常に 1 コミットです。
