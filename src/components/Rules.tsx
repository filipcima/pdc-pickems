import { BUDGET, CHEAP_PRICE, POINTS, PRICE_TIERS, ROLES } from "../lib/fantasy";
import { byId } from "../lib/field";
import { REACHED_LABEL, STAGE_BASE, underdogPoints } from "../lib/scoring";
export function Rules({ onDesk }: { onDesk: () => void }) {
  const karel = byId.get("karel-sedlacek");
  const gawlas = byId.get("adam-gawlas");
  const fairy = { id: "q", name: "Kvalifikant", country: "CZE", rank: null, seed: null };

  return (
    <section className="rules">
      <p className="kicker">Pravidla</p>
      <h2>Jak se to počítá</h2>
      <p className="lead">
        Jeden lístek na jméno. Do pátku 11. prosince 20:00 našeho času se dá přepisovat. Pak se oche zavře a body
        přibývají podle toho, co se na paláci stane.
      </p>

      <h3>Pavouk</h3>
      <p>Dvě semifinále, z každého vítěz do finále, a z těch dvou šampion.</p>
      <ul className="rule-list">
        <li><strong>15 bodů</strong> za každého ze čtyř, kdo opravdu hraje semifinále.</li>
        <li><strong>25 bodů</strong> za každého z tvých dvou finalistů, kdo opravdu hraje finále.</li>
        <li><strong>80 bodů</strong> když tvůj šampion vyhraje. <strong>30</strong>, když spadne až ve finále.</li>
        <li><strong>Nejvíc 180</strong> — 25. <strong>Nejvyšší checkout</strong> — 25.</li>
        <li><strong>Devítka</strong> — 30 když ji trefí tvůj hráč. Tip „nikdo“ bere 15, když fakt nepadne.</li>
      </ul>

      <h3>Češi a skóre finále</h3>
      <ul className="rule-list">
        <li><strong>30 bodů</strong>, když tvůj Čech dojde nejdál. Když jsou dva stejně daleko, počítají se oba.</li>
        <li><strong>40 bodů</strong> za přesné kolo, kam až se Češi dostanou. O kolo vedle je 15.</li>
        <li><strong>20 bodů</strong>, když trefíš, kolik Čechů vyhraje aspoň jeden zápas.</li>
        <li>
          <strong>Skóre finále v setech</strong> — 7:0 až 7:6, bez ohledu na to, kdo vyhraje. Přesné skóre je 30, o set
          vedle 10.
        </li>
      </ul>

      <h3>Underdog</h3>
      <p>
        Hráč od 17. místa žebříčku níž, nebo úplně mimo něj. Body jsou základ kola krát žebříček děleno 16. Žebříček se
        počítá nanejvýš jako 112, kvalifikant bez čísla taky jako 112. Čím hlouběji v poli a čím dál dojde, tím je to
        větší rána než správný favorit.
      </p>
      <table>
        <thead>
          <tr>
            <th>Kam dojde</th>
            <th>Základ</th>
          </tr>
        </thead>
        <tbody>
          {REACHED_LABEL.slice(1).map((label, index) => (
            <tr key={label}>
              <td>{label}</td>
              <td>{STAGE_BASE[index + 1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="rule-list">
        {karel && (
          <li>
            Karel Sedláček je 38. Čtvrtfinále je +{underdogPoints(karel, 4)}, semifinále +{underdogPoints(karel, 5)}.
          </li>
        )}
        {gawlas && (
          <li>
            Adam Gawlas je {gawlas.rank}. Čtvrtfinále je +{underdogPoints(gawlas, 4)}.
          </li>
        )}
        <li>
          Kvalifikant bez žebříčku bere za první výhru +{underdogPoints(fairy, 1)} a za titul +{underdogPoints(fairy, 7)}.
          To je ten jackpot.
        </li>
      </ul>

      <h3>Fantasy</h3>
      <p>
        Samostatná hra s vlastním pořadím. Poskládej pět hráčů za nanejvýš {BUDGET} kreditů. Cena se řídí žebříčkem.
        Tým se zamyká ve stejnou chvíli jako lístek.
      </p>
      <table>
        <thead>
          <tr>
            <th>Žebříček</th>
            <th>Cena</th>
          </tr>
        </thead>
        <tbody>
          {PRICE_TIERS.map((tier) => (
            <tr key={tier.label}>
              <td>{tier.label}</td>
              <td>{tier.price}</td>
            </tr>
          ))}
          <tr>
            <td>65+ a bez žebříčku</td>
            <td>{CHEAP_PRICE}</td>
          </tr>
        </tbody>
      </table>
      <ul className="rule-list">
        <li><strong>{POINTS.win} bodů</strong> za každý vyhraný zápas, za titul navíc <strong>{POINTS.title}</strong>.</li>
        <li><strong>{POINTS.set} body</strong> za každý vyhraný set, i v prohraném zápase.</li>
        <li><strong>{POINTS.t180} bod</strong> za každou 180.</li>
        <li>
          Nejvyšší checkout v zápase: 100–129 je <strong>3</strong>, 130–159 je <strong>6</strong>, 160–170 je{" "}
          <strong>10</strong>.
        </li>
        <li><strong>{POINTS.nine} bodů</strong> za devítku.</li>
      </ul>
      <p>Čtyři role rozdáš čtyřem různým hráčům z pětice. Jeden zůstane bez role.</p>
      <ul className="rule-list">
        {ROLES.map((role) => (
          <li key={role.id}>
            <strong>{role.name}</strong> — {role.rule}
          </li>
        ))}
      </ul>

      <h3>Stůl</h3>
      <p>
        Výsledky píše kdokoli od vás, jak zápasy končí. Heslo stolu je <strong>180</strong>. Není to zámek, jen ať se
        tabule nepřepíše omylem.
      </p>
      <button type="button" className="ghost" onClick={onDesk}>
        Otevřít stůl
      </button>
    </section>
  );
}
