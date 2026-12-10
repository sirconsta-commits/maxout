/**
 * Animoitu miesfiguuri. Urheilullinen V-vartalo, leveät hartiat, kapea lantio, lyhyet hiukset ja lippalakki.
 * Toisto: play/pause, hidastus (0.25× / 0.5× / 1×) ja vaiheittainen selaus.
 */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { clipById } from './clips';
import { poseAt, resolveKeys, solve, Skeleton, type Clip, type Pose, type Prop, type V } from './rig';
import { IconPause, IconPlay } from '../ui/icons';

const W = 200, H = 220;

function limb(a: V, b: V, w: number, color: string, extra = {}) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} stroke-width={w} stroke-linecap="round" {...extra} />;
}

function Torso({ s, p, color }: { s: Skeleton; p: Pose; color: string }) {
  // Urheilullinen V-vartalo: leveät hartiat ja lavat, kapeneva vyötärö, kapea lantio.
  const dx = s.neck[0] - p.pelvis[0], dy = s.neck[1] - p.pelvis[1];
  const len = Math.hypot(dx, dy) || 1;
  const px = -dy / len, py = dx / len; // kohtisuora selkärankaan
  const at = (f: number, w: number, side: 1 | -1, curveF = 0): V => {
    const cx = p.pelvis[0] + dx * f + px * p.curve * curveF, cy = p.pelvis[1] + dy * f + py * p.curve * curveF;
    return [cx + px * w * side, cy + py * w * side];
  };
  const shHalf = Math.max(6, Math.hypot(s.lSh[0] - s.rSh[0], s.lSh[1] - s.rSh[1]) / 2);
  const hipHalf = Math.max(6, Math.hypot(s.lHip[0] - s.rHip[0], s.lHip[1] - s.rHip[1]) / 2 + 3.5);
  const lat = Math.max(hipHalf + 1, shHalf * 0.9);
  const waist = Math.max(6.5, Math.min(hipHalf, lat * 0.66));
  // Puolet valitaan niin, että ne vastaavat olkapäiden puolia
  const sideL: 1 | -1 = ((s.lSh[0] - s.neck[0]) * px + (s.lSh[1] - s.neck[1]) * py) >= 0 ? 1 : -1;
  const sideR = (-sideL) as 1 | -1;
  const L1 = at(0.74, lat, sideL, 0.8), R1 = at(0.74, lat, sideR, 0.8);
  const L2 = at(0.34, waist, sideL, 0.9), R2 = at(0.34, waist, sideR, 0.9);
  const L3 = at(0.02, hipHalf, sideL), R3 = at(0.02, hipHalf, sideR);
  const top = at(1.06, 0, 1);
  const d = `M${s.lSh[0]},${s.lSh[1]} Q${L1[0]},${L1[1]} ${L2[0]},${L2[1]} L${L3[0]},${L3[1]} L${R3[0]},${R3[1]} L${R2[0]},${R2[1]} Q${R1[0]},${R1[1]} ${s.rSh[0]},${s.rSh[1]} Q${top[0]},${top[1]} ${s.lSh[0]},${s.lSh[1]} Z`;
  const b1 = at(0.1, hipHalf - 0.5, 1), b2 = at(0.1, hipHalf - 0.5, -1);
  return (
    <g>
      {/* Kaula */}
      {limb(s.neck, [s.neck[0] + (s.head[0] - s.neck[0]) * 0.55, s.neck[1] + (s.head[1] - s.neck[1]) * 0.55], 8.5, color)}
      <path d={d} fill={color} stroke={color} stroke-width="3" stroke-linejoin="round" />
      {/* Hartioiden pyöreys */}
      <circle cx={s.lSh[0]} cy={s.lSh[1] + 1} r="6.2" fill={color} />
      <circle cx={s.rSh[0]} cy={s.rSh[1] + 1} r="6.2" fill={color} />
      {/* Vyö erottaa ylävartalon ja lantion */}
      <line x1={b1[0]} y1={b1[1]} x2={b2[0]} y2={b2[1]} stroke="var(--figure-line)" stroke-width="2.2" stroke-linecap="round" />
    </g>
  );
}

function Head({ s, p, color, view }: { s: Skeleton; p: Pose; color: string; view: 'face' | 'side' }) {
  const ang = (Math.atan2(s.head[0] - s.neck[0], -(s.head[1] - s.neck[1])) * 180) / Math.PI;
  return (
    <g transform={`translate(${s.head[0]},${s.head[1]}) rotate(${ang})`}>
      <ellipse cx="0" cy="0.5" rx="9.2" ry="10.8" fill={color} />
      {/* Lippalakki */}
      <path d="M-9.6,-2.5 C-9.6,-11 -5,-13.6 0,-13.6 C5.5,-13.6 9.6,-11 9.6,-2.5 Z" fill="var(--red)" />
      {view === 'side'
        ? <path d="M6,-3.2 L17,-1.6 L16.5,0.2 L6,-0.8 Z" fill="var(--red)" />
        : <path d="M-10.5,-2.8 L10.5,-2.8 L9.5,-0.6 L-9.5,-0.6 Z" fill="var(--red)" opacity="0.85" />}
      {/* Leuka (vahva) */}
      {view === 'side' ? <path d="M5,6 L8.6,7.5 L6,10.5 Z" fill={color} /> : <path d="M-6.5,7 Q0,13.5 6.5,7 Z" fill={color} />}
    </g>
  );
}

function Club({ s, clip, p }: { s: Skeleton; clip: Clip; p: Pose }) {
  if (p.hands === 0) return null;
  const a = s.grip, b = s.clubEnd;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const type = clip.clubType ?? 'iron';
  const headLen = type === 'driver' ? 13 : type === 'putter' ? 9 : 9;
  const headW = type === 'driver' ? 8 : type === 'putter' ? 3.6 : 4.2;
  const hx = -uy, hy = ux;
  const head = [
    [b[0] - hx * 2, b[1] - hy * 2],
    [b[0] + hx * (headLen - 2), b[1] + hy * (headLen - 2)],
    [b[0] + hx * (headLen - 2) + ux * headW, b[1] + hy * (headLen - 2) + uy * headW],
    [b[0] - hx * 2 + ux * headW, b[1] - hy * 2 + uy * headW],
  ];
  // Pää kääntyy pelaajasta poispäin: valitaan sivu kohteen mukaan
  return (
    <g>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="var(--text-2)" stroke-width="1.8" stroke-linecap="round" />
      <line x1={a[0]} y1={a[1]} x2={a[0] + ux * 14} y2={a[1] + uy * 14} stroke="var(--text)" stroke-width="3.6" stroke-linecap="round" />
      <path d={`M${head.map(h => h.join(',')).join('L')}Z`} fill={type === 'driver' ? 'var(--text)' : 'var(--text-2)'} stroke="var(--text)" stroke-width="0.8" stroke-linejoin="round" />
    </g>
  );
}

function PropsLayer({ props, s, p, back }: { props: Prop[]; s: Skeleton; p: Pose; back: boolean }) {
  const mid: V = [(s.lHa[0] + s.rHa[0]) / 2, (s.lHa[1] + s.rHa[1]) / 2];
  return (
    <g>
      {props.map(pr => {
        if (back) {
          switch (pr.kind) {
            case 'bench': return <rect x={pr.x} y={206 - pr.h} width={pr.w} height={pr.h} rx="3" fill="var(--surface-3)" stroke="var(--line-2)" />;
            case 'box': return <rect x={pr.x} y={206 - pr.h} width={pr.w} height={pr.h} rx="3" fill="var(--surface-3)" stroke="var(--line-2)" />;
            case 'wall': return <rect x={pr.x} y={0} width={W - pr.x} height={206} fill="var(--surface-3)" opacity="0.7" />;
            case 'mat': return <rect x={14} y={203} width={172} height={4} rx="2" fill="var(--ice)" opacity="0.35" />;
            case 'sand': return <path d="M0,204 Q30,196 60,203 T120,202 T200,203 L200,212 L0,212 Z" fill="#d9c08b" opacity="0.55" />;
            case 'cable': {
              const hs = pr.hand === 'l' ? [s.lHa] : pr.hand === 'r' ? [s.rHa] : [s.lHa, s.rHa];
              return <g>{hs.map(h => <line x1={pr.from[0]} y1={pr.from[1]} x2={h[0]} y2={h[1]} stroke="var(--muted)" stroke-width="1.2" />)}<circle cx={pr.from[0]} cy={pr.from[1]} r="5" fill="var(--surface-3)" stroke="var(--muted)" /></g>;
            }
            case 'band': {
              const h = pr.hand === 'l' ? s.lHa : s.rHa;
              return <g><path d={`M${pr.from[0]},${pr.from[1]} L${h[0]},${h[1]}`} stroke="var(--green)" stroke-width="2.6" stroke-linecap="round" /><rect x={pr.from[0] - 3} y={pr.from[1] - 10} width="6" height="20" rx="2" fill="var(--surface-3)" /></g>;
            }
            default: return null;
          }
        }
        switch (pr.kind) {
          case 'ball': return <circle cx={pr.at[0]} cy={pr.at[1]} r="3.2" fill="#fff" stroke="var(--line-2)" stroke-width="0.6" />;
          case 'tee': return <path d={`M${pr.at[0] - 2},${pr.at[1] - 4} L${pr.at[0] + 2},${pr.at[1] - 4} L${pr.at[0] + 0.6},${pr.at[1] + 2} L${pr.at[0] - 0.6},${pr.at[1] + 2} Z`} fill="var(--amber)" />;
          case 'hole': return <ellipse cx={pr.at[0]} cy={pr.at[1]} rx="6" ry="2" fill="var(--bg)" />;
          case 'db': return <g>{[s.lHa, s.rHa].map(h => <g transform={`translate(${h[0]},${h[1]})`}><rect x="-9" y="-1.6" width="18" height="3.2" rx="1" fill="var(--muted)" /><rect x="-11" y="-5" width="5" height="10" rx="1.5" fill="var(--text-2)" /><rect x="6" y="-5" width="5" height="10" rx="1.5" fill="var(--text-2)" /></g>)}</g>;
          case 'kb': return <g transform={`translate(${mid[0]},${mid[1] + 9})`}><circle r="8.5" fill="var(--text-2)" /><path d="M-5,-6 Q0,-15 5,-6" fill="none" stroke="var(--text-2)" stroke-width="2.5" /></g>;
          case 'medball': {
            const at = p.ball[0] < 0 ? [mid[0], mid[1] - 2] : p.ball;
            if (at[0] > W + 20) return null;
            return <g transform={`translate(${at[0]},${at[1]})`}><circle r="9" fill="var(--ice)" /><path d="M-9,0 Q0,-5 9,0 M-6,-6.5 Q0,0 -6,6.5" stroke="var(--bg)" stroke-width="1" fill="none" opacity="0.6" /></g>;
          }
          case 'bar': return <g>{[s.lHa, s.rHa].map((h, i) => <circle cx={h[0] + (i ? -2 : 2)} cy={h[1]} r="13" fill="none" stroke="var(--text-2)" stroke-width="4" opacity={i ? 1 : 0.5} />)}<line x1={s.lHa[0]} y1={s.lHa[1]} x2={s.rHa[0]} y2={s.rHa[1]} stroke="var(--muted)" stroke-width="3" /></g>;
          case 'band-between': return <path d={`M${s.lHa[0]},${s.lHa[1]} Q100,${(s.lHa[1] + s.rHa[1]) / 2 + 6} ${s.rHa[0]},${s.rHa[1]}`} stroke="var(--green)" stroke-width="2.6" fill="none" stroke-linecap="round" />;
          case 'stick': {
            const h = pr.hand === 'l' ? s.lHa : s.rHa;
            const a = (p.pa * Math.PI) / 180;
            return <line x1={h[0] - Math.sin(a) * 4} y1={h[1] - Math.cos(a) * 4} x2={h[0] + Math.sin(a) * 26} y2={h[1] + Math.cos(a) * 26} stroke="var(--amber)" stroke-width="3.5" stroke-linecap="round" />;
          }
          case 'gate': return <g><rect x={pr.at[0] - 6} y={pr.at[1] - 8} width="2" height="8" fill="var(--muted)" /><rect x={pr.at[0] + 4} y={pr.at[1] - 8} width="2" height="8" fill="var(--muted)" /></g>;
          default: return null;
        }
      })}
    </g>
  );
}

export function FigureFrame({ clip, pose }: { clip: Clip; pose: Pose }) {
  const s = solve(pose, clip.view, clip.clubLen ?? 86);
  const front = 'var(--figure)';
  const backC = clip.view === 'side' ? 'var(--figure-back)' : 'var(--figure)';
  const hl = new Set(clip.highlight ?? []);
  const props = clip.props ?? [];
  const ring = (pt: V) => <circle cx={pt[0]} cy={pt[1]} r="7.5" fill="none" stroke="var(--red)" stroke-width="2" opacity="0.9"><animate attributeName="r" values="6;9;6" dur="1.4s" repeatCount="indefinite" /></circle>;
  // Piirtojärjestys: kaukaiset raajat → vartalo → läheiset raajat
  const farArm = clip.view === 'side' ? 'l' : null;
  return (
    <g>
      <PropsLayer props={props} s={s} p={pose} back />
      <line x1="0" y1="206.5" x2={W} y2="206.5" stroke="var(--line-2)" stroke-width="1" />
      <ellipse cx={(s.lFo[0] + s.rFo[0]) / 2} cy="207" rx={Math.abs(s.lFo[0] - s.rFo[0]) / 2 + 16} ry="3" fill="#000" opacity="0.18" />
      {/* Kaukainen jalka & käsi */}
      <g opacity={clip.view === 'side' ? 0.85 : 1}>
        {limb(s.lHip, s.lKn, 12.5, backC)}{limb(s.lKn, s.lFo, 10.5, backC)}
        {limb(s.lFo, [s.lFo[0] + (clip.view === 'side' ? 9 : 6), s.lFo[1]], 6.5, backC)}
        {farArm === 'l' && <>{limb(s.lSh, s.lEl, 9.5, backC)}{limb(s.lEl, s.lHa, 8, backC)}</>}
      </g>
      {limb(s.rHip, s.rKn, 13, front)}{limb(s.rKn, s.rFo, 11, front)}
      {limb(s.rFo, [s.rFo[0] + (clip.view === 'side' ? 9 : -6), s.rFo[1]], 6.5, front)}
      <Torso s={s} p={pose} color={front} />
      <Head s={s} p={pose} color={front} view={clip.view} />
      {clip.view === 'face' && <>{limb(s.rSh, s.rEl, 9.5, front, { opacity: 0.92 })}{limb(s.rEl, s.rHa, 8, front, { opacity: 0.92 })}</>}
      <Club s={s} clip={clip} p={pose} />
      {farArm !== 'l' && <>{limb(s.lSh, s.lEl, 9.5, front)}{limb(s.lEl, s.lHa, 8, front)}</>}
      {clip.view === 'side' && <>{limb(s.rSh, s.rEl, 9.5, front)}{limb(s.rEl, s.rHa, 8, front)}</>}
      <circle cx={s.lHa[0]} cy={s.lHa[1]} r="4.6" fill={front} />
      <circle cx={s.rHa[0]} cy={s.rHa[1]} r="4.6" fill={front} />
      <PropsLayer props={props} s={s} p={pose} back={false} />
      {hl.has('rElbow') && ring(s.rEl)}{hl.has('lElbow') && ring(s.lEl)}
      {hl.has('rShoulder') && ring(s.rSh)}{hl.has('lShoulder') && ring(s.lSh)}
      {hl.has('rHand') && ring(s.rHa)}{hl.has('lHand') && ring(s.lHa)}
    </g>
  );
}

const SPEEDS = [1, 0.5, 0.25];

export function FigureAnim({ clipId, compact, autoplay = true, label }: { clipId?: string; compact?: boolean; autoplay?: boolean; label?: string }) {
  const clip = clipById(clipId) ?? clipById('address')!;
  const keys = useMemo(() => resolveKeys(clip), [clip]);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(autoplay && !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [speed, setSpeed] = useState(1);
  const ref = useRef<{ last: number; t: number }>({ last: 0, t: 0 });
  const svgRef = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!svgRef.current || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => setVisible(es[0].isIntersecting));
    io.observe(svgRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    let raf = 0;
    ref.current.last = performance.now();
    const tick = (now: number) => {
      const dt = now - ref.current.last;
      ref.current.last = now;
      ref.current.t = (ref.current.t + (dt * speed) / clip.duration) % 1;
      setT(ref.current.t);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, clip, visible]);

  const pose = poseAt(keys, t);
  const fade = clip.fade ? (t > 0.94 ? (1 - t) / 0.06 : t < 0.04 ? t / 0.04 : 1) : 1;
  const caption = [...(clip.captions ?? [])].reverse().find(c => t >= c.t)?.text;

  return (
    <div class="stage">
      <svg ref={svgRef} class="fig" viewBox={`0 ${compact ? 10 : 0} ${W} ${compact ? H - 10 : H}`} role="img" aria-label={`Animaatio: ${clip.name}`}>
        <g opacity={fade}><FigureFrame clip={clip} pose={pose} /></g>
      </svg>
      {!compact && (
        <>
          <div class="stage-label row" style={{ gap: '6px' }}>
            <span class="tag">{clip.view === 'face' ? 'Edestä' : 'Sivulta'}</span>
            {label && <span class="tag ice">{label}</span>}
          </div>
          {caption && <div style={{ position: 'absolute', left: '12px', top: '44px', right: '12px', lineHeight: 1.7 }} class="small"><span style={{ background: 'color-mix(in srgb, var(--bg) 70%, transparent)', padding: '3px 8px', borderRadius: '8px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{caption}</span></div>}
          <div class="stage-ctl">
            <button class="icon-btn filled" style={{ width: '38px', height: '38px' }} onClick={() => setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length])} aria-label="Toistonopeus">
              <span class="num" style={{ fontSize: '13px' }}>{speed === 1 ? '1×' : speed === 0.5 ? '½×' : '¼×'}</span>
            </button>
            <button class="icon-btn filled" style={{ width: '38px', height: '38px' }} onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pysäytä' : 'Toista'}>
              {playing ? <IconPause size={18} /> : <IconPlay size={18} />}
            </button>
          </div>
          {!playing && (
            <input type="range" min="0" max="1000" value={Math.round(t * 1000)} aria-label="Selaa liikettä"
              onInput={e => { const v = Number((e.target as HTMLInputElement).value) / 1000; ref.current.t = v; setT(v); }}
              style={{ position: 'absolute', left: '12px', right: '100px', bottom: '16px', accentColor: 'var(--red)' }} />
          )}
        </>
      )}
    </div>
  );
}
