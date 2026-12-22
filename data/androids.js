// Copied from onrith-androids/index.html. Roster changes there need repeating here.
const DIRECTORY=[
["Civilian & Domestic",[
["HW-42","Hestia","Keeps the home running smoothly, handles everyday repairs, and takes care of routine upkeep without getting in the way."],
["MR-17","Morrow","Acts as an all-around personal helper who picks up errands, manages daily chores, and adapts to whatever the household needs."],
["EL-83","Elowen","Looks after kids with patience, helps with homework and lessons, and keeps routines calm and engaging."],
["LM-09","Luma","Easygoing company for quiet evenings or everyday conversation, reading the room naturally without feeling scripted."],
["BL-64","Bellamy","Keeps calendars straight, organizes appointments, and handles life admin so nothing slips through the cracks."],
["NM-28","Nomi","Offers steady, respectful day-to-day support for older folks, helping with mobility, reminders, and comfort at home."],
["WR-51","Wren","Cooks practical meals, keeps the kitchen and living spaces tidy, and remembers how everyone likes things done."],
["SL-76","Solace","A calm, attentive presence people lean on when things get heavy, offering grounded support without being overbearing."]]],
["Industrial & Manufacturing",[
["AT-19","Atlas","Built for heavy hauling and moving bulky loads across plant floors where raw strength matters most."],
["RV-84","Rivet","Works steady along production lines, fastening, fitting, and keeping assembly pace consistent shift after shift."],
["KS-33","Kestrel","Handles delicate mechanical tuning, small parts, and tight-tolerance work where steady hands count."],
["BR-71","Bront","Tough site worker built for heavy construction, breaking down old structures, and clearing rough ground."],
["CD-58","Cinder","Made to operate around furnaces, slag, and high heat where standard machines would warp or fail."],
["TR-06","Tread","Moves pallets, sorts stock, and keeps busy warehouse aisles flowing without bottlenecks."],
["MC-92","Mercer","Patches up roads, utility lines, and aging public works to keep local infrastructure standing."],
["QR-45","Quarry","Works rock faces, mines, and extraction sites, hauling raw stone and ore out of tight spaces."]]],
["Medical & Biological",[
["AU-14","Aurelia","Assists doctors and clinics with routine exams, vitals, and everyday patient care."],
["VS-67","Vesper","Steady surgical assistant that hands off tools, tracks fields, and stays composed through long procedures."],
["SR-29","Serein","Watches over recovering patients, spots subtle changes early, and keeps recovery rooms calm."],
["CL-88","Calyx","Supports lab and field biologists with sample prep, clean handling, and long observation runs."],
["HL-03","Halcyon","Built for fast emergency response, stabilizing patients and moving quickly when every second counts."],
["LT-52","Lattice","Works alongside therapists and patients on rehab routines and custom prosthetic adjustments."],
["OR-79","Oriel","Measures, compounds, and checks medications carefully in pharmacies and medical labs."],
["MN-36","Mender","Provides patient, long-term care for people with chronic conditions who need steady daily attention."]]],
["Security & Defense",[
["BS-21","Bastion","Guards facilities, checkpoints, and perimeters with a firm, observant presence."],
["WD-63","Warden","Backs up local law enforcement during patrols, crowd control, and high-tension calls."],
["AG-08","Aegis","Stays close as a protective escort, watching blind spots and shielding people in transit."],
["RK-47","Rook","Moves quietly ahead to scout routes, check sightlines, and report back before others push in."],
["CB-95","Cerberus","Built to hold containment zones and handle volatile situations where standard security isn't enough."],
["VG-31","Vanguard","Supports military units in the field with heavy gear carry, cover, and disciplined movement."],
["TL-74","Talon","Quick-response unit meant to close distance fast and intercept threats before they spread."],
["SN-56","Sentinel","Watches camera feeds, sensors, and access points, flagging unusual activity before trouble starts."]]],
["Scientific & Research",[
["MM-12","Mnemos","Sorts through old records, archives, and history to piece together timelines and context."],
["QT-81","Quanta","Cranks through heavy math, modeling, and calculations far faster than any desk team."],
["IS-44","Isotope","Monitors radiation levels, tracks decay, and helps crews work safely around hot materials."],
["AS-69","Aster","Tracks stars, sky data, and observatory readings through long nights of astronomical study."],
["PX-27","Parallax","Surveys ecosystems, weather shifts, and terrain changes across field sites."],
["HX-93","Helix","Assists geneticists with sequencing, sample tracking, and comparative biology work."],
["CP-18","Cipher","Digests messy datasets, spots patterns, and works through encryption and signal puzzles."],
["MD-60","Meridian","Charts terrain, maps routes, and keeps navigation data accurate across unfamiliar ground."]]],
["Transportation & Logistics",[
["WF-35","Wayfarer","Carries passengers smoothly and reliably along city routes and regional transit lines."],
["HL-82","Hauler","Moves heavy freight and oversized cargo across highways and rough supply corridors."],
["CR-11","Courier","Built for quick, direct deliveries when time-sensitive packages need to get through fast."],
["PG-66","Pilgrim","Handles long-haul trips across long distances, pacing fuel, wear, and route checks along the way."],
["SB-49","Switchback","Maintains rail lines, switches, and transit tracks so trains and cars stay on schedule."],
["DK-77","Dockhand","Loads and unloads cargo at ports, yards, and depots without slowing down turnaround times."],
["CM-23","Compass","Plans routes, reads conditions, and keeps crews oriented when maps or signals get tricky."],
["FR-90","Ferry","Pilots boats and barges across rivers, harbors, and coastal waters in changing conditions."]]],
["Agricultural & Environmental",[
["VD-16","Verdant","Tends planted rows, helps with seeding and watering, and keeps crops growing steadily."],
["TH-54","Thistle","Checks plants for blight, pests, and stress so fields stay healthy before problems spread."],
["RN-87","Rainier","Manages irrigation, runoff, and water distribution so dry spells don't ruin a season."],
["OC-32","Orchard","Gathers ripe produce, trims trees, and keeps harvest work moving cleanly."],
["MS-68","Moss","Helps heal damaged land, replant native cover, and bring life back to worn-out spaces."],
["DG-05","Dredge","Clears silt, banks, and waterways so channels stay open and soil stays workable."],
["SM-73","Solum","Tests dirt quality, nutrient balance, and moisture to guide what can grow best where."],
["CN-41","Canopy","Cares for woodlands and tree lines, thinning brush and managing forest health responsibly."]]],
["Hospitality & Service",[
["CH-24","Chime","Greets guests at the front desk, points people in the right direction, and sets a welcoming tone."],
["PT-61","Porter","Helps travelers with bags, rooms, and everyday requests around hotels and lodges."],
["ML-89","Marlow","Preps ingredients, runs kitchen stations, and keeps food service moving smoothly behind the scenes."],
["FB-15","Fable","Brings character to stages, lounges, and gatherings through storytelling, music, or live performance."],
["ST-48","Sterling","Helps shoppers find what they need, answers questions, and keeps retail floors running smoothly."],
["PP-72","Poppy","Works dining rooms and cafes, taking care of tables with warmth and quick attention."],
["JB-39","Jubilee","Coordinates schedules, setups, and flow for events, gatherings, and celebrations."],
["MA-94","Maison","Keeps interiors, halls, and guest spaces clean, stocked, and well-tended."]]],
["Exploration & Hazardous Operations",[
["NM-13","Nomad","Ventures into remote, uncharted areas where supply lines are thin and terrain is unpredictable."],
["ST-57","Strata","Explores caves, sinkholes, and underground passages, mapping tight spaces and rock stability."],
["PL-85","Pelagic","Built for deep water and underwater work where pressure and dark currents test every seal."],
["SB-30","Sable","Operates in chemical, smoky, or contaminated zones where breathing air isn't safe for people."],
["DR-62","Drift","Handles blizzards, high winds, whiteouts, and harsh weather conditions without losing footing."],
["BC-07","Beacon","Searches rough terrain for missing people and helps guide them back to safety."],
["CA-78","Cairn","Moves through quake zones, ruins, and disaster sites to spot hazards and survivors."],
["FP-43","Farpoint","Climbs and works on high ridges, peaks, and thin-air altitudes."]]],
["Experimental & Prototype",[
["AL-10","Alistair","An experimental mind built to adapt on the fly and learn from unexpected situations.","prototype"],
["OP-53","Orpheus","Tests lifelike personality quirks, tone, and social behavior in complex interactions.","prototype"],
["ED-86","Eidolon","Explores humanlike senses (touch, balance, and perception) to see how close synthetic feel can get.","prototype"],
["PN-26","Palinode","Designed to catch its own mistakes, rethink bad assumptions, and self-correct over time.","prototype"],
["LC-70","Lucent","An early testbed for independent learning without rigid scripts telling it every step.","prototype"],
["MY-91","Mnemosyne","Focuses on long-term memory and how past experiences shape future choices.","prototype"],
["PG-02","Paragon","A versatile prototype testing how far a single frame can stretch across different roles.","prototype"],
["HC-65","Halcyon II","Combines medical care instincts with deeper cognitive adaptability in an ongoing test build.","prototype"]]]
];
const HUES=[32,18,160,210,265,195,100,42,285,335];
const RC=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const ACC=[
 ()=>RC(4,11,8,1,"#c0594a")+RC(5,12,2,1,"#c0594a")+RC(4,14,1,1,"#e88"),
 ()=>RC(4,1,8,1,"#e0b030")+RC(3,2,10,2,"#e0b030")+RC(2,3,12,1,"#b88a1c")+RC(7,1,2,1,"#fff2b0"),
 ()=>RC(4,3,8,1,"#f4f4ee")+RC(4,14,3,1,"#d8453f")+RC(5,13,1,3,"#d8453f")+RC(10,14,2,1,"#f4f4ee"),
 ()=>RC(3,3,10,1,"#27406b")+RC(11,14,2,2,"#e0b030")+RC(11,13,2,1,"#27406b")+RC(2,13,1,5,"#27406b"),
 ()=>RC(4,3,8,1,"#3a8f8f")+RC(5,3,2,1,"#b8f0f0")+RC(9,3,2,1,"#b8f0f0")+RC(5,12,1,6,"#f4f4ee")+RC(10,12,1,6,"#f4f4ee"),
 ()=>RC(4,2,8,1,"#2f5da0")+RC(3,3,10,1,"#2f5da0")+RC(10,4,5,1,"#244a82")+RC(7,2,2,1,"#e0b030"),
 ()=>RC(4,1,8,2,"#d8b46a")+RC(1,3,14,1,"#d8b46a")+RC(4,2,8,1,"#8a5a2a")+RC(2,4,12,1,"#b8924a"),
 ()=>RC(4,11,8,1,"#f4f4ee")+RC(6,12,1,1,"#a02830")+RC(9,12,1,1,"#a02830")+RC(7,12,2,1,"#701820"),
 ()=>RC(4,3,8,1,"#d87a2a")+RC(7,2,2,1,"#f4e08a")+RC(4,12,1,6,"#7a5230")+RC(11,12,1,6,"#7a5230"),
 e=>RC(5,0,1,3,e)+RC(10,0,1,3,e)+RC(6,12,4,1,e)+RC(4,18,8,1,e)
];
function sprite(ci,code){
  let sd=0;for(const c of code)sd=(sd*31+c.charCodeAt(0))%360;
  const h=HUES[ci],B=`hsl(${h} 14% 64%)`,L=`hsl(${h} 18% 78%)`,D=`hsl(${h} 18% 42%)`,V="#2a1f18",E=`hsl(${sd} 85% 62%)`;
  const R=(x,y,w,hh,c,k="")=>`<rect ${k?`class="${k}" `:""}x="${x}" y="${y}" width="${w}" height="${hh}" fill="${c}"/>`;
  return`<svg class="spr" viewBox="0 0 16 20" shape-rendering="crispEdges" aria-hidden="true">`+
  R(7,1,2,2,D)+R(7,0,2,1,E,"an")+R(4,3,8,8,B)+R(3,4,10,6,B)+R(4,3,8,1,L)+R(3,4,1,6,L)+R(12,4,1,6,D)+R(4,10,8,1,D)+
  R(4,5,8,3,V)+R(5,5,2,2,E,"eo")+R(9,5,2,2,E,"eo")+R(5,6,2,1,E,"ec")+R(9,6,2,1,E,"ec")+R(6,9,4,1,D)+R(7,11,2,1,D)+
  R(3,12,10,7,B)+R(2,13,12,5,B)+R(3,12,10,1,L)+R(2,13,1,5,L)+R(13,13,1,5,D)+R(3,18,10,1,D)+R(6,14,4,3,V)+R(7,15,2,1,E,"co")+(ACC[ci]?ACC[ci](E):"")+`</svg>`}
