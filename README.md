# Agent approval card

A React card for the moment an AI agent wants to act and a person has to decide.

<img src="https://saravana.dznrfolio.in/github-profile/agent-approval-card.gif" alt="Agent approval card: a high-impact purchase order waits for approval, a low-impact stock move runs after a countdown" width="100%">

**[Try the live demo →](https://saravana.dznrfolio.in/demos/agent-approval-card/)**

## Why it exists

When agents work inside real business software, the hard part isn't the chat. It's trust: what may an agent do on its own, and what must wait for a person? This card makes that decision fast and clear. It comes from designing AI agents for manufacturing software, where a wrong purchase order costs real money and a stock move between bins doesn't.

## What it does

- Shows who is asking (the agent and the role it stands in for), why, and exactly what will change, before and after
- **High impact** waits for a person to approve, edit or reject
- **Low impact** runs after a short countdown unless the person stops it, so people aren't flooded with approvals
- Lets the person edit a proposed value before approving
- Announces every decision to screen readers, works by keyboard, and follows the system's light or dark mode

## Use it

```tsx
import { AgentApprovalCard } from './src/AgentApprovalCard';
import './src/styles.css';

<AgentApprovalCard
  agent={{ name: 'Procurement agent', role: 'Procurement' }}
  action={{
    title: 'Raise a purchase order for steel coil',
    reason: 'Stock will run out in 4 days. The usual supplier can deliver in 3.',
    impact: 'high',
    changes: [
      { label: 'Quantity', from: '0 t', to: '12 t' },
      { label: 'Spend', from: '—', to: '$18,400' },
    ],
  }}
  onApprove={(changes) => submitOrder(changes)}
  onReject={() => logRejection()}
/>
```

| Prop | Type | What it does |
| --- | --- | --- |
| `agent` | `{ name, role }` | Who is asking |
| `action` | `{ title, reason, impact, changes }` | What the agent wants to do; `impact` is `'low'` or `'high'` |
| `autoRunAfter` | `number` | Seconds before a low-impact action runs. Default 10 |
| `onApprove` | `(changes) => void` | Called with the final values, edited or not |
| `onReject` | `() => void` | Called when the person rejects or stops the action |
| `onEdit` | `(changes) => void` | Called as the person edits a proposed value |

## Run the demo locally

```bash
npm install
npm run build   # builds index.html, the self-contained demo
```

---

<sub>Designed and built by [Saravanakumar](https://github.com/saravanakumar-ux), with AI as a building partner. MIT licensed.</sub>
