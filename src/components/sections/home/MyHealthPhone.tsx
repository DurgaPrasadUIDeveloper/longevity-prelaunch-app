import { readFileSync } from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.cwd(), 'src/content/myhealth');

/**
 * One My Health app screen mock-up. The six mock-ups are exported design frames (thousands of absolutely
 * positioned nodes), kept as static HTML fragments in src/content/myhealth and inserted as they are.
 * The fragments are our own files, not user input.
 */
export function MyHealthPhone({ name }: { name: string }) {
  const html = readFileSync(path.join(DIR, `${name}.html`), 'utf8').trim();
  return <div className="mh-media" dangerouslySetInnerHTML={{ __html: html }} />;
}
