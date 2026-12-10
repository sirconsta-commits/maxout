/** Osion välilehdet (linkkeinä, jotta takaisin-painike toimii). */
export function Tabs({ items, current }: { items: { href: string; key: string; label: string }[]; current: string }) {
  return (
    <nav class="chips tabs" aria-label="Osion välilehdet">
      {items.map(i => <a class="chip" href={i.href} aria-current={i.key === current ? 'page' : undefined} aria-pressed={i.key === current}>{i.label}</a>)}
    </nav>
  );
}

/** Lue hash-osoitteen kyselyparametrit (#/polku?x=1) */
export function hashQuery(): URLSearchParams {
  return new URLSearchParams(location.hash.split('?')[1] ?? '');
}
