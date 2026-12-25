import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { AgentApprovalCard } from '../src/AgentApprovalCard';

function Demo() {
  const [log, setLog] = React.useState<string[]>([]);
  const add = (s: string) => setLog((l) => [s, ...l].slice(0, 6));
  return (
    <main style={{ display: 'grid', gap: 24, justifyContent: 'center', padding: '48px 16px' }}>
      <h1 style={{ font: '600 22px system-ui', margin: 0 }}>Agent approval card</h1>
      <AgentApprovalCard
        agent={{ name: 'Procurement agent', role: 'Procurement' }}
        action={{
          title: 'Raise a purchase order for steel coil',
          reason: 'Stock will run out in 4 days at the current production rate. The usual supplier can deliver in 3.',
          impact: 'high',
          changes: [
            { label: 'Quantity', from: '0 t', to: '12 t' },
            { label: 'Supplier', from: '—', to: 'Usual supplier' },
            { label: 'Spend', from: '—', to: '$18,400' },
          ],
        }}
        onApprove={() => add('High-impact order approved')}
        onReject={() => add('High-impact order rejected')}
      />
      <AgentApprovalCard
        agent={{ name: 'Inventory agent', role: 'Inventory Manager' }}
        action={{
          title: 'Move 40 units to Bin A-12',
          reason: 'Bin A-12 is closer to the packing line for tomorrow’s orders.',
          impact: 'low',
          changes: [{ label: 'Location', from: 'Bin C-03', to: 'Bin A-12' }],
        }}
        autoRunAfter={8}
        onApprove={() => add('Low-impact move ran')}
        onReject={() => add('Low-impact move stopped')}
      />
      <ol aria-label="Event log" style={{ font: '13px system-ui', color: '#5f6470', margin: 0 }}>
        {log.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ol>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<Demo />);
