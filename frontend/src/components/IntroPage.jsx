import { PiggyBank } from "lucide-react";
import './IntroPage.css'

export function IntroPage({ done, leaving, onExitEnd }) {
  return (
    <section className={`intro-page ${leaving ? "is-leaving" : ""}`}
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && leaving) onExitEnd();
      }}>
      <div className="intro-mid">
        <p>Welcome to Lilpiggy!</p>
        <div className="intro-logo">
          <PiggyBank />
          <p className="oink oink1">Oink!</p>
          <p className="oink oink2">Oink!</p>
        </div>
        <button onClick={done}>Get my first account!</button>
      </div>
    </section>
  );
}