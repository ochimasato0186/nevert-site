import Link from "next/link";
import { phoneGate } from "../../phone";
import styles from "../works.module.css";

export const metadata = { title: "株や姫 ｜ NextへGo" };

export default async function KabuyahimePage() {
  const gate = await phoneGate();
  if (gate) return gate;

  return (
    <main className={"site " + styles.detail}>
      <header>
        <Link href="/#works">← 作品一覧</Link>
        <b>NextへGo</b>
      </header>

      {/* 01 タイトル・制作年度。背景色はここで変更 */}
      <section className={styles.hero} style={{ backgroundColor: "#ffb593" }}>
        <div className="eyebrow">NEXTへGO　/　WORKS</div>
        <h1>株や姫</h1>
        <p>2026　/　金融教育</p>
      </section>

      <section className={styles.story}>
        {/* 02 キャッチコピー・作品概要。strong は太字、br は改行 */}
        <h2>推しと一緒に、投資を体験する。</h2>
        <p>
          <strong style={{ color: "#aa3b13" }}>「推し活」と金融教育</strong>を組み合わせたゲームです。
          <br />
          好きなキャラクターとの会話をきっかけに、企業を知るところから株の売買、判断の振り返りまでを体験できます。
        </p>

        {/* 03 画像。public/images/kabuyahime.png を置いて、下のコメントを外す */}
        {/*
        <figure style={{ margin: "24px 0" }}>
          <img
            src="/images/kabuyahime.png"
            alt="株や姫のアプリ画面"
            style={{ display: "block", width: "100%", height: "auto", borderRadius: "12px" }}
          />
          <figcaption style={{ fontSize: "13px", marginTop: "8px" }}>
            株や姫のアプリ画面
          </figcaption>
        </figure>
        */}

        {/* 04 開発背景 */}
        <h3>開発背景</h3>
        <p>「株って難しそう」と感じる人にも、投資に興味を持つきっかけを届けたい。そこで、好きなキャラクターを応援する楽しさを学びに取り入れました。</p>

        {/* 05 使い方。項目を増やすときは li を複製 */}
        <h3>使い方</h3>
        <ol>
          <li><span aria-hidden="true">01</span><span>推しのキャラクターと企業について学ぶ</span></li>
          <li><span aria-hidden="true">02</span><span>実際の株価を見ながら仮想資金で売買する</span></li>
          <li><span aria-hidden="true">03</span><span>なぜ買ったか、なぜ売ったかをAIと振り返る</span></li>
        </ol>

        {/* 06 使用技術 */}
        <h3>使用技術</h3>
        <p>Unity / Live2D / FastAPI / Firebase</p>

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
        <Link className={styles.item} href="/works/nolook">
          <strong>NoLook</strong>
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
