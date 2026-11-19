import { useMemo, useState } from 'react'

const LIFT = 12

function formatEuro(value: number): string {
  return `€ ${Math.round(value).toLocaleString('nl-NL')}`
}

export default function App() {
  const [week, setWeek] = useState(10)
  const [prijs, setPrijs] = useState(750)
  const [conv, setConv] = useState(30)
  const [preset, setPreset] = useState<number>(10)
  const [error, setError] = useState('')
  const [sent, setSent] = useState('')

  const extra = useMemo(() => {
    const w = Math.max(0, Number(week) || 0)
    const p = Math.max(0, Number(prijs) || 0)
    const c = Math.min(100, Math.max(0, Number(conv) || 0))
    return (w * 4.33 * Math.min(LIFT, 100 - c) * p) / 100
  }, [week, prijs, conv])

  function pickPreset(value: number) {
    setPreset(value)
    setWeek(value)
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (data.get('website')) {
      setError('Aanvraag geweigerd.')
      return
    }
    const naam = String(data.get('naam') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    if (!naam) {
      setError('Vul je naam in.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Vul een geldig e-mailadres in.')
      return
    }
    setError('')
    setSent(naam)
    event.currentTarget.reset()
    setPreset(10)
    setWeek(10)
  }

  return (
    <>
      <div className="note">Binnen 1 werkdag reactie op elke aanvraag.</div>
      <div className="wrapper">
        <header>
          <a className="logo" href="#top">
            Vakwerk<span>&amp; Co</span>
          </a>
          <nav aria-label="Hoofdmenu">
            <a href="#aanpak">Aanpak</a>
            <a href="#resultaat">Resultaat</a>
            <a href="#calculator">Calculator</a>
            <a href="#aanvraag">Aanvraag</a>
          </nav>
        </header>
        <div className="hero" id="top">
          <div>
            <h1>Elke aanvraag netjes opgevolgd.</h1>
            <p className="lead">
              Vakwerk &amp; Co helpt vakmensen en kleine bedrijven om klantvragen vast te
              leggen, sneller te reageren, resultaten bij te houden en de waarde van
              betere opvolging te berekenen.
            </p>
            <div className="buttons">
              <a className="button primary" href="#aanvraag">
                Vraag direct een offerte aan
              </a>
              <a className="button secondary" href="#calculator">
                Bereken het verschil
              </a>
            </div>
          </div>
          <div className="receipt" aria-label="Voorbeeld van een opgevolgde aanvraag">
            <h3>
              Offerte <span>#1042</span>
            </h3>
            <div className="receipt-field">
              <b>Klant</b>
              <i>J. Jansen</i>
            </div>
            <div className="receipt-field">
              <b>Werk</b>
              <i>Badkamer kitten</i>
            </div>
            <div className="receipt-field">
              <b>Oplevering</b>
              <i>14 maart</i>
            </div>
            <div className="receipt-field">
              <b>Bedrag</b>
              <i>€ 1.850</i>
            </div>
            <div className="receipt-field">
              <b>Status</b>
              <i>Binnen 1 dag gereageerd</i>
            </div>
            <div className="stamp">GOEDGEKEURD</div>
          </div>
        </div>
      </div>
      <main>
        <section id="aanpak">
          <div className="wrapper">
            <h2>Zo pakken we het aan</h2>
            <ol className="route">
              <li>
                <strong>Vastleggen</strong>
                Elke aanvraag komt direct in één overzicht, met alle gegevens erbij.
              </li>
              <li>
                <strong>Plannen</strong>
                Je ziet in één oogopslag welke klus wanneer gepland staat.
              </li>
              <li>
                <strong>Reageren</strong>
                Binnen 1 werkdag een persoonlijke reactie op elke aanvraag.
              </li>
              <li>
                <strong>Bijhouden</strong>
                Opvolging, resultaten en evaluation in hetzelfde overzicht.
              </li>
            </ol>
          </div>
        </section>
        <section id="resultaat">
          <div className="wrapper">
            <h2>Meer klussen uit dezelfde aanvragen</h2>
            <div className="two">
              <div>
                <h3>Sneller reageren</h3>
                <ul>
                  <li>Alle aanvragen op één plek</li>
                  <li>Reactietijd onder 1 werkdag</li>
                  <li>Geen aanvraag raakt meer kwijt</li>
                </ul>
              </div>
              <div>
                <h3>Beter bijhouden</h3>
                <ul>
                  <li>Volg elke offerte tot oplevering</li>
                  <li>Zie wat betere opvolging oplevert</li>
                  <li>Rapportage per maand</li>
                </ul>
              </div>
            </div>
            <ul className="bars" aria-label="Verwachteffen in percentages">
              <li>
                Snellere reactietijd<span style={{ width: '72%' }}></span>
              </li>
              <li>
                Meer aanvragen opgevolgd<span style={{ width: '85%' }}></span>
              </li>
              <li>
                Hogere klanttevredenheid<span style={{ width: '92%' }}></span>
              </li>
            </ul>
          </div>
        </section>
        <section id="calculator">
          <div className="wrapper">
            <h2>Reken uit wat het oplevert</h2>
            <div className="calculator">
              <div>
                <div className="presets" role="group" aria-label="Snelkiezer aanvragen per week">
                  {[5, 10, 20].map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={preset === value}
                      onClick={() => pickPreset(value)}
                    >
                      {value} / week
                    </button>
                  ))}
                </div>
                <label htmlFor="week">Aanvragen per week</label>
                <input
                  id="week"
                  type="number"
                  min={1}
                  max={100}
                  value={week}
                  onChange={(e) => {
                    setWeek(Number(e.target.value))
                    setPreset(-1)
                  }}
                />
                <label htmlFor="prijs">Gemiddelde kluswaarde (€)</label>
                <input
                  id="prijs"
                  type="number"
                  min={0}
                  step={50}
                  value={prijs}
                  onChange={(e) => setPrijs(Number(e.target.value))}
                />
                <label htmlFor="conv">Huidige conversie (%)</label>
                <input
                  id="conv"
                  type="number"
                  min={0}
                  max={100}
                  value={conv}
                  onChange={(e) => setConv(Number(e.target.value))}
                />
              </div>
              <div className="output">
                <small>Extra omzet per maand</small>
                <div className="big" aria-live="polite">{formatEuro(extra)}</div>
                <small>
                  Bij +{LIFT} procentpunt conversie door strakkere opvolging van elke aanvraag.
                </small>
              </div>
            </div>
          </div>
        </section>
        <section id="tarieven">
          <div className="wrapper">
            <h2>Tarieven</h2>
            <div className="rates">
              <div className="rate">
                <span>Aanvragen opvolgen</span>
                <span className="dots"></span>
                <b>Gratis</b>
              </div>
              <div className="rate">
                <span>Slim plan</span>
                <span className="dots"></span>
                <b>€ 19 / maand</b>
              </div>
              <div className="rate">
                <span>Pro plan</span>
                <span className="dots"></span>
                <b>€ 49 / maand</b>
              </div>
            </div>
          </div>
        </section>
        <section id="aanvraag">
          <div className="wrapper">
            <h2>Vraag een offerte aan</h2>
            <form className="form" onSubmit={onSubmit} noValidate>
              <label htmlFor="naam">Naam</label>
              <input id="naam" name="naam" autoComplete="name" required />
              <label htmlFor="email">E-mail</label>
              <input id="email" name="email" type="email" autoComplete="email" required />
              <label htmlFor="tel">Telefoon</label>
              <input id="tel" name="tel" type="tel" autoComplete="tel" />
              <span className="field-label">Soort klus</span>
              <div className="radio">
                <label>
                  <input type="radio" name="klus" value="badkamer" defaultChecked /> Badkamer
                </label>
                <label>
                  <input type="radio" name="klus" value="keuken" /> Keuken
                </label>
                <label>
                  <input type="radio" name="klus" value="dak" /> Dak
                </label>
                <label>
                  <input type="radio" name="klus" value="anders" /> Anders
                </label>
              </div>
              <label htmlFor="bericht">Bericht</label>
              <textarea id="bericht" name="bericht" rows={4}></textarea>
              <div className="honeypot" aria-hidden="true">
                <label>
                  Laat dit veld leeg
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <p className="error" role="alert">
                {error}
              </p>
              <button className="button primary" type="submit">
                Verstuur aanvraag
              </button>
            </form>
            {sent && (
              <div className="notification" role="status">
                <strong>Aanvraag ontvangen!</strong>
                <p>Bedankt, {sent}. We reageren binnen 1 werkdag.</p>
                <div className="chips">
                  <span>Reactietijd &lt; 1 dag</span>
                  <span>Geen spam</span>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <footer>
        <div className="wrapper">
          <p>© 2026 Vakwerk &amp; Co — Elke aanvraag netjes opgevolgd.</p>
          <p className="fine">Gemaakt met Figma Make · React + Vite + Tailwind</p>
        </div>
      </footer>
    </>
  )
}
