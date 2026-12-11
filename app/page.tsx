export const revalidate = 15;
import { auth0 } from "@/lib/auth0";

export default async function Home() {
  const session = await auth0.getSession();

  return (
    <main className="">
      <section className="">
     
      </section>
    </main>
  );
}
