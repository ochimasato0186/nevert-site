import Link from "next/link";
import {phoneGate} from "../phone";
import entries from "./members.json";

export const metadata = {title:"メンバー紹介 ｜ NextへGo"};

export default async function Members({searchParams}){
  const gate=await phoneGate();
  if(gate) return gate;
  const {period}=await searchParams;
  const filter=period==="1" || period==="2" ? Number(period) : 0;
  const people=entries.filter(person =>
    (process.env.NODE_ENV==="development" || !person.draft) &&
    (!filter || person.periods.includes(filter))
  );

  return <main className="site members" id="top">
    <header><b>NEVERT <em>×</em> NextへGo</b><Link href="/">← トップへ</Link></header>
    <section className="intro">
      <div className="eyebrow"><i/> NextへGo</div>
      <h1 lang="en">MEMBERS<span>.</span></h1>
      <p>メンバー紹介</p>
    </section>
    <nav aria-label="所属期で絞り込む">
      {[0,1,2].map(n=><Link key={n} data-period={n}
        href={n ? "/members?period="+n : "/members"}
        scroll={false} aria-current={filter===n ? "page" : undefined}>
        {n ? n+"期" : "全員"}
      </Link>)}
    </nav>
    <section className="roster" aria-label="メンバー一覧">
      {people.map(person=><article key={person.id}>
        <div className="monogram" aria-hidden="true">{Array.from(person.name.trim())[0]}</div>
        <div>
          <div className="tags">
            {[1,2].filter(n=>person.periods.includes(n)).map(n=>
              <b data-period={n} key={n}>{n}期</b>)}
          </div>
          <h2>{person.name}</h2>
          {person.school?.trim() && <p style={{overflowWrap:"anywhere",fontSize:"13px",color:"var(--lilac)"}}>{person.school.trim()}</p>}
          {person.role && <p>{person.role}</p>}
        </div>
        {person.bio && <p className="bio">{person.bio}</p>}
      </article>)}
      {!people.length && <p>{filter ? filter+"期の" : ""}メンバー紹介は準備中です。</p>}
    </section>
    <div style={{padding:"0 6%"}}>
    <Link className="team-link" href="/recruit" style={{background:"var(--red)"}}>メンバー募集 <span aria-hidden="true">→</span></Link>
    </div>
    <footer><b>NextへGo</b><Link href="/#next">チーム紹介に戻る ↑</Link></footer>
  </main>;
}
