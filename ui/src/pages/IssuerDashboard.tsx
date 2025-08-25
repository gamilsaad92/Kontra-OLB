import { useEffect, useState } from 'react';
import { listBonds, createBond } from '../lib/api';

export default function IssuerDashboard(){
  const [bonds, setBonds] = useState<any[]>([]);
  const [busy, setBusy] = useState(false);

  async function load(){ setBonds(await listBonds()); }
  useEffect(()=>{ load(); },[]);

  async function newBond(){
    setBusy(true);
    try{
      await createBond({
        code: `OLB-${Date.now()}`,
        portfolio_id: prompt('portfolio_id?') ?? undefined,
        issue_date: new Date().toISOString().slice(0,10),
        tenor_years: 7,
      });
      await load();
    } finally { setBusy(false); }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Issuer Dashboard</h1>
        <button onClick={newBond} disabled={busy} className="px-3 py-2 bg-brand text-white rounded-lg">New Bond</button>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b">
            <th className="py-2">Code</th>
            <th>Tenor</th>
            <th>Base</th>
            <th>Mult</th>
            <th>Floor/Cap</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bonds.map(b => (
            <tr key={b.id} className="border-b hover:bg-gray-50">
              <td className="py-2">{b.code}</td>
              <td>{b.tenor_years}y</td>
              <td>{(b.base_rate*100).toFixed(2)}%</td>
              <td>{(b.multiplier*100).toFixed(2)}%</td>
              <td>{(b.floor*100).toFixed(2)}% / {(b.cap*100).toFixed(2)}%</td>
              <td>{b.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
