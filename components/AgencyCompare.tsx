const rows = [
  ["Who drives you", "A Balinese local from a family we know personally", "Whoever is free that day"],
  ["Car", "Private AC car, just your group", "Shared coach with other tourists"],
  ["Itinerary", "Built around you, changed any time on WhatsApp", "Fixed schedule, fixed stops"],
  ["Temples and rituals", "Explained by Balinese Hindus, you take part", "Photo stop from outside"],
  ["Food", "Veg, Jain and no-onion-garlic briefed to every kitchen", "Buffet, ask at the counter"],
  ["Payment", "No advance for most tours, pay in Bali in IDR", "Often 100% upfront online"],
  ["Where your money goes", "Straight to local families", "Mostly to the agency and resort chains"],
];

export default function AgencyCompare() {
  return (
    <div className="compare scroll">
      <table>
        <thead><tr><th></th><th>BaliBhraman</th><th>Typical big-agency package</th></tr></thead>
        <tbody>
          {rows.map(([k, a, b]) => (
            <tr key={k}><th scope="row">{k}</th><td className="us">✓ {a}</td><td className="them">{b}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
