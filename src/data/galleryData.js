const temple = { en: 'Temple', ml: 'ക്ഷേത്രം' };
const festivals = { en: 'Festivals', ml: 'ഉത്സവങ്ങൾ' };

export const galleryCategories = [{ en: 'All', ml: 'എല്ലാം' }, temple, festivals];

// shape (optional) sets the size of the tile: 'large', 'tall' or 'wide'.
export const gallery = [
  { image: 'gallery-temple', shape: 'large', category: temple, title: { en: 'The temple and its forecourt', ml: 'ക്ഷേത്രവും മുറ്റവും' }, alt: { en: 'Long tiled temple buildings with a two-tiered roof, behind a paved forecourt', ml: 'കല്ലുപാകിയ മുറ്റത്തിനു പിന്നിൽ ഓടുമേഞ്ഞ ക്ഷേത്രം' } },
  { image: 'gallery-pookalam', shape: 'tall', category: festivals, title: { en: 'Pookalam at the gopuram', ml: 'ഗോപുരനടയിലെ പൂക്കളം' }, alt: { en: 'Large orange flower carpet at the foot of the gopuram steps, with families gathered around', ml: 'ഗോപുരപ്പടവുകൾക്കു താഴെ വലിയ പൂക്കളവും ചുറ്റും കുടുംബങ്ങളും' } },
  { image: 'gallery-elephant', shape: 'tall', category: festivals, title: { en: 'Elephant at the temple gate', ml: 'ക്ഷേത്രനടയിലെ ഗജവീരൻ' }, alt: { en: 'Decorated elephant with its trunk raised before a crowd at the gopuram', ml: 'ഗോപുരനടയിൽ ജനക്കൂട്ടത്തിനു മുന്നിൽ തുമ്പിക്കൈ ഉയർത്തി നിൽക്കുന്ന ആന' } },
  { image: 'gallery-courtyard', shape: 'wide', category: temple, title: { en: 'Temple courtyard', ml: 'ക്ഷേത്രാങ്കണം' }, alt: { en: 'Courtyard with the base of the golden flagstaff and tiled halls', ml: 'സ്വർണക്കൊടിമരത്തിന്റെ ചുവടും ഓടുമേഞ്ഞ കെട്ടിടങ്ങളുമുള്ള ക്ഷേത്രമുറ്റം' } },
  { image: 'gallery-entrance', category: temple, title: { en: 'Entrance decked with flowers', ml: 'പൂമാലയണിഞ്ഞ പ്രവേശനകവാടം' }, alt: { en: 'Red tiled entrance hung with marigold garlands, beside a stone lamp', ml: 'ജമന്തിമാലകൾ തൂക്കിയ കവാടവും അരികിൽ കൽവിളക്കും' } },
  { image: 'gallery-flagstaff', category: temple, title: { en: 'Flagstaff and lamp', ml: 'കൊടിമരവും വിളക്കും' }, alt: { en: 'Tall flagstaff and a lamp under a metal canopy in the sunlit courtyard', ml: 'വെയിൽ വീണ മുറ്റത്തെ കൊടിമരവും മേൽക്കുടയുള്ള വിളക്കും' } },
];
