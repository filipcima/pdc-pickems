import { useEffect, useState } from "react";
import { Board } from "./components/Board";
import { Dartboard } from "./components/bits";
import { Desk } from "./components/Desk";
import { Draw } from "./components/Draw";
import { Fantasy } from "./components/Fantasy";
import { Rules } from "./components/Rules";
import { SlipView } from "./components/Slip";
import { LOCK_AT } from "./lib/config";
import { myToken } from "./lib/db";
import { countdown, humanError } from "./lib/text";
import { useBoard } from "./useBoard";

type View = "listek" | "fantasy" | "tabule" | "pavouk" | "pravidla" | "stul";

const NAV: [View, string][] = [
  ["listek", "Lístek"],
  ["fantasy", "Fantasy"],
  ["tabule", "Tabule"],
  ["pavouk", "Pavouk"],
  ["pravidla", "Pravidla"],
];

const VIEWS = new Set<string>(["listek", "fantasy", "tabule", "pavouk", "pravidla", "stul"]);

function readView(): View {
  const hash = location.hash.replace("#", "");
  return VIEWS.has(hash) ? (hash as View) : "listek";
}

export function App() {
  const board = useBoard();
  const [view, setView] = useState<View>(readView);
  const [now, setNow] = useState(Date.now());
  const [token, setToken] = useState(myToken);
  const locked = now >= LOCK_AT;

  useEffect(() => {
    const onHash = () => setView(readView());
    window.addEventListener("hashchange", onHash);
    const clock = window.setInterval(() => setNow(Date.now()), 15000);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.clearInterval(clock);
    };
  }, []);

  function go(next: View) {
    location.hash = next;
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="shell">
      <header className="top">
        <Dartboard size={68} />
        <div className="brand">
          <p className="kicker">Alexandra Palace · 11. 12. 2026 – 3. 1. 2027</p>
          <h1>Oche</h1>
          <p className="countdown">{countdown(LOCK_AT, now)}</p>
        </div>
        <button type="button" className="textlink" onClick={() => go("stul")}>
          Stůl
        </button>
      </header>
      <p className={board.error ? "status bad" : "status"}>
        <span className={board.error ? "dot bad" : "dot"} />
        {board.error ? humanError(new Error(board.error)) : "Živá tabule"}
      </p>

      {view === "listek" && (
        <SlipView
          slips={board.slips}
          ready={board.ready}
          locked={locked}
          token={token}
          onToken={setToken}
          submit={board.submit}
          remove={board.remove}
          onDone={() => go("tabule")}
        />
      )}
      {view === "fantasy" && (
        <Fantasy
          teams={board.teams}
          slips={board.slips}
          results={board.results}
          ready={board.ready}
          locked={locked}
          token={token}
          unavailable={Boolean(board.fantasyError)}
          onToken={setToken}
          submit={board.submitTeam}
          remove={board.removeTeam}
          onRules={() => go("pravidla")}
        />
      )}
      {view === "tabule" && <Board slips={board.slips} results={board.results} token={token} />}
      {view === "pavouk" && <Draw />}
      {view === "pravidla" && <Rules onDesk={() => go("stul")} />}
      {view === "stul" && (
        <Desk ready={board.ready} results={board.results} teams={board.teams} publish={board.publishResults} />
      )}

      <nav className="nav" aria-label="Hlavní">
        {NAV.map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={view === id ? "on" : ""}
            aria-current={view === id ? "page" : undefined}
            onClick={() => go(id)}
          >
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
