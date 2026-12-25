import * as React from 'react';

/** How much an action changes. High-impact actions wait for a person; low-impact ones run unless stopped. */
export type Impact = 'low' | 'high';

export interface ProposedChange {
  /** What changes, e.g. "Order quantity" */
  label: string;
  from: string;
  to: string;
}

export interface AgentAction {
  /** Short verb-first title, e.g. "Raise purchase order for steel coil" */
  title: string;
  /** One or two sentences: why the agent wants to do this */
  reason: string;
  impact: Impact;
  changes: ProposedChange[];
}

export interface Agent {
  name: string;
  /** The professional role the agent stands in for, e.g. "Procurement" */
  role: string;
}

export type Decision = 'pending' | 'approved' | 'rejected' | 'auto-run';

export interface AgentApprovalCardProps {
  agent: Agent;
  action: AgentAction;
  /** Seconds before a low-impact action runs on its own. Default 10. */
  autoRunAfter?: number;
  onApprove?: (changes: ProposedChange[]) => void;
  onReject?: () => void;
  /** Called when the person edits a proposed value before approving. */
  onEdit?: (changes: ProposedChange[]) => void;
}

/**
 * A card for one action an AI agent wants to take.
 * The person sees who is asking, why, exactly what will change, and how much it matters,
 * then approves, edits or rejects. Low-impact actions run after a short countdown unless stopped.
 */
export function AgentApprovalCard({
  agent,
  action,
  autoRunAfter = 10,
  onApprove,
  onReject,
  onEdit,
}: AgentApprovalCardProps) {
  const [decision, setDecision] = React.useState<Decision>('pending');
  const [editing, setEditing] = React.useState(false);
  const [changes, setChanges] = React.useState<ProposedChange[]>(action.changes);
  const [secondsLeft, setSecondsLeft] = React.useState(autoRunAfter);
  const isLow = action.impact === 'low';
  const counting = isLow && decision === 'pending' && !editing;

  React.useEffect(() => {
    if (!counting) return;
    if (secondsLeft <= 0) {
      setDecision('auto-run');
      onApprove?.(changes);
      return;
    }
    const t = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [counting, secondsLeft, changes, onApprove]);

  const approve = () => {
    setEditing(false);
    setDecision('approved');
    onApprove?.(changes);
  };
  const reject = () => {
    setEditing(false);
    setDecision('rejected');
    onReject?.();
  };
  const updateChange = (i: number, to: string) => {
    const next = changes.map((c, j) => (j === i ? { ...c, to } : c));
    setChanges(next);
    onEdit?.(next);
  };

  const status =
    decision === 'approved'
      ? 'Approved'
      : decision === 'rejected'
        ? 'Rejected'
        : decision === 'auto-run'
          ? 'Ran automatically'
          : isLow
            ? editing
              ? 'Paused while you edit'
              : `Runs in ${secondsLeft}s unless you stop it`
            : 'Waiting for your approval';

  return (
    <article className="aac" data-impact={action.impact} data-decision={decision}>
      <header className="aac-head">
        <span className="aac-avatar" aria-hidden="true">
          {agent.name.slice(0, 1)}
        </span>
        <div>
          <p className="aac-agent">
            {agent.name} <span className="aac-role">· {agent.role}</span>
          </p>
          <h3 className="aac-title">{action.title}</h3>
        </div>
        <span className="aac-impact">{isLow ? 'Low impact' : 'High impact'}</span>
      </header>

      <p className="aac-reason">{action.reason}</p>

      <table className="aac-changes">
        <thead>
          <tr>
            <th scope="col">Change</th>
            <th scope="col">Now</th>
            <th scope="col">Proposed</th>
          </tr>
        </thead>
        <tbody>
          {changes.map((c, i) => (
            <tr key={c.label}>
              <th scope="row">{c.label}</th>
              <td>{c.from}</td>
              <td>
                {editing ? (
                  <input
                    aria-label={`Proposed ${c.label}`}
                    value={c.to}
                    onChange={(e) => updateChange(i, e.target.value)}
                  />
                ) : (
                  <strong>{c.to}</strong>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <footer className="aac-foot">
        <p className="aac-status" aria-live="polite">
          {status}
        </p>
        {decision === 'pending' && (
          <div className="aac-actions">
            <button type="button" className="aac-btn" onClick={reject}>
              {isLow ? 'Stop' : 'Reject'}
            </button>
            <button type="button" className="aac-btn" onClick={() => setEditing((e) => !e)}>
              {editing ? 'Done editing' : 'Edit'}
            </button>
            <button type="button" className="aac-btn aac-primary" onClick={approve}>
              Approve
            </button>
          </div>
        )}
      </footer>
    </article>
  );
}

export default AgentApprovalCard;
