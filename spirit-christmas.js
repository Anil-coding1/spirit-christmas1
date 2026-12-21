const PRODUCTS = [
  { id: "cocoa", name: "Cocoa", cat: "Drinks", cost: 4, price: 8, block: "Brown Wool", color: [120, 70, 40] },
  { id: "candy", name: "Candy Cane", cat: "Food", cost: 3, price: 6, block: "Red Wool", color: [220, 40, 50] },
  { id: "cookies", name: "Cookies", cat: "Food", cost: 5, price: 10, block: "Yellow Wool", color: [220, 180, 80] },
  { id: "teddy", name: "Teddy Bear", cat: "Plushies", cost: 12, price: 24, block: "Pink Wool", color: [240, 150, 180] },
  { id: "train", name: "Toy Train", cat: "Toys", cost: 15, price: 30, block: "Blue Wool", color: [50, 100, 220] },
  { id: "globe", name: "Snow Globe", cat: "Decorations", cost: 10, price: 22, block: "Cyan Wool", color: [100, 220, 240] },
  { id: "baubles", name: "Bauble Set", cat: "Decorations", cost: 6, price: 12, block: "Green Wool", color: [40, 170, 90] },
  { id: "gift", name: "Gift Box", cat: "Gifts", cost: 8, price: 16, block: "Purple Wool", color: [160, 80, 200] },
  { id: "star", name: "Golden Star", cat: "Rare", cost: 40, price: 80, block: "Block of Gold", color: [255, 215, 0] }
];
const STORES = [
  { name: "SPIRIT CHRISTMAS", x1: -22, z1: -6, x2: -8, z2: 6, wall: "Pine Wood Planks", floor: "Maple Wood Planks", roof: "Pine Wood Planks", money: 350, rep: 50, level: 1, storageLevel: 1, decor: 1, security: 0, price: 1, stock: {}, storage: {}, slots: [], sign: [190, 45, 55] },
  { name: "North Pole Toys", x1: 8, z1: -22, x2: 22, z2: -10, wall: "Stone Bricks", floor: "Smooth Stone", roof: "Stone Bricks", money: 500, rep: 55, level: 1, storageLevel: 1, decor: 2, security: 1, price: 1.05, stock: {}, storage: {}, slots: [], sign: [55, 110, 220] },
  { name: "Kringle and Co.", x1: 8, z1: 10, x2: 22, z2: 22, wall: "Darkstone Bricks", floor: "Smooth Stone", roof: "Darkstone Bricks", money: 420, rep: 48, level: 1, storageLevel: 1, decor: 1, security: 0, price: 0.95, stock: {}, storage: {}, slots: [], sign: [45, 160, 90] },
  { name: "Frost and Pine", x1: -22, z1: 14, x2: -8, z2: 26, wall: "Stone Bricks", floor: "Maple Wood Planks", roof: "Stone Bricks", money: 460, rep: 52, level: 1, storageLevel: 1, decor: 2, security: 1, price: 1.1, stock: {}, storage: {}, slots: [], sign: [100, 180, 220] }
];
for (const s of STORES) {
  for (const p of PRODUCTS) { s.stock[p.id] = 3; s.storage[p.id] = 2; }
  s.revenue = 0;
  for (let p = 0; p < PRODUCTS.length; p++) {
    const row = Math.floor(p / 4), col = p % 4;
    const x = s.x1 + 2 + col * 3, z = s.z1 + 2 + row * 3;
    s.slots.push([[x, 2, z], [x, 3, z], [x, 4, z], [x, 5, z], [x + 1, 3, z]]);
  }
  s.counter = [Math.round((s.x1 + s.x2) / 2), 2, s.z2 - 2];
  s.center = [Math.round((s.x1 + s.x2) / 2), 2, Math.round((s.z1 + s.z2) / 2)];
  s.npcSpot = [s.center[0] + 2, 2, s.center[2]];
  s.door = [s.center[0], 2, s.z2];
  s.fire = [s.x1 + 2, 2, s.z2 - 2];
}
const DAY_MS = 180000, NIGHT_MS = 60000, TOTAL_DAYS = 7;
const W = { day: 1, phase: "day", t: 0, introShown: false, ended: false, grinchNext: 0, grinchWarning: false, grinchWarnEnd: 0, krampusWarning: false, krampusWarnEnd: 0, krampusNextDay: 2 };
const PS = {};
const PROPS = [], ENT = [], ORDERS = [], CRATES = [], VEHICLES = [], SIGNS = [];
let orderSeq = 0;
const GIFTS = [{ name: "Mia", cost: 120, wrap: 10, bought: false }, { name: "Leo", cost: 150, wrap: 10, bought: false }];
const BED = [-10, 2, 4], SPAWN = [0, 3, 4];
const HEADS = ["chef", "farmer", "farmer_gill", "general", "painter_spencer", "piggy_banker", "portal_mage", "trader", "trader_blue", "wizard", "head_1_0", "head_2_1", "head_3_2", "head_4_3", "head_5_4", "head_6_0", "head_7_2", "head_8_1", "head_9_3"];
const BODIES = ["body_0_0", "body_0_3", "body_1_1", "body_1_5", "body_2_0", "body_2_4", "body_3_1", "body_3_6", "body_4_2", "body_4_7", "body_5_3", "body_5_6", "body_6_1", "body_6_5"];
const LEGS = ["legs_0_0", "legs_0_2", "legs_0_4", "legs_1_1", "legs_1_3", "legs_2_0", "legs_2_2", "legs_2_4"];
const SHOES = ["shoes_0_0", "shoes_0_2", "shoes_1_0", "shoes_1_2", "shoes_2_0", "shoes_2_2"];
const COLOURS = ["red", "green", "blue", "pink", "yellow", "purple", "orange", "cyan"];
const HATS = [[220,40,50],[40,170,90],[50,100,220],[240,150,180],[255,215,0],[160,80,200],[240,130,40],[100,220,240]];
function T(head, body, legs, shoes) { return { head, body, legs, shoes }; }
function look(i) { return T(HEADS[i % HEADS.length], BODIES[(i * 3) % BODIES.length], LEGS[(i * 5) % LEGS.length], SHOES[(i * 7) % SHOES.length]); }
let npcSeq = 0;
function makeNPC(name, role, x, z, extra) {
  const i = npcSeq++;
  const n = { name, role, x, y: 2, z, home: [x, z], speed: 1.8 + (i % 5) * 0.18, active: true, phase: (i % 8) * 0.63, size: 0.92 + (i % 4) * 0.06, textures: look(i), colour: COLOURS[i % COLOURS.length] };
  if (extra) Object.assign(n, extra);
  if (i % 3 === 0) n.hat = HATS[i % HATS.length];
  if (i % 4 === 0) n.scarf = HATS[(i + 2) % HATS.length];
  return n;
}
const NPCS = [
  makeNPC("Nora", "customer", 0, 4, { budget: 80, pref: "Drinks" }),
  makeNPC("Pip", "customer", 2, -4, { budget: 100, pref: "Toys" }),
  makeNPC("Tilda", "customer", -2, 4, { budget: 120, pref: "Decorations" }),
  makeNPC("Klaus", "owner", 15, -16, { store: 1 }),
  makeNPC("Hilda", "owner", 15, 16, { store: 2 }),
  makeNPC("Sven", "owner", -15, 20, { store: 3 }),
  makeNPC("Bruno", "delivery", -36, 34, { speed: 2.8, route: [[-36,34,"warehouse"],[-15,8,"store"],[ -36,34,"warehouse"]], routeIndex: 0 }),
  makeNPC("Elsa", "delivery", -3, 32, { speed: 2.6, route: [[-3,32,"station"],[0,-12,"market"],[-3,32,"station"]], routeIndex: 0 }),
  makeNPC("Bram", "resident", -4, 0, { speed: 1.8, route: [[-4,0,"plaza"],[0,-12,"market"],[6,6,"plaza"]], routeIndex: 0 }),
  makeNPC("Nell", "resident", 0, -12, { speed: 2, route: [[0,-12,"market"],[0,4,"plaza"],[15,22,"plaza"]], routeIndex: 0 }),
  makeNPC("Toby", "resident", 4, 0, { speed: 2.2, route: [[4,0,"plaza"],[32,4,"lake"],[30,-27,"home"]], routeIndex: 0 }),
  makeNPC("Rook", "guard", -15, 8, { speed: 2.8, route: [[-15,8,"patrol"],[-15,0,"patrol"],[0,4,"patrol"]], routeIndex: 0 }),
  makeNPC("Ada", "guard", 6, 6, { speed: 2.7, route: [[6,6,"patrol"],[0,-12,"patrol"],[6,-6,"patrol"]], routeIndex: 0 }),
  makeNPC("Mia", "child", 30, -27, { child: 0, speed: 1.5, size: 0.82 }),
  makeNPC("Leo", "child", 33, -27, { child: 1, speed: 1.6, size: 0.86 }),
  makeNPC("Market Keeper", "market", 2, -14, { speed: 0 }),
  makeNPC("The Grinch", "grinch", -26, -20, { active: false, size: 1.15, speed: 4.2, textures: T("portal_mage","body_4_4","legs_2_2","shoes_2_0"), colour: "green" }),
  makeNPC("Krampus", "krampus", -36, -34, { active: false, size: 1.4, speed: 4.4, textures: T("monster_hunter_lorenzo","body_6_6","legs_2_4","shoes_2_2"), colour: "red" })
];
const TOWN_ROUTES = [
  [[0,4,"plaza"],[0,-12,"market"],[15,22,"plaza"]],
  [[22,0,"lake"],[36,0,"bridge"],[36,12,"lake"],[22,0,"lake"]],
  [[0,28,"station"],[0,34,"tracks"],[-36,34,"warehouse"],[-36,28,"warehouse"],[0,28,"station"]],
  [[0,-12,"market"],[15,-12,"road"],[15,-24,"road"],[33,-24,"house"],[33,-27,"home"]],
  [[0,-12,"market"],[-15,-12,"road"],[-15,-24,"road"],[-33,-24,"house"],[-33,-27,"home"]],
  [[0,4,"plaza"],[15,22,"store"],[33,24,"keep"],[33,26,"keep"]],
  [[0,-12,"market"],[0,-28,"mountain"],[0,-38,"cave"],[0,-28,"mountain"]],
  [[0,4,"plaza"],[-6,-12,"toys"],[0,-12,"market"],[6,6,"plaza"]],
  [[0,4,"plaza"],[15,22,"decorations"],[0,4,"plaza"],[-15,20,"store"]],
  [[22,0,"lake"],[36,0,"bridge"],[36,-8,"lake"],[22,0,"lake"]],
  [[-30,-20,"forest"],[-38,-16,"forest"],[-42,-10,"forest"],[-30,-20,"forest"]],
  [[-4,0,"plaza"],[4,0,"plaza"],[0,-12,"market"],[0,4,"plaza"]]
];
const EXTRA_NAMES = ["Astrid","Bold","Clara","Dmitri","Elena","Finn","Greta","Hugo","Ingrid","Jasper","Kira","Lars","Maja","Nils","Olga","Petr","Quinn","Runa","Sten","Tove","Ulf","Vera","Wren","Yara","Zane","Asta","Birch","Cato"];
const PREFS = ["Drinks","Food","Toys","Plushies","Decorations","Gifts","Rare"];
for (let i = 0; i < EXTRA_NAMES.length; i++) {
  const role = i < 10 ? "customer" : i < 22 ? "resident" : i < 26 ? "guard" : "delivery";
  const r = TOWN_ROUTES[i % TOWN_ROUTES.length], x = r[0][0] + (i % 3) - 1, z = r[0][1] + (i % 2 ? 1 : -1);
  const extra = { speed: 1.7 + (i % 5) * 0.2, route: role == "customer" ? undefined : r, routeIndex: 0 };
  if (role == "customer") { extra.budget = 60 + (i % 6) * 20; extra.pref = PREFS[i % PREFS.length]; }
  NPCS.push(makeNPC(EXTRA_NAMES[i], role, x, z, extra));
}
const WALK_ANIMATION = { animationDurationMs: 700, loop: true, nodeAnimations: {
  ArmRightMesh: { timeline: [{ timeFraction: 0, rotation: [0.55,0,0] }, { timeFraction: 0.5, rotation: [-0.55,0,0] }, { timeFraction: 1, rotation: [0.55,0,0] }] },
  ArmLeftMesh: { timeline: [{ timeFraction: 0, rotation: [-0.55,0,0] }, { timeFraction: 0.5, rotation: [0.55,0,0] }, { timeFraction: 1, rotation: [-0.55,0,0] }] },
  LegRightMesh: { timeline: [{ timeFraction: 0, rotation: [-0.45,0,0] }, { timeFraction: 0.5, rotation: [0.45,0,0] }, { timeFraction: 1, rotation: [-0.45,0,0] }] },
  LegLeftMesh: { timeline: [{ timeFraction: 0, rotation: [0.45,0,0] }, { timeFraction: 0.5, rotation: [-0.45,0,0] }, { timeFraction: 1, rotation: [0.45,0,0] }] }
} };
const IDLE_ANIMATION = { animationDurationMs: 2400, loop: true, nodeAnimations: {
  HeadMesh: { timeline: [{ timeFraction: 0, rotation: [0,0,0] }, { timeFraction: 0.5, rotation: [0,0.35,0] }, { timeFraction: 1, rotation: [0,0,0] }] },
  TorsoNode: { timeline: [{ timeFraction: 0, position: [0,0,0] }, { timeFraction: 0.5, position: [0,0.04,0] }, { timeFraction: 1, position: [0,0,0] }] }
} };
function P(id) { return PS[id] || (PS[id] = { menu: null, sayUntil: 0, lastAct: 0, intro: null }); }
function player() { const ids = api.getPlayerIds(); return ids.length ? ids[0] : null; }
function R(x1, y1, z1, x2, y2, z2, b) { api.setBlockRect([x1,y1,z1],[x2,y2,z2],b); }
function B(x1, y1, z1, x2, y2, z2, b) { R(x1,y1,z1,x2,y2,z2,b); }
function msg(id, text, color) { if (id) api.sendMessage(id, text, { color: color || "white" }); }
function broadcast(text, color) { api.broadcastMessage(text, { color: color || "white" }); }
function burst(pos, preset) { api.playParticleEffect({ presetId: preset, pos1: pos, pos2: [pos[0]+1,pos[1]+1,pos[2]+1] }); }
function sfx(pos, name, vol) { api.broadcastSound(name, vol || 0.8, 1, { playerIdOrPos: pos, maxHearDist: 45 }); }
function say(id, name, line) { if (!id) return; P(id).sayUntil = api.now() + 6500; api.setClientOption(id, "dialogue", { line, speakerName: name, voice: "regular" }); api.playSound(id, "uiClick", 0.5, 1); }
function capacity(s) { return Math.min(5, 2 + s.level); }
function shelfTotal(s) { return PRODUCTS.reduce((a,p) => a + s.stock[p.id], 0); }
function storageTotal(s) { return PRODUCTS.reduce((a,p) => a + s.storage[p.id], 0); }
function refreshProduct(s, p) {
  const id = PRODUCTS[p].id, cap = capacity(s);
  for (let i = 0; i < 5; i++) { const q = s.slots[p][i]; api.setBlock(q[0],q[1],q[2],i < Math.min(s.stock[id],cap) ? PRODUCTS[p].block : "Air"); }
}
function refreshStore(s) { for (let p = 0; p < PRODUCTS.length; p++) refreshProduct(s,p); }
const ROAD_RECTS = [
  [-2,-40,2,40],[-44,-2,44,2],[-15,5,0,7],[0,-11,15,-9],[0,21,15,23],[-15,25,0,27],
  [-44,25,-15,27],[15,-27,33,-25],[-38,-27,-15,-25],[15,25,33,27],[22,0,28,2],[36,-10,38,14],
  [-2,-40,2,-28],[-39,-30,-20,-28],[28,14,38,16],[-42,10,-32,12],[-42,22,-32,27]
];
function path(x, z) { for (const r of ROAD_RECTS) if (x >= r[0] && x <= r[2] && z >= r[1] && z <= r[3]) return true; return false; }
function lake(x, z) { return x >= 28 && x <= 44 && z >= -8 && z <= 12; }
function ground(x, z) { if (lake(x,z)) return (x + z) % 4 == 0 ? "Water" : "Ice"; if (path(x,z)) return "Packed Snow"; return "Snow"; }
const J = [];
function job(x1, z1, x2, z2, fn) { J.push({ x1, z1, x2, z2, fn }); }
for (let x = -48; x < 48; x += 16) for (let z = -48; z < 48; z += 16) job(x,z,x+15,z+15,() => {
  R(x,0,z,x+15,0,z+15,"Stone"); R(x,1,z,x+15,1,z+15,"Snow");
  for (let i = x; i <= x+15; i++) for (let k = z; k <= z+15; k++) { const g = ground(i,k); if (g != "Snow") api.setBlock(i,1,k,g); }
});
function wallRing(x1, y1, z1, x2, y2, z2, b) {
  for (let y = y1; y <= y2; y++) {
    R(x1,y,z1,x2,y,z1,b); R(x1,y,z2,x2,y,z2,b); R(x1,y,z1,x1,y,z2,b); R(x2,y,z1,x2,y,z2,b);
  }
}
function shell(x1, z1, x2, z2, wall, floor, roof, door, height, trim) {
  const h = height || 4, mx = Math.round((x1+x2)/2), mz = Math.round((z1+z2)/2), wide = x2-x1 > 8 ? 2 : 1;
  R(x1,1,z1,x2,1,z2,floor); wallRing(x1,2,z1,x2,h+1,z2,wall);
  if (trim) for (const x of [x1,x2]) for (const z of [z1,z2]) R(x,2,z,x,h+1,z,trim);
  for (let x = x1+2; x <= x2-2; x += 3) { api.setBlock(x,3,z1,"Glass"); api.setBlock(x,3,z2,"Glass"); }
  for (let z = z1+2; z <= z2-2; z += 3) { api.setBlock(x1,3,z,"Glass"); api.setBlock(x2,3,z,"Glass"); }
  for (let y = 2; y <= 3; y++) for (let d = 0; d < wide; d++) {
    let x = mx + d, z = mz;
    if (door == "S") z = z2; else if (door == "N") z = z1; else if (door == "E") { x = x2; z = mz + d; } else { x = x1; z = mz + d; }
    api.setBlock(x,y,z,"Air");
  }
  R(x1-1,h+2,z1-1,x2+1,h+2,z2+1,roof); R(x1-2,h+3,z1-2,x2+2,h+3,z2+2,roof); R(x1-2,h+4,z1-2,x2+2,h+4,z2+2,"Snow");
  if (h >= 6) {
    R(x1+1,4,z1+1,x2-1,4,z2-1,floor);
    for (let y = 2; y <= h+1; y++) api.setBlock(x1+2,y,z1+2,"Maple Ladder");
  }
}
function furnish(x1, z1, x2, z2, accent) {
  api.setBlock(x1+2,2,z2-2,"White Bed"); api.setBlock(x2-2,2,z1+2,"Chest"); api.setBlock(x1+2,2,z1+2,"Bookshelf"); api.setBlock(x2-2,2,z2-2,"Furnace");
  R(x1+3,2,z1+3,x1+5,2,z1+3,"Maple Wood Planks"); api.setBlock(x1+4,3,z1+3,"Lantern"); R(x1+3,2,z2-3,x1+5,2,z2-3,accent || "Red Wool"); api.setBlock(x2-3,2,z1+3,"Glow Lamp");
}
function house(x1, z1, x2, z2, wall, floor, roof, door, accent) { shell(x1,z1,x2,z2,wall,floor,roof,door,4,"Pine Wood Planks"); furnish(x1,z1,x2,z2,accent); }
function buildStore(s) {
  shell(s.x1,s.z1,s.x2,s.z2,s.wall,s.floor,s.roof,"S",4,"Pine Wood Planks");
  for (let p = 0; p < PRODUCTS.length; p++) {
    const q = s.slots[p][0], x = q[0], z = q[2];
    R(x-1,2,z,x-1,5,z,"Pine Wood Planks"); R(x+2,2,z,x+2,5,z,"Pine Wood Planks"); R(x,2,z,x+1,2,z,"Maple Wood Planks");
    refreshProduct(s,p);
  }
  api.setBlock(s.counter[0],2,s.counter[2],"Stone Enchanting Table"); api.setBlock(s.fire[0],2,s.fire[2],"Compressed Messy Stone"); api.setBlock(s.fire[0],3,s.fire[2],"Glow Lamp"); api.setBlock(s.x2-2,2,s.z1+2,"Chest");
  api.setBlock(s.door[0]-1,2,s.door[2],"Red Wool"); api.setBlock(s.door[0]+1,2,s.door[2],"Green Wool");
  for (let x = s.x1+1; x < s.x2; x += 2) api.setBlock(x,4,s.z2,x % 4 == 0 ? "Red Wool" : "Green Wool");
  for (const q of [[s.x1+1,s.z1+1],[s.x2-1,s.z1+1],[s.x1+1,s.z2-1],[s.x2-1,s.z2-1]]) api.setBlock(q[0],5,q[1],"Glow Lamp");
  if (s === STORES[0]) api.setBlock(BED[0],BED[1],BED[2],"White Bed");
}
function stall(x, z, c) {
  R(x-2,1,z-1,x+2,1,z+1,"Maple Wood Planks");
  for (const dx of [-2,2]) for (const dz of [-1,1]) R(x+dx,2,z+dz,x+dx,4,z+dz,"Pine Wood Planks");
  for (let dx = -2; dx <= 2; dx++) { api.setBlock(x+dx,5,z-1,c); api.setBlock(x+dx,5,z+1,dx % 2 ? "Snow" : c); }
  R(x-1,2,z,x+1,3,z,"Maple Wood Planks"); api.setBlock(x,4,z,"Lantern"); api.setBlock(x-1,4,z,PRODUCTS[(x+20) % PRODUCTS.length].block); api.setBlock(x+1,4,z,PRODUCTS[(x+23) % PRODUCTS.length].block);
}
function lamp(x, z) { R(x,2,z,x,3,z,"Pine Log"); api.setBlock(x,4,z,"Lantern"); }
function snowman(x, z) { api.setBlock(x,2,z,"Snow"); api.setBlock(x,3,z,"Snow"); api.setBlock(x,4,z,"Carved Pumpkin"); api.setBlock(x-1,3,z,"Pine Log"); api.setBlock(x+1,3,z,"Pine Log"); api.setBlock(x,3,z+1,"Red Wool"); }
function pine(x, z, i) {
  const th = 4 + i % 3;
  for (let y = 2; y <= th+1; y++) api.setBlock(x,y,z,"Pine Log");
  for (let y = th-1; y <= th+1; y++) { const r = y == th+1 ? 0 : 1; for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) { if (dx == 0 && dz == 0 && y <= th) continue; api.setBlock(x+dx,y,z+dz,"Pine Leaves"); } }
  api.setBlock(x,th+2,z,"Snow");
}
function bridge(x, z1, z2) {
  R(x-2,2,z1,x+2,2,z2,"Maple Wood Planks");
  for (let z = z1; z <= z2; z++) { api.setBlock(x-2,3,z,"Pine Wood Planks"); api.setBlock(x+2,3,z,"Pine Wood Planks"); }
  for (let z = z1; z <= z2; z += 4) { R(x-2,1,z,x-2,1,z,"Stone"); R(x+2,1,z,x+2,1,z,"Stone"); lamp(x-2,z); lamp(x+2,z); }
}
function tower(x1, z1, x2, z2) {
  shell(x1,z1,x2,z2,"Darkstone Bricks","Smooth Stone","Stone Bricks","S",8,"Ice Bricks");
  R(x1+1,7,z1+1,x2-1,7,z2-1,"Maple Wood Planks");
  for (let y = 2; y <= 9; y++) api.setBlock(x1+2,y,z1+2,"Maple Ladder");
  for (const y of [6,8]) { api.setBlock(Math.round((x1+x2)/2),y,z2,"Block of Gold"); api.setBlock(Math.round((x1+x2)/2),y,z1,"Lantern"); }
  api.setBlock(Math.round((x1+x2)/2),9,z2,"Lantern");
  api.setBlock(x1+3,2,z1+2,"Bookshelf"); api.setBlock(x2-3,2,z2-3,"Chest"); api.setBlock(x1+3,5,z1+2,"Bookshelf"); api.setBlock(x2-3,5,z2-3,"Glow Lamp");
}
function station() {
  shell(-6,29,6,33,"Stone Bricks","Smooth Stone","Darkstone Bricks","S",4,"Pine Wood Planks");
  R(-4,2,30,-2,2,30,"Maple Wood Planks"); R(2,2,30,4,2,30,"Maple Wood Planks"); api.setBlock(-3,3,30,"Lantern"); api.setBlock(3,3,30,"Lantern"); api.setBlock(4,2,31,"Standing Noticeboard");
  R(-12,1,34,12,1,37,"Packed Snow"); R(-44,1,34,44,1,34,"Stone"); R(-44,1,36,44,1,36,"Stone");
  for (let x = -44; x <= 44; x += 2) { api.setBlock(x,1,34,"Maple Wood Planks"); api.setBlock(x,1,36,"Maple Wood Planks"); }
  for (const x of [-10,-5,5,10]) lamp(x,38); for (const x of [-3,3]) { api.setBlock(x,2,37,"Maple Wood Planks"); api.setBlock(x,3,37,"Pine Wood Planks"); }
  api.setBlock(4,2,32,"Chest"); api.setBlock(-4,2,32,"Loot Chest");
}
function warehouse() {
  shell(-44,28,-30,40,"Darkstone Bricks","Smooth Stone","Darkstone Bricks","E",5,"Stone Bricks");
  for (const x of [-42,-38,-34]) { R(x,2,30,x,5,30,"Pine Wood Planks"); R(x,2,38,x,5,38,"Pine Wood Planks"); }
  for (const q of [[-42,2,30],[-40,2,32],[-42,2,38],[-38,2,38],[-34,2,30],[-34,2,38]]) api.setBlock(q[0],q[1],q[2],"Chest");
  api.setBlock(-32,2,32,"Furnace"); api.setBlock(-32,3,32,"Glow Lamp"); R(-30,1,32,-27,1,36,"Packed Snow");
  for (const x of [-44,-30]) for (let z = 34; z <= 36; z++) for (let y = 2; y <= 4; y++) api.setBlock(x,y,z,"Air");
  R(-44,1,34,-30,1,34,"Stone"); R(-44,1,36,-30,1,36,"Stone"); for (let x = -44; x <= -30; x += 2) { api.setBlock(x,1,34,"Maple Wood Planks"); api.setBlock(x,1,36,"Maple Wood Planks"); }
}
function ruin(x1, z1, x2, z2) {
  R(x1,1,z1,x2,1,z2,"Smooth Stone");
  for (let y = 2; y <= 5; y++) for (let x = x1; x <= x2; x++) for (let z = z1; z <= z2; z++) {
    if (x != x1 && x != x2 && z != z1 && z != z2) continue;
    if ((x * 7 + z * 11 + y * 3) % 7 == 0 || (z == z2 && x > x1+2 && x < x2-2)) continue;
    api.setBlock(x,y,z,"Darkstone Bricks");
  }
  api.setBlock(x1+5,2,z1+5,"Loot Chest"); api.setBlock(x1+6,2,z1+6,"Carved Pumpkin"); api.setBlock(x2,2,z1+8,"Torch"); api.setBlock(x1+2,2,z1+2,"Furnace");
}
function mountain() {
  for (let x = -20; x <= 20; x++) for (let z = -48; z <= -40; z++) { const h = 4 + Math.abs(x % 7) + (z == -48 ? 2 : 0); B(x,1,z,x,h,z,"Diorite"); api.setBlock(x,h+1,z,"Snow"); }
  B(-2,1,-40,2,3,-40,"Air"); B(-1,2,-44,1,3,-40,"Air"); B(-2,1,-44,2,1,-40,"Packed Snow"); api.setBlock(-3,2,-39,"Torch"); api.setBlock(3,2,-39,"Torch"); api.setBlock(0,2,-44,"Loot Chest");
}
function keep(x1, z1, x2, z2) {
  shell(x1,z1,x2,z2,"Darkstone Bricks","Maple Wood Planks","Stone Bricks","S",5,"Ice Bricks"); furnish(x1,z1,x2,z2,"Purple Wool");
  for (let x = x1; x <= x2; x += 2) { api.setBlock(x,8,z1,"Stone Bricks"); api.setBlock(x,8,z2,"Stone Bricks"); }
  for (const x of [x1,x2]) for (const z of [z1,z2]) { R(x,2,z,x,9,z,"Darkstone Bricks"); api.setBlock(x,10,z,"Lantern"); }
  api.setBlock(Math.round((x1+x2)/2),6,z2,"Block of Gold");
}
for (const s of STORES) job(s.x1-3,s.z1-3,s.x2+3,s.z2+3,() => buildStore(s));
job(-10,-10,10,10,() => {
  for (let y = 2; y <= 8; y++) api.setBlock(0,y,0,"Pine Log");
  for (let y = 6; y <= 9; y++) { const r = y == 9 ? 0 : 2; for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) if (dx != 0 || dz != 0 || y > 8) api.setBlock(dx,y,dz,"Pine Leaves"); }
  for (const q of [[2,5,0],[-2,6,1],[1,7,-2],[-1,8,2],[2,8,0]]) api.setBlock(q[0],q[1],q[2],q[1] % 2 ? "Red Wool" : "Block of Gold");
  api.setBlock(0,10,0,"Lantern"); snowman(7,7); snowman(-7,-7); lamp(-5,0); lamp(5,0); api.setBlock(-3,2,3,"Standing Noticeboard"); stall(-5,5,"Red Wool"); stall(5,-5,"Green Wool");
});
job(-8,-20,8,-8,() => { stall(-4,-14,"Blue Wool"); stall(4,-14,"Red Wool"); stall(0,-17,"Green Wool"); api.setBlock(0,2,-16,"Standing Noticeboard"); for (const x of [-6,6]) lamp(x,-11); });
job(-47,27,47,40,station);
job(-47,25,-27,43,warehouse);
const HOUSES = [[28,-32,38,-22,"Pine Wood Planks","Red Wool"],[-38,-32,-28,-22,"Stone Bricks","Green Wool"],[-42,12,-32,22,"Pine Wood Planks","Blue Wool"]];
for (const h of HOUSES) job(h[0]-3,h[1]-3,h[2]+3,h[3]+3,() => house(h[0],h[1],h[2],h[3],h[4],"Maple Wood Planks",h[4],"S",h[5]));
job(25,13,41,29,() => keep(28,16,38,26));
job(34,-46,47,-31,() => tower(38,-42,44,-36));
job(-48,-41,-36,-25,() => ruin(-47,-38,-39,-28));
job(-23,-48,23,-37,mountain);
job(25,-12,47,16,() => bridge(36,-10,14));
const PINES = [[-30,-20],[-36,-16],[-42,-10],[-30,-4],[-38,4],[-46,24],[-28,18],[-24,-28],[-18,-34],[24,-28],[38,-18],[40,20],[24,20],[-46,4],[-46,20],[44,-20],[44,24],[-24,38],[20,40]];
for (let i = 0; i < PINES.length; i++) { const p = PINES[i]; job(p[0]-3,p[1]-3,p[0]+3,p[1]+3,() => pine(p[0],p[1],i)); }
for (const p of [[10,2],[-6,2],[2,12],[-6,-12],[2,-20],[-6,16],[12,28],[-12,28],[24,0],[-24,0]]) job(p[0]-1,p[1]-1,p[0]+1,p[1]+1,() => lamp(p[0],p[1]));
function emitter(x, y, z, w, h, d, rate, tex, c1, c2, grav, blend) {
  const id = api.attemptCreateMeshEntity("ParticleEmitter", { texture: tex, minLifeTime: 2.5, maxLifeTime: 5, minEmitPower: 0.3, maxEmitPower: 1.2, minSize: 0.2, maxSize: 0.5, gravity: grav, velocityGradients: [{ timeFraction: 0, factor: 1, factor2: 1 }], colorGradients: [{ timeFraction: 0, minColor: c1, maxColor: c2 }], blendMode: blend || 1, height: h, width: w, depth: d, emitRate: rate, dir1: [-1,0,-1], dir2: [1,1,1], hideDist: 75 });
  if (id != null) api.setPosition(id,x,y,z);
  return id;
}
function addEnt(x, y, z, make, setup) { const e = { x, y, z, make, setup, done: false, tries: 0 }; ENT.push(e); return e; }
function interact(id, prompt) { api.setTargetedPlayerSettingForEveryone(id,"canAttack",false,true); api.setTargetedPlayerSettingForEveryone(id,"interactable",true,true); api.setTargetedPlayerSettingForEveryone(id,"interactionPrompt",prompt,true); }
for (const s of STORES) {
  addEnt(s.counter[0]+0.5,3,s.counter[2]+0.5,() => api.attemptCreateMeshEntity("Box",{ width: 1.2, height: 0.8, depth: 0.8, diffuseColor: [220,180,80] },s.name+" Checkout"),id => { if (s === STORES[0]) { s.checkout = id; interact(id,"Open store menu"); } });
  addEnt(s.door[0]+0.5,5,s.door[2],() => api.attemptCreateMeshEntity("Box",{ width: 3, height: 0.8, depth: 0.2, diffuseColor: s.sign, emissiveColor: s.sign },s.name+" Sign"),id => SIGNS.push({ id, color: s.sign }));
  addEnt(s.fire[0],3.6,s.fire[2],() => emitter(s.fire[0],3.6,s.fire[2],1,1.4,1,8,"drift",[255,80,0,1],[255,220,120,1],[0,2,0]));
  addEnt(s.fire[0],3,s.fire[2],() => api.attemptCreateAudioEntity(s.fire[0],3,s.fire[2],"fireCrackle",0.5,{ refDistance: 6, maxHearDist: 22 }));
}
addEnt(0,10,0,() => emitter(0,10,0,5,5,5,14,"glint",[255,80,120,1],[120,255,200,1],[0,0.4,0],2));
for (const d of [[-32,2,8],[-38,2,16],[40,2,-18],[-26,2,36]]) addEnt(d[0],d[1],d[2],() => api.attemptSpawnMob("Deer",d[0],d[1],d[2],{ name: "Vale Deer" }));
function attach(n) {
  try {
    if (n.hat) api.updateEntityNodeMeshAttachment(n.id,"HeadMesh","Box",{ width: 0.55, height: 0.25, depth: 0.55, diffuseColor: n.hat },[0,0.55,0],[0,0,0]);
    if (n.scarf) api.updateEntityNodeMeshAttachment(n.id,"TorsoNode","Box",{ width: 0.7, height: 0.18, depth: 0.45, diffuseColor: n.scarf },[0,0.35,0],[0,0,0]);
    if (n.role == "owner") api.updateEntityNodeMeshAttachment(n.id,"TorsoNode","Box",{ width: 0.65, height: 0.55, depth: 0.08, diffuseColor: STORES[n.store].sign },[0,0.1,0.35],[0,0,0]);
    if (n.role == "grinch") {
      api.updateEntityNodeMeshAttachment(n.id,"HeadMesh","Box",{ width: 0.6, height: 0.3, depth: 0.6, diffuseColor: [40,170,90] },[0,0.55,0],[0,0,0]);
      api.updateEntityNodeMeshAttachment(n.id,"HeadMesh","Box",{ width: 0.45, height: 0.35, depth: 0.15, diffuseColor: [240,240,240] },[0,0.25,0.35],[0,0,0]);
    }
    if (n.role == "krampus") {
      for (const side of [-1,1]) api.updateEntityNodeMeshAttachment(n.id,"HeadMesh","Box",{ width: 0.18, height: 0.55, depth: 0.18, diffuseColor: [40,35,45] },[side*0.28,0.65,0],[0,0,side*0.35]);
      api.updateEntityNodeMeshAttachment(n.id,"TorsoNode","BloxdBlock",{ blockName: "Block of Iron", size: 0.25 },[0,-0.5,0],[0,0,0]);
    }
  } catch (e) {}
}
function animateSigns(now) {
  for (let i = 0; i < SIGNS.length; i++) {
    const s = SIGNS[i], pulse = 0.65 + 0.35 * Math.sin(now / 600 + i);
    api.updateMeshEntity(s.id,"Box",{ width: 3, height: 0.8, depth: 0.2, diffuseColor: s.color, emissiveColor: s.color.map(v => Math.floor(v * pulse)) });
  }
}
function animateNPC(n, kind) { if (!n.id) return; try { api.animateEntity(n.id,kind == "walk" ? WALK_ANIMATION : IDLE_ANIMATION,0,kind == "walk" ? 1.15 : 0.8); } catch (e) {} }
function face(n, dx, dz) { try { api.setEntityRotation(n.id,0,Math.atan2(dx,dz),0); } catch (e) {} }
function send(n, x, z, type, store) { n.dest = [x,z]; n.destType = type; if (store !== undefined) n.destStore = store; n.state = "walk"; animateNPC(n,"walk"); }
function arrive(n) {
  n.state = "idle"; n.timer = 2 + Math.random() * 3; animateNPC(n,"idle");
  if (n.destType == "storeDoor") { const s = STORES[n.destStore]; send(n,s.npcSpot[0],s.npcSpot[2],"store",n.destStore); return; }
  if (n.destType == "storeExit") { nextNPC(n); return; }
  if (n.destType == "store") { n.state = "browse"; n.store = n.destStore; n.timer = 2 + Math.random() * 3; }
  if (n.destType == "home") n.timer = 4 + Math.random() * 4;
}
function sendToStore(n, i) { const s = STORES[i]; send(n,s.door[0],s.door[2]+1,"storeDoor",i); }
function finishCustomer(n) { const s = STORES[n.destStore]; if (s) send(n,s.door[0],s.door[2]+1,"storeExit"); else nextNPC(n); }
function chooseStore(n) {
  let best = 0, score = -999;
  for (let i = 0; i < STORES.length; i++) { const s = STORES[i], sc = s.rep + s.decor * 8 + s.level * 4 - s.price * 12 + Math.random() * 20; if (sc > score) { score = sc; best = i; } }
  sendToStore(n,best);
}
function nextNPC(n) {
  if (n.role == "customer") { if (Math.random() < 0.25) send(n,n.home[0],n.home[1],"home"); else chooseStore(n); return; }
  if (n.role == "owner") { n.ownerTrip = (n.ownerTrip || 0) + 1; if (n.ownerTrip % 2) send(n,0,-12,"market"); else sendToStore(n,n.store); return; }
  if (n.route && n.route.length) { const r = n.route[n.routeIndex % n.route.length]; n.routeIndex++; send(n,r[0],r[1],r[2],r[2] == "store" ? 0 : undefined); return; }
  n.state = "idle"; n.timer = 3 + Math.random() * 4; animateNPC(n,"idle");
}
function ensureNPC(n) {
  if (!n.active || n.id || (n.spawnWait && api.now() < n.spawnWait) || !api.isBlockInLoadedChunk(n.x,n.y,n.z)) return;
  const id = api.attemptCreateMeshEntity("Person",{ size: n.size || 1, pose: "standing", textures: n.textures, hideDist: 90 },n.name);
  if (id == null) { n.spawnWait = api.now() + 2500; return; }
  n.id = id; n.spawnWait = 0; api.setPosition(id,n.x,n.y,n.z);
  const prompts = { market: "Browse supply market", child: "View Christmas wishlist", grinch: "Scare Grinch", krampus: "Face Krampus", owner: "Talk to store owner", guard: "Talk to guard", delivery: "Talk to delivery worker", customer: "Talk to shopper", resident: "Talk to resident" };
  interact(id,prompts[n.role] || "Talk to "+n.name); api.setTargetedPlayerSettingForEveryone(id,"lockHeadToBody",true,true); api.setTargetedPlayerSettingForEveryone(id,"nameColour",n.colour || "default",true); attach(n); animateNPC(n,"idle");
  if (n.role == "grinch" || n.role == "krampus") { if (n.dest || n.role == "krampus") animateNPC(n,"walk"); return; }
  if (n.dest) { animateNPC(n,n.state == "walk" ? "walk" : "idle"); return; }
  if (n.role == "customer") chooseStore(n);
  else if (n.route && n.route.length) { const r = n.route[0]; n.routeIndex = 1; send(n,r[0],r[1],r[2]); }
  else if (n.role == "owner") sendToStore(n,n.store);
  else { n.state = "idle"; n.timer = 3 + Math.random() * 4; }
}
function despawnNPC(n) { if (n.id) api.deleteEntity(n.id); n.id = null; n.active = false; }
function customerBuy(n) {
  const s = STORES[n.destStore];
  if (!s) { finishCustomer(n); return; }
  const choices = [];
  for (let i = 0; i < PRODUCTS.length; i++) { const p = PRODUCTS[i], price = Math.round(p.price * s.price); if (s.stock[p.id] > 0 && price <= n.budget && (p.cat == n.pref || Math.random() < 0.45)) choices.push(i); }
  if (!choices.length) { const id = player(); if (id && n.destStore === 0 && api.now() - (n.lastLostMessage || 0) > 15000) { n.lastLostMessage = api.now(); msg(id,"Lost sale at SPIRIT CHRISTMAS: no affordable stock.","red"); } finishCustomer(n); return; }
  const i = choices[Math.floor(Math.random() * choices.length)], p = PRODUCTS[i], price = Math.round(p.price * s.price);
  s.stock[p.id]--; s.money += price; s.revenue += price; s.rep = Math.min(100,s.rep+0.2); n.budget -= price; n.purchases = (n.purchases || 0) + 1; refreshProduct(s,i);
  const id = player(); if (id && n.destStore === 0) { api.sendFlyingMiddleMessage(id,"+$"+price,5,1200); api.playSound(id,"cashRegister",0.7,1); }
  finishCustomer(n);
}
function updateNPC(n, dt) {
  if (!n.id || !n.active) return;
  if (n.role == "grinch") { updateGrinch(n,dt); return; }
  if (n.role == "krampus") { updateKrampus(n,dt); return; }
  if (n.state == "walk" && n.dest) {
    const dx = n.dest[0]-n.x, dz = n.dest[1]-n.z, d = Math.sqrt(dx*dx+dz*dz);
    if (d < 0.35) { n.x = n.dest[0]; n.z = n.dest[1]; arrive(n); }
    else { const step = Math.min(n.speed*dt,d); n.x += dx/d*step; n.z += dz/d*step; face(n,dx,dz); }
    api.setPosition(n.id,n.x,n.y+Math.abs(Math.sin(api.now()/160+n.phase))*0.05,n.z);
  } else {
    n.timer -= dt;
    if (n.timer <= 0) { if (n.state == "browse" && n.role == "customer") customerBuy(n); else nextNPC(n); }
  }
}

function rivalTick() {
  for (let i = 1; i < STORES.length; i++) {
    const s = STORES[i];
    if (shelfTotal(s) < 18 && s.money >= 40) { const p = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)], qty = 5, cost = p.cost * qty; if (s.money >= cost) { s.money -= cost; s.storage[p.id] += qty; } }
    for (const p of PRODUCTS) { const move = Math.min(s.storage[p.id], Math.max(0, capacity(s) - s.stock[p.id])); if (move > 0) { s.storage[p.id] -= move; s.stock[p.id] += move; refreshProduct(s, PRODUCTS.indexOf(p)); } }
    if (s.money > 450 && s.level < 3 && Math.random() < 0.3) { s.money -= 200; s.level++; s.rep += 2; refreshStore(s); }
    if (s.money > 300 && s.decor < 3) { s.money -= 100; s.decor++; }
  }
}
function restockPlayer() {
  const s = STORES[0];
  for (const p of PRODUCTS) { const move = Math.min(s.storage[p.id], Math.max(0, capacity(s) - s.stock[p.id])); s.storage[p.id] -= move; s.stock[p.id] += move; refreshProduct(s, PRODUCTS.indexOf(p)); }
}
function upgrade(key) {
  const id = player(), s = STORES[0];
  if (!id) return;
  if (W.ended) { msg(id, "The story has ended. Reload World Code to replay.", "yellow"); return; }
  if (key == "restock") { restockPlayer(); msg(id, "Shelves restocked from storage.", "lime"); openMenu(id, "upgrades"); return; }
  if (key == "priceUp") { s.price = Math.min(1.5, Math.round((s.price + 0.1) * 100) / 100); openMenu(id, "upgrades"); return; }
  if (key == "priceDown") { s.price = Math.max(0.7, Math.round((s.price - 0.1) * 100) / 100); openMenu(id, "upgrades"); return; }
  let cost = 0, max = 3;
  if (key == "shelving") cost = 150 * s.level;
  if (key == "storage") cost = 120 * s.storageLevel;
  if (key == "decor") cost = 100 * s.decor;
  if (key == "security") cost = 140 * (s.security + 1);
  if ((key == "shelving" && s.level >= max) || (key == "storage" && s.storageLevel >= max) || (key == "decor" && s.decor >= max) || (key == "security" && s.security >= max)) { msg(id, "That upgrade is already maxed.", "red"); return; }
  if (s.money < cost) { msg(id, "Not enough cash. Need $" + cost + ".", "red"); return; }
  s.money -= cost;
  if (key == "shelving") { s.level++; refreshStore(s); }
  if (key == "storage") { s.storageLevel++; api.setBlock(s.x2 - 1, 1 + s.storageLevel, s.z1 + 1, "Chest"); }
  if (key == "decor") { s.decor++; api.setBlock(s.door[0] - 1, 3, s.door[2], s.decor % 2 ? "Green Wool" : "Red Wool"); }
  if (key == "security") { s.security++; api.setBlock(s.x1 + 1, 2, s.z1 + 1, "Glow Lamp"); api.setBlock(s.x2 - 1, 2, s.z1 + 1, "Glow Lamp"); }
  api.playSound(id, "exp_levelup", 0.8, 1);
  msg(id, key + " upgraded for $" + cost + ".", "lime");
  openMenu(id, key == "security" ? "security" : "upgrades");
}
function quick(id) {
  api.setClientOption(id, "customButtons", [
    { id: "quick:market", icon: "cart", keycode: "KeyM", description: "Market" },
    { id: "quick:orders", icon: "box", keycode: "KeyO", description: "Orders" },
    { id: "quick:upgrades", icon: "hammer", keycode: "KeyU", description: "Upgrades" },
    { id: "quick:wishlist", icon: "gift", keycode: "KeyW", description: "Wishlist" },
    { id: "quick:help", icon: "question", keycode: "KeyH", description: "Help" }
  ]);
}
function buttons(id, list) { api.setClientOption(id, "customButtons", list); }
function b(id, icon, key, description) { return { id, icon, keycode: key, description }; }
function panel(id, title, lines) {
  msg(id, title, "#fbbf24");
  for (const line of lines) msg(id, line, "white");
}
function openMenu(id, page) {
  if (!id) return;
  P(id).menu = page;
  const s = STORES[0];
  if (page == "main") {
    panel(id, "SPIRIT CHRISTMAS - $" + s.money + " | Rep " + Math.round(s.rep), ["Shelves: " + shelfTotal(s), "Storage: " + storageTotal(s), "Choose an action."]);
    buttons(id, [b("go:market","cart","Digit1","Market"),b("go:orders","box","Digit2","Orders"),b("go:upgrades","hammer","Digit3","Upgrades"),b("go:security","shield","Digit4","Security"),b("go:wishlist","gift","Digit5","Wishlist"),b("go:rankings","star","Digit6","Rankings"),b("go:help","question","Digit7","Help"),b("close","xmark","Digit0","Close")]);
  }
  if (page == "market") {
    const lines = PRODUCTS.map((p, i) => (i + 1) + ". " + p.name + " - $" + (p.cost * 5) + " for 5 ( sells $" + Math.round(p.price * s.price) + ")");
    panel(id, "SUPPLY MARKET - $" + s.money, lines);
    const list = PRODUCTS.map((p, i) => b("buy:" + i, "cart", "Digit" + (i + 1), p.name + " x5 $" + p.cost * 5));
    list.push(b("back", "arrow-left", "Digit0", "Back"));
    buttons(id, list);
  }
  if (page == "orders") {
    panel(id, "DELIVERY ORDERS", ORDERS.length ? ORDERS.map(o => o.id + ": " + PRODUCTS[o.product].name + " x" + o.qty + " - " + o.status) : ["No active orders."]);
    buttons(id, [b("orders:track","list","Digit1","Track orders"),b("orders:bulk","box","Digit2","Bulk order: 20 Toy Trains"),b("orders:cancel","xmark","Digit3","Cancel first order"),b("back","arrow-left","Digit0","Back")]);
  }
  if (page == "upgrades") {
    panel(id, "STORE UPGRADES", ["Shelving Lv " + s.level + " | Storage Lv " + s.storageLevel + " | Decor Lv " + s.decor, "Price multiplier: " + s.price, "Restocking moves storage onto shelves."]);
    buttons(id, [b("upgrade:restock","box","Digit1","Restock shelves"),b("upgrade:shelving","layer-group","Digit2","Shelving $" + 150 * s.level),b("upgrade:storage","box","Digit3","Storage $" + 120 * s.storageLevel),b("upgrade:decor","tree","Digit4","Decorations $" + 100 * s.decor),b("priceDown","minus","Digit5","Price -10%"),b("priceUp","plus","Digit6","Price +10%"),b("back","arrow-left","Digit0","Back")]);
  }
  if (page == "security") {
    panel(id, "SECURITY - Level " + s.security, ["Guards reduce raid losses and can scare the Grinch.", "Security lights and guards are real simulation values."]);
    buttons(id, [b("upgrade:security","shield","Digit1","Install security $" + 140 * (s.security + 1)),b("security:status","shield","Digit2","Guard status"),b("back","arrow-left","Digit0","Back")]);
  }
  if (page == "wishlist") {
    panel(id, "CHILDREN'S WISHLIST", GIFTS.map(g => g.name + ": " + (g.bought ? "wrapped gift ready" : "$" + (g.cost + g.wrap) + " including wrapping")));
    const list = [];
    for (let i = 0; i < GIFTS.length; i++) if (!GIFTS[i].bought) list.push(b("gift:" + i, "gift", "Digit" + (i + 1), "Buy " + GIFTS[i].name + " gift $" + (GIFTS[i].cost + GIFTS[i].wrap)));
    list.push(b("back", "arrow-left", "Digit0", "Back"));
    buttons(id, list);
  }
  if (page == "rankings") { rankings(id); buttons(id, [b("rankings:refresh","sync","Digit1","Refresh rankings"),b("back","arrow-left","Digit0","Back")]); }
  if (page == "help") {
    panel(id, "HOW TO PLAY", ["E: checkout, market keeper, children, crates, Grinch.", "M market | O orders | U upgrades | W wishlist | H help", "Buy supplies, collect crates, restock shelves, serve customers.", "Explore the clock tower, lake bridge, station, warehouse, keep and mountain cave.", "Buy and wrap both gifts, then sleep in the store bed at night.", "Grinch raids by day. Krampus is rare at night. Reach lit safe zones."]);
    buttons(id, [b("back", "arrow-left", "Digit0", "Back")]);
  }
}
function closeMenu(id) { P(id).menu = null; quick(id); msg(id, "Menu closed.", "white"); }
function rankings(id) {
  const sorted = STORES.map((s, i) => ({ name: s.name, money: s.money, revenue: s.revenue || 0, rep: s.rep, decor: s.decor })).sort((a, b) => b.money - a.money);
  panel(id, "LOCAL STORE RANKINGS", sorted.map((s, i) => (i + 1) + ". " + s.name + " - $" + s.money + " | Revenue $" + s.revenue + " | Rep " + Math.round(s.rep) + " | Decor " + s.decor));
}
function orderProduct(pi, qty) {
  const id = player(), s = STORES[0], p = PRODUCTS[pi];
  if (!id || !p) return;
  if (W.ended) { msg(id, "The story has ended. Reload World Code to replay.", "yellow"); return; }
  const cost = p.cost * qty;
  if (s.money < cost) { msg(id, "Not enough cash for that order.", "red"); return; }
  s.money -= cost;
  const order = { id: ++orderSeq, product: pi, qty, cost, mode: qty >= 20 ? "train" : "truck", status: "queued" };
  ORDERS.push(order);
  if (order.mode == "train") dispatchTrain(order); else dispatchTruck(order);
  api.playSound(id, "chestOpen", 0.7, 1);
  msg(id, "Ordered " + p.name + " x" + qty + " for $" + cost + ". " + (order.mode == "train" ? "Train" : "Truck") + " dispatched.", "lime");
  openMenu(id, "orders");
}
function cancelOrder() {
  const id = player(), o = ORDERS.find(o => o.status == "queued" || o.status == "in_transit");
  if (!id || !o) { msg(id, "No cancellable order.", "red"); return; }
  o.status = "cancelled";
  STORES[0].money += Math.floor(o.cost / 2);
  for (let i = VEHICLES.length - 1; i >= 0; i--) if (VEHICLES[i].order === o) removeVehicle(VEHICLES[i]);
  msg(id, "Order cancelled. 50% refunded.", "yellow");
  openMenu(id, "orders");
}
function buyGift(i) {
  const id = player(), g = GIFTS[i];
  if (!id || !g) return;
  if (W.ended) { msg(id, "The story has ended. Reload World Code to replay.", "yellow"); return; }
  if (g.bought) { msg(id, g.name + "'s gift is already wrapped.", "yellow"); return; }
  const cost = g.cost + g.wrap;
  if (STORES[0].money < cost) { msg(id, "Need $" + cost + " for " + g.name + "'s gift and wrapping.", "red"); return; }
  STORES[0].money -= cost; g.bought = true;
  const x = i == 0 ? 2 : 3;
  api.setBlock(x, 2, 2, i == 0 ? "Pink Wool" : "Blue Wool");
  api.setBlock(x, 3, 2, "Block of Gold");
  burst([x, 3, 2], "pinkFirecrackerLarge");
  api.playSound(id, "exp_levelup", 0.8, 1);
  msg(id, g.name + "'s gift is wrapped!", "lime");
  if (GIFTS.every(g => g.bought)) broadcast("Both gifts are ready. Sleep in the store bed at night for Christmas morning!", "#fbbf24");
  openMenu(id, "wishlist");
}
function vehicleParts(kind) {
  if (kind == "train") return [
    { o: [-4,1,0], w: 3, h: 1.4, d: 2, c: [180,40,50] }, { o: [-4,2,0], w: 1.4, h: 1, d: 1.4, c: [50,80,180] },
    { o: [0,1,0], w: 3, h: 1.2, d: 2, c: [120,70,30] }, { o: [4,1,0], w: 3, h: 1.2, d: 2, c: [120,70,30] },
    { o: [-4,0.4,1], w: 0.6, h: 0.6, d: 0.4, c: [20,20,20] }, { o: [0,0.4,1], w: 0.6, h: 0.6, d: 0.4, c: [20,20,20] }, { o: [4,0.4,1], w: 0.6, h: 0.6, d: 0.4, c: [20,20,20] }
  ];
  return [
    { o: [0,1,1.4], w: 1.8, h: 1.2, d: 1.4, c: [180,40,50] }, { o: [0,1.2,-0.8], w: 2, h: 1.5, d: 2.4, c: [120,70,30] },
    { o: [-0.8,0.4,1], w: 0.5, h: 0.5, d: 0.5, c: [20,20,20] }, { o: [0.8,0.4,1], w: 0.5, h: 0.5, d: 0.5, c: [20,20,20] },
    { o: [-0.8,0.4,-1], w: 0.5, h: 0.5, d: 0.5, c: [20,20,20] }, { o: [0.8,0.4,-1], w: 0.5, h: 0.5, d: 0.5, c: [20,20,20] }
  ];
}
function makeVehicle(kind, order, route) { const v = { kind, order, route, stopIndex: 1, x: route[0].x, y: 2, z: route[0].z, heading: 0, speed: kind == "train" ? 8 : 6, parts: [], done: false }; VEHICLES.push(v); return v; }
function dispatchTruck(order) { makeVehicle("truck", order, [{ x: -36, z: 34, action: "start" }, { x: -15, z: 8, action: "deliver", crate: [-15, 2, 8] }, { x: -36, z: 34, action: "done" }]); }
function dispatchTrain(order) { makeVehicle("train", order, [{ x: -44, z: 35, action: "start" }, { x: 0, z: 35, action: "deliver", crate: [0, 2, 32] }, { x: 44, z: 35, action: "done" }]); }
function ensureVehicle(v) {
  if (v.parts.length || !api.isBlockInLoadedChunk(Math.floor(v.x), 2, Math.floor(v.z))) return;
  const ids = [];
  for (const p of vehicleParts(v.kind)) { const id = api.attemptCreateMeshEntity("Box", { width: p.w, height: p.h, depth: p.d, diffuseColor: p.c }, ""); if (id == null) { for (const q of ids) api.deleteMeshEntity(q); return; } ids.push(id); }
  v.parts = ids;
}
function partPosition(v, o) { const c = Math.cos(v.heading), s = Math.sin(v.heading); return [v.x + o[0] * c + o[2] * s, v.y + o[1], v.z - o[0] * s + o[2] * c]; }
function removeVehicle(v) { for (const id of v.parts) api.deleteMeshEntity(id); v.done = true; const i = VEHICLES.indexOf(v); if (i >= 0) VEHICLES.splice(i, 1); }
function updateVehicle(v, dt) {
  ensureVehicle(v);
  if (v.done) return;
  const target = v.route[v.stopIndex];
  if (!target) { removeVehicle(v); return; }
  const dx = target.x - v.x, dz = target.z - v.z, d = Math.sqrt(dx * dx + dz * dz);
  if (d < 0.5) {
    if (target.action == "deliver" && v.order) spawnCrate(v.order, target.crate);
    v.stopIndex++;
    if (v.stopIndex >= v.route.length) {
      if (!v.order) { v.stopIndex = 1; v.x = v.route[0].x; v.z = v.route[0].z; }
      else removeVehicle(v);
    }
    return;
  }
  const step = Math.min(v.speed * dt, d);
  v.x += dx / d * step; v.z += dz / d * step; v.heading = Math.atan2(dx, dz);
  for (let i = 0; i < v.parts.length; i++) { const p = vehicleParts(v.kind)[i], pos = partPosition(v, p.o); api.setPosition(v.parts[i], pos[0], pos[1], pos[2]); }
}
function spawnCrate(order, pos) {
  if (order.status == "stolen" || order.status == "collected") return;
  order.status = "awaiting_collection";
  CRATES.push({ order, x: pos[0], y: pos[1], z: pos[2], id: null });
  broadcast("Delivery arrived: " + PRODUCTS[order.product].name + " x" + order.qty + ". Collect the crate.", "#fbbf24");
}
function ensureCrate(c) {
  if (c.id || !api.isBlockInLoadedChunk(c.x, c.y, c.z)) return;
  const id = api.attemptCreateMeshEntity("BloxdBlock", { blockName: "Chest", size: 0.8 }, "Delivery Crate");
  if (id == null) return;
  c.id = id; api.setPosition(id, c.x, c.y, c.z); interact(id, "Collect delivery");
}
function collectCrate(c) {
  const id = player(), s = STORES[0], o = c.order, p = PRODUCTS[o.product];
  if (!id || !c.id) return;
  const cap = 20 + s.storageLevel * 20;
  if (storageTotal(s) + o.qty > cap) { msg(id, "Storage is full. Restock or upgrade storage first.", "red"); return; }
  s.storage[p.id] += o.qty; o.status = "collected";
  api.deleteMeshEntity(c.id);
  const i = CRATES.indexOf(c); if (i >= 0) CRATES.splice(i, 1);
  api.playSound(id, "pickUp", 0.8, 1); burst([c.x, c.y + 1, c.z], "yellowFirecrackerSmall");
  msg(id, "Collected " + p.name + " x" + o.qty + ". Restock your shelves.", "lime");
}
function stealCrate(c) {
  const o = c.order; o.status = "stolen";
  if (c.id) api.deleteMeshEntity(c.id);
  const i = CRATES.indexOf(c); if (i >= 0) CRATES.splice(i, 1);
  broadcast("The Grinch stole a delivery crate!", "red");
}
function spawnGrinch() {
  const n = NPCS.find(n => n.role == "grinch");
  if (n.id) api.deleteEntity(n.id);
  n.active = true; n.id = null; n.dest = null; n.destType = null; n.x = -26; n.z = -20; n.state = "walk";
  const roll = Math.random();
  if (roll < 0.25 && CRATES.length) { n.destType = "delivery"; send(n, CRATES[0].x, CRATES[0].z, "delivery"); }
  else { n.destStore = Math.floor(Math.random() * STORES.length); send(n, STORES[n.destStore].npcSpot[0], STORES[n.destStore].npcSpot[2], "store", n.destStore); }
  broadcast("The Grinch is raiding the town! Protect your store and deliveries.", "red");
  sfx([n.x, n.y, n.z], "laugh1", 1);
}
function scareGrinch(auto) {
  const n = NPCS.find(n => n.role == "grinch");
  if (!n.active || !n.id || n.state == "flee") return;
  n.state = "flee"; send(n, -26, -20, "flee");
  broadcast(auto ? "A security guard scared the Grinch away!" : "You scared the Grinch away!", "lime");
  sfx([n.x, n.y, n.z], "laugh2", 0.8); burst([n.x, n.y + 1, n.z], "greenFirecrackerLarge");
}
function grinchArrive(n) {
  if (n.state == "flee") { despawnNPC(n); W.grinchNext = api.now() + 60000 + Math.random() * 60000; return; }
  if (n.destType == "delivery") {
    if (!CRATES.length) { n.state = "flee"; send(n, -26, -20, "flee"); return; }
    stealCrate(CRATES[0]);
  } else {
    const s = STORES[n.destStore];
    if (!s) { n.state = "flee"; send(n, -26, -20, "flee"); return; }
    const choices = PRODUCTS.filter(p => s.stock[p.id] > 0);
    if (choices.length) { const p = choices[Math.floor(Math.random() * choices.length)]; s.stock[p.id] = Math.max(0, s.stock[p.id] - 2); refreshProduct(s, PRODUCTS.indexOf(p)); }
    s.money = Math.max(0, s.money - 20); s.rep = Math.max(0, s.rep - 2);
    if (n.destStore === 0) { const id = player(); if (id) msg(id, "The Grinch stole stock and $20 from your store!", "red"); }
  }
  n.state = "steal"; n.timer = 3; animateNPC(n,"idle");
}
function updateGrinch(n, dt) {
  if (n.state == "steal") { n.timer -= dt; if (n.timer <= 0) { n.state = "flee"; send(n, -26, -20, "flee"); } return; }
  if (!n.dest) return;
  const dx = n.dest[0] - n.x, dz = n.dest[1] - n.z, d = Math.sqrt(dx * dx + dz * dz);
  if (d < 0.5) { grinchArrive(n); return; }
  const step = Math.min(n.speed * dt, d); n.x += dx / d * step; n.z += dz / d * step; face(n, dx, dz);
  api.setPosition(n.id, n.x, n.y + Math.abs(Math.sin(api.now() / 120)) * 0.08, n.z);
}
function spawnKrampus() {
  const n = NPCS.find(n => n.role == "krampus");
  if (n.id) api.deleteEntity(n.id);
  n.active = true; n.id = null; n.dest = null; n.x = -36; n.z = -34; n.state = "chase";
  W.krampusTimer = 30;
  broadcast("Krampus is in the town. Reach a lit store or a guard's safe zone!", "red");
  sfx([n.x, n.y, n.z], "horrorMaleDrone", 1);
  const id = player(); if (id) { api.setClientOption(id, "music", "The Suspense Ambient"); api.shakePlayerCamera(id, 1, 1200); }
}
function leaveKrampus() {
  const n = NPCS.find(n => n.role == "krampus");
  if (!n.active) return;
  n.state = "flee"; send(n, -36, -34, "flee");
}
function updateKrampus(n, dt) {
  if (n.state == "flee") {
    const dx = n.dest[0] - n.x, dz = n.dest[1] - n.z, d = Math.sqrt(dx * dx + dz * dz);
    if (d < 0.5) { despawnNPC(n); W.krampusNextDay = W.day + 2; const id = player(); if (id) api.setClientOption(id, "music", "snowflake-Ethereal-Space"); return; }
    const step = Math.min(n.speed * dt, d); n.x += dx / d * step; n.z += dz / d * step; api.setPosition(n.id, n.x, n.y, n.z); return;
  }
  W.krampusTimer -= dt;
  const id = player();
  if (W.krampusTimer <= 0 || !id) { leaveKrampus(); return; }
  const pos = api.getPosition(id), dx = pos[0] - n.x, dz = pos[2] - n.z, d = Math.sqrt(dx * dx + dz * dz);
  const store = STORES[0], safeStore = Math.abs(pos[0] - store.center[0]) < 8 && Math.abs(pos[2] - store.center[2]) < 8;
  let safeGuard = false;
  for (const g of NPCS) if (g.role == "guard" && g.id) { const gp = api.getPosition(g.id); if (Math.abs(gp[0] - pos[0]) < 5 && Math.abs(gp[2] - pos[2]) < 5) safeGuard = true; }
  if (safeStore || safeGuard) { msg(id, "You reached a safe zone. Krampus disappears into the dark.", "lime"); leaveKrampus(); return; }
  if (d < 2) {
    const hp = Math.max(0, api.getHealth(id) - 15);
    api.setHealth(id, hp); api.shakePlayerCamera(id, 1, 500); api.playSound(id, "horrorFright", 1);
    STORES[0].money = Math.max(0, STORES[0].money - 25);
    msg(id, "Krampus struck you! -15 health and -$25.", "red");
    if (hp <= 0) api.forceRespawn(id, [store.center[0], 3, store.center[2]]);
    leaveKrampus(); return;
  }
  const step = Math.min(n.speed * dt, d); n.x += dx / d * step; n.z += dz / d * step; face(n, dx, dz);
  api.setPosition(n.id, n.x, n.y + Math.abs(Math.sin(api.now() / 100)) * 0.1, n.z);
}
function eventTick(now) {
  if (W.ended) return;
  if (!W.grinchNext) W.grinchNext = now + 45000 + Math.random() * 45000;
  if (W.phase == "day" && !W.grinchWarning) {
    const g = NPCS.find(n => n.role == "grinch");
    if (now >= W.grinchNext && !g.active) { W.grinchWarning = true; W.grinchWarnEnd = now + 10000; broadcast("Strange laughter and footprints... a raid is coming.", "yellow"); sfx([0, 2, 0], "laugh3", 0.8); }
  }
  if (W.grinchWarning && now >= W.grinchWarnEnd) { W.grinchWarning = false; spawnGrinch(); }
  const g = NPCS.find(n => n.role == "grinch");
  if (g.active && g.id && (g.state == "walk" || g.state == "steal")) {
    for (const guard of NPCS) if (guard.role == "guard" && guard.id && guard.active) {
      const gp = api.getPosition(guard.id), d = Math.abs(gp[0] - g.x) + Math.abs(gp[2] - g.z);
      if (d < 4 && Math.random() < 0.25 + STORES[0].security * 0.1) scareGrinch(true);
      else if (d >= 4 && guard.state != "walk") send(guard, g.x, g.z, "patrol");
    }
  }
  if (W.phase == "night" && W.day >= W.krampusNextDay && !W.krampusWarning) {
    const k = NPCS.find(n => n.role == "krampus");
    if (!k.active && Math.random() < 0.015) { W.krampusWarning = true; W.krampusWarnEnd = now + 8000; broadcast("Chains scrape somewhere in the abandoned building...", "red"); sfx([-38, 2, -32], "cryptWhoosh", 1); }
  }
  if (W.krampusWarning && now >= W.krampusWarnEnd) { W.krampusWarning = false; spawnKrampus(); }
}
function dawn() {
  if (W.ended) return;
  W.krampusWarning = false;
  const kr = NPCS.find(n => n.role == "krampus");
  if (kr.active) leaveKrampus();
  W.day++; W.phase = "day"; W.t = 0;
  for (const n of NPCS) if (n.role == "customer") { n.budget = 80 + Math.random() * 60; send(n, n.home[0], n.home[1], "home"); }
  broadcast("Day " + W.day + " dawns over the Frozen Vale.", "#9fd8ff");
  for (const id of api.getPlayerIds()) api.setClientOption(id, "music", "Adigold - Frozen Skies");
  if (W.day > TOTAL_DAYS) endGame();
}
function dusk() {
  W.grinchWarning = false;
  W.phase = "night"; W.t = 0;
  broadcast("Night falls. Sleep in the store bed to skip to dawn. Be careful.", "#aaddff");
  for (const id of api.getPlayerIds()) api.setClientOption(id, "music", "snowflake-Ethereal-Space");
  for (const n of NPCS) if (n.role == "customer") send(n, n.home[0], n.home[1], "home");
}
function endGame() {
  W.ended = true; W.phase = "ended";
  W.grinchWarning = false; W.krampusWarning = false;
  for (const n of NPCS) if ((n.role == "grinch" || n.role == "krampus") && n.active) despawnNPC(n);
  const win = GIFTS.every(g => g.bought) && STORES[0].money >= 100;
  broadcast(win ? "CHRISTMAS MORNING! Mia and Leo wake up to wrapped gifts. You did it!" : "CHRISTMAS MORNING. The gifts were not ready this year.", win ? "#fbbf24" : "red");
  for (const id of api.getPlayerIds()) { api.setClientOption(id, "music", "TownTheme"); api.queueMiddleTextUpper(id, win ? "CHRISTMAS MORNING" : "THE GIFTS WERE NOT READY", 8000); }
  if (win) { for (let i = 0; i < 8; i++) burst([Math.floor(Math.random() * 20 - 10), 8 + Math.random() * 6, Math.floor(Math.random() * 20 - 10)], "defaultFirecrackerLarge"); api.broadcastSound("crowdCheer", 1, 1); }
}
function sleep(id) {
  if (W.ended) { msg(id, "The story has ended. Reload World Code to replay.", "yellow"); return; }
  if (W.phase != "night") { msg(id, "You can only sleep at night.", "white"); return; }
  api.setClientOption(id, "gameCamera", { mode: "default", transition: { colour: "#0b1026", outMs: 500, holdMs: 800, inMs: 500 } });
  dawn();
}
function objective() {
  if (W.ended) return "Story ended - reload World Code to replay";
  if (GIFTS.every(g => g.bought)) return "Sleep in the store bed at night for Christmas morning";
  if (W.day >= TOTAL_DAYS) return "Final day: buy and wrap both children's gifts";
  return "Earn cash, restock shelves, and buy gifts for Mia and Leo";
}
function startIntro(id) {
  P(id).intro = { t: 0, n: 0 };
  const lines = ["Welcome to SPIRIT CHRISTMAS. Explore the shops, houses, clock tower and frozen lake.", "Earn money, order supplies, and meet the townsfolk on their daily routines.", "The Grinch and Krampus are real. Be careful at night.", "Buy wrapped gifts for Mia and Leo before Christmas morning."];
  P(id).introLines = lines;
  api.setClientOption(id, "gameCamera", { mode: "path", keyframes: [
    { timeMs: 0, position: [0,42,62], lookAt: [0,6,0] },
    { timeMs: 4000, position: [-30,20,20], lookAt: [-15,3,0] },
    { timeMs: 8000, position: [30,20,20], lookAt: [15,3,0] },
    { timeMs: 12000, position: [0,24,44], lookAt: [0,3,34] },
    { timeMs: 16000, position: [0,30,44], lookAt: [0,8,0] }],
    transition: { colour: "#0b1026", outMs: 800, holdMs: 300, inMs: 1500 }, letterbox: true, hideHud: true });
}
function endIntro(id) {
  P(id).intro = null;
  api.setClientOption(id, "gameCamera", { mode: "default", transition: { colour: "#0b1026", outMs: 600, holdMs: 200, inMs: 800 } });
  api.setClientOption(id, "dialogue", null);
  msg(id, "E: checkout, market, children, crates. M/O/U/W/H open menus.", "white");
}
function hudTick(now) {
  for (const id of api.getPlayerIds()) {
    const p = P(id), s = STORES[0];
    if (p.sayUntil && now > p.sayUntil) { api.setClientOption(id, "dialogue", null); p.sayUntil = 0; }
    api.setClientOptions(id, { headerChips: ["$" + s.money, "Day " + W.day + " " + (W.phase == "day" ? "Day" : W.phase == "night" ? "Night" : "End"), "Rep " + Math.round(s.rep), "Shelves " + shelfTotal(s)], RightInfoText: objective() });
    api.setClientOption(id, "showProgressBar", true);
    const fraction = W.phase == "day" ? Math.min(1, W.t / DAY_MS) : W.phase == "night" ? Math.min(1, W.t / NIGHT_MS) : 1;
    api.progressBarUpdate(id, fraction, 1000);
    if (W.krampusWarning || (NPCS.find(n => n.role == "krampus").active)) api.setClientOption(id, "cameraTint", [0.15, 0.1, 0.2, 0.35]);
    else if (W.phase == "night") api.setClientOption(id, "cameraTint", [0.1, 0.15, 0.3, 0.15]);
    else api.setClientOption(id, "cameraTint", null);
  }
  for (const m of [[0,10,0]]) api.playParticleEffect({ texture: "snowflake", pos1: [-20,2,-20], pos2: [20,16,20], dir1: [-1,-1,-1], dir2: [1,-0.2,1], minLifeTime: 4, maxLifeTime: 6, minEmitPower: 0.2, maxEmitPower: 0.8, minSize: 0.15, maxSize: 0.35, gravity: [0,-1.5,0], velocityGradients: [{ timeFraction: 0, factor: 1, factor2: 1 }], colorGradients: [{ timeFraction: 0, minColor: [255,255,255,0.9] }], blendMode: 1, manualEmitCount: 20 });
}
api.setMaxPlayers(1, 1);
makeVehicle("train", null, [{ x: -44, z: 35, action: "start" }, { x: 0, z: 35, action: "ambient" }, { x: 44, z: 35, action: "done" }]);
onPlayerJoin = (id) => {
  const p = P(id);
  p.menu = null; p.intro = null;
  api.setClientOptions(id, { canChange: false, music: W.phase == "day" ? "Adigold - Frozen Skies" : "snowflake-Ethereal-Space", musicVolumeLevel: 0.5 });
  quick(id);
  api.setPosition(id, SPAWN[0], SPAWN[1], SPAWN[2]);
  api.setCameraDirection(id, [0, -0.2, -1]);
  msg(id, "Welcome to SPIRIT CHRISTMAS!", "#9fd8ff");
  if (!W.introShown && !W.ended) { W.introShown = true; startIntro(id); } else msg(id, "Objective: " + objective(), "white");
  api.setClientOption(id, "groundArrowPath", { target: [-15, 2, 4], colour: "#fbbf24" });
};
onPlayerLeave = (id) => { delete PS[id]; };
onPlayerDamagingMob = () => "preventDamage";
onPlayerChangeBlock = () => "preventChange";
onPlayerAltAction = (id, x, y, z, block, target) => {
  const p = P(id), now = api.now();
  if (now - p.lastAct < 800) return;
  if (target != null) {
    const n = NPCS.find(n => n.id === target);
    if (n) {
      p.lastAct = now;
      if (n.role == "market") { openMenu(id, "market"); return; }
      if (n.role == "child") { openMenu(id, "wishlist"); return; }
      if (n.role == "grinch") { const guards = NPCS.filter(g => g.role == "guard" && g.id).length, chance = 0.25 + STORES[0].security * 0.15 + guards * 0.2; if (Math.random() < chance) scareGrinch(false); else msg(id, "The Grinch slipped away. Upgrade security or bring a guard nearby.", "red"); return; }
      if (n.role == "krampus") { msg(id, "You cannot fight Krampus. Reach a lit store or a guard's safe zone!", "red"); return; }
      const lines = { owner: "My store is competing with yours. Keep up!", guard: "Stay near lit stores at night. I will watch the plaza.", delivery: "Crates must be collected before they can be restocked.", customer: "I found something festive for my family.", resident: "The lake bridge and clock tower are worth exploring.", child: "I have a wishlist!" };
      say(id,n.name,lines[n.role] || "Merry Christmas!");
      try { api.animateEntity(target, "head_wave", 0, 1); } catch (e) {}
      return;
    }
    const c = CRATES.find(c => c.id === target);
    if (c) { p.lastAct = now; collectCrate(c); return; }
    if (target === STORES[0].checkout) { p.lastAct = now; openMenu(id, "main"); return; }
  }
  if (x == null) return;
  if (isBed(x, y, z)) { p.lastAct = now; sleep(id); }
};
function isBed(x, y, z) { return x == BED[0] && y == BED[1] && z == BED[2]; }
onPlayerPressedButton = (id, btn) => {
  const p = P(id);
  if (p.intro) { endIntro(id); return; }
  if (btn == "close") { closeMenu(id); return; }
  if (btn == "back") { openMenu(id, "main"); return; }
  if (btn.startsWith("quick:")) { openMenu(id, btn.slice(6)); return; }
  if (btn.startsWith("go:")) { openMenu(id, btn.slice(3)); return; }
  if (btn.startsWith("buy:")) { orderProduct(Number(btn.slice(4)), 5); return; }
  if (btn.startsWith("upgrade:")) { upgrade(btn.slice(8)); return; }
  if (btn == "priceUp" || btn == "priceDown") { upgrade(btn); return; }
  if (btn == "gift:0" || btn == "gift:1") { buyGift(Number(btn.slice(5))); return; }
  if (btn == "orders:track") { panel(id, "DELIVERY ORDERS", ORDERS.length ? ORDERS.map(o => o.id + ": " + PRODUCTS[o.product].name + " x" + o.qty + " - " + o.status) : ["No active orders."]); return; }
  if (btn == "orders:bulk") { orderProduct(4, 20); return; }
  if (btn == "orders:cancel") { cancelOrder(); return; }
  if (btn == "rankings:refresh") { rankings(id); return; }
  if (btn == "security:status") { const guards = NPCS.filter(n => n.role == "guard"); panel(id, "GUARD STATUS", guards.map(g => g.name + ": " + (g.active ? g.state : "offline") + " at " + Math.round(g.x) + "," + Math.round(g.z))); return; }
};
let accNPC = 0, accAI = 0, accEvent = 0, accFast = 0;
tick = (ms) => {
  const now = api.now();
  accFast += ms;
  if (accFast >= 250) {
    accFast = 0;
    for (const id of api.getPlayerIds()) {
      const p = P(id);
      if (p.intro) {
        const t = p.intro.t += 250, times = [1000, 5000, 9000, 13000];
        if (p.intro.n < times.length && t > times[p.intro.n]) { say(id, "Keeper", p.introLines[p.intro.n]); p.intro.n++; }
        if (t > 16000) endIntro(id);
      }
      const pos = api.getPosition(id);
      if (pos[1] < -5) api.forceRespawn(id, SPAWN);
    }
  }
  if (!W.ended) {
    W.t += ms;
    if (W.phase == "day" && W.t >= DAY_MS) dusk();
    else if (W.phase == "night" && W.t >= NIGHT_MS) dawn();
  }
  let built = 0;
  for (let i = 0; i < J.length && built < 2; i++) { const j = J[i]; if (!api.isBlockInLoadedChunk(j.x1, 2, j.z1) || !api.isBlockInLoadedChunk(j.x2, 2, j.z2)) continue; j.fn(); J.splice(i, 1); i--; built++; }
  for (const e of ENT) { if (e.done || !api.isBlockInLoadedChunk(Math.floor(e.x), Math.floor(e.y), Math.floor(e.z))) continue; if (++e.tries > 60) { e.done = true; continue; } const id = e.make(); if (id == null) continue; api.setPosition(id, e.x, e.y, e.z); e.done = true; e.id = id; if (e.setup) e.setup(id); }
  for (const n of NPCS) ensureNPC(n);
  for (const c of CRATES) ensureCrate(c);
  accNPC += ms;
  if (accNPC >= 100) { const dt = accNPC / 1000; for (const n of NPCS) updateNPC(n,dt); for (const v of [...VEHICLES]) updateVehicle(v,dt); accNPC = 0; }
  accAI += ms;
  if (accAI >= 5000) { rivalTick(); accAI = 0; }
  accEvent += ms;
  if (accEvent >= 1000) { animateSigns(now); eventTick(now); hudTick(now); accEvent = 0; }
};
