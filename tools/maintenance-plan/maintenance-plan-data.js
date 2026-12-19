/* Your Home's Yearly Maintenance Plan: task library, copied verbatim from TOOL-SPEC.md section 3.6 (sha256 76828998). */
window.MP_DATA = {
 "terms": {
  "au": {
   "taps": "taps",
   "tap": "tap",
   "downpipes": "downpipes",
   "downpipe": "downpipe",
   "panel": "switchboard",
   "gfci": "safety switches (RCDs)",
   "autumn": "autumn"
  },
  "us-cold": {
   "taps": "faucets",
   "tap": "faucet",
   "downpipes": "downspouts",
   "downpipe": "downspout",
   "panel": "breaker panel",
   "gfci": "GFCI outlets",
   "autumn": "fall"
  },
  "us-mild": {
   "taps": "faucets",
   "tap": "faucet",
   "downpipes": "downspouts",
   "downpipe": "downspout",
   "panel": "breaker panel",
   "gfci": "GFCI outlets",
   "autumn": "fall"
  },
  "uk-ie": {
   "taps": "taps",
   "tap": "tap",
   "downpipes": "downpipes",
   "downpipe": "downpipe",
   "panel": "consumer unit",
   "gfci": "RCDs",
   "autumn": "autumn"
  }
 },
 "season_labels": {
  "au": {
   "spring": "Spring (September to November)",
   "summer": "Summer (December to February)",
   "autumn": "Autumn (March to May)",
   "winter": "Winter (June to August)"
  },
  "us-cold": {
   "spring": "Spring (March to May)",
   "summer": "Summer (June to August)",
   "autumn": "Fall (September to November)",
   "winter": "Winter (December to February)"
  },
  "us-mild": {
   "spring": "Spring (March to May)",
   "summer": "Summer (June to August)",
   "autumn": "Fall (September to November)",
   "winter": "Winter (December to February)"
  },
  "uk-ie": {
   "spring": "Spring (March to May)",
   "summer": "Summer (June to August)",
   "autumn": "Autumn (September to November)",
   "winter": "Winter (December to February)"
  }
 },
 "labels": {
  "region": {
   "au": "Australia",
   "us-cold": "US / Canada: Cold Winter",
   "us-mild": "US / Canada: Mild / Warm",
   "uk-ie": "UK / Ireland"
  },
  "type": {
   "detached": "Detached House",
   "townhouse": "Townhouse / Duplex",
   "apartment": "Apartment / Unit"
  },
  "age": {
   "newer": "Newer (under 10 years)",
   "mid": "Mid-age (10 to 30 years)",
   "older": "Older (30+ years)"
  },
  "extras": {
   "pool": "Pool / Spa",
   "garden": "Garden / Lawn",
   "fireplace": "Fireplace / Wood Stove"
  }
 },
 "group_order": [
  "feature",
  "extra:pool",
  "extra:garden",
  "extra:fireplace",
  "age",
  "context"
 ],
 "max_tasks_per_season": 8,
 "min_tasks_per_season": 5,
 "tasks": [
  {
   "id": "spring-alarms",
   "season": "spring",
   "group": "core",
   "priority": 0,
   "title": "Test every smoke and carbon monoxide alarm",
   "description": "Press the test button on each alarm; it should sound loudly. Check the date on the back, and replace smoke alarms over 10 years old and carbon monoxide alarms at 5 to 10 years, or as the maker says.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 8"
  },
  {
   "id": "spring-leak-check",
   "season": "spring",
   "group": "core",
   "priority": 0,
   "title": "Look for hidden leaks under sinks and at toilets",
   "description": "Shine a flashlight under every sink, around every toilet and behind the washer, and look for drips, stains or swollen cabinet floors. Put a few drops of food coloring in each toilet tank and wait 10 minutes; color in the bowl means the toilet leaks.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 6, Check 18"
  },
  {
   "id": "spring-cooling-prep",
   "season": "spring",
   "group": "core",
   "priority": 0,
   "title": "Get your cooling ready for warm weather",
   "description": "Before the heat builds, slide out the filter at your furnace, air handler or return grille and fit a new one if it looks gray and clogged. If you have an outdoor cooling unit, pull leaves and grass away from it, and book its annual pre-season check-up before contractors get busy.",
   "time_estimate": "30 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 3, Check 4"
  },
  {
   "id": "spring-moisture-check",
   "season": "spring",
   "group": "core",
   "priority": 0,
   "title": "Look for damp and small mold patches after winter",
   "description": "Shine a flashlight under sinks, around toilets and behind the washer for damp, stains or dark spots, and sniff for a musty smell. Dry any wet area within 24 to 48 hours and fix the water source, or the mold will likely return.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 14"
  },
  {
   "id": "spring-dryer",
   "season": "spring",
   "group": "core",
   "priority": 0,
   "title": "Check the dryer lint filter and vent",
   "description": "Peel the fluff off the lint filter before or after every load. Run the dryer, then go outside and look at the vent flap on the outside vent; it should open, and you should feel warm air.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 13"
  },
  {
   "id": "spring-shutoffs",
   "season": "spring",
   "group": "core",
   "priority": 0,
   "title": "Find your shutoffs and write down where they are",
   "description": "Find the main water shutoff, the gas shutoff if you have gas, and the main switch on your {panel}, and write each location down. For gas and the electrical panel, look and write only, and do not remove the panel cover.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HEB Start Here; HY Start Here"
  },
  {
   "id": "spring-bushfire-prep",
   "season": "spring",
   "group": "feature",
   "priority": 10,
   "title": "Get ready for the bushfire season",
   "description": "Clear gutters of leaves, twigs and rubbish, move wood piles away from your home, and cut back tree branches that overhang it. Pack an emergency kit before the season starts, with what you may need for up to four days afterwards.",
   "time_estimate": "2 hours",
   "applies_to": {
    "region": [
     "au"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "Bushfire post sections 3, 4"
  },
  {
   "id": "spring-storm-prep",
   "season": "spring",
   "group": "feature",
   "priority": 20,
   "title": "Get the house ready before storm season",
   "description": "From the ground, look over the roof for loose tiles, metal sheets and screws, and clear leaves and debris from gutters, {downpipes} and drains. Trim branches that could fall on your home, and secure outdoor furniture and trampolines.",
   "time_estimate": "1 to 2 hours",
   "applies_to": {
    "region": [
     "au"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "Storm post sections 1, 2; HY Check 15"
  },
  {
   "id": "spring-outdoor-taps-on",
   "season": "spring",
   "group": "feature",
   "priority": 10,
   "title": "Turn outdoor {taps} back on after the freeze",
   "description": "Turn on the indoor valve that feeds each outdoor {tap}, then open the {tap} outside and let it run a few minutes. Shine a flashlight on the wall inside, behind the {tap}; it should be dry.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "us-cold"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 5"
  },
  {
   "id": "spring-gutters",
   "season": "spring",
   "group": "feature",
   "priority": 10,
   "title": "Clear gutters and check {downpipes}",
   "description": "Scoop leaves and debris out of the gutters on a single-story home, then run a hose into the top of each {downpipe}; water should gush out the bottom. Check each {downpipe} empties onto a splash block or an extension, not beside the wall.",
   "time_estimate": "1 hour",
   "applies_to": {
    "region": [
     "us-cold",
     "us-mild"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 2"
  },
  {
   "id": "spring-roof-ground",
   "season": "spring",
   "group": "feature",
   "priority": 20,
   "title": "Look over the roof and flashing from the ground",
   "description": "Walk all the way around the house and look for missing, cracked or curling shingles or tiles, and for flashing that has lifted around chimneys, vents and skylights. On a dry day, look in the attic with a flashlight for stains, damp patches or daylight, and call a licensed roofer for anything you spot.",
   "time_estimate": "30 min",
   "applies_to": {
    "region": [
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 1"
  },
  {
   "id": "spring-heatwave-apartment",
   "season": "spring",
   "group": "context",
   "priority": 30,
   "title": "Prepare for heatwaves before summer",
   "description": "Check that air conditioners, fans, refrigerators and freezers work well, and protect windows from the sun with blinds or curtains. Keep cool packs in the fridge or freezer in case of a power outage.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au"
    ],
    "home_type": [
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "Bushfire post section 7"
  },
  {
   "id": "spring-storm-apartment",
   "season": "spring",
   "group": "context",
   "priority": 35,
   "title": "Check windows, doors and your emergency kit before storm season",
   "description": "Check that windows and doors seal properly, and report broken windows or seals to your landlord or building manager. Check your emergency kit for used items and expiry dates.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au"
    ],
    "home_type": [
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "Storm post sections 1, 3"
  },
  {
   "id": "spring-grading",
   "season": "spring",
   "group": "context",
   "priority": 40,
   "title": "Check drainage around the walls after rain",
   "description": "After heavy rain, walk around the house and look for puddles against the wall or soil sloping toward it. The ground should slope away from the wall, at least 6 inches (152 mm) of fall over the first 10 feet (3 m).",
   "time_estimate": "45 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 10"
  },
  {
   "id": "spring-sump",
   "season": "spring",
   "group": "context",
   "priority": 45,
   "title": "Test the sump pump",
   "description": "Slowly pour a bucket of water into the sump pit; the float should lift and the pump should start and lower the water. Never reach into the pit, and check the discharge pipe outside empties at least 20 feet (about 6 m) from the house.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 11"
  },
  {
   "id": "spring-older-sealant",
   "season": "spring",
   "group": "age",
   "priority": 50,
   "title": "Check outside caulk, sealant and paint",
   "description": "Look at the caulk around windows and trim; cracked or peeling caulk needs replacing, and exterior paint typically lasts 7 to 10 years. Do not sand or scrape old paint, and see the older home note below before any sanding or drilling.",
   "time_estimate": "30 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 12, Appendix"
  },
  {
   "id": "spring-older-caulk",
   "season": "spring",
   "group": "age",
   "priority": 50,
   "title": "Check caulk around windows, doors and wet areas",
   "description": "Look at the caulk around window and door trim and around the bath or shower, and plan to replace any that is cracked, peeling or moldy. Do not sand or scrape old paint, and see the older home note below before any sanding or drilling.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "apartment"
    ],
    "home_age": [
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 12; Fix-It 6.6"
  },
  {
   "id": "spring-pool-open",
   "season": "spring",
   "group": "extra:pool",
   "priority": 60,
   "title": "Open the pool for the swimming season",
   "description": "Remove and clean the pool cover, clear leaves and debris, and check the pump, filter, chlorinator and heater for leaks or damage. Test the water and bring every reading back into range before anyone swims, then check the pool fence, gate and latches.",
   "time_estimate": "2 hours",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "pool"
    ]
   },
   "basis": "Pool log page 6, Checklist A"
  },
  {
   "id": "spring-garden-soil",
   "season": "spring",
   "group": "extra:garden",
   "priority": 60,
   "title": "Test and improve the soil before planting",
   "description": "Have the soil tested before planting, and work a 2 to 3 inch (5 to 8 centimeter) layer of compost into the soil at least a month before planting. Check your local frost dates to set your planting calendar.",
   "time_estimate": "45 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "garden"
    ]
   },
   "basis": "Garden post sections 4, 7"
  },
  {
   "id": "spring-fireplace-damper",
   "season": "spring",
   "group": "extra:fireplace",
   "priority": 60,
   "title": "Check the fireplace after the heating season",
   "description": "Make sure the damper (the flap inside the chimney) is closed once the fire is out and cold, because open dampers count as an air leak. Put cooled ashes in a metal container kept a safe distance from the house.",
   "time_estimate": "10 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "fireplace"
    ]
   },
   "basis": "HY Check 39"
  },
  {
   "id": "summer-alarms-safety",
   "season": "summer",
   "group": "core",
   "priority": 0,
   "title": "Test alarms and {gfci}",
   "description": "Press the test button on each smoke and carbon monoxide alarm; each should sound loudly. Test each {gfci} too, and call a licensed electrician if one won't trip on TEST or won't reset.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 19"
  },
  {
   "id": "summer-hoses-sinks",
   "season": "summer",
   "group": "core",
   "priority": 0,
   "title": "Check washer hoses and the plumbing under sinks",
   "description": "Look at both washing machine hoses for cracks, kinks or bulges near the ends, and shine a flashlight under every sink and behind every toilet; everything should be dry. Washer hoses are best replaced every 5 years, so write the date on any new hose.",
   "time_estimate": "30 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 18"
  },
  {
   "id": "summer-cooling-midseason",
   "season": "summer",
   "group": "core",
   "priority": 0,
   "title": "Check the cooling filter and condensate drain",
   "description": "Slide out the filter and fit a new one if it looks gray and clogged. With the cooling running, look at the end of the condensate drain line, the small pipe that carries away water made by the cooling unit; water should drip out.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 16"
  },
  {
   "id": "summer-fans",
   "season": "summer",
   "group": "core",
   "priority": 0,
   "title": "Test bathroom and kitchen exhaust fans",
   "description": "Turn on each exhaust fan and hold a tissue under the grille; it should pull toward the fan. Vacuum dust off the grille, and if mirrors stay fogged long after showers, run the fan longer.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 22"
  },
  {
   "id": "summer-fridge",
   "season": "summer",
   "group": "core",
   "priority": 0,
   "title": "Check fridge and freezer temperatures",
   "description": "Leave an appliance thermometer in the fridge overnight; it should read 35 to 38°F (about 2 to 3°C). In a separate freezer it should read 0°F (-18°C).",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 21"
  },
  {
   "id": "summer-storm-after",
   "season": "summer",
   "group": "feature",
   "priority": 10,
   "title": "Check the roof and gutters through storm season",
   "description": "From the ground, look over the roof before storm season and again after any big storm for lifted shingles, dented flashing or debris. In a normal downpour, watch the gutters; if water spills over clean gutters, they may be too small for the roof.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 15; Storm post section 1"
  },
  {
   "id": "summer-deck",
   "season": "summer",
   "group": "feature",
   "priority": 10,
   "title": "Check the deck, steps and railings",
   "description": "Push hard on every railing and post, and walk every board looking for loose boards, raised nails or screws, and split wood. Press a screwdriver tip into the wood where the deck meets the house; if it sinks in easily, the wood may be rotting, which is a job for a licensed builder.",
   "time_estimate": "30 min",
   "applies_to": {
    "region": [
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 20"
  },
  {
   "id": "summer-bushfire-season",
   "season": "summer",
   "group": "context",
   "priority": 30,
   "title": "Keep the yard ready through the bushfire season",
   "description": "Keep grass between 5 cm and 10 cm high and clear the gutters regularly. Keep hoses long enough to reach all around the home, and check the fire danger rating each day.",
   "time_estimate": "30 min",
   "applies_to": {
    "region": [
     "au"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "garden"
    ]
   },
   "basis": "Bushfire post sections 1, 3"
  },
  {
   "id": "summer-heatwave",
   "season": "summer",
   "group": "context",
   "priority": 35,
   "title": "Get ready for heatwaves",
   "description": "Check that air conditioners, fans, refrigerators and freezers work well, and store cool packs in the fridge or freezer. If the power fails, note the time and keep the refrigerator and freezer doors closed as much as possible.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "Bushfire post section 7"
  },
  {
   "id": "summer-thermostat",
   "season": "summer",
   "group": "context",
   "priority": 40,
   "title": "Set the thermostat schedule",
   "description": "Set the thermostat back 7 to 10°F (about 4 to 6°C) for 8 hours a day, for example while you're out. If the house isn't cooling well, check the filter first, then check the thermostat is set to cool.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "us-cold",
     "us-mild"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 17"
  },
  {
   "id": "summer-generator",
   "season": "summer",
   "group": "context",
   "priority": 45,
   "title": "Plan safe generator use before storm season",
   "description": "If you own a portable generator, pick its spot: outdoors, well ventilated, away from windows, doors and vents, and never in a garage, even with the door open. Never connect a generator to your home's wiring unless a licensed electrician has installed a changeover switch.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "us-cold",
     "us-mild",
     "au"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 19; Storm post section 6"
  },
  {
   "id": "summer-valves-wear",
   "season": "summer",
   "group": "context",
   "priority": 38,
   "title": "Look over shutoff valves and supply hoses for wear",
   "description": "Look at the small shutoff valves under sinks, behind toilets and at the washer, and at the supply hoses that feed {taps} and toilets, for drips, rust, bulges or cracks. Note any valve that sticks or drips at the handle, and have a stuck or leaking valve replaced by a licensed plumber.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 18, Check 30"
  },
  {
   "id": "summer-pool-test",
   "season": "summer",
   "group": "extra:pool",
   "priority": 60,
   "title": "Keep up the pool testing routine",
   "description": "Test free chlorine and pH at least once a day, and on hot days before the first swim and at least once more during the day. Test total alkalinity and calcium hardness at least once a week, and after heavy rain or topping up.",
   "time_estimate": "10 min a day",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "pool"
    ]
   },
   "basis": "Pool log page 3, Table 2"
  },
  {
   "id": "summer-pool-barrier",
   "season": "summer",
   "group": "extra:pool",
   "priority": 61,
   "title": "Check the pool fence, gate and latches",
   "description": "Check that the gate closes and latches by itself from any open position, and keep furniture, pot plants, toys and ladders away from the fence. Check the pool barrier often, fix any fault straight away, and follow your local pool safety rules.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "pool"
    ]
   },
   "basis": "Pool log pages 3, 9"
  },
  {
   "id": "summer-garden-water",
   "season": "summer",
   "group": "extra:garden",
   "priority": 60,
   "title": "Water deeply and check the mulch",
   "description": "Water when the top 2 to 4 inches (5 to 10 centimeters) of soil is dry to the touch, in the morning when possible. Keep 1 to 2 inches (2.5 to 5 centimeters) of mulch on the soil, which reduces the need for watering by around 50 percent and can help control weeds.",
   "time_estimate": "20 min a week",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "garden"
    ]
   },
   "basis": "Garden post section 8"
  },
  {
   "id": "summer-fireplace-clear",
   "season": "summer",
   "group": "extra:fireplace",
   "priority": 60,
   "title": "Keep firewood and stored items away from the fireplace",
   "description": "Move anything that can burn at least 3 feet (1 m) from the fireplace or wood stove, even while it is not in use. Store firewood away from the house.",
   "time_estimate": "10 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "fireplace"
    ]
   },
   "basis": "HY Check 26; Bushfire post section 3"
  },
  {
   "id": "autumn-batteries",
   "season": "autumn",
   "group": "core",
   "priority": 0,
   "title": "Change smoke alarm batteries and check carbon monoxide alarms",
   "description": "Fit new batteries in each smoke alarm with replaceable batteries at least once a year, then press the test button. Check for a carbon monoxide alarm outside each sleeping area and on every level.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 31"
  },
  {
   "id": "autumn-shutoff-test",
   "season": "autumn",
   "group": "core",
   "priority": 0,
   "title": "Test your water shutoff valves",
   "description": "Turn the main shutoff valve off until it stops, open a {tap} to check the flow stops, then turn the valve back on fully. Repeat with each small shutoff under sinks, behind toilets and at the washer, and never force a valve.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 30"
  },
  {
   "id": "autumn-dryer-vent",
   "season": "autumn",
   "group": "core",
   "priority": 0,
   "title": "Clean the dryer vent from end to end",
   "description": "For an electric dryer, unplug it, pull the duct off the back and push a vent brush through to the outside flap, then vacuum up the loose lint. Leave a gas dryer's vent to a qualified professional.",
   "time_estimate": "45 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 34"
  },
  {
   "id": "autumn-drafts",
   "season": "autumn",
   "group": "core",
   "priority": 0,
   "title": "Find and seal drafts around doors and windows",
   "description": "On a windy day, hold a lit incense stick near windows, doors, outlets and ceiling fixtures; smoke blowing sideways means a leak. Seal gaps around frames with caulk, and fit weatherstripping where doors and windows leak.",
   "time_estimate": "1 to 2 hours",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 32"
  },
  {
   "id": "autumn-winterize-taps",
   "season": "autumn",
   "group": "feature",
   "priority": 10,
   "title": "Shut off and drain outdoor {taps} before the first freeze",
   "description": "Unscrew the garden hoses and drain them, then turn off the indoor valve that feeds each outdoor {tap}. Open the {tap} outside to drain it and leave it open all winter, so any water left can expand without breaking the pipe.",
   "time_estimate": "30 min",
   "applies_to": {
    "region": [
     "us-cold"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 28"
  },
  {
   "id": "autumn-pipe-sleeves",
   "season": "autumn",
   "group": "feature",
   "priority": 20,
   "title": "Insulate pipes in cold spaces",
   "description": "Find water pipes in the garage, attic, crawl space and under sinks, and press foam sleeves over cold, bare pipes, hot and cold alike. At the water heater, cover the first 6 feet (1.8 m) of the hot and cold pipes.",
   "time_estimate": "1 hour",
   "applies_to": {
    "region": [
     "us-cold"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 29"
  },
  {
   "id": "autumn-gutters-leaf",
   "season": "autumn",
   "group": "feature",
   "priority": 10,
   "title": "Clear gutters after the leaves fall",
   "description": "Wait until most leaves have fallen, then scoop leaves out of the gutters on a single-story home and run a hose into each {downpipe}. Push gently on the brackets holding the gutter up; they should feel tight.",
   "time_estimate": "1 to 2 hours",
   "applies_to": {
    "region": [
     "au",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 23"
  },
  {
   "id": "autumn-heating-prep",
   "season": "autumn",
   "group": "context",
   "priority": 30,
   "title": "Get ready for the heating season",
   "description": "Fit a fresh filter with its arrow pointing into the duct, and check that furniture or rugs don't cover any vent or return grille. Book the heating check-up before the cold arrives, and never adjust gas parts yourself.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 25, Check 26"
  },
  {
   "id": "autumn-cracks",
   "season": "autumn",
   "group": "context",
   "priority": 35,
   "title": "Mark and watch cracks in walls or the foundation",
   "description": "Photograph each crack with a coin or tape measure beside it, and pencil a short line at each end with the date beside it. If a crack grows past your marks, or is 5 mm (3/16 in) wide or more, call a structural engineer or licensed builder and don't fill it first.",
   "time_estimate": "30 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 33; Fix-It 2.1"
  },
  {
   "id": "autumn-apartment-moisture",
   "season": "autumn",
   "group": "context",
   "priority": 30,
   "title": "Look for damp before the colder months",
   "description": "Shine a flashlight under sinks, around toilets and behind the washer for damp, stains or dark spots, and keep indoor humidity below 60 percent, ideally 30 to 50 percent. If you rent, report plumbing leaks and moisture problems to the owner or manager straight away.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 14; HY section 1"
  },
  {
   "id": "autumn-older-sealant",
   "season": "autumn",
   "group": "age",
   "priority": 50,
   "title": "Check seals and caulk before winter",
   "description": "Look at the caulk around windows and doors and the weatherstripping on moving doors and windows, and replace any that is cracked, loose or peeling. Do not sand or scrape old paint, and see the older home note below before any sanding or drilling.",
   "time_estimate": "30 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 12, Check 32"
  },
  {
   "id": "autumn-pool-close",
   "season": "autumn",
   "group": "extra:pool",
   "priority": 60,
   "title": "Close or rest the pool for the off season",
   "description": "Test the water and bring every reading back into range, clean or backwash the filter, then brush and vacuum the pool. Fit a secure pool cover or blanket, and store chemicals in a cool, dry, ventilated place, away from children.",
   "time_estimate": "2 hours",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "pool"
    ]
   },
   "basis": "Pool log page 6, Checklist B"
  },
  {
   "id": "autumn-garden-mulch",
   "season": "autumn",
   "group": "extra:garden",
   "priority": 60,
   "title": "Mulch beds and plan cool-season planting",
   "description": "Add 1 to 2 inches (2.5 to 5 centimeters) of compost or leaf mold as mulch, which reduces watering needs and can help control weeds. Cool-season crops such as carrots, broccoli, turnips and radishes grow best in early spring or {autumn}.",
   "time_estimate": "45 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "garden"
    ]
   },
   "basis": "Garden post sections 7, 8"
  },
  {
   "id": "autumn-fireplace-inspect",
   "season": "autumn",
   "group": "extra:fireplace",
   "priority": 60,
   "title": "Book the yearly chimney and fireplace inspection",
   "description": "If you have a chimney for a fireplace or wood stove, book an inspection before the heating season; chimneys, fireplaces and vents should be inspected at least once a year. Store firewood away from the house.",
   "time_estimate": "15 min to book",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "fireplace"
    ]
   },
   "basis": "HY Check 24; Bushfire post section 3"
  },
  {
   "id": "winter-fire-drill",
   "season": "winter",
   "group": "core",
   "priority": 0,
   "title": "Test alarms and run a home fire drill",
   "description": "Test the smoke and carbon monoxide alarms, then agree on an outside meeting place that everyone can name. Press a test button so everyone learns the sound and heads for the meeting place.",
   "time_estimate": "20 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 43"
  },
  {
   "id": "winter-condensation",
   "season": "winter",
   "group": "core",
   "priority": 0,
   "title": "Watch for condensation on windows",
   "description": "Each morning in cold spells, look for water droplets on the inside of windows and wipe them dry. Aim for indoor humidity below 60 percent, ideally 30 to 50 percent, and if droplets keep forming, run fans longer.",
   "time_estimate": "5 min a day",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 47"
  },
  {
   "id": "winter-water-heater",
   "season": "winter",
   "group": "core",
   "priority": 0,
   "title": "Look over the water heater",
   "description": "Shine a flashlight around the base; it should be dry, with no rust or drips, and move stored items away so there is clear space all around. Once it is over 5 years old, look more often, because leak risk rises sharply from that age.",
   "time_estimate": "10 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 42"
  },
  {
   "id": "winter-under-sink",
   "season": "winter",
   "group": "core",
   "priority": 0,
   "title": "Look under sinks and behind the washer for leaks",
   "description": "Shine a flashlight under every sink, behind every toilet and at the washing machine hoses. Everything should be dry, with no stains or swollen cabinet floors.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 18"
  },
  {
   "id": "winter-ceiling-after-rain",
   "season": "winter",
   "group": "feature",
   "priority": 10,
   "title": "After heavy rain, check ceilings and drainage",
   "description": "After heavy rain, check ceilings under the roof edge and around chimneys for new stains, which are often the first sign of a leak. Walk around in heavy rain and check that water flows away from the house, not toward it.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "au"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 36, Check 45"
  },
  {
   "id": "winter-vents-snow",
   "season": "winter",
   "group": "feature",
   "priority": 10,
   "title": "Keep exhaust vents clear after snow",
   "description": "During and after a snowstorm, check that snow does not cover the vents for the dryer, furnace, stove and fireplace, and brush it away. Check the dryer's outdoor flap swings freely, and if a carbon monoxide alarm sounds, get outside first.",
   "time_estimate": "10 min after each storm",
   "applies_to": {
    "region": [
     "us-cold"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 37"
  },
  {
   "id": "winter-roof-snow",
   "season": "winter",
   "group": "feature",
   "priority": 20,
   "title": "After snow or ice, look over the roof from the ground",
   "description": "After heavy snow or ice, look at the roof from the ground for sagging gutters, ice building along the roof edge, or icicles forming in one spot. Never climb onto an icy or wet roof; snow or ice removal on the roof is pro work.",
   "time_estimate": "10 min",
   "applies_to": {
    "region": [
     "us-cold"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 36"
  },
  {
   "id": "winter-wet-drainage",
   "season": "winter",
   "group": "feature",
   "priority": 10,
   "title": "Check drainage in heavy rain",
   "description": "In wet winters, walk around the house in heavy rain and check that water flows away from the house, not toward it. Clear leaves and debris from {downpipe} outlets and drains so water runs away freely.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 45"
  },
  {
   "id": "winter-cold-snap",
   "season": "winter",
   "group": "feature",
   "priority": 15,
   "title": "Protect pipes before a hard freeze",
   "description": "Before a hard freeze, open cabinet doors under kitchen and bathroom sinks so warm air reaches the pipes, and let cold water drip from {taps} on exposed pipes. Keep the thermostat the same day and night, and if you'll be away, leave the heat at no lower than 55°F (13°C).",
   "time_estimate": "10 min",
   "applies_to": {
    "region": [
     "us-cold"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 40"
  },
  {
   "id": "winter-damp-ventilation",
   "season": "winter",
   "group": "context",
   "priority": 30,
   "title": "Keep damp air moving out in winter",
   "description": "Run bathroom and kitchen exhaust fans during and after showers and cooking, and hold a tissue under each grille to check it pulls. Keep indoor humidity below 60 percent, and if mold covers more than about 10 square feet (about 1 square meter), call a licensed pro.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "uk-ie",
     "au"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 22, Check 47"
  },
  {
   "id": "winter-records",
   "season": "winter",
   "group": "context",
   "priority": 35,
   "title": "Close out the year with your home records",
   "description": "Gather the year's receipts, warranties and service reports, and record each job with its date. Note the age of the water heater, heating and cooling system and roof, so anything near the end of its typical life goes on your plan list.",
   "time_estimate": "1 hour",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 48"
  },
  {
   "id": "winter-sump",
   "season": "winter",
   "group": "context",
   "priority": 45,
   "title": "Retest the sump pump before the wettest weeks",
   "description": "Pour a bucket of water into the sump pit; the pump should start and empty it. Check any backup battery as the manual says, and look outside to see the discharge pipe end is open, not blocked or buried.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 46"
  },
  {
   "id": "winter-older-panel",
   "season": "winter",
   "group": "age",
   "priority": 50,
   "title": "Check your electrical panel labels, look only",
   "description": "Find your {panel} and main switch, and copy any breaker or fuse labels you find without removing the cover. Call a licensed electrician to label blank circuits, or straight away if any breaker is warm, buzzing, scorched or keeps tripping; in an older home, consider asking a licensed electrician about a wiring check.",
   "time_estimate": "15 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "older"
    ],
    "extras": []
   },
   "basis": "HY Check 44"
  },
  {
   "id": "winter-pool-rest",
   "season": "winter",
   "group": "extra:pool",
   "priority": 60,
   "title": "Look after the pool while it rests",
   "description": "If the pool rests over winter, run the pump about 1 hour a week and add a small amount of chlorine. Keep the pool cover secure, store chemicals safely, and check the pool fence, gate and latches.",
   "time_estimate": "15 min a week",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "pool"
    ]
   },
   "basis": "Pool log page 6, Checklist B"
  },
  {
   "id": "winter-garden-plan",
   "season": "winter",
   "group": "extra:garden",
   "priority": 60,
   "title": "Plan next season's garden",
   "description": "Look back over your garden journal of varieties grown, planting dates, pest problems and harvests, and draw next season's garden map with spacing and paths. Check your local frost dates before you set planting dates.",
   "time_estimate": "45 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "garden"
    ]
   },
   "basis": "Garden post sections 6, 7, 9"
  },
  {
   "id": "winter-fireplace-safety",
   "season": "winter",
   "group": "extra:fireplace",
   "priority": 60,
   "title": "Keep a safe zone around fires and heaters",
   "description": "Move anything that can burn at least 3 feet (1 m) from the fireplace, wood stove or space heaters, and stand a sturdy screen in front of the fireplace. Put cooled ashes in a metal container kept a safe distance from the house.",
   "time_estimate": "10 min",
   "applies_to": {
    "region": [
     "au",
     "us-cold",
     "us-mild",
     "uk-ie"
    ],
    "home_type": [
     "detached",
     "townhouse",
     "apartment"
    ],
    "home_age": [
     "newer",
     "mid",
     "older"
    ],
    "extras": [
     "fireplace"
    ]
   },
   "basis": "HY Check 39"
  }
 ]
};
