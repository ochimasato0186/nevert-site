import Link from "next/link";
import {phoneGate} from "./phone";

import styles from "./works/works.module.css";
import { features, prizes } from "./profile";

function Projects({items}) {
  return items.map(([name,tag,description],i)=>
    <details key={name} open={i===0}>
      <summary><span><strong>{name}</strong><small>{tag}</small></span></summary>
      <p>{description}</p>
    </details>);
}

export default async function Home(){
  const gate=await phoneGate();
  if(gate) return gate;
  return <main className="site" id="top">
    <header><b>NEVERT <em>×</em> NextへGo</b><Link href="/members">メンバー紹介 →</Link></header>
    <section className="cover">
      <div className="eyebrow"><i/> FUKUOKA, JAPAN</div>
      <h1>NEVERT<br/><span>Next<span className="kana">へ</span>Go</span></h1>
      <div className="poster" aria-hidden="true">
        <div className="letter"/><div className="trail"/><div className="arrow"/>
      </div>
      <h2>身近な「困った」から、<br/>アプリをつくる。</h2>
      <nav><a href="#nevert">NEVERT <span>↓</span></a><a href="#next">NextへGo <span>↓</span></a></nav>
    </section>
    <section className="paper part" id="nevert">
      <div className="eyebrow">01　/　PROJECTS</div><h2>NEVERT</h2>
      <p>学校や職場で、困っている人の変化にどうすれば気づけるだろう。NEVERTでは、日々の気分を記録し、周りの人が声をかけるきっかけをつくるアプリを開発しています。</p>
      <Projects items={features}/>
    </section>
    <section className="part team" id="next">
      <div className="eyebrow">02　/　TEAM</div><h2>NextへGo</h2>
      <p>福岡を拠点にハッカソンやアプリコンテストに挑む学生チームです。学校生活やお金の学びをテーマに、企画からデザイン、実装、発表までチームで取り組んできました。</p>
      <Link className="team-link" href="/members">メンバー紹介 <span aria-hidden="true">→</span></Link>
    <Link className="team-link" href="/recruit" style={{background:"var(--red)"}}>メンバー募集 <span aria-hidden="true">→</span></Link>
      <h3 id="works">これまでの作品</h3>
      <div className={styles.list}>
        <Link href="/works/nolook" className={styles.item}>
          <span><strong>NoLook</strong><small>2024 – 2025　/　学校生活</small></span>
          <span className={styles.arrow} aria-hidden="true">→</span>
        </Link>
        <Link href="/works/kabuyahime" className={styles.item}>
          <span><strong>株や姫</strong><small>2026　/　金融教育</small></span>
          <span className={styles.arrow} aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
    <section className="part awards">
      <div className="eyebrow">03　/　AWARDS</div>
      <h2>受賞歴</h2>
      <ul>{prizes.map(([year,event,prize])=><li key={prize}><time>{year}</time><div>{event}<strong>{prize}</strong></div></li>)}</ul>
    </section>
    <footer><b>NEVERT × NextへGo</b><a href="#top">トップへ ↑</a></footer>
  </main>;
}
