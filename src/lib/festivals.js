(() => {
  // Beijing dates from lunar-javascript 1.8.3, 2026–2100. Each entry is MMDD for
  // Lunar New Year, Dragon Boat and Mid-Autumn. Skip leap months.
  const dates = ["021706190925","020606090915","012605281003","021306160922","020306050912",
    "012306241001","021106120919","013106010908","021906200927","020806100916",
    "012805301004","021506180924","020406070913","012405271002","021206140920",
    "020106030910","012206220928","021006110917","013005311005","021706190925",
    "020606080915","012605291004","021406150922","020206040911","012306230930",
    "021106130919","020106010907","021906200926","020806100916","012805301005",
    "021506170924","020406060913","012406251002","021206140921","020206030909",
    "012106220928","020906110917","012906011006","021706190925","020506080915",
    "012605281003","021406160923","020306040911","012306230929","021106130919",
    "013106020908","021906200926","020706100916","012705301005","021506170924",
    "020506060912","012406241001","021206140920","020206040910","012206220928",
    "020906110917","012906011006","021706190926","020606070914","012605271003",
    "021406150922","020306050911","012406230929","021006130918","013006020908",
    "021806210927","020706090916","012705291005","021506170924","020506060913",
    "012506240930","021206140920","020106040909","012106230929","020906120918"];
  const day = 86400000;
  const zone = 8 * 3600000;
  function festival(now) {
    const date = new Date(now + zone);
    const year = date.getUTCFullYear();
    const today = Math.floor((now + zone) / day);
    if (date.getUTCMonth() === 11 && [23,24,25,26].includes(date.getUTCDate())) return 'christmas';
    if (date.getUTCMonth() === 11 && date.getUTCDate() === 31) return 'newyear';
    if (date.getUTCMonth() === 0 && date.getUTCDate() <= 3) return 'newyear';
    const key = dates[year - 2026];
    if (!key) return '';
    const since = i => today - Date.UTC(year, Number(key.slice(i,i+2))-1, Number(key.slice(i+2,i+4))) / day;
    if (since(0) >= -1 && since(0) <= 6) return 'spring';
    if (since(0) >= 13 && since(0) <= 15) return 'lantern';
    if (Math.abs(since(4)) <= 1) return 'dragon';
    if (Math.abs(since(8)) <= 1) return 'moon';
    return '';
  }
  const preview = new URLSearchParams(location.search).get('festival');
  let timer;
  function refresh() {
    const now = Date.now();
    const name = preview === 'newyear-eve' ? 'newyear' : ['newyear','christmas','spring','lantern','dragon','moon'].includes(preview) ? preview : festival(now);
    if (name) document.documentElement.dataset.festival = name;
    else delete document.documentElement.dataset.festival;
    const root = document.documentElement;
    if (name === 'newyear') {
      const local = new Date(now + zone);
      const eve = preview === 'newyear-eve' || (preview !== 'newyear' && local.getUTCMonth() === 11);
      const year = local.getUTCFullYear() + (local.getUTCMonth() === 11 ? 1 : 0);
      root.dataset.greeting = eve ? 'eve' : 'day';
      document.querySelectorAll('[data-year-digit]').forEach((node, index) => {
        node.textContent = String(year)[index % 4];
      });
    } else {
      delete root.dataset.greeting;
    }
    clearTimeout(timer);
    timer = setTimeout(refresh, day - (now + zone) % day + 100);
  }
  refresh();
  document.addEventListener('DOMContentLoaded', refresh, { once: true });
  window.addEventListener('pageshow', refresh);
})();
