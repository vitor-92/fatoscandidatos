import { useEffect, useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export interface ChartMandato {
  id: string;
  rotulo: string;
  rotuloCurto: string;
  inicio: number; // ano fracionário
  fim: number;
  destaque: 'lula' | 'flavio' | 'neutro';
}
export interface ChartChoque {
  rotulo: string;
  inicio: number;
  fim?: number;
}
interface Props {
  titulo: string;
  dados: { ano: number; valor: number | null }[];
  mandatos: ChartMandato[];
  choques?: ChartChoque[];
  unidade: string;
  casas: number;
  zeroBaseline?: boolean;
}

const TOKENS = ['--ink-1', '--ink-2', '--ink-3', '--line', '--axis', '--surface-1', '--c-lula-wash', '--c-flavio-wash', '--c-neutral-wash', '--c-lula', '--c-flavio'] as const;
type Tokens = Record<(typeof TOKENS)[number], string>;

function lerTokens(): Tokens {
  const cs = getComputedStyle(document.documentElement);
  return Object.fromEntries(TOKENS.map((t) => [t, cs.getPropertyValue(t).trim()])) as Tokens;
}

function useTokens(): Tokens | null {
  const [tk, setTk] = useState<Tokens | null>(null);
  useEffect(() => {
    setTk(lerTokens());
    const obs = new MutationObserver(() => setTk(lerTokens()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const on = () => setTk(lerTokens());
    mq.addEventListener('change', on);
    return () => {
      obs.disconnect();
      mq.removeEventListener('change', on);
    };
  }, []);
  return tk;
}

function useEstreito(): boolean {
  const [n, setN] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const on = () => setN(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return n;
}

function useReducedMotion(): boolean {
  const [r, setR] = useState(true);
  useEffect(() => setR(window.matchMedia('(prefers-reduced-motion: reduce)').matches), []);
  return r;
}


/** Escala Y com passos "redondos" (1, 2, 2,5, 5 × 10^n). */
function escalaY(vals: number[], zero?: boolean) {
  if (!vals.length) return { yMin: 0, yMax: 1, ticks: [0, 1], tickCasas: 0 };
  let lo = Math.min(...vals);
  let hi = Math.max(...vals);
  if (zero && lo >= 0) lo = 0;
  if (hi === lo) {
    hi += Math.abs(hi) * 0.1 || 1;
    lo -= Math.abs(lo) * 0.1 || 1;
  }
  const bruto = (hi - lo) / 5;
  const mag = Math.pow(10, Math.floor(Math.log10(bruto)));
  const passo = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((p) => p >= bruto) ?? 10 * mag;
  const yMin = Math.floor(lo / passo) * passo;
  const yMax = Math.ceil(hi / passo) * passo;
  const ticks: number[] = [];
  for (let v = yMin; v <= yMax + passo / 2; v += passo) ticks.push(Number(v.toFixed(10)) === 0 ? 0 : Number(v.toFixed(10)));
  const tickCasas = passo >= 1 ? 0 : Math.min(2, Math.ceil(-Math.log10(passo)));
  return { yMin, yMax, ticks, tickCasas };
}

const fmt = (v: number, casas: number) => v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });

export default function TermShadedChart({ titulo, dados, mandatos, choques = [], unidade, casas, zeroBaseline }: Props) {
  const tk = useTokens();
  const estreito = useEstreito();
  const reduced = useReducedMotion();

  const pts = useMemo(
    () => dados.filter((d) => d.valor !== null && d.ano >= 1995).map((d) => ({ ano: d.ano + 0.5, valor: d.valor as number, anoInt: d.ano })),
    [dados],
  );
  const xMin = 1995;
  const xMax = Math.max(2027, ...pts.map((p) => p.anoInt + 1));
  const { yMin, yMax, ticks, tickCasas } = useMemo(() => escalaY(pts.map((p) => p.valor), zeroBaseline), [pts, zeroBaseline]);

  if (!tk || pts.length === 0) {
    return <div className="h-64 w-full rounded bg-surface-2/40 md:h-80" aria-hidden="true" />;
  }

  const wash = (d: ChartMandato['destaque']) => (d === 'lula' ? tk['--c-lula-wash'] : d === 'flavio' ? tk['--c-flavio-wash'] : tk['--c-neutral-wash']);
  const mandatoDe = (ano: number) => mandatos.find((m) => ano >= m.inicio && ano < m.fim);

  return (
    <div className="h-64 w-full md:h-80" role="img" aria-label={`Gráfico: ${titulo}, ${unidade}. A tabela abaixo traz os mesmos dados.`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={pts} margin={{ top: 22, right: 12, bottom: 4, left: estreito ? -8 : 4 }}>
          <CartesianGrid vertical={false} stroke={tk['--line']} strokeWidth={1} />
          {mandatos.map((m, i) => (
            <ReferenceArea
              key={m.id}
              x1={Math.max(m.inicio, xMin)}
              x2={Math.min(m.fim, xMax)}
              y1={yMin}
              y2={yMax}
              fill={m.destaque === 'neutro' && i % 2 === 1 ? 'transparent' : wash(m.destaque)}
              fillOpacity={1}
              stroke="none"
              ifOverflow="hidden"
              label={{
                value: estreito ? m.rotuloCurto : m.rotulo,
                position: 'insideTop',
                fill: tk['--ink-2'],
                fontSize: estreito ? 9 : 11,
                dy: -18,
              }}
            />
          ))}
          {choques.map((c) => (
            <ReferenceLine
              key={c.rotulo}
              x={c.inicio}
              stroke={tk['--ink-3']}
              strokeWidth={1}
              strokeDasharray="3 3"
              label={estreito ? undefined : { value: c.rotulo, position: 'insideBottomLeft', fill: tk['--ink-2'], fontSize: 10 }}
            />
          ))}
          {zeroBaseline === false && yMin < 0 && yMax > 0 && <ReferenceLine y={0} stroke={tk['--axis']} strokeWidth={1} />}
          <XAxis
            dataKey="ano"
            type="number"
            domain={[xMin, xMax]}
            ticks={estreito ? [1995, 2003, 2011, 2019, 2027] : [1995, 1999, 2003, 2007, 2011, 2015, 2019, 2023, 2027]}
            tickFormatter={(v: number) => String(Math.floor(v))}
            stroke={tk['--axis']}
            tick={{ fill: tk['--ink-2'], fontSize: 11 }}
            tickLine={false}
          />
          <YAxis
            domain={[yMin, yMax]}
            ticks={ticks}
            interval={0}
            tickFormatter={(v: number) => fmt(v, tickCasas)}
            stroke={tk['--axis']}
            tick={{ fill: tk['--ink-2'], fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            width={Math.max(...ticks.map((t) => fmt(t, tickCasas).length)) * (estreito ? 6.5 : 7.2) + 12}
          />
          <Tooltip
            cursor={{ stroke: tk['--ink-3'], strokeWidth: 1 }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const p = payload[0]!.payload as { anoInt: number; valor: number };
              const m = mandatoDe(p.anoInt + 0.5);
              return (
                <div className="rounded border border-line bg-surface-1 px-3 py-2 text-xs shadow" style={{ color: tk['--ink-1'] }}>
                  <div className="font-semibold">
                    {p.anoInt}
                    {m ? ` · ${m.rotulo}` : ''}
                  </div>
                  <div className="tabular-nums">
                    {fmt(p.valor, casas)} <span style={{ color: tk['--ink-2'] }}>{unidade}</span>
                  </div>
                </div>
              );
            }}
          />
          <Line
            type="linear"
            dataKey="valor"
            stroke={tk['--ink-1']}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
            dot={{ r: 2.5, fill: tk['--ink-1'], stroke: tk['--surface-1'], strokeWidth: 1 }}
            activeDot={{ r: 5, fill: tk['--ink-1'], stroke: tk['--surface-1'], strokeWidth: 2 }}
            isAnimationActive={!reduced}
            connectNulls={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
