import { useEffect, useState } from 'react';
import { oauthPick, oauthResult } from '../data/publishRepo.js';
import { PLATFORMS } from '../data/platforms.js';

// Shown when the browser comes back from Facebook/Google (?connect=...). The owner picks which Page or
// channel to connect. Tokens never reach this screen: the server keeps them.
export default function ConnectDialog({ state, brands, onClose }) {
  const [info, setInfo] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);

  useEffect(() => {
    oauthResult(state).then(setInfo).catch((e) => setError(e.message));
  }, [state]);

  async function pick(id) {
    setBusy(true);
    setError('');
    try {
      const acc = await oauthPick(state, id);
      setDone(acc);
    } catch (e) {
      setError(e.message);
    }
    setBusy(false);
  }

  const brand = brands.find((b) => b.id === info?.brandId);
  const label = info ? ({ facebook: 'Facebook Page', youtube: 'YouTube channel' }[info.platform] || PLATFORMS[info.platform]?.label || info.platform) : '';
  return (
    <div className="modal" role="dialog" aria-label="Connect account">
      <div className="card modal-box">
        {!info && !error && <div className="meta">Finishing the connection...</div>}
        {done && (
          <>
            <div className="title">Connected</div>
            <div className="meta">{done.displayName || label} is now connected{brand ? ` to ${brand.name}` : ''}. Status: {done.status === 'connected' ? 'working' : done.status}.</div>
            {done.lastError && <div className="meta bad-text">{done.lastError}</div>}
            <button className="btn" onClick={() => onClose(true)}>Done</button>
          </>
        )}
        {info && !done && info.error && (
          <>
            <div className="title">Not connected</div>
            <div className="meta bad-text">{info.error}</div>
            <button className="btn" onClick={() => onClose(false)}>Close</button>
          </>
        )}
        {info && !done && !info.error && (
          <>
            <div className="title">Choose the {label} for {brand ? brand.name : 'this brand'}</div>
            <div className="meta">Only this brand will post to it.</div>
            {info.items.map((i) => (
              <button key={i.id} className="btn secondary" disabled={busy} onClick={() => pick(i.id)}>{i.name}</button>
            ))}
            <button className="btn ghost small" onClick={() => onClose(false)}>Cancel</button>
          </>
        )}
        {error && <div className="error-box">{error}</div>}
        {error && !info && <button className="btn" onClick={() => onClose(false)}>Close</button>}
      </div>
    </div>
  );
}
