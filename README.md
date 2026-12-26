# Agent approval card

**Your AI agent wants to spend $18,400. Who says yes?**

A React card for the moment an agent wants to act and a person has to decide.

<img src="https://saravana.dznrfolio.in/github-profile/agent-approval-card.gif" alt="Agent approval card: a high-impact purchase order waits for approval, a low-impact stock move runs after a countdown" width="100%">

**[Try the live demo →](https://saravana.dznrfolio.in/demos/agent-approval-card/)**

## The problem

Agents inside business software rarely fail at chatting. They fail at trust. Ask before every action and people drown in approvals. Never ask, and one wrong purchase order costs real money.

## Two rules, one card

- **High impact waits.** A purchase order sits until a person approves, edits or rejects it.
- **Low impact runs.** A stock move between bins counts down and runs unless someone stops it.
- **Editing pauses the clock.** Touch a proposed value and the countdown stops, so no one is rushed into a decision.
- **Show the change, not a paragraph.** Every proposal is a before-and-after table people can scan in a second.
- **Built for everyone.** Decisions are announced to screen readers, everything works by keyboard, and it follows light and dark mode.

It comes from designing AI agents for manufacturing software, where the cost of a wrong action decides how much an agent may do alone.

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

## How I built it

I design the way I'd brief a team, then let AI do the typing.

1. **Direction first.** A one-page brief: who decides, what can go wrong, and which actions count as high or low impact, taken from my agent work in Zoho ERP.
2. **Procedural passes.** States first (waiting, counting down, approved, rejected, ran automatically), then layout, then editing, then accessibility. Each pass is checked in the browser before the next one starts. No one-shot mega prompts.
3. **Decisions saved, not re-explained.** Every choice I approve goes into a saved decisions file and a reusable skill, so the next session starts from them instead of re-deciding. Fewer wasted tokens, and the design direction holds from the first pass to the last.
4. **Verified by running it.** A type check, and a browser test that approves the high-impact card and waits out the low-impact countdown.

## Run it locally

```bash
npm install
npm run build   # builds index.html, the self-contained demo
```

---

<sub>Designed and built by [Saravanakumar](https://github.com/saravanakumar-ux), with AI as a building partner. MIT licensed.</sub>
