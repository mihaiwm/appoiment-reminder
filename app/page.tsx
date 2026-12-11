export const revalidate = 300;
import { auth0 } from "@/lib/auth0";
import { env } from "cloudflare:workers";

export default async function Home() {
  const session = await auth0.getSession();
  const result = await env.DB.prepare("SELECT 1 AS ok").first();
  console.log("D1 connection:", result);
  
  return (
    <main className="">
      <section className="">
     
      </section>
    </main>
  );
}
