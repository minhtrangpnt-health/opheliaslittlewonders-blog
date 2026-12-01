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
    "4617698894": 28.50, "4617698377": 9.90, "4617707716": 9.90, "4617708448": 28.50
  },
  sales: [
    { name: "Wall art sale", from: "2026-11-26", to: "2026-12-04", pct: 20,
      ids: ["4617698894", "4617698377", "4617707716", "4617708448"] }
  ]
};
