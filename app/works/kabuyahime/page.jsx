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
        <h2>１，背景・課題</h2>
        近年、NISA制度の拡充などによって、投資や資産形成への関心が高まっています。<hr />
        一方で、投資への関心について学ぶ機会や知識の習得に課題があり、投資への関心を実際の理解や行動につながるための環境が求められます。<hr />
        金融庁の調査によると、2026年6月末時点でNISA口座数は約3,048万口座に達し、累計買付額も約85,2兆円となっています。<hr />
        特に、2024年1月の新NISA制度開始以降、口座数・買付額ともに増加しており、投資や資産形成への関心の広がりがうかがえます。<hr /><hr />
        一方、金融広報中央委員会の「金融リテラシー調査2022」では、金融リテラシーの正答率は全体で55.7%、18~29歳までは41.2%でした。<hr />
        また、18~29歳のうち、金融教育を受けた人の正答率は50.0%であったのに対し、受けていない人は41.3%にとどまっています。<hr />
        これらの結果から若年層が金融について学ぶ機会を増やす必要があると考えました。<hr />
        しかし、金融には専門用語や数字が多く、一般的な「勉強」として継続することには難しさがあります。<hr />
        そこで私たちは、若年層にとって身近なゲームや推し活を活用し、楽しみながら金融に触れられる仕組みを考案しました。<hr />
        <hr />
        <h2>２，「推し活」×「株教育」を掛け合わせた理由</h2>
        推し活が持つ人々を惹きつける力に着目し、これを金融教育に取り入れることで、ユーザーが楽しみながら学習を続けられると考えたからです。<br />
        
      </section>

      <footer>
        <Link href="/#works">← 作品一覧に戻る</Link>
        <Link href="/members">メンバー紹介 →</Link>
      </footer>
    </main>
  );
}
