import { Footer, Header } from "@/components";
import "@/styles/globals.css";

export default async function NamePage() {
  const API_URL = process.env.API_URL;
  const userId = 'UUID-ABC-1';

  const userInfo = await fetch(`${API_URL}/users/${userId}`)
  .then(resp => resp.json());

  return (
    <div>
      <Header userInfo={userInfo} />
      <h1>Hola, Mi Telcel!</h1>
      <Footer />
    </div>
  );
}