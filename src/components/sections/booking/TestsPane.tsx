'use client';

import { useState } from 'react';
import { testGroups, tests } from '@/data/booking/tests';
import { useAddToVisit } from '@/hooks/useAddToVisit';
import { inr } from '@/lib/booking/rules';
import { AddButton } from './AddButton';
import { CatalogueGroup } from './CatalogueGroup';
import { CatalogueRow } from './CatalogueRow';
import { FilterChips } from './FilterChips';

interface TestsPaneProps {
  hidden: boolean;
}

/** The Advanced tests tab: Mr Yoda genetic and gut tests, collected at home. */
export function TestsPane({ hidden }: TestsPaneProps) {
  const [g, setG] = useState('all');
  const add = useAddToVisit();
  return (
    <section
      className="pane"
      id="p-tests"
      role="tabpanel"
      aria-labelledby="t-tests"
      hidden={hidden}
    >
      <div className="wrap">
        <h2 className="ph2">Advanced tests.</h2>
        <p className="pintro">
          Genetic and gut tests from Mr Yoda. We collect the sample at your home in the window you
          choose at checkout. Results follow the usual Mr Yoda report times.
        </p>
        <p className="t-mry">
          Looking for blood tests like a CBC or lipid profile?{' '}
          <a href="https://mryoda.com" target="_blank" rel="noopener">
            Book them on mryoda.com
          </a>
        </p>
        <FilterChips id="tChips" groups={testGroups} value={g} onChange={setG} />
      </div>
      <div className="wrap" id="tList">
        {testGroups.map((gr) => (
          <CatalogueGroup key={gr.id} id={gr.id} name={gr.name} hidden={g !== 'all' && g !== gr.id}>
            {tests
              .filter((t) => t.g === gr.id)
              .map((t) => (
                <CatalogueRow
                  key={t.id}
                  img={t.img}
                  name={t.name}
                  line={t.line}
                  price={
                    <>
                      <b>{inr(t.price)}</b>Mr Yoda
                    </>
                  }
                  action={
                    <AddButton
                      type="addon"
                      id={t.id}
                      className="btn sm"
                      data={{ 'data-x': t.id }}
                      onAdd={() => add.addon(t)}
                    />
                  }
                />
              ))}
          </CatalogueGroup>
        ))}
      </div>
    </section>
  );
}
