// Buyer maths shared by the property, map, match and saved pages. Estimates, not advice.
(function(){
window.PLACES = [
  {id:'difc', en:'DIFC', ar:'مركز دبي المالي', lng:55.2797, lat:25.2131},
  {id:'dic', en:'Internet City', ar:'مدينة دبي للإنترنت', lng:55.1593, lat:25.0956},
  {id:'dxb', en:'DXB Airport', ar:'مطار دبي', lng:55.3644, lat:25.2532},
  {id:'mall', en:'Dubai Mall', ar:'دبي مول', lng:55.2796, lat:25.1972}
];
const km = (a, b, c, d) => { const R = 6371, r = Math.PI/180, x = (c-a)*r*Math.cos((b+d)/2*r), y = (d-b)*r; return Math.sqrt(x*x + y*y) * R; };
// straight line x 1.3 for roads, 55 km/h average, plus 6 min to get going
window.driveMin = (p, pl) => Math.max(5, Math.round(6 + km(p.lng, p.lat, pl.lng, pl.lat) * 1.3 / 55 * 60));
window.placeById = id => PLACES.find(x => x.id === id);
window.Fin = {
  scRate: p => (p.type === 'villa' || p.type === 'townhouse') ? 6 : 18, // AED per sq ft per year, rough estimate
  minDown: price => price > 5e6 ? 30 : 20,
  costs(price, loan){
    const dld = price * .04, agent = price * .02 * 1.05, trustee = (price >= 500000 ? 4000 : 2000) * 1.05, mreg = loan > 0 ? loan * .0025 + 290 : 0;
    return {dld, agent, trustee, mreg, fees: dld + agent + trustee + mreg};
  },
  monthly(loan, ratePct, years){ const r = ratePct / 1200, n = years * 12; return loan <= 0 ? 0 : r ? loan * r / (1 - Math.pow(1 + r, -n)) : loan / n; },
  invest(p, growthPct, yieldPct){
    const rent = p.price * yieldPct / 100, sc = p.sqft * Fin.scRate(p), costs = Fin.costs(p.price, 0).fees;
    const net = (rent - sc) / (p.price + costs);
    const yrs = [1,2,3,4,5].map(y => ({y, value: p.price * Math.pow(1 + growthPct/100, y), rent: (rent - sc) * y}));
    return {rent, sc, net, yrs, gain: yrs[4].value - p.price + yrs[4].rent - costs};
  },
  goldenVisa: p => p.purpose !== 'rent' && p.price >= 2e6,
  // typical Dubai move-in costs for a yearly rent
  rentCosts(p, cheques){ const house = p.type === 'villa' || p.type === 'townhouse';
    const first = p.price / cheques, dep = p.price * (p.furn ? .1 : .05), agent = p.price * .05 * 1.05, ejari = 220, dewa = house ? 4000 : 2000;
    return {first, dep, agent, ejari, dewa, house: p.price * .05 / 12, total: first + dep + agent + ejari + dewa}; }
};
window.bedsLabel = p => p.beds ? p.beds + ' ' + t('bed') : t('studio');
window.pct = (v, d) => (Math.round(v * 1000) / 10).toFixed(d == null ? 1 : d) + '%';
})();
