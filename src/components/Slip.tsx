import { useEffect, useRef, useState } from "react";
import type { Picks, Slip as SlipRow } from "../types";
import { bracketReady, emptyBracket, setBracketSlot, setChampion, setSemiWinner, type BracketState } from "../lib/bracket";
import { NameTaken, rememberToken } from "../lib/db";
import { byId, playerName, players } from "../lib/field";
import { randomPicks } from "../lib/picks";
import { REACHED_LABEL, underdogPoints } from "../lib/scoring";
import { CZECHS, LOSER_SETS, setScore } from "../lib/stories";
import { humanError, nameKey } from "../lib/text";
import { Bracket } from "./Bracket";
import { PlayerFace } from "./bits";
import { Picker } from "./Picker";

const DRAFT_KEY = "oche-draft-v2";

const STEPS = [
  {
    title: "Jméno na tabuli",
    text: "Žádný účet. Jméno je tvoje křeslo. Do pátku do osmi večer se lístek dá přepisovat.",
  },
  {
    title: "Pavouk",
    text: "Klasika. Dvě semifinále, z každého jeden do finále, a z těch dvou šampion. Stejné jméno nejde použít dvakrát.",
  },
  {
    title: "Underdog",
    text: "Jeden hráč od 17. místa níž. Čím horší žebříček a čím dál dojde, tím víc to sype.",
  },
  {
    title: "Češi",
    text: "Sedláček, Gawlas a Fidler. Kdo z nich dojde nejdál, kam až to bude, a kolik z nich vyhraje aspoň jeden zápas.",
  },
  {
    title: "Skóre finále",
    text: "Finále se hraje na 7 vítězných setů. Jak to skončí? Nezáleží na tom, kdo vyhraje, jen na skóre.",
  },
  {
    title: "Hospoda",
    text: "Tři sázky k pivu: nejvíc 180, nejvyšší checkout a kdo trefí devítku. Nebo nikdo.",
  },
  {
    title: "Účtenka",
    text: "Pavouk, Češi, skóre finále. Ještě jednou a pak to letí na tabuli.",
  },
];

const WIN_LABEL = ["nikdo", "jeden", "dva", "všichni tři"];

type Draft = {
  open: boolean;
  step: number;
  name: string;
  nickname: string;
  bracket: BracketState;
  underdog: string | null;
  czech: string | null;
  czechDepth: number | null;
  czechWins: number | null;
  finalSets: number | null;
  most180s: string | null;
  highCheckout: string | null;
  nineDarter: string | null;
};

function blankDraft(): Draft {
  return {
    open: true,
    step: 0,
    name: "",
    nickname: "",
    bracket: emptyBracket(),
    underdog: null,
    czech: null,
    czechDepth: null,
    czechWins: null,
    finalSets: null,
    most180s: null,
    highCheckout: null,
    nineDarter: null,
  };
}

export function SlipView({
  slips,
  ready,
  locked,
  token,
  onToken,
  submit,
  remove,
  onDone,
}: {
  slips: SlipRow[];
  ready: boolean;
  locked: boolean;
  token: string;
  onToken: (token: string) => void;
  submit: (slip: SlipRow) => Promise<SlipRow>;
  remove: (token: string) => Promise<void>;
  onDone: () => void;
}) {
  const [mode, setMode] = useState<"wizard" | "receipt">("wizard");
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [nickname, setNickname] = useState("");
  const [bracket, setBracket] = useState<BracketState>(emptyBracket);
  const [activeSlot, setActiveSlot] = useState<number | null>(0);
  const [underdog, setUnderdog] = useState<string | null>(null);
  const [czech, setCzech] = useState<string | null>(null);
  const [czechDepth, setCzechDepth] = useState<number | null>(null);
  const [czechWins, setCzechWins] = useState<number | null>(null);
  const [finalSets, setFinalSets] = useState<number | null>(null);
  const [most180s, setMost180s] = useState<string | null>(null);
  const [highCheckout, setHighCheckout] = useState<string | null>(null);
  const [nineDarter, setNineDarter] = useState<string | null>(null);
  const [pubSlot, setPubSlot] = useState<"most180s" | "highCheckout" | "nineDarter">("most180s");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [clash, setClash] = useState<string | null>(null);
  const booted = useRef(false);
  const mine = slips.find((slip) => slip.token === token);
  const sameName = name.trim().length >= 2 ? slips.find((slip) => slip.token !== token && nameKey(slip.name) === nameKey(name)) : undefined;

  function claim(slip: SlipRow) {
    rememberToken(slip.token);
    onToken(slip.token);
    sessionStorage.removeItem(DRAFT_KEY);
    apply(fromSlip(slip));
    setClash(null);
    setMessage(null);
    setMode("receipt");
  }

  function apply(draft: Draft) {
    setStep(draft.step);
    setName(draft.name);
    setNickname(draft.nickname);
    setBracket(draft.bracket);
    setUnderdog(draft.underdog);
    setCzech(draft.czech);
    setCzechDepth(draft.czechDepth);
    setCzechWins(draft.czechWins);
    setFinalSets(draft.finalSets);
    setMost180s(draft.most180s);
    setHighCheckout(draft.highCheckout);
    setNineDarter(draft.nineDarter);
  }

  function fromSlip(slip: SlipRow): Draft {
    return {
      open: false,
      step: 6,
      name: slip.name,
      nickname: slip.nickname,
      bracket: {
        slots: [...slip.picks.bracket],
        winners: [...slip.picks.finalists],
        champion: slip.picks.champion,
      },
      underdog: slip.picks.underdog,
      czech: slip.picks.czech,
      czechDepth: slip.picks.czechDepth,
      czechWins: slip.picks.czechWins,
      finalSets: slip.picks.finalSets,
      most180s: slip.picks.most180s,
      highCheckout: slip.picks.highCheckout,
      nineDarter: slip.picks.nineDarter,
    };
  }

  useEffect(() => {
    if (!ready || booted.current) return;
    booted.current = true;
    const saved = slips.find((slip) => slip.token === token);
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!locked && raw) {
      try {
        const draft = JSON.parse(raw) as Draft;
        if (draft.open && draft.bracket?.slots?.length === 4) {
          apply(draft);
          setMode("wizard");
          return;
        }
      } catch {
        sessionStorage.removeItem(DRAFT_KEY);
      }
    }
    if (saved) {
      apply(fromSlip(saved));
      setMode("receipt");
      return;
    }
    setMode(locked ? "receipt" : "wizard");
  }, [ready, locked, slips, token]);

  useEffect(() => {
    if (!booted.current || mode !== "wizard" || locked) return;
    const draft: Draft = {
      open: true,
      step,
      name,
      nickname,
      bracket,
      underdog,
      czech,
      czechDepth,
      czechWins,
      finalSets,
      most180s,
      highCheckout,
      nineDarter,
    };
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [mode, locked, step, name, nickname, bracket, underdog, czech, czechDepth, czechWins, finalSets, most180s, highCheckout, nineDarter]);

  function readyStep(index: number): boolean {
    if (index === 0) return name.trim().length >= 2;
    if (index === 1) return bracketReady(bracket);
    if (index === 2) return Boolean(underdog);
    if (index === 3) return Boolean(czech) && czechDepth !== null && czechWins !== null;
    if (index === 4) return finalSets !== null;
    if (index === 5) return Boolean(most180s && highCheckout && nineDarter);
    return bracketReady(bracket) && Boolean(underdog && czech && most180s && highCheckout && nineDarter) && czechDepth !== null && czechWins !== null && finalSets !== null;
  }

  function place(id: string) {
    const index = activeSlot ?? bracket.slots.findIndex((slot) => !slot);
    const target = index < 0 ? 0 : index;
    const next = setBracketSlot(bracket, target, id);
    setBracket(next);
    const empty = next.slots.findIndex((slot) => !slot);
    setActiveSlot(empty < 0 ? null : empty);
  }

  function roll() {
    if (name.trim().length < 2) {
      setMessage("Nejdřív jméno, pak teprve náhoda.");
      setStep(0);
      return;
    }
    const next = randomPicks(players);
    setBracket({ slots: [...next.bracket], winners: [...next.finalists], champion: next.champion });
    setUnderdog(next.underdog);
    setCzech(next.czech);
    setCzechDepth(next.czechDepth);
    setCzechWins(next.czechWins);
    setFinalSets(next.finalSets);
    setMost180s(next.most180s);
    setHighCheckout(next.highCheckout);
    setNineDarter(next.nineDarter);
    setStep(6);
    setMessage(null);
  }

  async function save(nextToken = token) {
    const [slotA, slotB, slotC, slotD] = bracket.slots;
    const [winnerA, winnerB] = bracket.winners;
    if (!slotA || !slotB || !slotC || !slotD || !winnerA || !winnerB || !bracket.champion) return;
    if (!underdog || !czech || czechDepth === null || czechWins === null || finalSets === null) return;
    if (!most180s || !highCheckout || !nineDarter) return;
    const picks: Picks = {
      bracket: [slotA, slotB, slotC, slotD],
      finalists: [winnerA, winnerB],
      champion: bracket.champion,
      underdog,
      czech,
      czechDepth,
      czechWins,
      finalSets,
      most180s,
      highCheckout,
      nineDarter,
    };
    setBusy(true);
    setMessage(null);
    try {
      await submit({
        token: nextToken,
        name: name.trim(),
        nickname: nickname.trim(),
        picks,
        createdAt: mine?.createdAt ?? new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      if (nextToken !== token) {
        rememberToken(nextToken);
        onToken(nextToken);
      }
      setClash(null);
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ ...blankDraft(), open: false }));
      setMode("receipt");
      onDone();
    } catch (error) {
      if (error instanceof NameTaken) {
        setClash(error.existingToken);
        setMessage("Tohle jméno už na tabuli visí.");
      } else {
        setMessage(humanError(error));
      }
    } finally {
      setBusy(false);
    }
  }

  async function wipe() {
    setBusy(true);
    try {
      await remove(token);
      sessionStorage.removeItem(DRAFT_KEY);
      apply(blankDraft());
      setActiveSlot(0);
      setMode("wizard");
    } catch (error) {
      setMessage(humanError(error));
    } finally {
      setBusy(false);
    }
  }

  if (!ready) return <p className="help">Křída se chystá…</p>;

  if (locked && !mine && mode === "receipt") {
    return (
      <section className="panel">
        <h2>Oche je zavřené</h2>
        <p>První šipka už letěla v pátek ve 20:00. Nový lístek na tabuli nepřibude.</p>
      </section>
    );
  }

  if (mode === "receipt" && mine) {
    return (
      <section>
        <article className="receipt">
          <p className="kicker">Lístek na tabuli</p>
          <h2>{mine.name}</h2>
          {mine.nickname && <p className="walkon">{mine.nickname}</p>}
          <ReceiptRow label="Semifinále" value={`${playerName(mine.picks.bracket[0])} vs ${playerName(mine.picks.bracket[1])}`} />
          <ReceiptRow label="Do finále" value={playerName(mine.picks.finalists[0])} />
          <ReceiptRow label="Semifinále" value={`${playerName(mine.picks.bracket[2])} vs ${playerName(mine.picks.bracket[3])}`} />
          <ReceiptRow label="Do finále" value={playerName(mine.picks.finalists[1])} />
          <ReceiptRow label="Šampion" value={playerName(mine.picks.champion)} />
          <ReceiptRow label="Underdog" value={playerName(mine.picks.underdog)} />
          <ReceiptRow label="Čech nejdál" value={playerName(mine.picks.czech)} />
          <ReceiptRow label="Kam až Češi" value={REACHED_LABEL[mine.picks.czechDepth] ?? "—"} />
          <ReceiptRow label="České výhry" value={WIN_LABEL[mine.picks.czechWins] ?? String(mine.picks.czechWins)} />
          <ReceiptRow label="Skóre finále" value={setScore(mine.picks.finalSets)} />
          <ReceiptRow label="Nejvíc 180" value={playerName(mine.picks.most180s)} />
          <ReceiptRow label="Checkout" value={playerName(mine.picks.highCheckout)} />
          <ReceiptRow label="Devítka" value={playerName(mine.picks.nineDarter)} />
        </article>
        {!locked && (
          <div className="wizard-bar">
            <button type="button" className="ghost" onClick={() => { apply({ ...fromSlip(mine), open: true, step: 6 }); setMode("wizard"); }}>
              Upravit
            </button>
            <button type="button" className="ghost danger" disabled={busy} onClick={() => void wipe()}>
              Smazat
            </button>
          </div>
        )}
        {message && <p className="warn">{message}</p>}
      </section>
    );
  }

  const copy = STEPS[step] ?? STEPS[0];
  const dog = underdog ? byId.get(underdog) : undefined;

  return (
    <section>
      <div className="progress" aria-hidden="true">
        {STEPS.map((item, index) => (
          <span key={item.title} className={index <= step ? "pip on" : "pip"} />
        ))}
      </div>
      <p className="kicker">Krok {step + 1} / {STEPS.length}</p>
      <h2>{copy.title}</h2>
      <p className="lead">{copy.text}</p>

      {step === 0 && (
        <form className="name-form" onSubmit={(event) => { event.preventDefault(); if (readyStep(0)) setStep(1); }}>
          <label>
            Jméno na tabuli
            <input value={name} maxLength={28} onChange={(event) => { setName(event.target.value); setClash(null); }} placeholder="třeba Filip" required />
          </label>
          <label>
            Přezdívka, klidně prázdná
            <input value={nickname} maxLength={32} onChange={(event) => setNickname(event.target.value)} placeholder="Double or beer" />
          </label>
          {sameName && (
            <div className="panel claim">
              <p>Lístek „{sameName.name}“ už na tabuli visí. Vyplnil jsi ho na jiném zařízení?</p>
              <button type="button" className="plaque" onClick={() => claim(sameName)}>To jsem já, načíst můj lístek</button>
            </div>
          )}
          <button type="button" className="ghost" onClick={roll}>Hoď náhodný lísteček</button>
        </form>
      )}

      {step === 1 && (
        <>
          <Bracket
            state={bracket}
            active={activeSlot}
            onActive={setActiveSlot}
            onWinner={(pair, id) => setBracket(setSemiWinner(bracket, pair, id))}
            onChampion={(id) => setBracket(setChampion(bracket, id))}
          />
          {(bracket.slots.some((slot) => !slot) || activeSlot !== null) && (
            <Picker
              selected={activeSlot != null && bracket.slots[activeSlot] ? [bracket.slots[activeSlot]] : []}
              max={1}
              hideIds={bracket.slots.filter((id, index) => id && index !== activeSlot) as string[]}
              initialFilter="seeds"
              onChange={(ids) => { if (ids[0]) place(ids[0]); }}
            />
          )}
        </>
      )}

      {step === 2 && (
        <Picker dogsOnly showUpside initialFilter="middle" selected={underdog ? [underdog] : []} max={1} onChange={(ids) => setUnderdog(ids[0] ?? null)} />
      )}

      {step === 3 && (
        <>
          <div className="story">
            <h3>Kdo dojde nejdál</h3>
            <div className="pair czechs">
              {CZECHS.map((id) => {
                const player = byId.get(id);
                if (!player) return null;
                return (
                  <button key={id} type="button" className={czech === id ? "slot on" : "slot"} onClick={() => setCzech(id)}>
                    <PlayerFace player={player} size={42} />
                    <span><strong>{player.name}</strong><small>{player.rank ? `žebříček ${player.rank}` : "bez žebříčku"}</small></span>
                  </button>
                );
              })}
            </div>
            <h3>Kam až se dostanou</h3>
            <div className="chips">
              {REACHED_LABEL.map((label, index) => (
                <button key={label} type="button" className={czechDepth === index ? "chip on" : "chip"} onClick={() => setCzechDepth(index)}>
                  {label}
                </button>
              ))}
            </div>
            <h3>Kolik jich vyhraje zápas</h3>
            <div className="chips">
              {WIN_LABEL.map((label, index) => (
                <button key={label} type="button" className={czechWins === index ? "chip on" : "chip"} onClick={() => setCzechWins(index)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {step === 4 && (
        <div className="chips">
          {LOSER_SETS.map((sets) => (
            <button key={sets} type="button" className={finalSets === sets ? "chip on score" : "chip score"} onClick={() => setFinalSets(sets)}>
              {setScore(sets)}
            </button>
          ))}
        </div>
      )}

      {step === 5 && (
        <>
          <div className="slots">
            <SlotButton label="Nejvíc 180" value={most180s ? playerName(most180s) : "vyber"} on={pubSlot === "most180s"} onClick={() => setPubSlot("most180s")} />
            <SlotButton label="Checkout" value={highCheckout ? playerName(highCheckout) : "vyber"} on={pubSlot === "highCheckout"} onClick={() => setPubSlot("highCheckout")} />
            <SlotButton label="Devítka" value={nineDarter === "none" ? "Nikdo" : nineDarter ? playerName(nineDarter) : "vyber"} on={pubSlot === "nineDarter"} onClick={() => setPubSlot("nineDarter")} />
          </div>
          {pubSlot === "nineDarter" && (
            <button type="button" className={nineDarter === "none" ? "chip on none-chip" : "chip none-chip"} onClick={() => setNineDarter("none")}>
              Nikdo ji netrefí
            </button>
          )}
          <Picker
            selected={pubSlot === "most180s" && most180s ? [most180s] : pubSlot === "highCheckout" && highCheckout ? [highCheckout] : pubSlot === "nineDarter" && nineDarter && nineDarter !== "none" ? [nineDarter] : []}
            max={1}
            initialFilter="seeds"
            onChange={(ids) => {
              const id = ids[0] ?? null;
              if (pubSlot === "most180s") setMost180s(id);
              if (pubSlot === "highCheckout") setHighCheckout(id);
              if (pubSlot === "nineDarter") setNineDarter(id);
            }}
          />
        </>
      )}

      {step === 6 && bracket.champion && underdog && czech && czechDepth !== null && czechWins !== null && finalSets !== null && most180s && highCheckout && nineDarter && (
        <article className="receipt">
          <p className="kicker">Účtenka</p>
          <h3>{name.trim()}{nickname.trim() ? <span className="walkon"> {nickname.trim()}</span> : null}</h3>
          <ReceiptRow label="Semifinále" value={`${playerName(bracket.slots[0] ?? "")} vs ${playerName(bracket.slots[1] ?? "")}`} />
          <ReceiptRow label="Do finále" value={playerName(bracket.winners[0] ?? "")} />
          <ReceiptRow label="Semifinále" value={`${playerName(bracket.slots[2] ?? "")} vs ${playerName(bracket.slots[3] ?? "")}`} />
          <ReceiptRow label="Do finále" value={playerName(bracket.winners[1] ?? "")} />
          <ReceiptRow label="Šampion" value={playerName(bracket.champion)} />
          <ReceiptRow label="Underdog" value={playerName(underdog)} />
          {dog && <p className="receipt-note">Čtvrtfinále +{underdogPoints(dog, 4)}, semifinále +{underdogPoints(dog, 5)}.</p>}
          <ReceiptRow label="Čech nejdál" value={playerName(czech)} />
          <ReceiptRow label="Kam až Češi" value={REACHED_LABEL[czechDepth] ?? "—"} />
          <ReceiptRow label="České výhry" value={WIN_LABEL[czechWins] ?? ""} />
          <ReceiptRow label="Skóre finále" value={setScore(finalSets)} />
          <ReceiptRow label="Nejvíc 180" value={playerName(most180s)} />
          <ReceiptRow label="Checkout" value={playerName(highCheckout)} />
          <ReceiptRow label="Devítka" value={playerName(nineDarter)} />
        </article>
      )}

      {message && <p className="warn">{message}</p>}
      {clash && (
        <button type="button" className="ghost" disabled={busy} onClick={() => void save(clash)}>
          Je to moje jméno, přepsat lístek
        </button>
      )}
      <div className="wizard-bar">
        {step > 0 && <button type="button" className="ghost" onClick={() => setStep((value) => value - 1)}>Zpět</button>}
        {step < 6 && <button type="button" className="plaque" disabled={!readyStep(step)} onClick={() => setStep((value) => value + 1)}>Další šipka</button>}
        {step === 6 && !locked && (
          <button type="button" className="plaque" disabled={busy || !readyStep(6)} onClick={() => void save()}>
            {busy ? "Hází se…" : mine ? "Přepsat lístek" : "Hodit na tabuli"}
          </button>
        )}
      </div>
    </section>
  );
}

function ReceiptRow({ label, value }: { label: string; value: string }) {
  return (
    <p className="receipt-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </p>
  );
}

function SlotButton({ label, value, on, onClick }: { label: string; value: string; on: boolean; onClick: () => void }) {
  return (
    <button type="button" className={on ? "slot on" : "slot"} onClick={onClick}>
      <small>{label}</small>
      <strong>{value}</strong>
    </button>
  );
}
