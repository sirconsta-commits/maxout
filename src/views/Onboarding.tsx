import { useState } from 'preact/hooks';
import { useData } from '../app/hooks';
import { saveProfile, ensureUpcoming } from '../data/store';
import type { Profile } from '../data/models';
import { Logo, LogoMark } from '../ui/brand';
import { NumField, Stepper, TextField, Toggle, toast } from '../ui/kit';
import { AllocEditor, AreaPicker, EquipmentPicker, LocationPicker, RestDayPicker } from './shared';
import { FigureAnim } from '../anim/Figure';
import { mondayOf } from '../lib/date';
import { IconBack } from '../ui/icons';

const STEPS = ['Tervetuloa', 'Lähtötiedot', 'Aika', 'Välineet', 'Terveys', 'Valmis'];

export function Onboarding() {
  const d = useData();
  const [step, setStep] = useState(0);
  const [p, setP] = useState<Profile>(d.profile);
  const up = (patch: Partial<Profile>) => setP({ ...p, ...patch });

  const finish = async () => {
    await saveProfile({ ...p, winterStart: mondayOf(p.winterStart), onboarded: true });
    await ensureUpcoming();
    toast('Ohjelma luotu. Aloitetaan.');
    location.hash = '#/';
  };

  return (
    <div class="app-main" style={{ maxWidth: '720px', paddingBottom: '120px' }}>
      <div class="row between" style={{ height: '56px' }}>
        {step > 0 ? <button class="icon-btn" onClick={() => setStep(step - 1)} aria-label="Takaisin"><IconBack /></button> : <Logo size={26} />}
        <span class="eyebrow">{step + 1} / {STEPS.length}</span>
      </div>
      <div class="bar" style={{ margin: '4px 0 24px' }}><i style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} /></div>

      {step === 0 && (
        <div class="stack l fade-in">
          <div class="hero" style={{ padding: '28px 22px' }}>
            <div class="slash" />
            <div class="stack">
              <LogoMark size={56} />
              <h1 style={{ fontSize: '54px' }}>Max<br /><span style={{ color: 'var(--red)' }}>Out</span></h1>
              <p class="eyebrow red">Maximize your potential</p>
              <p class="text-2" style={{ maxWidth: '46ch' }}>
                Henkilökohtainen valmennustiimisi: svingi, fysiikka, lähipeli, puttaus, strategia ja henkinen puoli – yhdessä ohjelmassa, joka mukautuu mittauksiin.
              </p>
            </div>
          </div>
          <div class="grid-2">
            <FigureAnim clipId="hogan-mini" compact />
            <div class="stack s" style={{ justifyContent: 'center' }}>
              <span class="eyebrow">Periaatteet</span>
              <p class="small text-2">Ei kehityskattoa. Ei lupauksia ilman mittauksia. Erotamme todetun, arvion, hypoteesin ja tavoitteen.</p>
            </div>
          </div>
          <div class="panel stack s">
            <b>Tietosi pysyvät tällä laitteella.</b>
            <p class="small text-2">Ei tiliä, ei palvelinta, ei seurantaa. Varmuuskopion teet itse (JSON/ZIP) – ohjeet löytyvät Valmentaja → Varmuuskopio.</p>
          </div>
          <button class="btn primary xl block" onClick={() => setStep(1)}>Aloita</button>
        </div>
      )}

      {step === 1 && (
        <div class="stack l fade-in">
          <h1>Lähtötiedot</h1>
          <p class="text-2">Esitäytetty antamillasi tiedoilla. Korjaa tarvittaessa.</p>
          <TextField label="Nimi (valinnainen)" value={p.name} onChange={v => up({ name: v })} placeholder="Etunimi" />
          <div class="grid-2">
            <NumField label="Ikä" value={p.age} decimals={0} onChange={v => up({ age: v ?? p.age })} />
            <NumField label="Tasoitus" value={p.handicap} decimals={1} onChange={v => up({ handicap: v ?? p.handicap })} />
          </div>
          <div class="grid-2">
            <NumField label="Draiverin mailanpään nopeus" unit="mph" value={p.clubSpeedEstimate} decimals={1} onChange={v => up({ clubSpeedEstimate: v ?? p.clubSpeedEstimate })} />
            <NumField label="Paino (valinnainen)" unit="kg" value={p.bodyWeightKg} decimals={1} onChange={v => up({ bodyWeightKg: v })} />
          </div>
          <div class="panel flush" style={{ padding: '0 14px' }}>
            <Toggle checked={p.clubSpeedVerified} onChange={v => up({ clubSpeedVerified: v })} label="Nopeus on mitattu" desc="Jos ei, sovellus pyytää vahvistamaan sen mittauksella ennen nopeustavoitteita." />
          </div>
          <div class="stack s">
            <span class="eyebrow">Parhaat lyöntipelitulokset</span>
            <div class="grid-3">
              <NumField label="Punaiset" value={p.bestScores.red} decimals={0} onChange={v => up({ bestScores: { ...p.bestScores, red: v } })} />
              <NumField label="Keltaiset" value={p.bestScores.yellow} decimals={0} onChange={v => up({ bestScores: { ...p.bestScores, yellow: v } })} />
              <NumField label="Valkoiset" value={p.bestScores.white} decimals={0} onChange={v => up({ bestScores: { ...p.bestScores, white: v } })} />
            </div>
            <p class="tiny muted">Scramble-tuloksia ei käsitellä henkilökohtaisina lyöntipelituloksina.</p>
          </div>
          <button class="btn primary block" onClick={() => setStep(2)}>Jatka</button>
        </div>
      )}

      {step === 2 && (
        <div class="stack l fade-in">
          <h1>Aika ja rytmi</h1>
          <p class="text-2">Viikkobudjetti on <b>katto, ei vaatimus</b>. Ohjelma käyttää jaksotusta: kevyet viikot, testiviikot ja palautuminen kuuluvat ohjelmaan.</p>
          <Stepper label="Viikkobudjetti" unit="h" value={p.weeklyHoursBudget} min={3} max={35} step={1} onChange={v => up({ weeklyHoursBudget: v ?? p.weeklyHoursBudget })} />
          <div class="stack s"><span class="eyebrow">Lepopäivät</span><RestDayPicker value={p.restDays} onChange={v => up({ restDays: v })} /><p class="tiny muted">Suositus: vähintään yksi lepopäivä viikossa.</p></div>
          <div class="grid-2">
            <div class="field"><label>16 viikon talvijakso alkaa</label><input class="input" type="date" value={p.winterStart} onInput={e => up({ winterStart: (e.target as HTMLInputElement).value })} /></div>
            <div class="field"><label>Pelikausi alkaa</label><input class="input" type="date" value={p.seasonStart} onInput={e => up({ seasonStart: (e.target as HTMLInputElement).value })} /></div>
          </div>
          <details class="panel">
            <summary style={{ cursor: 'pointer', fontWeight: 650 }}>Talven tuntijakauma ({Object.values(p.winterAllocation).reduce((a, b) => a + b, 0)} h)</summary>
            <div class="mt"><AllocEditor value={p.winterAllocation} budget={p.weeklyHoursBudget} keys={['swing', 'sim', 'putting', 'shortgame', 'fitness', 'analysis']} onChange={a => up({ winterAllocation: a })} /></div>
          </details>
          <details class="panel">
            <summary style={{ cursor: 'pointer', fontWeight: 650 }}>Pelikauden tuntijakauma ({Object.values(p.seasonAllocation).reduce((a, b) => a + b, 0)} h)</summary>
            <div class="mt"><AllocEditor value={p.seasonAllocation} budget={p.weeklyHoursBudget} keys={['course', 'swing', 'putting', 'shortgame', 'fitness', 'analysis', 'sim']} onChange={a => up({ seasonAllocation: a })} /></div>
          </details>
          <button class="btn primary block" onClick={() => setStep(3)}>Jatka</button>
        </div>
      )}

      {step === 3 && (
        <div class="stack l fade-in">
          <h1>Välineet ja paikat</h1>
          <p class="text-2">Ohjelma valitsee harjoitteet sen mukaan, mitä sinulla on käytössä. Voit muuttaa näitä milloin tahansa.</p>
          <div class="stack s"><span class="eyebrow">Harjoittelupaikat</span><LocationPicker value={p.locations} onChange={v => up({ locations: v })} /></div>
          <EquipmentPicker value={p.equipment} onChange={v => up({ equipment: v })} />
          <button class="btn primary block" onClick={() => setStep(4)}>Jatka</button>
        </div>
      )}

      {step === 4 && (
        <div class="stack l fade-in">
          <h1>Terveys</h1>
          <p class="text-2">Merkitse alueet, joissa on nyt kipua tai aiempi vamma. Ohjelma välttää niitä kuormittavia harjoitteita, kunnes poistat merkinnän.</p>
          <AreaPicker value={p.painAreas} onChange={v => up({ painAreas: v })} />
          <TextField label="Aiemmat vammat / huomiot" multiline value={p.injuries} onChange={v => up({ injuries: v })} placeholder="Esim. vasen ranne kipeytyi matolta lyödessä 2025" />
          <div class="panel" style={{ borderColor: 'var(--amber)' }}>
            <p class="small"><b>Ei diagnooseja.</b> Max Out on valmennustyökalu. Jos harjoitellessa tulee terävää kipua, keskeytä harjoite. Jatkuva tai paheneva kipu arvioidaan lääkärillä tai fysioterapeutilla.</p>
          </div>
          <button class="btn primary block" onClick={() => setStep(5)}>Jatka</button>
        </div>
      )}

      {step === 5 && (
        <div class="stack l fade-in">
          <h1>Valmis.</h1>
          <div class="panel stack">
            <div class="row"><span class="tag red">Viikko 1</span><b>Lähtötason mittaus</b></div>
            <ul class="small text-2" style={{ margin: 0, paddingLeft: '18px' }}>
              <li>Fyysinen alkuarviointi (liikkuvuus, voima, tasapaino, puolierot)</li>
              <li>Draiverin nopeuden mittaus – {p.clubSpeedEstimate} mph on vielä arvio</li>
              <li>Swing Lab: normaali lyöntisi (A) lähtötasoksi</li>
              <li>Hoganin lyhyt edestakainen liike – svingiohjelman vaihe 1</li>
            </ul>
          </div>
          <p class="small muted">Voit kokeilla sovellusta myös esimerkkidatalla (Valmentaja → Asetukset). Esimerkkidata merkitään aina selvästi.</p>
          <button class="btn primary xl block" onClick={finish}>Luo ohjelmani</button>
        </div>
      )}
    </div>
  );
}
