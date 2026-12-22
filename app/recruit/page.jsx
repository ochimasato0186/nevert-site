import Link from "next/link";
import { phoneGate } from "../phone";

// 募集内容と応募先はここで編集。URLが空なら準備中と表示します。
const team = "NEVERT × NextへGo";
const requirements = [
  ["募集団体", "NEVERT・NextへGo"],
  ["募集区分", "3期生以降"],
  ["募集対象", "やる気があり、報告・連絡・相談ができる方"],
  ["活動内容", "アプリ開発、ハッカソンへの参加、既存サービスのアップデート"],
  ["活動場所", "オンライン"],
  ["参加費", "無料"],
  ["経験", "未経験の方も歓迎します"],
  ["連絡手段", "Discord"],
  ["募集締切", "未定"],
];
const entryUrl = "";
export const metadata = { title: `メンバー募集 ｜ ${team}` };

export default async function RecruitPage() {
  const gate = await phoneGate();
  if (gate) return gate;
  return (
    <main className="site">
      <header><b>{team}</b><Link href="/">← ホーム</Link></header>
      <section style={{padding:"44px 6%",background:"var(--red)",color:"var(--ink)"}}>
        <div className="eyebrow">JOIN US　/　メンバー募集</div>
        <h1 style={{fontSize:"clamp(30px,9vw,48px)",lineHeight:1.35,letterSpacing:"-.05em",margin:"24px 0"}}>
          次の挑戦を、<br/>一緒につくろう。
        </h1>
        <p>NEVERTとNextへGoでは、3期生以降のメンバーを募集しています。開発が初めての方も、オンラインで一緒に活動しませんか？</p>
      </section>
      <section className="paper" style={{padding:"36px 6%"}}>
        <h2 style={{marginBottom:18}}>どんなことをする？</h2>
        <details open>
          <summary><strong>01　企画・リサーチ</strong></summary>
          <p>身近な困りごとを持ち寄り、誰がどんな場面で使うアプリかを考えます。</p>
        </details>
        <details>
          <summary><strong>02　デザイン・開発</strong></summary>
          <p>画面を描き、動くアプリに仕上げます。実際に触ってもらい、迷ったところを一緒に直します。既存のサービスも、利用者の声をもとに改善します。</p>
        </details>
        <details>
          <summary><strong>03　発表・デモ</strong></summary>
          <p>作品の魅力が伝わる使い方を選び、スライドや実演を組み合わせて大会で発表します。</p>
        </details>
      </section>
      <section aria-labelledby="requirements" style={{padding:"36px 6%",background:"var(--lilac)",color:"var(--ink)"}}>
        <div className="eyebrow">NEVERT / NextへGo</div>
        <h2 id="requirements" style={{margin:"8px 0 20px"}}>募集要項</h2>
        <dl style={{margin:0,borderBottom:"1px solid #12131a45"}}>
          {requirements.map(([label, value]) => (
            <div key={label} style={{display:"grid",gridTemplateColumns:"5em 1fr",gap:12,
              padding:"14px 0",borderTop:"1px solid #12131a45",fontSize:15,lineHeight:1.7}}>
              <dt style={{fontWeight:700}}>{label}</dt>
              <dd style={{margin:0,overflowWrap:"anywhere"}}>{value}</dd>
            </div>
          ))}
        </dl>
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
