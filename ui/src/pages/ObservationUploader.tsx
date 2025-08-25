import { useState } from 'react';
import { ingestObservations } from '../lib/api';

export default function ObservationUploader(){
  const [text, setText] = useState('[{"hotel_id":"...","obs_date":"2026-01-15","occupancy":0.75}]');
  const [msg, setMsg] = useState('');

  async function submit(){
    try{
      const rows = JSON.parse(text);
      const res = await ingestObservations(rows);
      setMsg(`Inserted ${res.inserted} rows`);
    }catch(e:any){ setMsg(e.message); }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Upload Occupancy (JSON)</h1>
      <textarea value={text} onChange={e=>setText(e.target.value)} className="w-full h-48 border rounded p-2 font-mono text-xs"/>
      <button onClick={submit} className="px-3 py-2 bg-brand text-white rounded-lg">Submit</button>
      {msg && <p className="text-sm text-gray-700">{msg}</p>}
    </div>
  );
}
