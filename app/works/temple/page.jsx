import Link from "next/link";
import { phoneGate } from "../../phone";
import styles from "../works.module.css";

export const metadata = { title: "NoLook ｜ NextへGo" };

export default async function NoLookPage() {
  const gate = await phoneGate();
  if (gate) return gate;

  return (
    <main className={"site " + styles.detail}>
      <header>
        <Link href="/#works">← 作品一覧</Link>
        <b>NextへGo</b>
      </header>

      {/* 01 タイトル・制作年度。背景色はここで変更 */}
      <section className={styles.hero} style={{ backgroundColor: "#bbb6ff" }}>
        <div className="eyebrow">NEXTへGO　/　WORKS</div>
        <h1>NoLook</h1>
        <p>2024 – 2025　/　学校生活</p>
      </section>

      <section className={styles.story}>
        {/* 02 キャッチコピー・作品概要。strong は太字、br は改行 */}
        <h2>言葉にしにくい気持ちを、先生に伝える。</h2>
        <p>
          生徒が<strong style={{ color: "#5138b5" }}>毎日の気分</strong>を記録し、先生がその変化を見られるアプリです。
          <br />
          NextへGoが制作したこの作品をもとに、現在はNEVERTで学校向けのNoLookを開発しています。
        </p>

        {/* 03 画像。public/images/nolook.png を置いて、下のコメントを外す */}
        {/*
        <figure style={{ margin: "24px 0" }}>
          <img
            src="/images/nolook.png"
            alt="NoLookのアプリ画面"
            style={{ display: "block", width: "100%", height: "auto", borderRadius: "12px" }}
          />
          <figcaption style={{ fontSize: "13px", marginTop: "8px" }}>
            NoLookのアプリ画面
          </figcaption>
        </figure>
        */}

        {/* 04 開発背景 */}
        <h3>開発背景</h3>
        <p>「大丈夫？」と聞かれても、その場で気持ちを話すのは難しいことがあります。日々の記録から、先生が声をかけるきっかけをつくろうと考えました。</p>

        {/* 05 使い方。項目を増やすときは li を複製 */}
        <h3>使い方</h3>
        <ol>
          <li><span aria-hidden="true">01</span><span>生徒がその日の気分を記録する</span></li>
          <li><span aria-hidden="true">02</span><span>先生が日々の変化を確認する</span></li>
          <li><span aria-hidden="true">03</span><span>変化を手がかりに、先生が声をかける</span></li>
        </ol>

        {/* 06 使用技術 */}
        <h3>使用技術</h3>
        <p>Flutter / Firebase</p>

        {/* 07 任意の項目。公開したい部分だけコメントを外す */}
        {/*
        <h3>開発メンバー</h3>
        <p>名前・担当</p>
        <h3>受賞歴</h3>
        <p>大会名・賞名</p>
        */}
      </section>

      <section className={styles.more}>
        <h2>ほかの作品</h2>
        <Link className={styles.item} href="/works/kabuyahime">
          <strong>株や姫</strong>
          <span className={styles.arrow} aria-hidden="true">→</span>
        </Link>
      </section>

      <footer>
        <Link href="/#works">← 作品一覧に戻る</Link>
        <Link href="/members">メンバー紹介 →</Link>
      </footer>
    </main>
  );
}
