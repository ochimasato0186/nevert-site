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
        ・いじめの件数が62万～73万件件<br />
        <strong>逆に教師側にも限界がある現状です。</strong><br />
        ・ 教師1人あたり生徒数：30~40人<br />
        ・教員の時間外労働：月80時間超えが約6割<br />
        ・生徒指導のトラブル件数：過去10年で約2倍<br />
        <h3>そこで私たちは考えました</h3><br />
        "相談できる相手は人間ではなくAIなのかもしれない。"<br />
        子供は---<br />
        ・先生に気を使う<br />
        ・友達に誤解されたくない<br />
        ・親に心配させたくない<br />
        その結果、約半数が「相談できない」と答えています。<br />
        <h3>評価しない・否定しない・気を使わない</h3>
        <h4>AI非公開日記×感情可視化アプリ「NoLook」</h4><br />
        <h2>NoLookが解決する課題</h2><br />
        <strong>（１）生徒の「本音をだせない」問題</strong><br />
        ▶小中学生の45.8%が「悩みを誰にも言えない」<br />
        →悩みを抱えすぎて、体の不調などにも繋がります。<br />
        ▶SNS相談では約70%以上が「人に言いづらい悩み」<br />
        ▶重大事案の約30%以上は"前兆が周囲に共有されていなかった"<br />
        <strong>NoLookでは</strong>
        AIが優しく寄り添う完全非公開の日記なので人間関係のしがらみなく本音を書ける環境が生まれます<br />
        <br />
        <strong>（２）生徒の「気づけない」問題</strong><br />
        ▶教師の約80%が「生徒の変化把握は難しい」と回答<br />
        ▶担任1人が扱う相談内容は年間200~400件<br />
        ▶生徒1人に対して使える時間は1日当たり数十秒<br />
        <strong>NoLookでは</strong><br />
        ▶感情分析(6分類)<br />
        ▶ストレス指数<br />
        ▶ネガティブワード検知<br />
        →"見えなかった心の変化"を可視化<br />
        <figure style={{ margin: "24px 0" }}>
          <img
            src="/images/01.png"
            alt="NoLookのアプリ画面"
            style={{ display: "block", width: "100%", height: "auto", borderRadius: "12px" }}
          />
        </figure><br />
        <strong>クラス全体の異変に気づく仕組みがない</strong><br />
        ▶いじめの約64%は「早期に兆候が見えていた」<br />
        ▶しかし教師が把握できたのはわずか12%<br />
        <strong>NoLookなら</strong><br />
        ▶1種間ごとの感情推移<br />
        ▶ストレス急上昇の検知<br />
        ▶学級全体のムード可視化により<br />
        →クラスの変化を"事前に"つかむことができます。<br />
        <figure style={{ margin: "24px 0" }}>
          <img
            src="/images/02.png"
            alt="NoLookのアプリ画面"
            style={{ display: "block", width: "100%", height: "auto", borderRadius: "12px" }}
          />
        </figure><br />
        <h2>NoLookが作る未来</h2>
        <figure style={{ margin: "24px 0" }}>
          <img
            src="/images/03.png"
            alt="NoLookのアプリ画面"
            style={{ display: "block", width: "100%", height: "auto", borderRadius: "12px" }}
          />
        </figure><br />
        この流れを実現することで、<br />
        ▶誰にも相談できなかった子の最初の居場所になる<br />
        ▶先生の「気づく力」をデータで強化<br />
        ▶学級崩壊・不登校・いじめの"早期予防につながる"<br />
        <strong>NoLookは</strong><br />
        <strong>生徒と先生の間に新しい"橋"を架けるプラットフォームです。</strong><br />
      </section>
      

      <footer>
        <Link href="/#works">← 作品一覧に戻る</Link>
        <Link href="/members">メンバー紹介 →</Link>
      </footer>
    </main>
  );
}
