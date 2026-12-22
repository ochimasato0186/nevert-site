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

      <section  className={styles.hero} style={{ backgroundColor: "#ffb593" }}>
        <h1>NoLook</h1>
        <p>2025　/　教育活性</p>
      </section>
      <section className={styles.hero}　style={{ backgroundColor: "#ffefe8" }}>
        <h2>開発背景</h2><br />
        現在日本では10年前に比べ、不登校者数が約2,4倍に増加している課題があります。<br />
        --さらに--<br />
        ・小学生の不登校者数は約10年で約3倍<br />
        ・中学生は7人に1人が長期欠席経験があり<br />
        ・小中学生の45.8%が「悩みを相談できない」を回答<br />
        ・いじめの件数が62万～73万件<br />
        <strong>逆に教師側にも限界がある現状です。</strong><br />
        - 教師1人あたり生徒数：30~40人<br />
        
      </section>
      

      <footer>
        <Link href="/#works">← 作品一覧に戻る</Link>
        <Link href="/members">メンバー紹介 →</Link>
      </footer>
    </main>
  );
}
