import { describe, expect, it } from 'vitest';
import { createZip, readZip, crc32 } from '../src/lib/zip';

describe('ZIP', () => {
  it('CRC32 tunnettu arvo', () => {
    expect(crc32(new TextEncoder().encode('123456789')) >>> 0).toBe(0xcbf43926);
  });
  it('kirjoitus → luku säilyttää sisällön', async () => {
    const enc = new TextEncoder();
    const bin = new Uint8Array(5000).map((_, i) => (i * 37) % 256);
    const zip = createZip([{ name: 'backup.json', data: enc.encode('{"ä":"ö"}') }, { name: 'videos/a.mp4', data: bin }]);
    const out = await readZip(zip);
    expect(out.map(e => e.name)).toEqual(['backup.json', 'videos/a.mp4']);
    expect(new TextDecoder().decode(out[0].data)).toBe('{"ä":"ö"}');
    expect(Array.from(out[1].data)).toEqual(Array.from(bin));
  });
});
