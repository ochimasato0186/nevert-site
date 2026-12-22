import Link from "next/link";
import { phoneGate } from "../phone";

// 募集内容と応募先はここで編集。URLが空なら準備中と表示します。
const team = "NextへGo";
const entryUrl = "";
export const metadata = { title: `メンバー募集 ｜ ${team}` };

export default async function RecruitPage() {
  const gate = await phoneGate();
  if (gate) return gate;
  return (
    <main className="site">
      <header><b>{team}</b><Link href="/#next">← チーム紹介</Link></header>
      <section style={{padding:"44px 6%",background:"var(--red)",color:"var(--ink)"}}>
        <div className="eyebrow">JOIN US　/　メンバー募集</div>
        <h1 style={{fontSize:"clamp(30px,9vw,48px)",lineHeight:1.35,letterSpacing:"-.05em",margin:"24px 0"}}>
          次の作品を、<br/>一緒につくろう。
        </h1>
        <p>{team}は福岡を拠点に、ハッカソンやアプリコンテストに挑む学生チームです。</p>
      </section>
      <section className="paper" style={{padding:"36px 6%"}}>
        <h2 style={{marginBottom:18}}>どんなことをする？</h2>
        <details open>
          <summary><strong>01　企画・リサーチ</strong></summary>
          <p>身近な困りごとを持ち寄り、誰がどんな場面で使うアプリかを考えます。</p>
        </details>
        <details>
          <summary><strong>02　デザイン・開発</strong></summary>
          <p>画面を描き、動くアプリに仕上げます。実際に触ってもらい、迷ったところを一緒に直します。</p>
        </details>
        <details>
          <summary><strong>03　発表・デモ</strong></summary>
          <p>作品の魅力が伝わる使い方を選び、スライドや実演を組み合わせて大会で発表します。</p>
        </details>
      </section>
      <section style={{padding:"36px 6%"}}>
        <h2>参加に興味がある方へ</h2>
        {entryUrl ? <a className="team-link" style={{marginTop:20}} href={entryUrl} target="_blank" rel="noopener noreferrer">
          応募ページを開く <span aria-hidden="true">↗</span>
        </a> : <p style={{marginTop:12}}>応募受付は準備中です。受付が始まるまで、これまでの作品やメンバーをぜひ見てみてください。</p>}
      </section>
      <footer><Link href="/#works">これまでの作品 →</Link><Link href="/members">メンバー紹介 →</Link></footer>
    </main>
  );
}
