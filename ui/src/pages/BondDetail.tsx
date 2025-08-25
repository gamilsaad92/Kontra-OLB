import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { listCoupons } from '../lib/api';

export default function BondDetail(){
  const { id } = useParams();
  const [coupons, setCoupons] = useState<any[]>([]);
  useEffect(()=>{ if(id) listCoupons(id).then(setCoupons); },[id]);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Bond Coupons</h1>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b">
            <th className="py-2">Period</th>
            <th>Occ</th>
            <th>Rate</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {coupons.map(c => (
            <tr key={c.id} className="border-b">
              <td className="py-2">{c.period_start} → {c.period_end}</td>
              <td>{(c.occupancy*100).toFixed(2)}%</td>
              <td>{(c.coupon_rate*100).toFixed(2)}%</td>
              <td>${Number(c.amount).toFixed(2)}</td>
              <td>{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
