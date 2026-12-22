import { headers } from "next/headers";
import { userAgentFromString } from "next/server";

export async function phoneGate(){
  const ua=userAgentFromString((await headers()).get("user-agent")||"");
  if(ua.device.type!=="mobile" || ua.isBot) return (
    <main className="gate">
      <div><span className="phone" aria-hidden="true"></span>
        <h1>スマートフォン専用サイト</h1>
        <p>このページはスマートフォンで開いてください。</p>
      </div>
    </main>
  );
  return null;
}
