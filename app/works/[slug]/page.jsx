import Link from "next/link";
import { notFound } from "next/navigation";
import { phoneGate } from "../../phone";
import works from "../works.json";
import styles from "../works.module.css";

export default async function WorkPage({params}) {
  const gate = await phoneGate();
  if (gate) return gate;
  const {slug} = await params;
  const work = works.find(item => item.slug === slug);
  if (!work) notFound();
  const others = works.filter(item => item.slug !== slug);
  return <main className={"site " + styles.detail}>
    <header>
      <Link href="/#works">← 作品一覧</Link>
      <b>NextへGo</b>
    </header>
    <section className={styles.hero}>
      <div className="eyebrow">NEXTへGO　/　WORKS</div>
      <h1>{work.name}</h1>
      <p>{work.tag}</p>
    </section>
    <section className={styles.story}>
      <h2>{work.headline}</h2>
      <p>{work.description}</p>
      {work.steps?.length > 0 && <>
        <h3>使い方</h3>
        <ol>
          {work.steps.map((step,i)=><li key={step}>
            <span aria-hidden="true">{String(i+1).padStart(2,"0")}</span>
            <span>{step}</span>
          </li>)}
        </ol>
      </>}
    </section>
    {others.length > 0 && <section className={styles.more}>
      <h2>ほかの作品</h2>
      <div className={styles.list}>
        {others.map(item=><Link className={styles.item} key={item.slug} href={"/works/"+item.slug}>
          <strong>{item.name}</strong><span className={styles.arrow} aria-hidden="true">→</span>
        </Link>)}
      </div>
    </section>}
    <footer><Link href="/#works">← 作品一覧に戻る</Link><Link href="/members">メンバー紹介 →</Link></footer>
  </main>;
}
