import { Footer, Header, Updater } from "@/components";

import "@/styles/globals.css";
import "@/styles/fixes.css";

export default async function Layout({ children}: { children: React.ReactNode }) {
  const API_URL = process.env.API_URL;
  const userId = 'UUID-ABC-1';

  if(!API_URL){
    return null;
  }

  const userInfo = await fetch(`${API_URL}/users/${userId}`)
  .then(resp => resp.json());

  return (
    <>
    <Header userInfo={userInfo} />
      <main className="t-container">
        <Updater/>
        {children}
      </main>
      <Footer />
    </>
  );
}