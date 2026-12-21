import { headers } from "next/headers";
import { userAgentFromString } from "next/server";
import { features, works, prizes } from "./profile";

function Projects({items}) {
  return items.map(([name,tag,description],i)=>
    <details key={name} open={i===0}>
      <summary><span><strong>{name}</strong><small>{tag}</small></span></summary>
      <p>{description}</p>
    </details>);
}

export default async function Home(){
  const ua=userAgentFromString((await headers()).get("user-agent")||"");
  if(ua.device.type!=="mobile" || ua.isBot) return (
    <main className="gate">
      <div><span className="phone" aria-hidden="true"></span>
        <h1>スマートフォン専用サイト</h1>
        <p>このページはスマートフォンで開いてください。</p>
      </div>
    </main>
  );
  return <main className="site" id="top">
    <header><b>NEVERT <em>×</em> NextへGo</b><a href="#works">作品を見る ↘</a></header>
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
      <h3 id="works">これまでの作品</h3>
      <Projects items={works}/>
    </section>
    <section className="part awards">
      <div className="eyebrow">03　/　AWARDS</div>
      <h2>受賞歴</h2>
      <ul>{prizes.map(([year,event,prize])=><li key={prize}><time>{year}</time><div>{event}<strong>{prize}</strong></div></li>)}</ul>
    </section>
    <footer><b>NEVERT × NextへGo</b><a href="#top">トップへ ↑</a></footer>
  </main>;
}
