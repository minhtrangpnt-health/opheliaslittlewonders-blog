/* Etsy prices shown on the blog. ONE place to change.
   p = full list price in AUD on Etsy (what Etsy shows before any sale).
   SALES: an Etsy sale window. from/to are dates in Sydney time, both days included.
   The blog shows the sale price only between from and to, then goes back to the full price by itself.
   Keep this exactly the same as Etsy (ACCC): only add a sale here once it is really set up on Etsy. */
window.OLW_PRICES = {
  items: {
    "4626207493": 7.90, "4626212507": 7.90, "4626224994": 7.90, "4626216281": 7.90, "4626219977": 7.90,
    "4626232218": 7.90, "4626222491": 7.90, "4626234540": 7.90, "4626225723": 7.90,
    "4626875034": 18.90, "4626866983": 18.90, "4626875856": 18.90, "4626862905": 58.90,
    "4626258474": 7.20, "4626259434": 7.20, "4626260536": 7.20, "4626261538": 7.20, "4626262382": 7.20,
    "4626860965": 26.90,
    "4626863790": 9.20, "4626855267": 6.90, "4626856695": 5.50, "4626867698": 8.90,
    "4617698894": 28.50, "4617698377": 9.90, "4617707716": 9.90, "4617708448": 28.50,
    /* 01/12 new listings: writing C01-C04, maths E01-E03, Level 2 D01-D04, Just Imagine 25 singles */
    "4629701779": 9.90, "4629704771": 9.90, "4629716230": 9.90, "4629717094": 9.90,
    "4629710883": 10.90, "4629712443": 10.90, "4629723704": 10.90, "4629715285": 9.90,
    "4629716079": 10.90, "4629727034": 11.50, "4629726981": 11.50, "4629738618": 7.20,
    "4629739406": 7.20, "4629740490": 7.20, "4629741496": 7.20, "4629742378": 7.20,
    "4629743218": 7.20, "4629744112": 7.20, "4629744954": 7.20, "4629736049": 7.20,
    "4629737063": 7.20, "4629750475": 7.20, "4629751363": 7.20, "4629752313": 7.20,
    "4629763568": 7.20, "4629754277": 7.20, "4629765522": 7.20, "4629766366": 7.20,
    "4629767280": 7.20, "4629757827": 7.20, "4629769046": 7.20, "4629759757": 7.20,
    "4629760593": 7.20, "4629761899": 7.20, "4629762725": 7.20, "4629763591": 7.20,
    /* 20/12 Little Maths K01-K11 (owner via coordinator) */
    "4644450622": 10.90, "4644458547": 10.90, "4644459609": 10.90, "4644453872": 10.90,
    "4644454554": 10.90, "4644461575": 10.90, "4644455444": 10.90, "4644455996": 10.90,
    "4644463309": 12.50, "4644457002": 13.50, "4644457314": 13.50
  },
  sales: [
    { name: "Wall art sale", from: "2026-11-26", to: "2026-12-04", pct: 20,
      ids: ["4617698894", "4617698377", "4617707716", "4617708448"] },
    /* owner 06/12: Christmas & New Year Sale, 50% off (was 30%) EVERYTHING on Etsy (all: true = every price above).
       banner = the strip at the top of every page while the sale runs (sale-banner.js). */
    { name: "Christmas & New Year Sale", from: "2026-12-20", to: "2027-01-07", pct: 50, all: true, banner: true, ids: [] }
  ]
};
window.OLW_PRICES.sales.forEach(function (s) { if (s.all) s.ids = Object.keys(window.OLW_PRICES.items); });
