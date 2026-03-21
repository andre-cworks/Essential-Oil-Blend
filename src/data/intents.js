export const INTENTS_MAP = {

  "wealth & luck": [
    "Bergamot", "Ginger", "Orange Organic", "Patchouli", "Frankincense",
    "Lemon", "Cedarwood", "Vetiver", "Nutmeg", "Cinnamon", "Clove",
    "Saffron", "Benzoin", "Bay Laurel", "Cardamom",
  ],
  // Basis: metaphysical fields reference "abundance", "prosperity", "luck", "wealth", "success"

  "sleep & relaxation": [
    "Lavender Organic", "Vetiver", "Cedarwood", "Sandalwood", "Frankincense",
    "Ylang Ylang Organic", "Neroli", "Clary Sage", "Chamomile Roman",
    "Spikenard", "Marjoram", "Mandarin", "Benzoin", "Amyris", "Elemi",
    "Ho Wood", "Violet Leaf", "Dill", "Palo Santo", "Labdanum (Cistus)",
  ],
  // Basis: benefits/psyche reference "sleep", "calming", "deep calm", "relaxation", "sedative"

  "focus & concentration": [
    "Rosemary Organic", "Lemon", "Eucalyptus", "Cedarwood", "Frankincense",
    "Peppermint", "Bergamot", "Juniper Organic", "Basil", "Holy Basil (Tulsi)",
    "Ravintsara Organic", "Niaouli Organic", "Mate Tea", "Tea (Black)",
    "Petitgrain", "Spearmint", "Bay Laurel",
  ],
  // Basis: benefits/psyche reference "focus", "mental clarity", "memory", "alertness", "concentration"

  "immune support": [
    "Tea Tree Organic", "Eucalyptus", "Frankincense", "Lemon", "Ginger",
    "Lavender Organic", "Rosemary Organic", "Juniper Organic", "Ravintsara Organic",
    "Niaouli Organic", "Thyme Organic", "Clove", "Manuka", "Hyssop",
    "Myrrh", "Pine", "Cajeput", "Holy Basil (Tulsi)", "Turmeric", "Black Spruce",
  ],
  // Basis: benefits reference "immune support", "antiviral", "antibacterial", "immune boost"

  "pain relief": [
    "Lavender Organic", "Eucalyptus", "Rosemary Organic", "Ginger",
    "Frankincense", "Clary Sage", "Peppermint", "Juniper Organic",
    "Marjoram", "Chamomile Roman", "Birch", "Pepper (Black)", "Clove",
    "Thyme Organic", "Cajeput", "Cornmint", "Helichrysum",
  ],
  // Basis: benefits reference "pain relief", "analgesic", "muscle pain", "anti-inflammatory"

  "respiratory health": [
    "Eucalyptus", "Peppermint", "Frankincense", "Tea Tree Organic",
    "Cedarwood", "Rosemary Organic", "Ginger", "Lemon", "Ravintsara Organic",
    "Niaouli Organic", "Hyssop", "Pine", "Cajeput", "Fir Needle",
    "Black Spruce", "Thyme Organic", "Elemi", "Spearmint", "Cornmint",
  ],
  // Basis: benefits/system reference "respiratory", "decongestant", "expectorant", "cough"

  "spiritual grounding": [
    "Frankincense", "Sandalwood", "Vetiver", "Cedarwood", "Patchouli",
    "Juniper Organic", "Clary Sage", "Rose", "Myrrh", "Palo Santo",
    "Spikenard", "Labdanum (Cistus)", "Galbanum", "Agarwood (Oud)",
    "Black Spruce", "Fir Needle", "Oakmoss", "Benzoin", "Elemi",
    "Amyris", "Angelica Root",
  ],
  // Basis: metaphysical/psyche reference "spiritual", "grounding", "sacred", "divine connection", "ancient wisdom"

  "mood uplift": [
    "Bergamot", "Orange Organic", "Lemon", "Rose", "Neroli",
    "Ylang Ylang Organic", "Geranium", "Clary Sage", "Grapefruit",
    "Jasmine", "Saffron", "Yuzu", "Osmanthus", "Citron", "Lychee",
    "Champaca", "Cacao", "Lime", "Mandarin", "Davana",
  ],
  // Basis: metaphysical/psyche reference "joy", "uplift", "happiness", "optimism", "antidepressant", "euphoria"

  "purification & protection": [
    "Tea Tree Organic", "Frankincense", "Juniper Organic", "Lavender Organic",
    "Cedarwood", "Lemon", "Eucalyptus", "Rosemary Organic", "Myrrh",
    "Benzoin", "Palo Santo", "Sage", "Hyssop", "Galbanum",
    "Holy Basil (Tulsi)", "Thyme Organic", "Ravintsara Organic",
    "Pine", "Cypress", "Angelica Root",
  ],
  // Basis: metaphysical field references "protection", "purification", "cleansing", "banishment"

  "anxiety & stress": [
    "Lavender Organic", "Bergamot", "Clary Sage", "Neroli", "Rose",
    "Frankincense", "Vetiver", "Ylang Ylang Organic", "Chamomile Roman",
    "Marjoram", "Spikenard", "Benzoin", "Amyris", "Elemi",
    "Labdanum (Cistus)", "Palmarosa", "Ho Wood", "Violet Leaf",
    "Sandalwood", "Patchouli",
  ],
  // Basis: psyche/benefits reference "anxiety", "stress", "deep calm", "comfort", "inner peace", "emotional security"

  "hormone balance": [
    "Clary Sage", "Geranium", "Rose", "Lavender Organic", "Ylang Ylang Organic",
    "Bergamot", "Frankincense", "Neroli", "Fennel", "Sage",
    "Black Spruce", "Davana", "Nutmeg", "Thyme Organic", "Jasmine",
  ],
  // Basis: benefits reference "hormone balance", "hormone support", or system includes "endocrine"

  "detox & lymphatic": [
    "Juniper Organic", "Lemon", "Ginger", "Rosemary Organic", "Geranium",
    "Patchouli", "Cedarwood", "Vetiver", "Carrot Seed", "Grapefruit",
    "Cypress", "Coriander", "Birch", "Pepper (Black)", "Cumin",
    "Fennel", "Bay Laurel", "Angelica Root",
  ],
  // Basis: benefits reference "detoxifying", "lymphatic", "lymphatic support", "liver support"

  "energy & vitality": [
    "Rosemary Organic", "Ginger", "Orange Organic", "Lemon", "Eucalyptus",
    "Peppermint", "Bergamot", "Frankincense", "Lemongrass", "Pine",
    "Ravintsara Organic", "Black Spruce", "Turmeric", "Cajeput",
    "Mate Tea", "Carrot Seed", "Pepper (Black)", "Cinnamon", "Thyme Organic",
  ],
  // Basis: benefits/psyche reference "energizing", "vitality", "invigoration", "energy restoration", "energy boost"

  "skin healing": [
    "Lavender Organic", "Tea Tree Organic", "Frankincense", "Geranium",
    "Rose", "Neroli", "Patchouli", "Sandalwood", "Myrrh", "Jasmine",
    "Palmarosa", "Carrot Seed", "Labdanum (Cistus)", "Elemi", "Amyris",
    "Helichrysum", "Galbanum", "Niaouli Organic", "Champaca", "Davana",
    "Tagetes", "Benzoin", "Ho Wood", "Manuka", "Chamomile Roman",
  ],
  // Basis: benefits explicitly reference "skin healing", "skin regeneration", "wound healing", "anti-aging skin"

  "sexual wellness": [
    "Ylang Ylang Organic", "Rose", "Sandalwood", "Patchouli", "Neroli",
    "Clary Sage", "Vetiver", "Ginger", "Jasmine", "Cardamom",
    "Saffron", "Agarwood (Oud)", "Cacao", "Ambrette", "Champaca",
    "Vanilla", "Cinnamon", "Nutmeg",
  ],
  // Basis: benefits reference "aphrodisiac" or metaphysical/psyche reference "sensuality", "love", "desire", "lust"

};
