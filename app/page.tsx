import { readFileSync } from "node:fs";
import path from "node:path";
import Script from "next/script";

/* Le markup et le script d'origine (Objectif-B2.html) sont servis tels quels :
   même design, mêmes textes, même logique. Seuls les appels à window.claude
   ont été remplacés dans public/b2/app.js. */
const markup = readFileSync(path.join(process.cwd(), "app/markup.html"), "utf8");

export const dynamic = "force-static";

export default function Page() {
  return (
    <>
      <div id="b2root" dangerouslySetInnerHTML={{ __html: markup }} suppressHydrationWarning />
      <Script src="/b2/app.js" strategy="afterInteractive" />
    </>
  );
}
