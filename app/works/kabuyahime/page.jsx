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

      <section  className={styles.hero} style={{ backgroundColor: "#ffb593" }}>
        <h1>NoLook</h1>
        <p>2025　/　教育活性</p>
      </section>
      <section className={styles.hero} style={{ backgroundColor: "#ffefe8" }}>
        <h2>目次</h2><br />
        ＝＝＝＝＝＝＝＝＝＝<br />
        本企画書は、「株や姫」の制作背景や目的、機能、今後の展開まで詳しくお伝えするため、通常より長い構成となっております。<br />
        「株や姫への想いを詰め込みすぎた結果、少し熱量多めの企画書になりました。」<br />
        お時間をいただき恐縮なのですが、作品に込めた想いや目指す未来まで含めてご確認いただけますと幸いです。<br />
        ＝＝＝＝＝＝＝＝＝＝<br />
        <ol>
          <li><span aria-hidden="true">01</span><span>背景・課題</span></li>
          <li><span aria-hidden="true">02</span><span>「推し活」×「株教育」を掛け合わせた理由</span></li>
          <li><span aria-hidden="true">03</span><span>ターゲットユーザー</span></li>
          <li><span aria-hidden="true">04</span><span>株や姫のコンセプト</span></li>
          <li><span aria-hidden="true">05</span><span>株や姫の体験</span></li>
          <li><span aria-hidden="true">06</span><span>「自分で調べる」金融教育</span></li>
          <li><span aria-hidden="true">07</span><span>デモトレード</span></li>
          <li><span aria-hidden="true">08</span><span>推し活要素</span></li>
          <li><span aria-hidden="true">09</span><span>AIの補助的な役割</span></li>
          <li><span aria-hidden="true">10</span><span>教育におけるオープンデータの有効性と活用方法</span></li>
          <li><span aria-hidden="true">11</span><span>イベント要素</span></li>
          <li><span aria-hidden="true">12</span><span>マネタイズ</span></li>
          <li><span aria-hidden="true">13</span><span>今後展開</span></li>
          <li><span aria-hidden="true">14</span><span>株や姫が目指す未来</span></li>
          <li><span aria-hidden="true">15</span><span>使用・調査した主なオープンデータ</span></li>
          <li><span aria-hidden="true">16</span><span>まとめ</span></li>
        </ol>
        <hr />

      </section>

      <footer>
        <Link href="/#works">← 作品一覧に戻る</Link>
        <Link href="/members">メンバー紹介 →</Link>
      </footer>
    </main>
  );
}
