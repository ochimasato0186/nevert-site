import "./site.css";

export const metadata = {
  title: "NEVERT × NextへGo",
  description: "福岡でアプリをつくるNEVERTとNextへGoの活動・作品紹介。"
};
export default function Layout({children}) {
  return <html lang="ja"><body>{children}</body></html>;
}
