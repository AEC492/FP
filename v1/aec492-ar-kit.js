/*!
 * AEC 492 AR Kit v1.0.0
 * Copyright (c) 2027 Dr. Salar Kamari, School of Construction and Design, The University of Southern Mississippi.
 * Licensed only for use by students and the instructor of AEC 492 (AI in Construction) for that course.
 * Do not copy, modify, redistribute or reuse this file or its textures. See LICENSE.txt next to this file.
 * Third-party parts and their licences: THIRD_PARTY_NOTICES.txt next to this file.
 */
(() => {
'use strict'
const M = {}
M['library'] = (() => {

const LIBRARY = [
  {id: 'brick-red', group: 'Masonry and cladding', name: 'Red face brick',
    looks: 'Red clay brick, modular 7-5/8" x 2-1/4", running bond, 3/8" gray mortar joints',
    kind: 'masonry', tex: 'brick_red', color: '#ffffff', rough: 0.85, normal: 1.1, env: 0.3,
    bricks: ['#8e3b2c', '#a24a36', '#7a3326', '#b0563f', '#94402f'], mortar: '#b9b6ae'},
  {id: 'brick-brown', group: 'Masonry and cladding', name: 'Brown face brick',
    looks: 'Dark brown clay brick, same size and bond as brick-red',
    kind: 'masonry', tex: 'brick_red', color: '#9c7a6c', rough: 0.85, normal: 1.1, env: 0.3,
    bricks: ['#5e4034', '#6f4c3e', '#4f362c', '#674536'], mortar: '#aaa69d'},
  {id: 'brick-tan', group: 'Masonry and cladding', name: 'Buff / tan face brick',
    looks: 'Light buff-tan clay brick with warm mortar, modular, running bond (the lighter brick)',
    kind: 'masonry', tex: 'brick_tan', color: '#ffffff', rough: 0.85, normal: 1.1, env: 0.3,
    bricks: ['#c9b08a', '#d6bf9a', '#b89c76', '#cfb48c'], mortar: '#cfc6b4'},
  {id: 'brick-white', group: 'Masonry and cladding', name: 'Painted white brick',
    looks: 'Modular brick painted off-white; joints still read as shadow lines',
    kind: 'masonry', tex: 'brick_red', color: '#ffffff', paint: '#ebe8e1', rough: 0.75, normal: 1.0, env: 0.35,
    bricks: ['#ebe8e1', '#e2dfd7', '#efece6'], mortar: '#d9d6cf'},
  {id: 'brick-black-white', group: 'Masonry and cladding', name: 'Black and white brick',
    looks: 'White modular brick in running bond with black brick trim: soldier courses at the base and over the openings, rowlock sills, toothed jambs',
    kind: 'masonry', tex: 'brick_red', color: '#ffffff', desat: 1, rough: 0.8, normal: 1.0, env: 0.3,
    bricks: ['#ecebe6', '#e4e2dc', '#efede8'], trim: ['#1f1f22', '#2a2a2e'], mortar: '#a9a7a2'},
  {id: 'stucco-white', group: 'Masonry and cladding', name: 'Stucco, off-white',
    looks: 'Three-coat stucco, sand finish, warm off-white',
    kind: 'cladding', tex: 'stucco', color: '#efe9dc', rough: 0.9, normal: 0.9, env: 0.3},
  {id: 'siding-white', group: 'Masonry and cladding', name: 'Lap siding, white',
    looks: 'Fiber-cement lap siding, 7" exposure, painted white',
    kind: 'cladding', tex: 'gypsum', color: '#f2f1ec', pattern: 'siding', pat: {exposure: 7}, rough: 0.6, normal: 0.4, env: 0.4},
  {id: 'siding-gray', group: 'Masonry and cladding', name: 'Lap siding, gray-blue',
    looks: 'Fiber-cement lap siding, 7" exposure, painted gray-blue',
    kind: 'cladding', tex: 'gypsum', color: '#8e99a1', pattern: 'siding', pat: {exposure: 7}, rough: 0.6, normal: 0.4, env: 0.4},
  {id: 'shingle-charcoal', group: 'Roofing', name: 'Asphalt shingles, charcoal',
    looks: 'Architectural (laminated) asphalt shingles, 5-5/8" exposure, charcoal blend',
    kind: 'roofing', tex: 'granule', color: '#8a8e93', pattern: 'shingle', pat: {exposure: 5.625}, rough: 0.9, normal: 1.4, env: 0.55},
  {id: 'shingle-brown', group: 'Roofing', name: 'Asphalt shingles, weathered wood',
    looks: 'Architectural asphalt shingles, 5-5/8" exposure, brown "weathered wood" blend',
    kind: 'roofing', tex: 'granule', color: '#a8917d', pattern: 'shingle', pat: {exposure: 5.625}, rough: 0.9, normal: 1.4, env: 0.55},
  {id: 'shingle-gray', group: 'Roofing', name: 'Asphalt shingles, light gray',
    looks: 'Architectural asphalt shingles, 5-5/8" exposure, light gray blend',
    kind: 'roofing', tex: 'granule', color: '#c2c4c4', pattern: 'shingle', pat: {exposure: 5.625}, rough: 0.9, normal: 1.4, env: 0.55},
  {id: 'metal-roof-gray', group: 'Roofing', name: 'Standing-seam metal roof',
    looks: 'Steel standing-seam roof, 16" panels, gray coil coating',
    kind: 'roofing', tex: 'metal', color: '#7f868c', pattern: 'seams', pat: {panel: 16}, rough: 0.4, metal: 0.55, normal: 0.3, env: 0.9},
  {id: 'drywall-white', group: 'Walls and ceilings', name: 'Gypsum board, painted white',
    looks: '1/2" gypsum board, eggshell paint, white; shown as studs, then board, then tape, then paint',
    kind: 'drywall', tex: 'gypsum', color: '#f3f1ec', rough: 0.85, normal: 0.5, env: 0.3},
  {id: 'drywall-greige', group: 'Walls and ceilings', name: 'Gypsum board, painted greige',
    looks: 'Same as drywall-white, painted a warm gray-beige',
    kind: 'drywall', tex: 'gypsum', color: '#d9d2c6', rough: 0.85, normal: 0.5, env: 0.3},
  {id: 'drywall-sage', group: 'Walls and ceilings', name: 'Gypsum board, painted sage',
    looks: 'Same as drywall-white, painted a soft gray-green',
    kind: 'drywall', tex: 'gypsum', color: '#c3cbb8', rough: 0.85, normal: 0.5, env: 0.3},
  {id: 'stud-framing', group: 'Walls and ceilings', name: '2x4 wood framing',
    looks: '2x4 SPF studs at 16" on center with plates; always shown as open framing',
    kind: 'framing', tex: 'lumber', color: '#ffffff', pattern: 'studs', rough: 0.7, normal: 0.6, env: 0.2},
  {id: 'osb-sheathing', group: 'Walls and ceilings', name: 'OSB sheathing',
    looks: '7/16" OSB in 4\' x 8\' sheets with visible joints',
    kind: 'sheathing', tex: 'osb', color: '#ffffff', pattern: 'panels', rough: 0.8, normal: 0.8, env: 0.2},
  {id: 'insulation-batt', group: 'Walls and ceilings', name: 'Batt insulation',
    looks: 'Kraft-faced fiberglass batts',
    kind: 'other', color: '#d7b27a', pattern: 'batt', rough: 0.95, env: 0.1},
  {id: 'oak-floor', group: 'Floors', name: 'Oak flooring, natural',
    looks: 'Solid oak plank flooring, 3-1/4" boards, natural satin finish',
    kind: 'flooring', tex: 'oak_floor', color: '#ffffff', rough: 0.45, normal: 0.6, env: 0.6},
  {id: 'oak-floor-dark', group: 'Floors', name: 'Oak flooring, dark stain',
    looks: 'Same boards as oak-floor with a dark walnut stain',
    kind: 'flooring', tex: 'oak_floor', color: '#7a5a45', rough: 0.4, normal: 0.6, env: 0.6},
  {id: 'vinyl-plank', group: 'Floors', name: 'Luxury vinyl plank, gray oak',
    looks: 'Luxury vinyl plank, 7" wide, gray-washed oak look',
    kind: 'flooring', tex: 'oak_floor', scale: 2.154, color: '#bdb8b0', desat: 0.6, rough: 0.5, normal: 0.4, env: 0.5},
  {id: 'tile-porcelain-gray', group: 'Floors', name: 'Porcelain tile, light gray 12x24',
    looks: 'Porcelain tile 12" x 24", light gray, 1/8" gray grout, half-offset rows',
    kind: 'tile', tex: 'gypsum', color: '#c9c7c2', pattern: 'tile', pat: {w: 24, h: 12, grout: 0.125, offset: 0.5, groutColor: '#8a8781'}, rough: 0.35, normal: 0.25, env: 0.7},
  {id: 'tile-porcelain-white', group: 'Floors', name: 'Porcelain tile, white 12x12',
    looks: 'Porcelain tile 12" x 12", white, 1/8" light gray grout (bathrooms)',
    kind: 'tile', tex: 'gypsum', color: '#efeeea', pattern: 'tile', pat: {w: 12, h: 12, grout: 0.125, offset: 0, groutColor: '#a9a69f'}, rough: 0.3, normal: 0.25, env: 0.75},
  {id: 'tile-porcelain-charcoal', group: 'Floors', name: 'Porcelain tile, charcoal 24x24',
    looks: 'Porcelain tile 24" x 24", charcoal, 1/8" dark grout',
    kind: 'tile', tex: 'concrete', color: '#6b6a68', pattern: 'tile', pat: {w: 24, h: 24, grout: 0.125, offset: 0, groutColor: '#3f3e3c'}, rough: 0.45, normal: 0.3, env: 0.5},
  {id: 'carpet-beige', group: 'Floors', name: 'Carpet, beige',
    looks: 'Cut-pile carpet, warm beige',
    kind: 'carpet', tex: 'carpet', color: '#d4c6ae', rough: 1.0, normal: 0.8, env: 0.1},
  {id: 'carpet-gray', group: 'Floors', name: 'Carpet, gray',
    looks: 'Cut-pile carpet, mid gray',
    kind: 'carpet', tex: 'carpet', color: '#a2a3a3', rough: 1.0, normal: 0.8, env: 0.1},
  {id: 'concrete-slab', group: 'Floors', name: 'Concrete slab',
    looks: 'Steel-troweled concrete slab on grade; poured dark and wet, dries over a week',
    kind: 'concrete', tex: 'concrete', color: '#ffffff', rough: 0.7, normal: 0.7, env: 0.4},
  {id: 'concrete-sealed', group: 'Floors', name: 'Sealed concrete floor',
    looks: 'Ground and sealed concrete floor finish, light gray, satin',
    kind: 'flooring', tex: 'concrete', color: '#e2dfd9', rough: 0.3, normal: 0.3, env: 0.7},
  {id: 'glass-clear', group: 'Doors and windows', name: 'Glass, insulated low-e',
    looks: 'Clear insulated low-e glass: see-through with sky reflections',
    kind: 'glass', color: '#3a5560', rough: 0.03, ior: 1.6, opacity: 0.28, env: 2.2, physical: true},
  {id: 'frame-white', group: 'Doors and windows', name: 'Window frame, white vinyl',
    looks: 'White vinyl window and door frames',
    kind: 'frame', color: '#f1f0eb', rough: 0.45, env: 0.5},
  {id: 'frame-bronze', group: 'Doors and windows', name: 'Window frame, bronze aluminum',
    looks: 'Dark bronze anodized aluminum frames',
    kind: 'frame', tex: 'metal', color: '#4a403a', rough: 0.35, metal: 0.6, normal: 0.2, env: 0.9},
  {id: 'frame-black', group: 'Doors and windows', name: 'Window frame, black',
    looks: 'Matte black frames',
    kind: 'frame', color: '#262626', rough: 0.5, env: 0.5},
  {id: 'door-painted-white', group: 'Doors and windows', name: 'Door, painted white',
    looks: 'Painted wood or fiberglass door, white semi-gloss',
    kind: 'door', tex: 'gypsum', color: '#f4f3ef', rough: 0.35, normal: 0.15, env: 0.6},
  {id: 'door-oak', group: 'Doors and windows', name: 'Door, stained oak',
    looks: 'Oak veneer door, medium stain, clear finish',
    kind: 'door', tex: 'oak_veneer', color: '#ffffff', rough: 0.4, normal: 0.5, env: 0.6},
  {id: 'door-red', group: 'Doors and windows', name: 'Door, painted red',
    looks: 'Front door painted deep red, semi-gloss',
    kind: 'door', tex: 'gypsum', color: '#7d2b26', rough: 0.3, normal: 0.15, env: 0.7},
  {id: 'trim-white', group: 'Trim and generic', name: 'Painted trim, white',
    looks: 'Painted trim, fascia and soffit, white semi-gloss',
    kind: 'trim', color: '#f3f2ee', rough: 0.45, env: 0.5},
  {id: 'paint-white', group: 'Trim and generic', name: 'Generic, white',
    looks: 'Plain off-white surface (for anything without a better match)',
    kind: 'paint', tex: 'gypsum', color: '#e8e6e1', rough: 0.8, normal: 0.3, env: 0.3},
  {id: 'paint-gray', group: 'Trim and generic', name: 'Generic, gray',
    looks: 'Plain mid-gray surface',
    kind: 'paint', tex: 'gypsum', color: '#9b9a97', rough: 0.8, normal: 0.3, env: 0.3},
  {id: 'wood-stained', group: 'Trim and generic', name: 'Stained wood',
    looks: 'Stained oak for cabinets, stairs or trim',
    kind: 'paint', tex: 'oak_veneer', color: '#a07a5a', rough: 0.5, normal: 0.5, env: 0.5},
]

const BY_ID = Object.fromEntries(LIBRARY.map(m => [m.id, m]))
const GUESS = [
  [/glass|glazing|pane/i, 'glass-clear'],
  [/shingle|asphalt|roof/i, 'shingle-charcoal'],
  [/metal roof|standing/i, 'metal-roof-gray'],
  [/brick|masonry/i, 'brick-red'],
  [/stucco|plaster.*ext/i, 'stucco-white'],
  [/siding|lap|hardie|fiber.?cement/i, 'siding-white'],
  [/oak|wood.*floor|hardwood|floor.*wood/i, 'oak-floor'],
  [/vinyl plank|lvp|lvt/i, 'vinyl-plank'],
  [/tile|porcelain|ceramic/i, 'tile-porcelain-gray'],
  [/carpet/i, 'carpet-beige'],
  [/concrete|slab|cement/i, 'concrete-slab'],
  [/gypsum|drywall|wallboard|sheetrock|ceiling|paint/i, 'drywall-white'],
  [/osb|sheathing|plywood/i, 'osb-sheathing'],
  [/stud|framing|lumber|timber/i, 'stud-framing'],
  [/insulation|batt/i, 'insulation-batt'],
  [/frame|sash|mullion|vinyl|aluminum|aluminium/i, 'frame-white'],
  [/door|panel/i, 'door-painted-white'],
  [/trim|fascia|soffit/i, 'trim-white'],
  [/wood|veneer|cabinet/i, 'wood-stained'],
]

const guessKitId = (name) => {
  const hit = GUESS.find(([re]) => re.test(name || ''))
  return hit ? hit[1] : 'paint-white'
}

return {LIBRARY, BY_ID, guessKitId}
})()
M['util'] = (() => {

const FT = 0.3048
const IN = 0.0254
const DAY_MS = 86400000

const $ = id => document.getElementById(id)

const esc = s => String(s === undefined || s === null ? '' : s)
  .replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]))

const money = (v, full = true) => {
  if (!Number.isFinite(v)) return '—'
  if (!full && Math.abs(v) >= 1e6) return `$${(v / 1e6).toFixed(2)}M`
  if (!full && Math.abs(v) >= 1e4) return `$${Math.round(v / 1e3)}K`
  return v.toLocaleString('en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: 0})
}
const parseDate = (s) => {
  if (s === undefined || s === null || s === '') return NaN
  if (typeof s === 'number') return s > 1e11 ? s : NaN
  const str = String(s).trim()
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(str)
  if (m) return Date.UTC(+m[1], +m[2] - 1, +m[3])
  m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(str)
  if (m) return Date.UTC(+m[3], +m[1] - 1, +m[2])
  const t = Date.parse(str)
  if (Number.isNaN(t)) return NaN
  const d = new Date(t)
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())
}

const fmtDate = (ms, opts) => new Date(ms).toLocaleDateString('en-US', {timeZone: 'UTC', ...opts})
const shortDate = ms => fmtDate(ms, {month: 'short', day: 'numeric', year: 'numeric'})
const elementKey = (v) => {
  if (v === undefined || v === null) return null
  const s = String(v).trim()
  const m = /(\d+)(?!.*\d)/.exec(s)
  return m ? String(Number(m[1])) : (s || null)
}

const loadScript = (src, {async = false, attrs = {}} = {}) => new Promise((resolve, reject) => {
  const s = document.createElement('script')
  s.src = src
  s.crossOrigin = 'anonymous'
  s.async = async
  Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v))
  s.onload = () => resolve(s)
  s.onerror = () => reject(new Error(`Could not load ${src}`))
  document.head.appendChild(s)
})

const fetchJSON = async (url, what) => {
  let r
  try {
    r = await fetch(url, {cache: 'no-cache'})
  } catch (e) {
    throw new Error(`${what}: could not load ${url} (${e.message})`)
  }
  if (!r.ok) throw new Error(`${what}: ${url} returned ${r.status}`)
  const text = await r.text()
  try {
    return JSON.parse(text)
  } catch (e) {
    throw new Error(`${what}: ${url} is not valid JSON (${e.message})`)
  }
}

const clamp = (x, a, b) => Math.min(b, Math.max(a, x))
const hash01 = (n) => {
  let x = (n | 0) ^ 0x9e3779b9
  x = Math.imul(x ^ (x >>> 16), 0x85ebca6b)
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35)
  x ^= x >>> 16
  return (x >>> 0) / 4294967296
}

return {FT, IN, DAY_MS, $, esc, money, parseDate, fmtDate, shortDate, elementKey, loadScript, fetchJSON, clamp, hash01}
})()
M['data'] = (() => {

const {BY_ID, guessKitId} = M['library']
const {DAY_MS, elementKey, parseDate} = M['util']

const pick = (o, keys) => {
  if (!o || typeof o !== 'object') return undefined
  for (const k of keys) if (o[k] !== undefined && o[k] !== null && o[k] !== '') return o[k]
  const lower = Object.fromEntries(Object.keys(o).map(k => [k.toLowerCase().replace(/[\s_-]/g, ''), k]))
  for (const k of keys) {
    const real = lower[k.toLowerCase().replace(/[\s_-]/g, '')]
    if (real !== undefined && o[real] !== undefined && o[real] !== null && o[real] !== '') return o[real]
  }
  return undefined
}

const truthy = v => v === true || v === 1 || /^(y|yes|true|1|critical)$/i.test(String(v || '').trim())

const asList = (v) => {
  if (v === undefined || v === null) return []
  if (Array.isArray(v)) return v
  if (typeof v === 'string') return v.split(/[\s,;]+/).filter(Boolean)
  return [v]
}
const normalizeConfig = (cfg, baseUrl) => {
  if (!cfg || typeof cfg !== 'object') throw new Error('AEC492Kit.start() needs a settings object (see the kit README).')
  const url = (p, what, required = true) => {
    if (!p) {
      if (required) throw new Error(`The kit settings are missing "${what}" (see the kit README, step "ar/index.html").`)
      return null
    }
    return new URL(p, baseUrl).href
  }
  const t = cfg.target || {}
  const pl = cfg.placement || {}
  const out = {
    title: cfg.title || 'My house in AR',
    subtitle: cfg.subtitle || '',
    model: url(cfg.model, 'model'),
    schedule: url(cfg.schedule, 'schedule'),
    cost: url(cfg.cost, 'cost', false),
    materials: url(cfg.materials, 'materials', false),
    plan: url(cfg.plan, 'plan', false),
    target: {
      json: url(t.json || t.data, 'target.json', false),
      image: url(t.image, 'target.image', false),
      printedWidthIn: Number(t.printedWidthIn || t.printedWidth || t.widthIn) || null,
    },
    placement: {
      originPx: Array.isArray(pl.originPx) ? pl.originPx.map(Number) : null,
      pxPerFt: Number(pl.pxPerFt) || null,
      drawingScale: pl.drawingScale || null,
      rotationDeg: Number(pl.rotationDeg) || 0,
      liftFt: Number(pl.liftFt) || 0,
    },
    modelUnits: cfg.modelUnits || 'm',
    stages: cfg.stages || {},
    playSeconds: Number(cfg.playSeconds) || 40,
    raw: cfg,
  }
  return out
}
const parseDrawingScale = (s) => {
  if (s === null || s === undefined || s === '') return null
  if (typeof s === 'number') return s
  const str = String(s)
  const m = /(\d+)\s*\/\s*(\d+)\s*"?\s*=\s*1\s*'/.exec(str)
  if (m) return Number(m[1]) / Number(m[2])
  const r = /1\s*:\s*(\d+)/.exec(str)
  if (r) return 12 / Number(r[1])
  const n = Number(str)
  return Number.isFinite(n) ? n : null
}
const readSchedule = (raw) => {
  const list = Array.isArray(raw) ? raw : (pick(raw, ['tasks', 'activities', 'schedule', 'items', 'data']) || [])
  if (!Array.isArray(list) || !list.length) throw new Error('schedule.json has no activities (expected a list under "activities" or "tasks").')
  const tasks = []
  const problems = []
  list.forEach((t, i) => {
    const id = String(pick(t, ['id', 'ID', 'activity_id', 'activityId', 'code', 'task_id']) ?? `T${i + 1}`)
    const start = parseDate(pick(t, ['start', 'start_date', 'startDate', 'early_start', 'begin']))
    const finish = parseDate(pick(t, ['finish', 'end', 'finish_date', 'finishDate', 'end_date', 'endDate', 'early_finish']))
    if (Number.isNaN(start) || Number.isNaN(finish)) {
      problems.push(`activity ${id} has no readable start/finish date`)
      return
    }
    tasks.push({
      id,
      name: String(pick(t, ['name', 'title', 'activity', 'description', 'task']) || id),
      trade: String(pick(t, ['trade', 'discipline', 'crew', 'category']) || ''),
      start,
      finish: Math.max(finish, start),
      critical: truthy(pick(t, ['critical', 'is_critical', 'isCritical', 'on_critical_path'])),
      elements: asList(pick(t, ['elements', 'element_ids', 'elementIds', 'element_id', 'revit_ids', 'revitIds', 'ids', 'model_elements']))
        .map(elementKey).filter(Boolean),
    })
  })
  if (!tasks.length) throw new Error(`schedule.json: no activity has readable dates (${problems.slice(0, 3).join('; ')})`)
  const t0 = Math.min(...tasks.map(t => t.start))
  const t1 = Math.max(...tasks.map(t => t.finish))
  const declaredStart = parseDate(pick(raw, ['start', 'project_start', 'startDate']))
  const start = Number.isNaN(declaredStart) ? t0 : Math.min(declaredStart, t0)
  tasks.forEach((t) => {
    t.s = (t.start - start) / DAY_MS             // day numbers from the project start
    t.e = (t.finish - start) / DAY_MS + 1        // exclusive: the whole finish day counts
  })
  tasks.sort((a, b) => a.s - b.s || a.e - b.e)
  const byElement = {}
  tasks.forEach((t) => t.elements.forEach((k) => { (byElement[k] = byElement[k] || []).push(t) }))
  return {start, finish: t1, total: (t1 - start) / DAY_MS + 1, tasks, byElement, problems}
}
const STAGES = {
  wrap: [/house\s*wrap|weather\s*(resistive|barrier)|\bwrb\b|tyvek/i],
  sheathing: [/sheath|\bosb\b|plywood/i, /roof|deck|truss|rafter/i],
  roofing: [/roofing|shingle|roof\s*cover/i, /fram|truss|sheath|deck/i],
  insulation: [/insulat/i],
  hang: [/drywall|gypsum|sheetrock|wallboard/i, /finish|tape|mud|texture/i],
  finish: [/(drywall|gypsum|sheetrock).*(finish|tape|mud)|(tape|mud).*(drywall|gypsum)/i],
  paint: [/paint/i],
}

const findStages = (sched, overrides = {}) => {
  const out = {}
  Object.entries(STAGES).forEach(([key, [yes, no]]) => {
    let t = null
    if (overrides[key]) t = sched.tasks.find(x => x.id === String(overrides[key]))
    if (!t) t = sched.tasks.find(x => yes.test(x.name) && !(no && no.test(x.name)))
    out[key] = t ? {s: t.s, e: t.e, id: t.id, name: t.name} : null
  })
  if (out.hang && !out.finish) {
    const {s, e} = out.hang
    out.finish = {s: s + (e - s) * 0.55, e, id: out.hang.id, name: out.hang.name}
    out.hang = {...out.hang, e: s + (e - s) * 0.55}
  }
  return out
}
const readCost = (raw, sched) => {
  if (!raw) return null
  const total = Number(pick(raw, ['estimate_total', 'total', 'estimateTotal', 'grand_total', 'total_cost']))
  const elements = {}
  const elRaw = pick(raw, ['elements', 'element_costs', 'elementCosts', 'per_element']) || {}
  const addEl = (id, v) => {
    const k = elementKey(id)
    if (!k) return
    if (typeof v === 'number' || typeof v === 'string') elements[k] = {cost: Number(v)}
    else if (v && typeof v === 'object') {
      elements[k] = {
        cost: Number(pick(v, ['cost', 'total', 'amount', 'value'])) || 0,
        name: pick(v, ['name', 'type', 'type_name', 'description', 'element']) || '',
        category: pick(v, ['category', 'cat']) || '',
        line: pick(v, ['line', 'estimate_line', 'item', 'cost_item']) || '',
      }
    }
  }
  if (Array.isArray(elRaw)) elRaw.forEach(r => addEl(pick(r, ['id', 'element_id', 'elementId', 'revit_id']), r))
  else Object.entries(elRaw).forEach(([k, v]) => addEl(k, v))

  const tasks = {}
  const tRaw = pick(raw, ['tasks', 'activities', 'task_costs', 'activity_costs']) || {}
  const addTask = (id, v) => {
    if (id === undefined) return
    tasks[String(id)] = typeof v === 'object' && v ? Number(pick(v, ['cost', 'total', 'amount'])) || 0 : Number(v) || 0
  }
  if (Array.isArray(tRaw)) tRaw.forEach(r => addTask(pick(r, ['id', 'activity_id', 'task_id']), r))
  else Object.entries(tRaw).forEach(([k, v]) => addTask(k, v))
  let daily = []
  const dRaw = pick(raw, ['daily', 'daily_cumulative', 'cumulative', 'cash_flow', 'scurve', 's_curve'])
  if (Array.isArray(dRaw)) {
    daily = dRaw.map(r => (Array.isArray(r)
      ? [parseDate(r[0]), Number(r[1])]
      : [parseDate(pick(r, ['date', 'day'])), Number(pick(r, ['cumulative', 'cum', 'to_date', 'spent_to_date', 'total']))]))
  } else if (dRaw && typeof dRaw === 'object') {
    daily = Object.entries(dRaw).map(([d, v]) => [parseDate(d), Number(v)])
  }
  daily = daily.filter(([d, v]) => !Number.isNaN(d) && Number.isFinite(v)).sort((a, b) => a[0] - b[0])
  const out = {total: Number.isFinite(total) ? total : NaN, elements, tasks, daily, fromTasks: false}
  if (!daily.length && Object.keys(tasks).length && sched) {
    out.fromTasks = true
  }
  if (!Number.isFinite(out.total)) {
    out.total = daily.length ? daily[daily.length - 1][1] : Object.values(tasks).reduce((a, b) => a + b, 0)
  }
  return out
}
const costAt = (cost, sched, day) => {
  if (!cost) return 0
  if (cost.daily.length) {
    const ms = sched.start + day * DAY_MS
    const d = cost.daily
    if (ms < d[0][0]) return 0
    let lo = 0, hi = d.length - 1
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1
      if (d[mid][0] <= ms) lo = mid; else hi = mid - 1
    }
    const prev = lo > 0 ? d[lo - 1][1] : 0
    const frac = Math.min(1, Math.max(0, (ms - d[lo][0]) / DAY_MS))
    return prev + (d[lo][1] - prev) * frac
  }
  let sum = 0
  sched.tasks.forEach((t) => {
    const c = cost.tasks[t.id]
    if (c) sum += c * Math.max(0, Math.min(1, (day - t.s) / Math.max(t.e - t.s, 1e-3)))
  })
  return sum
}
const readMaterialMap = (raw) => {
  const map = {}
  const notes = {}
  const elements = {}
  const unknownIds = []
  if (!raw) return {map, elements, notes, unknownIds}
  const mRaw = pick(raw, ['materials', 'map', 'material_map', 'mapping']) || (pick(raw, ['elements']) ? {} : raw)
  const kitOf = v => (typeof v === 'string' ? v : pick(v, ['kit', 'kit_id', 'kitId', 'id', 'material']))
  const put = (name, v) => {
    const id = kitOf(v)
    if (!id) return
    if (!BY_ID[id]) unknownIds.push(`${name} -> ${id}`)
    else map[String(name).trim().toLowerCase()] = id
    if (v && typeof v === 'object' && v.reason) notes[name] = v.reason
  }
  if (Array.isArray(mRaw)) mRaw.forEach(r => put(pick(r, ['revit', 'revit_material', 'name', 'material']), r))
  else Object.entries(mRaw).forEach(([k, v]) => { if (!['kit_format', 'elements', 'notes', 'default'].includes(k)) put(k, v) })
  const eRaw = pick(raw, ['elements', 'element_overrides', 'overrides']) || {}
  Object.entries(eRaw).forEach(([k, v]) => {
    const key = elementKey(k)
    if (!key || !v) return
    const one = typeof v === 'string' || v.kit || v.kit_id || v.kitId
    const entries = one ? [['*', kitOf(v)]] : Object.entries(v).map(([m, x]) => [String(m).trim().toLowerCase(), kitOf(x)])
    entries.forEach(([m, id]) => {
      if (!id) return
      if (!BY_ID[id]) unknownIds.push(`element ${k} -> ${id}`)
      else (elements[key] = elements[key] || {})[m] = id
    })
  })
  const def = pick(raw, ['default'])
  return {map, elements, notes, unknownIds, default: BY_ID[def] ? def : null}
}

const resolveKitId = (mm, element, matName, misses) => {
  const key = String(matName || '').trim().toLowerCase()
  const ov = mm.elements[element]
  if (ov && (ov[key] || ov['*'])) return ov[key] || ov['*']
  if (mm.map[key]) return mm.map[key]
  if (mm.default) return mm.default
  const guess = guessKitId(matName)
  misses[matName || '(no material name)'] = guess
  return guess
}

return {normalizeConfig, parseDrawingScale, readSchedule, findStages, readCost, costAt, readMaterialMap, resolveKitId}
})()
M['pieces'] = (() => {
/* global THREE */

const NEVER = 1e9

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const xz = (w, u, v) => [u * w.shape.tw.x + v * w.shape.nw.x, u * w.shape.tw.y + v * w.shape.nw.y]
const vOf = (w, p) => p[0] * w.shape.nw.x + p[1] * w.shape.nw.y
const uOf = (w, p) => p[0] * w.shape.tw.x + p[1] * w.shape.tw.y

const newBuf = () => ({pos: [], nrm: [], uv: [], t: [], mv: [], h: [], el: [], col: [], idx: [], n: 0})

const WHITE = [1, 1, 1]
const vertex = (B, p, n, uv, piece) => {
  B.pos.push(p[0], p[1], p[2])
  B.nrm.push(n[0], n[1], n[2])
  B.uv.push(uv[0], uv[1])
  B.t.push(...piece.t)
  B.mv.push(...piece.mv)
  const h = piece.h
  B.h.push(h[0], h[1], h[2], piece.frac ? Math.min(1, Math.max(0, piece.frac(p))) : h[3])
  B.el.push(piece.el)
  const c = piece.col || WHITE
  B.col.push(c[0], c[1], c[2])
  return B.n++
}
const face = (B, pts, n, uvs, piece) => {
  const ids = pts.map((p, i) => vertex(B, p, n, uvs[i], piece))
  const e1 = pts[1].map((x, k) => x - pts[0][k]), e2 = pts[2].map((x, k) => x - pts[0][k])
  const flip = dot(cross(e1, e2), n) < 0
  for (let i = 1; i < ids.length - 1; i++) {
    if (flip) B.idx.push(ids[0], ids[i + 1], ids[i])
    else B.idx.push(ids[0], ids[i], ids[i + 1])
  }
}
const addBox = (B, c, A, H, grain, texM, piece, seed, opts = {}) => {
  for (let k = 0; k < 3; k++) {
    for (const sgn of [-1, 1]) {
      if (opts.skip && opts.skip(k, sgn)) continue
      const n = A[k].map(v => v * sgn)
      const ai = (k + 1) % 3, aj = (k + 2) % 3
      const pts = [], uvs = []
      for (const [si, sj] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const p = [0, 1, 2].map(d => c[d] + n[d] * H[k] + A[ai][d] * H[ai] * si + A[aj][d] * H[aj] * sj)
        pts.push(p)
        if (opts.uv) { uvs.push(opts.uv(p)); continue }
        const ci = si * H[ai], cj = sj * H[aj]
        let u = ci, v = cj
        if (ai === grain) { v = ci; u = cj }
        uvs.push([(u + seed * 0.37) / texM, (v + seed * 1.91) / texM])
      }
      face(B, pts, n, uvs, piece)
    }
  }
}
const addPrism = (B, poly, F, off, piece, uv) => {
  const P = (u, v, o) => [0, 1, 2].map(k => F.h[k] * u + F.s[k] * v + F.n[k] * (F.d + o))
  const lo = poly.map(([u, v]) => P(u, v, off(u, v)[0]))
  const hi = poly.map(([u, v]) => P(u, v, off(u, v)[1]))
  const uvs = poly.map(([u, v]) => uv(u, v))
  face(B, hi, F.n, uvs, piece)
  face(B, lo, F.n.map(x => -x), uvs, piece)
  const cu = poly.reduce((a, p) => a + p[0], 0) / poly.length, cv = poly.reduce((a, p) => a + p[1], 0) / poly.length
  for (let i = 0; i < poly.length; i++) {
    const j = (i + 1) % poly.length
    const [ua, va] = poly[i], [ub, vb] = poly[j]
    const len = Math.hypot(ub - ua, vb - va)
    if (len < 1e-5) continue
    let du = (vb - va) / len, dv = -(ub - ua) / len               // outward, in the plane
    if (du * ((ua + ub) / 2 - cu) + dv * ((va + vb) / 2 - cv) < 0) { du = -du; dv = -dv }
    const n = [0, 1, 2].map(k => F.h[k] * du + F.s[k] * dv)
    face(B, [lo[i], lo[j], hi[j], hi[i]], n, [uvs[i], uvs[j], uvs[j], uvs[i]], piece)
  }
}
const area2 = (poly) => {
  let a = 0
  for (let i = 0; i < poly.length; i++) {
    const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % poly.length]
    a += x0 * y1 - x1 * y0
  }
  return a / 2
}
const ccw = poly => (area2(poly) < 0 ? poly.slice().reverse() : poly)
const clipConvex = (subject, clip) => {
  let out = subject
  const C = ccw(clip)
  for (let i = 0; i < C.length && out.length; i++) {
    const [ax, ay] = C[i], [bx, by] = C[(i + 1) % C.length]
    const side = ([x, y]) => (bx - ax) * (y - ay) - (by - ay) * (x - ax)
    const inp = out
    out = []
    for (let k = 0; k < inp.length; k++) {
      const P = inp[k], Q = inp[(k + 1) % inp.length]
      const sp = side(P), sq = side(Q)
      if (sp >= 0) out.push(P)
      if ((sp >= 0) !== (sq >= 0)) {
        const t = sp / (sp - sq)
        out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t])
      }
    }
  }
  return out.length >= 3 && Math.abs(area2(out)) > 1e-6 ? ccw(out) : null
}

const hull = (pts) => {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const turn = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const lower = [], upper = []
  p.forEach((q) => { while (lower.length >= 2 && turn(lower[lower.length - 2], lower[lower.length - 1], q) <= 1e-12) lower.pop(); lower.push(q) })
  p.slice().reverse().forEach((q) => { while (upper.length >= 2 && turn(upper[upper.length - 2], upper[upper.length - 1], q) <= 1e-12) upper.pop(); upper.push(q) })
  return lower.slice(0, -1).concat(upper.slice(0, -1))
}
const cutRects = (rects, holes) => {
  let out = rects
  holes.forEach((h) => {
    out = out.flatMap((r) => {
      if (h.u1 <= r.u0 || h.u0 >= r.u1 || h.y1 <= r.y0 || h.y0 >= r.y1) return [r]
      const o = []
      if (h.u0 > r.u0) o.push({...r, u1: h.u0})
      if (h.u1 < r.u1) o.push({...r, u0: h.u1})
      const m0 = Math.max(r.u0, h.u0), m1 = Math.min(r.u1, h.u1)
      if (h.y0 > r.y0) o.push({...r, u0: m0, u1: m1, y1: h.y0})
      if (h.y1 < r.y1) o.push({...r, u0: m0, u1: m1, y0: h.y1})
      return o
    })
  })
  return out
}

const toGeometry = (B) => {
  if (!B.n) return null
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(B.pos, 3))
  g.setAttribute('normal', new THREE.Float32BufferAttribute(B.nrm, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(B.uv, 2))
  g.setAttribute('color', new THREE.Float32BufferAttribute(B.col, 3))
  g.setAttribute('aT', new THREE.Float32BufferAttribute(B.t, 4))
  g.setAttribute('aMove', new THREE.Float32BufferAttribute(B.mv, 3))
  g.setAttribute('aH', new THREE.Float32BufferAttribute(B.h, 4))
  g.setAttribute('aEl', new THREE.Float32BufferAttribute(B.el, 1))
  g.setIndex(B.n > 65535 ? new THREE.Uint32BufferAttribute(B.idx, 1) : new THREE.Uint16BufferAttribute(B.idx, 1))
  g.computeBoundingBox()
  g.computeBoundingSphere()
  return g
}
const sequence = (n, a, b, dur) => i => a + (n > 1 ? i * Math.max(b - a - dur, 0) / (n - 1) : 0)
const VERT_HEAD = `
attribute vec4 aT;
attribute vec3 aMove;
attribute vec4 aH;
attribute float aEl;
uniform float uDay;
uniform float uHide;
varying float vMov8;
varying vec4 vH8;
varying float vEl8;
varying vec2 vT8;
varying vec2 vUv8;
`
const VERT_BODY = `
  float p8 = clamp((uDay - aT.x) / max(aT.y - aT.x, 1e-4), 0.0, 1.0);
  float q8 = 1.0 - p8;
  int m8 = int(aH.z + 0.5);
  if (m8 != 1 && m8 != 3) transformed += aMove * q8 * q8 * q8;      // drops in and settles (ease-out)
  vMov8 = (uDay >= aT.x && uDay < aT.y) ? 1.0 : 0.0;
  vH8 = aH; vEl8 = aEl; vT8 = aT.xy;
#ifdef USE_MAP
  vUv8 = uv;
#else
  vUv8 = vec2(0.0);
#endif
  if (uDay < aT.x || uDay >= aT.w || (m8 >= 2 && uHide > 0.5)) transformed = vec3(0.0);`
const FRAG_HEAD = `
uniform float uDay;
uniform float uHl;
uniform float uSel;
varying float vMov8;
varying vec4 vH8;
varying float vEl8;
varying vec2 vT8;
varying vec2 vUv8;
float h28(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`
const FRAG_VIS = `
  {
    int m8 = int(vH8.z + 0.5);
    if ((m8 == 1 || m8 == 3) && vH8.w > clamp((uDay - vT8.x) / max(vT8.y - vT8.x, 1e-4), 0.0, 1.0) + 1e-4) discard;
  }`
const FRAG_SHINGLE = `
  {
    float k8 = vH8.x, d8 = vUv8.y, e8 = SHINGLE_EXP;
    float tabW = 0.13 + 0.09 * h28(vec2(k8, 3.1));
    float j8 = floor((vUv8.x + h28(vec2(k8, 7.7)) * 0.9) / tabW);
    float tone = 0.82 + 0.3 * h28(vec2(k8, j8));
    float lam = h28(vec2(k8, j8 + 0.5)) > 0.55 && d8 < 0.42 * e8 ? 0.84 : 1.0;
    float sh = clamp((e8 - d8) / 0.015, 0.0, 1.0);
    diffuseColor.rgb *= tone * lam * mix(0.62, 1.0, sh);
  }`
const FRAG_GLOW = `
  totalEmissiveRadiance += vec3(1.0, 0.72, 0.16) * 0.35 * vMov8 * uHl;
  if (abs(vEl8 - uSel) < 0.5) {
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.95, 0.3, 0.02), 0.5);
    totalEmissiveRadiance += vec3(0.6, 0.16, 0.0) * 0.22;
  }`
const printedRoll = (base, ink, lines, marks) => {
  const c = document.createElement('canvas')
  c.width = 1024; c.height = 256
  const g = c.getContext('2d')
  g.fillStyle = base
  g.fillRect(0, 0, 1024, 256)
  for (let i = 0; i < 2500; i++) {                      // a little texture
    g.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,255,255'},${0.03 + Math.random() * 0.04})`
    g.fillRect(Math.random() * 1024, Math.random() * 256, 2, 2)
  }
  g.fillStyle = ink
  lines.forEach(y => g.fillRect(0, y * 256 - 2, 1024, 3))
  if (marks) for (let x = 40; x < 1024; x += 256) g.fillRect(x, 110, 120, 34)
  const t = new THREE.CanvasTexture(c)
  t.wrapS = THREE.RepeatWrapping
  t.wrapT = THREE.ClampToEdgeWrapping
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

const createPieceMaterials = (kit, mats, opts = {}) => {
  const tex = mats.textures
  const shared = {uDay: kit.dayU, uHl: kit.hlU, uHide: kit.hideU, uSel: kit.selU}
  const patch = (m, depth, key, defs) => {
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, shared)
      shader.vertexShader = VERT_HEAD + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>${VERT_BODY}`)
      let f = defs + FRAG_HEAD + shader.fragmentShader
      f = f.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>${FRAG_VIS}`)
      if (!depth) {
        if (defs.includes('SHINGLE_EXP')) f = f.replace('#include <color_fragment>', `#include <color_fragment>${FRAG_SHINGLE}`)
        f = f.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>${FRAG_GLOW}`)
      }
      shader.fragmentShader = f
    }
    m.customProgramCacheKey = () => `aec492-piece-${key}-${depth ? 'd' : 's'}`
    return m
  }
  const make = (key, params, defs = '') => {
    const m = new THREE.MeshStandardMaterial({metalness: 0, envMapIntensity: 0.35, ...params})
    return {surface: patch(m, false, key, defs), depth: patch(new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking}), true, key, defs)}
  }
  const tiled = (t, size) => {
    if (!t) return null
    const c = t.clone()
    c.repeat.set(1 / size, 1 / size)
    c.needsUpdate = true
    return c
  }
  const shingle = opts.shingle || {color: '#8a8e93', exposure: 5.625 * 0.0254}
  return {
    lumber: make('lumber', {color: '#fff8ec', roughness: 0.78, vertexColors: true, map: tex.lumber_c || null, normalMap: tex.lumber_n || null, normalScale: new THREE.Vector2(0.5, 0.5)}),
    steel: make('steel', {color: '#ffffff', roughness: 0.4, metalness: 0.55, envMapIntensity: 0.8, vertexColors: true}),
    osb: make('osb', {color: '#ffffff', roughness: 0.85, map: tex.osb_c || null, normalMap: tex.osb_n || null, normalScale: new THREE.Vector2(0.5, 0.5)}),
    felt: make('felt', {color: '#ffffff', roughness: 0.7, map: printedRoll('rgb(2, 168, 72)', '#ffffff', [4 / 36, 32 / 36], true)}),
    wrap: make('wrap', {color: '#ffffff', roughness: 0.55, map: printedRoll('#eef0f0', '#9aa3aa', [6 / 36], true)}),
    shingle: make('shingle', {color: shingle.color, roughness: 0.9, map: tiled(tex.granule_c, 0.35), normalMap: tiled(tex.granule_n, 0.35), normalScale: new THREE.Vector2(1.2, 1.2)},
      `#define SHINGLE_EXP ${shingle.exposure.toFixed(5)}\n`),
    brick: make('brick', {color: '#ffffff', roughness: 0.88, vertexColors: true}),
    furniture: make('furniture', {color: '#ffffff', roughness: 0.72, vertexColors: true}),
  }
}
const buildPace = (total, events, playSeconds) => {
  const BIN = 0.02
  const n = Math.ceil(total / BIN) + 1
  const w = new Float64Array(n).fill(BIN * playSeconds / Math.max(total, 1e-3))
  events.forEach(({t, w: sec}) => { w[Math.min(n - 1, Math.max(0, Math.floor(t / BIN)))] += sec })
  const cum = new Float64Array(n + 1)
  for (let i = 0; i < n; i++) cum[i + 1] = cum[i] + w[i]
  const tauOf = (day) => {
    const x = Math.max(0, day / BIN)
    const i = Math.min(n - 1, Math.floor(x))
    return cum[i] + w[i] * Math.min(1, x - i)
  }
  const dayOf = (tau) => {
    if (tau <= 0) return 0
    if (tau >= cum[n]) return n * BIN
    let lo = 0, hi = n
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= tau) lo = m; else hi = m }
    return (lo + (tau - cum[lo]) / w[lo]) * BIN
  }
  return {tauOf, dayOf, seconds: cum[n]}
}

return {NEVER, cross, dot, norm, xz, vOf, uOf, newBuf, addBox, addPrism, area2, ccw, clipConvex, hull, cutRects, toGeometry, sequence, createPieceMaterials, buildPace}
})()
M['envelope'] = (() => {
/* global THREE */

const {FT, IN} = M['util']
const {BY_ID} = M['library']
const {NEVER, cross, dot, norm, xz, vOf, uOf, newBuf, addBox, addPrism, clipConvex, hull, area2, ccw, cutRects, sequence} = M['pieces']

const MM = 0.001
const L = {
  shingle: 0.5 * MM, shingleT: 2.5 * MM, tilt: 5.6 * MM,     // tilt >= thickness / exposure share
  felt: -7 * MM, feltT: 0.6 * MM, feltTilt: 4 * MM,
  deck: -10 * MM, deckT: (7 / 16) * IN,
  cap: [8.9 * MM, 12.4 * MM],
}
const DECK_UNDER = -L.deck + L.deckT                 // the trusses' top edge, below the top surface
const SHEET = [8 * FT, 4 * FT]
const FELT = [36 * IN, 4 * IN]                               // width, head lap
const WRAP = [36 * IN, 6 * IN]
const SHINGLE_H = 12 * IN
const CAP_W = 6 * IN
const BRICK = {l: 7.625 * IN, h: 2.25 * IN, j: 0.375 * IN}
const COURSE = BRICK.h + BRICK.j                             // 2-2/3"
const MODULE = BRICK.l + BRICK.j                             // 8"
const SOLDIER = BRICK.h + BRICK.j                            // an upright brick's width with its joint
const BASE = 3                                               // courses in the soldier course at the base
const RUN = 3                                                // bricks a mason sets in one go
const LIFT = 15                                              // courses to a scaffold lift (3'-4")
const STRIP = [39.375 * IN, 6 * IN, 4]                       // a strip shingle, its step back a course, strips to a band
const RISE = {sheet: 1.0, shingle: 0.35, brick: 0.3}
const PACE = {sheet: 0.12, felt: 0.35, shingle: 0.018, cap: 0.03, wrap: 0.35, bricks: 36}

const rnd = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x) }
const hex = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b] }
const roofPlanes = (roofs) => {
  const planes = []
  roofs.forEach(r => r.parts.forEach(({P}) => {
    if (!P) return
    for (let i = 0; i < P.length; i += 9) {
      const a = [P[i], P[i + 1], P[i + 2]], b = [P[i + 3], P[i + 4], P[i + 5]], c = [P[i + 6], P[i + 7], P[i + 8]]
      const nn = cross(b.map((x, k) => x - a[k]), c.map((x, k) => x - a[k]))
      const l = Math.hypot(...nn)
      if (l < 1e-9) continue
      const n = nn.map(x => x / l)
      if (n[1] < 0.35) continue                              // the top: no fascia, no soffit
      const d = dot(n, a)
      let pl = planes.find(q => dot(q.n, n) > 0.9995 && Math.abs(q.d - d) < 0.02)
      if (!pl) { pl = {n, d, tris: [], el: r}; planes.push(pl) }
      pl.tris.push([a, b, c])
    }
  }))
  return planes.map((pl) => {
    const n = pl.n
    let h = Math.hypot(n[0], n[2]) > 1e-3 ? norm([-n[2], 0, n[0]]) : [1, 0, 0]
    let s = cross(n, h)
    if (s[1] < 0) { h = h.map(x => -x); s = s.map(x => -x) }
    pl.F = {h, s, n, d: pl.d}
    pl.to2 = p => [dot(p, h), dot(p, s)]
    pl.tri2 = pl.tris.map(t => ccw(t.map(pl.to2)))
    const pts = pl.tri2.flat()
    const hl = ccw(hull(pts))
    const triA = pl.tri2.reduce((a, t) => a + Math.abs(area2(t)), 0)
    pl.area = triA
    pl.outline = Math.abs(Math.abs(area2(hl)) - triA) < 0.01 * triA ? [hl] : pl.tri2   // one convex face, or its triangles
    pl.u0 = Math.min(...pts.map(p => p[0])); pl.u1 = Math.max(...pts.map(p => p[0]))
    pl.v0 = Math.min(...pts.map(p => p[1])); pl.v1 = Math.max(...pts.map(p => p[1]))
    const all = pl.tris.flat()
    pl.c3 = [0, 1, 2].map(k => all.reduce((a, p) => a + p[k], 0) / all.length)
    pl.c2 = pl.to2(pl.c3)
    return pl
  }).filter(pl => pl.area > 0.05)
}
const clipHalf = (poly, a, b, k) => {
  const out = []
  const f = p => a * p[0] + b * p[1] + k
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length]
    const fp = f(p), fq = f(q)
    if (fp <= 0) out.push(p)
    if ((fp <= 0) !== (fq <= 0)) { const t = fp / (fp - fq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]) }
  })
  return out.length >= 3 ? out : null
}
const clipTo = (pl, poly, o) => pl.outline.map(out => clipConvex(poly, out)).filter(Boolean).map((q) => {
  if (o === undefined) return q
  return pl.nbr.reduce((r, B) => {
    if (!r) return r
    const c = dot(pl.n, B.n)
    return clipHalf(r, dot(B.n, pl.F.h), dot(B.n, pl.F.s), pl.d * c - B.d - o * (1 - c))
  }, q)
}).filter(q => q && Math.abs(area2(q)) > 1e-5)
const tidy = (poly) => {
  const q = poly.filter((p, i) => { const o = poly[(i + 1) % poly.length]; return Math.hypot(p[0] - o[0], p[1] - o[1]) > 1e-4 })
  return q.filter((p, i) => {
    const a = q[(i + q.length - 1) % q.length], b = q[(i + 1) % q.length]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return Math.abs((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) / l > 1e-5
  })
}
const rect = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
const tilted = (base, tilt, th, va, h) => (u, v) => {
  const lo = base + tilt * (1 - Math.min(1, Math.max(0, (v - va) / h)))
  return [lo, lo + th]
}
const capLines = (planes) => {
  const key = p => p.map(x => Math.round(x * 500)).join(',')
  const edges = new Map()
  planes.forEach((pl, pi) => pl.tris.forEach(t => [[0, 1], [1, 2], [2, 0]].forEach(([i, j]) => {
    const [a, b] = [t[i], t[j]]
    const k = [key(a), key(b)].sort().join('|')
    if (!edges.has(k)) edges.set(k, {a, b, planes: new Set()})
    edges.get(k).planes.add(pi)
  })))
  const out = []
  edges.forEach(({a, b, planes: ps}) => {
    if (ps.size !== 2) return
    const [i, j] = [...ps]
    const A = planes[i], B = planes[j]
    if (dot(A.n, B.c3) - A.d > -0.01 || dot(B.n, A.c3) - B.d > -0.01) return     // a valley, not a hip
    out.push({a, b, planes: [A, B], ridge: Math.abs(a[1] - b[1]) < 0.02})
  })
  return out
}

const buildRoof = ({roofs, bufs, events, stats, stages}) => {
  const r0 = roofs.slice().sort((a, b) => a.s - b.s)[0]
  const def = BY_ID[(r0.parts[0] || {}).kitId] || {}
  if (def.pattern !== 'shingle') return            // metal and other roofs keep the drawn stages
  const planes = roofPlanes(roofs)
  if (!planes.length) return
  const centre = [0, 1, 2].map(k => planes.reduce((a, p) => a + p.c3[k], 0) / planes.length)
  planes.forEach((pl) => { pl.ang = Math.atan2(pl.c3[2] - centre[2], pl.c3[0] - centre[0]); pl.nbr = [] })
  const caps = capLines(planes)
  caps.forEach(({planes: [A, B]}) => { if (!A.nbr.includes(B)) A.nbr.push(B); if (!B.nbr.includes(A)) B.nbr.push(A) })
  const el = r0.index
  const rs = r0.s, re = r0.e
  const fE = stages.roofing ? 1 : 0.6
  const deckWin = [rs + (re - rs) * fE * 0.5, rs + (re - rs) * fE]
  const rS = stages.roofing ? stages.roofing.s : rs + 0.6 * (re - rs)
  const rE = stages.roofing ? stages.roofing.e : re
  const R = rE - rS
  const place = (units, [a, b], sec, durK = 3) => {
    const dur = Math.min(durK * (b - a) / Math.max(units.length, 1), (b - a) * 0.3)
    const at = sequence(units.length, a, b, dur)
    units.forEach((u, i) => { u(at(i), at(i) + dur); events.push({t: at(i), w: sec}) })
    return units.length
  }
  const sheets = []
  planes.forEach((pl) => {
    for (let r = 0; pl.v0 + r * SHEET[1] < pl.v1 - IN; r++) {
      const va = pl.v0 + r * SHEET[1], vb = va + SHEET[1]
      for (let ua = pl.u0 - (r % 2) * SHEET[0] / 2; ua < pl.u1 - IN; ua += SHEET[0]) {
        const parts = clipTo(pl, rect(ua + IN / 16, ua + SHEET[0] - IN / 16, va + IN / 16, vb - IN / 16), L.deck - L.deckT)
        if (parts.reduce((a, p) => a + Math.abs(area2(p)), 0) < 0.02) continue
        sheets.push({pl, r, ua, parts})
      }
    }
  })
  sheets.sort((p, q) => p.r - q.r || p.pl.ang - q.pl.ang || p.ua - q.ua)
  stats.deck = place(sheets.map(({pl, parts}, i) => (t0, t1) => {
    const piece = {t: [t0, t1, 0, NEVER], mv: [0, RISE.sheet, 0], h: [0, 0, 2, 0], el}
    parts.forEach(p => addPrism(bufs.osb, p, pl.F, () => [L.deck - L.deckT, L.deck], piece,
      (u, v) => [(u + i * 0.37) / 1.2192, (v + i * 0.91) / 1.2192]))
  }), deckWin, PACE.sheet)
  const felts = []
  planes.forEach((pl) => {
    for (let k = 0; pl.v0 + k * (FELT[0] - FELT[1]) < pl.v1 - IN; k++) {
      const va = pl.v0 + k * (FELT[0] - FELT[1])
      const parts = clipTo(pl, rect(pl.u0 - IN, pl.u1 + IN, va, va + FELT[0]), L.felt)
      if (parts.length) felts.push({pl, k, va, parts})
    }
  })
  felts.sort((p, q) => p.pl.ang - q.pl.ang || p.k - q.k)
  stats.felt = place(felts.map(({pl, k, va, parts}) => (t0, t1) => {
    const u0 = pl.u0 - IN, len = pl.u1 - pl.u0 + 2 * IN
    const piece = {t: [t0, t1, 0, NEVER], mv: [0, 0, 0], h: [0, 0, 3, 0], el, frac: p => (dot(p, pl.F.h) - u0) / len}
    const off = tilted(L.felt, L.feltTilt, L.feltT, va, FELT[0])
    parts.forEach(p => addPrism(bufs.felt, p, pl.F, off, piece, (u, v) => [u / 3.0, (v - va) / FELT[0]]))
  }), [rS, rS + 0.3 * R], PACE.felt, 1.5)
  const exp = (def.pat && def.pat.exposure ? def.pat.exposure : 5.625) * IN
  const rows = []
  planes.forEach((pl, pi) => {
    const st = clipTo(pl, rect(pl.u0 - IN, pl.u1 + IN, pl.v0, pl.v0 + 7 * IN), L.shingle)
    if (st.length) rows.push({pl, k: -1, va: pl.v0, parts: st, starter: true, seed: pi * 0.37})
    for (let k = 0; pl.v0 + k * exp < pl.v1 - IN / 2; k++) {
      const va = pl.v0 + k * exp
      const parts = clipTo(pl, rect(pl.u0 - IN, pl.u1 + IN, va, va + SHINGLE_H), L.shingle)
      if (parts.length) rows.push({pl, k, va, parts, seed: k + pi * 0.37})
    }
  })
  const strips = rows.flatMap(({pl, k, va, parts, starter, seed}) => {
    const out = []
    const step = Math.max(k, 0) * STRIP[1]
    for (let j = 0; pl.u0 - IN - step + j * STRIP[0] < pl.u1 + IN; j++) {
      const ua = pl.u0 - IN - step + j * STRIP[0]
      const bits = parts.map(p => clipConvex(p, rect(ua, ua + STRIP[0], pl.v0 - 1, pl.v1 + 1))).filter(Boolean).map(tidy).filter(p => p.length > 2)
      if (bits.length) out.push({pl, k, j, band: Math.floor(j / STRIP[2]), va, parts: bits, starter, seed})
    }
    return out
  })
  strips.sort((p, q) => p.pl.ang - q.pl.ang || p.band - q.band || p.k - q.k || p.j - q.j)
  stats.shingleRows = rows.length
  stats.shingles = place(strips.map(({pl, va, parts, starter, seed}) => (t0, t1) => {
    const piece = {t: [t0, t1, 0, NEVER], mv: [0, RISE.shingle, 0], h: [seed, 0, 2, 0], el}
    const off = starter ? () => [L.shingle, L.shingle + 2 * MM] : tilted(L.shingle, L.tilt, L.shingleT, va, SHINGLE_H)
    parts.forEach(p => addPrism(bufs.shingle, p, pl.F, off, piece, (u, v) => [u, starter ? 0 : v - va]))
  }), [rS + 0.3 * R, rE - 0.08 * R], PACE.shingle, 12)
  caps.sort((p, q) => Number(p.ridge) - Number(q.ridge))
  const capPieces = caps.flatMap(({a: a0, b: b0, planes: ps}, ci) => {
    const [a, b] = a0[1] <= b0[1] ? [a0, b0] : [b0, a0]                      // up the hip
    const n = Math.max(1, Math.round(Math.hypot(...a.map((x, i) => b[i] - x)) / exp))
    return Array.from({length: n}, (_, i) => ({a, b, planes: ps, ci, f0: i / n, f1: (i + 1) / n}))
  })
  stats.caps = place(capPieces.map(({a, b, planes: ps, ci, f0, f1}) => (t0, t1) => {
    const piece = {t: [t0, t1, 0, NEVER], mv: [0, RISE.shingle, 0], h: [100 + ci, 0, 2, 0], el}
    ps.forEach((pl) => {
      const e0 = pl.to2(a), e1 = pl.to2(b)
      const dl = Math.hypot(e1[0] - e0[0], e1[1] - e0[1]) || 1
      let d = [-(e1[1] - e0[1]) / dl, (e1[0] - e0[0]) / dl]
      if (d[0] * (pl.c2[0] - e0[0]) + d[1] * (pl.c2[1] - e0[1]) < 0) d = [-d[0], -d[1]]
      const at = f => [e0[0] + (e1[0] - e0[0]) * f, e0[1] + (e1[1] - e0[1]) * f]
      const [g0, g1] = [at(f0), at(f1)]
      const poly = [g0, g1, [g1[0] + d[0] * CAP_W, g1[1] + d[1] * CAP_W], [g0[0] + d[0] * CAP_W, g0[1] + d[1] * CAP_W]]
      const t = [(e1[0] - e0[0]) / dl, (e1[1] - e0[1]) / dl]
      clipTo(pl, poly).map(tidy).filter(p => p.length > 2).forEach(p => addPrism(bufs.shingle, p, pl.F, () => L.cap, piece,
        (u, v) => [(u - e0[0]) * t[0] + (v - e0[1]) * t[1], 0.5 * exp]))
    })
  }), [rE - 0.08 * R, rE], PACE.cap, 6)
  roofs.forEach((r) => { r.framed = true })
  stats.roofDone = rE
}
const buildWrap = ({walls, bufs, events, stats, stages}) => {
  const ext = walls.filter(w => w.framed && w.exterior && w.fr && w.fr.outer !== null)
  if (!stages.wrap || !ext.length) return
  const units = []
  const tops = ext.map(w => w.shape.box.max.y)
  const y0 = Math.min(...ext.map(w => w.shape.box.min.y))
  for (let c = 0; y0 + c * (WRAP[0] - WRAP[1]) < Math.max(...tops) - IN; c++) {
    ext.forEach((w) => {
      const s = w.shape
      const ya = s.box.min.y + c * (WRAP[0] - WRAP[1])
      const top = s.box.max.y
      if (ya >= top - IN) return
      const yb = Math.min(ya + WRAP[0], top)
      const u0 = w.fr.shlo - 3 * MM, u1 = w.fr.shhi + 3 * MM
      const holes = (w.fr.ro || []).map(r => ({u0: r.a, u1: r.b, y0: r.door ? s.box.min.y - 1 : r.sill, y1: r.head}))
      const parts = cutRects([{u0, u1, y0: ya, y1: yb}], holes).filter(r => r.u1 - r.u0 > IN / 2 && r.y1 - r.y0 > IN / 2)
      if (parts.length) units.push({w, c, ya, u0, u1, parts})
    })
  }
  if (!units.length) return
  const [a, b] = [stages.wrap.s, stages.wrap.e]
  const dur = Math.min(1.5 * (b - a) / units.length, (b - a) * 0.3)
  const at = sequence(units.length, a, b, dur)
  units.forEach(({w, c, ya, u0, u1, parts}, i) => {
    const s = w.shape
    const tw3 = [s.tw.x, 0, s.tw.y], nw3 = [s.nw.x, 0, s.nw.y]
    const v = w.fr.outer + w.fr.so * (1 * MM + c * 0.4 * MM + 0.2 * MM)
    const len = u1 - u0
    const piece = {t: [at(i), at(i) + dur, 0, NEVER], mv: [0, 0, 0], h: [0, 0, 1, 0], el: w.index,
      frac: p => (p[0] * tw3[0] + p[2] * tw3[2] - u0) / len}
    parts.forEach((r) => {
      const [x, z] = xz(w, (r.u0 + r.u1) / 2, v)
      addBox(bufs.wrap, [x, (r.y0 + r.y1) / 2, z], [tw3, [0, 1, 0], nw3], [(r.u1 - r.u0) / 2, (r.y1 - r.y0) / 2, 0.2 * MM], 0, 1, piece, 0,
        {uv: p => [(p[0] * tw3[0] + p[2] * tw3[2]) / 3.0, (p[1] - ya) / WRAP[0]]})
    })
    events.push({t: at(i), w: PACE.wrap})
  })
  stats.wrap = units.length
}
const masonPlan = (list) => {
  const ends = list.flatMap(w => [0, 1].map(e => ({w, e, p: xz(w, w.shape.span[e], w.shape.mid[0])})))
  const corners = []
  ends.forEach((q) => {
    let c = corners.find(k => k.some(o => o.w !== q.w && Math.hypot(o.p[0] - q.p[0], o.p[1] - q.p[1]) < 0.45) && k.length < 2)
    if (!c) { c = []; corners.push(c) }
    c.push(q)
    q.c = c
  })
  const left = new Set(list)
  const out = new Map()
  const seen = []                                            // corners in the order they are reached
  let w = list.slice().sort((a, b) => b.shape.box.getCenter(new THREE.Vector3()).z - a.shape.box.getCenter(new THREE.Vector3()).z)[0]
  let from = ends.filter(q => q.w === w).sort((a, b) => a.p[0] - b.p[0])[0]
  while (w) {
    left.delete(w)
    const E = ends.filter(q => q.w === w)
    const to = E.find(q => q !== from)
    ;[from, to].forEach((q) => { if (!seen.includes(q.c)) { q.c.by = out.size; q.c.nth = seen.length; seen.push(q.c) } })
    out.set(w, {no: out.size, ends: [0, 1].map(e => E.find(q => q.e === e).c), dir: from.e ? -1 : 1})
    const next = to.c.find(q => q.w !== w && left.has(q.w))
    if (next) { w = next.w; from = next } else {
      w = [...left][0]
      from = w && ends.find(q => q.w === w)
    }
  }
  return out
}
const bedded = (list) => {
  const CELL = 0.4
  const grid = new Map()
  const key = (i, j, y) => `${i},${j},${y}`
  const at = y => Math.round(y / 0.02)
  const boxes = ({w, u}) => u.rs.map((r) => {
    const t = w.shape.thick / 2 - 0.01
    const [a, b] = [xz(w, r.u0, w.shape.mid[0] - t), xz(w, r.u1, w.shape.mid[0] + t)]
    return {x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), z0: Math.min(a[1], b[1]), z1: Math.max(a[1], b[1]), y0: r.y0, y1: r.y1}
  })
  const cells = (b, fn) => {
    for (let i = Math.floor(b.x0 / CELL); i <= Math.floor(b.x1 / CELL); i++) for (let j = Math.floor(b.z0 / CELL); j <= Math.floor(b.z1 / CELL); j++) fn(i, j)
  }
  list.forEach((o) => {
    o.boxes = boxes(o)
    o.boxes.forEach(b => cells(b, (i, j) => { const k = key(i, j, at(b.y1)); if (!grid.has(k)) grid.set(k, []); grid.get(k).push({o, b}) }))
  })
  const under = (o) => {
    const found = new Set()
    o.boxes.forEach(b => cells(b, (i, j) => {
      for (let y = at(b.y0) - 2; y <= at(b.y0) + 1; y++) {
        (grid.get(key(i, j, y)) || []).forEach(({o: q, b: c}) => {
          const gap = b.y0 - c.y1
          if (q !== o && gap > -0.004 && gap < 0.025 && Math.min(b.x1, c.x1) - Math.max(b.x0, c.x0) > 0.004 && Math.min(b.z1, c.z1) - Math.max(b.z0, c.z0) > 0.004) found.add(q)
        })
      }
    }))
    return found
  }
  const out = []
  const state = new Map()
  const lay = (o) => {
    if (state.has(o)) return
    state.set(o, 1)
    ;[...under(o)].sort((p, q) => p.u.rs[0].u0 - q.u.rs[0].u0).forEach(lay)
    out.push(o)
  }
  list.forEach(lay)
  return out
}

const buildBrick = ({elements, bufs, events, stats, all}) => {
  const veneers = elements.filter((e) => {
    if (e.role !== 'masonry' || !e.task) return false
    const id = (e.parts.slice().sort((p, q) => q.P.length - p.P.length)[0] || {}).kitId
    e.brickDef = BY_ID[id]
    return !!(e.brickDef && e.brickDef.bricks)
  })
  if (!veneers.length) return
  const openings = elements.filter(e => e.role === 'openingOut')
  const centre = all.getCenter(new THREE.Vector3())
  const outSign = (w) => {
    const s = w.shape
    let best = null
    elements.forEach((f) => {
      if (f.role !== 'studwall' || !f.out || Math.abs(f.shape.nw.dot(s.nw)) < 0.95) return
      const b = f.shape.box.getCenter(new THREE.Vector3())
      const gap = Math.abs(vOf(w, [b.x, b.z]) - s.mid[0])
      const us = f.shape.span.map(u => uOf(w, xz(f, u, f.shape.mid[0]))).sort((p, q) => p - q)
      if (gap > 0.45 || Math.min(s.span[1], us[1]) - Math.max(s.span[0], us[0]) < 0.3 * Math.min(s.length, f.shape.length)) return
      if (!best || gap < best.gap) best = {gap, sign: Math.sign(f.out.dot(s.nw))}
    })
    const c = s.box.getCenter(new THREE.Vector3())
    return (best && best.sign) || Math.sign((c.x - centre.x) * s.nw.x + (c.z - centre.z) * s.nw.y) || 1
  }
  const holesOf = new Map(veneers.map(w => [w, []]))
  openings.forEach((o) => {
    const b = o.shape.box
    const c = [(b.min.x + b.max.x) / 2, (b.min.z + b.max.z) / 2]
    let best = null
    veneers.forEach((w) => {
      const s = w.shape
      if (Math.abs(o.shape.nw.dot(s.nw)) < 0.7 && o.shape.vert > 0.2) return
      const dv = Math.abs(vOf(w, c) - s.mid[0])
      if (dv > s.thick / 2 + 0.35) return
      const us = [[b.min.x, b.min.z], [b.max.x, b.min.z], [b.min.x, b.max.z], [b.max.x, b.max.z]].map(p => uOf(w, p))
      const u0 = Math.min(...us), u1 = Math.max(...us)
      if ((u0 + u1) / 2 < s.span[0] || (u0 + u1) / 2 > s.span[1]) return
      if (!best || dv < best.dv) best = {w, dv, u0, u1, y0: b.min.y, y1: b.max.y}
    })
    if (best) {
      const door = best.y0 < best.w.shape.box.min.y + 0.25
      holesOf.get(best.w).push({u0: best.u0 - IN / 4, u1: best.u1 + IN / 4, y0: door ? best.w.shape.box.min.y - 1 : best.y0, y1: best.y1 + IN / 4, head: best.y1})
    }
  })
  const byTask = new Map()
  veneers.forEach((w) => { if (!byTask.has(w.task.id)) byTask.set(w.task.id, []); byTask.get(w.task.id).push(w) })
  const steel = hex('#3b3e42')
  const perWall = []
  byTask.forEach((list) => {
    const {s: ts, e: te} = list[0].task
    const plan = masonPlan(list)
    list.forEach((w) => {
      const s = w.shape
      const tw3 = [s.tw.x, 0, s.tw.y], nw3 = [s.nw.x, 0, s.nw.y]
      const so = outSign(w)
      const [lo, hi] = s.span
      const y0 = s.box.min.y, y1 = s.box.max.y
      const line = k => y0 + k * COURSE
      const ops = holesOf.get(w)
      const def = w.brickDef
      const field = def.bricks.map(hex), trim = (def.trim || def.bricks).map(hex)
      const mortar = hex(def.mortar || '#b9b6ae')
      const pick = (pal, a, b) => {
        const c = pal[Math.floor(rnd(a, b) * pal.length) % pal.length]
        const v = 0.95 + 0.1 * rnd(b + 3, a + 7)
        return c.map(x => Math.min(1, x * v))
      }
      const depth = s.thick - 2 * MM
      const box = (B, u0, u1, ya, yb, v, d, piece, skipBack) => {
        const [x, z] = xz(w, (u0 + u1) / 2, v)
        addBox(B, [x, (ya + yb) / 2, z], [tw3, [0, 1, 0], nw3], [(u1 - u0) / 2, (yb - ya) / 2, d / 2], 0, 1, piece, 0,
          skipBack ? {skip: (k, sgn) => k === 2 && sgn === -so} : {})
      }
      const brickAt = (B, r, col, t0, t1, out = 0) => {
        const piece = {t: [t0, t1, 0, NEVER], mv: [0, RISE.brick, 0], h: [0, 0, 0, 0], el: w.index, col}
        box(B, r.u0, r.u1, r.y0, r.y1, s.mid[0] + so * out / 2, depth + out, piece, true)
      }
      const mortarAt = (rects, t0) => {
        const piece = {t: [t0, t0 + 1e-4, 0, NEVER], mv: [0, 0, 0], h: [0, 0, 0, 0], el: w.index, col: mortar}
        rects.forEach(r => box(bufs.brick, r.u0, r.u1, r.y0, r.y1, s.mid[0] - so * 2.5 * MM, s.thick - 6 * MM, piece, true))
      }
      ops.forEach((o) => {
        o.door = o.y0 < y0
        const kh = Math.ceil((o.head + 7.5 * IN - y0) / COURSE - 1e-6)
        o.hz = {u0: Math.max(lo, o.u0 - 8 * IN), u1: Math.min(hi, o.u1 + 8 * IN), y0: o.head, y1: Math.min(line(kh), y1)}
        if (!o.door) {
          const ks = Math.floor((o.y0 - 3.5 * IN - y0) / COURSE + 1e-6)
          o.sz = {u0: Math.max(lo, o.u0 - 4 * IN), u1: Math.min(hi, o.u1 + 4 * IN), y0: Math.max(line(ks), line(BASE)), y1: o.y0}
        }
      })
      const keepOut = [...ops.map(o => ({u0: o.u0, u1: o.u1, y0: o.y0, y1: o.y1})), ...ops.map(o => o.hz), ...ops.filter(o => o.sz).map(o => o.sz)]
      const corners = []
      veneers.forEach((B) => {
        const t = B.shape
        if (B === w || Math.abs(s.nw.x * t.nw.x + s.nw.y * t.nw.y) > 0.3) return
        const bc = t.box.getCenter(new THREE.Vector3())
        const soB = outSign(B)
        const vw = s.mid[0] + so * s.thick / 2, vb = t.mid[0] + soB * t.thick / 2
        const det = s.nw.x * t.nw.y - s.nw.y * t.nw.x
        if (Math.abs(det) < 1e-6) return
        const P = [(vw * t.nw.y - s.nw.y * vb) / det, (s.nw.x * vb - vw * t.nw.x) / det]
        const cu = uOf(w, P)
        const end = Math.abs(cu - lo) < Math.abs(cu - hi) ? 0 : 1
        if (Math.abs(cu - (end ? hi : lo)) > t.thick + 0.15) return
        const ub = uOf(B, P)
        if (Math.min(Math.abs(ub - t.span[0]), Math.abs(ub - t.span[1])) > s.thick + 0.15) return
        if (Math.sign(vOf(w, [bc.x, bc.z]) - s.mid[0]) === so) return
        corners.push({u: cu, dir: end ? -1 : 1, par: Math.abs(s.tw.x) >= Math.abs(s.tw.y) ? 0 : 1})
      })
      stats.quoins = (stats.quoins || 0) + corners.length
      const units = []                        // {y, u, n (bricks), key (when), build(t0, t1)}
      const me = plan.get(w)
      const kTop = Math.round((y1 - y0) / COURSE)
      const lifts = Math.max(1, Math.round(kTop / LIFT))
      const liftOf = k => Math.min(lifts - 1, Math.floor(Math.max(0, k) * lifts / kTop))
      const lead = [Math.min(hi - lo, ...ops.map(o => o.hz.u0 - lo)), Math.min(hi - lo, ...ops.map(o => hi - o.hz.u1))]
      const partOf = (u, k) => {
        const l = liftOf(k)
        const end = u - lo <= hi - u ? 0 : 1
        const up = Math.ceil((l + 1) * kTop / lifts) - Math.max(k, 0)            // courses left in this lift
        const from = k <= BASE ? 0 : Math.max(0, k - Math.ceil(l * kTop / lifts))   // courses since the lift began
        const isLead = (end ? hi - u : u - lo) < Math.min(lead[end] - from * MODULE / 2, 8 * IN + up * MODULE / 2) - 1 * MM
        const c = me.ends[end]
        return isLead ? {l, by: c.by, step: c.nth, id: `${l}L${end}`} : {l, by: me.no, step: 1e6, id: `${l}F`}
      }
      const keyOf = (P, y, u) => [P.l, P.by, P.step, y, P.step === 1e6 ? u * me.dir : 0]
      const uprights = (z, yA, yB, out, kind, seed, holes) => {
        const parts = []
        for (let u = z.u0, i = 0; u < z.u1 - IN / 2; u += SOLDIER, i++) {
          const P = partOf(u + SOLDIER / 2, kind === 'base' ? 0 : Math.floor((z.y0 - y0) / COURSE + 1e-6))
          cutRects([{u0: u + BRICK.j / 2, u1: Math.min(z.u1, u + SOLDIER) - BRICK.j / 2, y0: yA, y1: yB}], holes)
            .filter(r => r.u1 - r.u0 > 0.75 * IN).forEach(r => parts.push({r, P, col: pick(trim, seed, i)}))
        }
        for (let i = 0; i < parts.length;) {
          let e = i + 1
          while (e < parts.length && e < i + RUN && parts[e].P.id === parts[i].P.id && parts[e].r.u0 - parts[e - 1].r.u1 < 1 * IN) e++
          const chunk = parts.slice(i, e)
          i = e
          const P = chunk[0].P
          const m = cutRects([{u0: chunk[0].r.u0 - BRICK.j / 2, u1: chunk[chunk.length - 1].r.u1 + BRICK.j / 2, y0: yA - BRICK.j, y1: yB}], holes)
          units.push({key: keyOf(P, z.y0 + (kind === 'sill' ? -1e-5 : 1e-5), chunk[0].r.u0), n: chunk.length, rs: chunk.map(c => c.r), build: (t0, t1) => {
            mortarAt(m, t0)
            chunk.forEach(({r, col}) => brickAt(bufs.brick, r, col, t0, t1, out))
          }})
        }
      }
      uprights({u0: lo, u1: hi, y0}, y0 + BRICK.j, line(BASE), 0, 'base', w.index * 13, ops.filter(o => o.door).map(o => ({u0: o.u0, u1: o.u1, y0: o.y0, y1: o.y1})))
      ops.forEach((o, oi) => {
        if (o.sz) uprights(o.sz, o.sz.y0 + BRICK.j, o.sz.y1, IN, 'sill', 50 + oi, [])
        units.push({key: keyOf(partOf((o.u0 + o.u1) / 2, Math.floor((o.hz.y0 - y0) / COURSE + 1e-6)), o.hz.y0, o.hz.u0 - me.dir * 1e3), n: 1, rs: [{u0: o.hz.u0, u1: o.hz.u1, y0: o.head, y1: o.head + IN / 4}], build: (t0, t1) => {
          const piece = {t: [t0, t1, 0, NEVER], mv: [0, RISE.brick, 0], h: [0, 0, 0, 0], el: w.index, col: steel}
          box(bufs.brick, o.hz.u0, o.hz.u1, o.head, o.head + IN / 4, s.mid[0], depth, piece, false)
        }})
        uprights(o.hz, o.head + IN / 4 + BRICK.j, o.hz.y1, 0, 'head', 80 + oi, [])
      })
      for (let k = BASE; line(k + 1) <= y1 + 1e-4; k++) {
        const yb = line(k) + BRICK.j, yt = line(k + 1)
        const Q = (k % 2) ? 12 * IN : 8 * IN
        const jambs = ops.filter(o => yt > (o.sz ? o.sz.y1 : y0) + 1e-4 && yb < o.head - 1e-4)
        const items = []
        const strips = []
        corners.forEach((c, ci) => {
          const Qc = (k + c.par) % 2 ? 12 * IN : 8 * IN
          const sizes = Qc > 9 * IN ? [BRICK.l, BRICK.l / 2 - BRICK.j / 2] : [BRICK.l]
          let at = c.u
          sizes.forEach((len, bi) => {
            const a = c.dir > 0 ? at : at - len, b = c.dir > 0 ? at + len : at
            at += c.dir * (len + BRICK.j)
            const parts = cutRects([{u0: Math.max(lo, a), u1: Math.min(hi, b), y0: yb, y1: yt}], [...keepOut, ...strips])
              .filter(r => r.u1 - r.u0 > 0.5 * IN && r.y1 - r.y0 > 0.75 * IN)
            if (parts.length) items.push({a: Math.min(...parts.map(r => r.u0)), b: Math.max(...parts.map(r => r.u1)), parts, col: pick(trim, k + 300 + ci * 7, bi)})
          })
          const sa = c.dir > 0 ? c.u : c.u - Qc, sb = c.dir > 0 ? c.u + Qc : c.u
          strips.push({u0: Math.max(lo, sa), u1: Math.min(hi, sb), y0: line(k), y1: yt})
        })
        jambs.forEach((o, oi) => [[o.u0, -1], [o.u1, 1]].forEach(([edge, dir]) => {
          const sizes = Q > 9 * IN ? [BRICK.l, BRICK.l / 2 - BRICK.j / 2] : [BRICK.l]
          let at = edge
          sizes.forEach((len, bi) => {
            const a = dir < 0 ? at - len : at, b = dir < 0 ? at : at + len
            at += dir * (len + BRICK.j)
            const parts = cutRects([{u0: Math.max(lo, a), u1: Math.min(hi, b), y0: yb, y1: yt}], [...keepOut, ...strips])
              .filter(r => r.u1 - r.u0 > IN && r.y1 - r.y0 > 0.75 * IN)
            if (parts.length) items.push({a: Math.min(...parts.map(r => r.u0)), b: Math.max(...parts.map(r => r.u1)), parts, col: pick(trim, k + oi * 7, bi + (dir > 0 ? 5 : 0))})
          })
          const sa = dir < 0 ? edge - Q : edge, sb = dir < 0 ? edge : edge + Q
          strips.push({u0: Math.max(lo, sa), u1: Math.min(hi, sb), y0: line(k), y1: yt})
        }))
        const shift = (k % 2) * MODULE / 2
        for (let u = lo - shift, i = 0; u < hi; u += MODULE, i++) {
          const parts = cutRects([{u0: Math.max(lo, u + BRICK.j / 2), u1: Math.min(hi, u + MODULE - BRICK.j / 2), y0: yb, y1: yt}], [...keepOut, ...strips])
            .filter(r => r.u1 - r.u0 > IN && r.y1 - r.y0 > 0.75 * IN)
          if (parts.length) items.push({a: Math.min(...parts.map(r => r.u0)), b: Math.max(...parts.map(r => r.u1)), parts, col: pick(field, k + w.index * 31, i)})
        }
        items.sort((p, q) => p.a - q.a)
        let run = null
        const flush = () => {
          if (!run) return
          const r0 = run
          const m = cutRects([{u0: Math.max(lo, r0.u0 - BRICK.j / 2), u1: Math.min(hi, r0.u1 + BRICK.j / 2), y0: line(k), y1: yt}], keepOut)
          units.push({key: keyOf(r0.P, line(k), r0.u0), n: r0.bricks.length, rs: r0.bricks.flatMap(b => b.parts), build: (t0, t1) => {
            mortarAt(m, t0)
            r0.bricks.forEach(({parts, col}) => parts.forEach(r => brickAt(bufs.brick, r, col, t0, t1)))
          }})
          run = null
        }
        items.forEach(({a, b, parts, col}) => {
          const P = partOf((a + b) / 2, k)
          if (run && (a - run.u1 > BRICK.j + 0.05 * IN || P.id !== run.P.id)) flush()
          if (!run) run = {u0: a, u1: b, bricks: [], P}
          run.u1 = b
          run.bricks.push({parts, col})
          if (run.bricks.length >= RUN) flush()
        })
        flush()
      }
      perWall.push({w, units, ts, te})
    })
  })
  const lifts = perWall.reduce((a, p) => a + p.units.length, 0)
  const order = (p, q) => { for (let i = 0; i < p.length; i++) if (p[i] !== q[i]) return p[i] - q[i]; return 0 }
  let bricks = 0
  byTask.forEach((list) => {
    const mine = perWall.filter(p => list.includes(p.w))
    const {ts, te} = mine[0]
    const units = bedded(mine.flatMap(({w, units: us}) => us.map(u => ({w, u}))).sort((p, q) => order(p.u.key, q.u.key)))
    const n = units.length
    const dur = Math.min(16 * (te - ts) / Math.max(n, 1), (te - ts) * 0.2)
    const at = sequence(n, ts, te, dur)
    list.forEach((w) => { w.s = te; w.e = ts; w.framed = true })
    units.forEach(({w, u}, i) => {
      u.build(at(i), at(i) + dur)
      w.s = Math.min(w.s, at(i)); w.e = Math.max(w.e, at(i) + dur)
      bricks += u.n
      events.push({t: at(i), w: PACE.bricks / lifts})
    })
  })
  stats.bricks = bricks
  stats.brickLifts = lifts
}

const buildEnvelope = (ctx) => {
  const bufs = {osb: ctx.osb, felt: newBuf(), wrap: newBuf(), shingle: newBuf(), brick: newBuf()}
  const roofs = ctx.elements.filter(e => e.role === 'roof' && e.task)
  if (roofs.length) buildRoof({...ctx, roofs, bufs})
  buildWrap({...ctx, bufs})
  buildBrick({...ctx, bufs})
  return bufs
}

return {DECK_UNDER, PACE, buildEnvelope}
})()
M['framing'] = (() => {
/* global THREE */

const {FT, IN} = M['util']
const {NEVER, cross, xz, vOf, uOf, newBuf, addBox, toGeometry} = M['pieces']
const {buildEnvelope, DECK_UNDER} = M['envelope']

const PL = 1.5 * IN                      // thickness of a 2x (plates, studs)
const SD = 3.5 * IN                      // depth of a 2x4
const OC = 16 * IN                       // stud spacing
const OSB = (7 / 16) * IN                // wall sheathing
const T_OC = 24 * IN                     // truss spacing
const PLATE_MAX = 16 * FT                // longest plate piece
const SHEET_W = 4 * FT
const PANEL = 8 * FT                     // a wall section, framed flat and set as one piece
const PANEL_MIN = 2.5 * FT
const BOLT_MAX = 6 * FT                  // anchor bolts: at most 6 ft apart, 12" from each plate end
const PT = [0.8, 0.93, 0.72]             // pressure-treated lumber is greenish
const GALV = [0.62, 0.64, 0.66]          // galvanized steel

const RISE = {stud: 1.0, truss: 1.6, sheet: 0.6, bolt: 0.12}    // m the pieces come from
const PACE = {sill: 0.12, panel: 0.6, cap: 0.12, sheet: 0.12, truss: 0.45}

const studLayer = (w) => {
  const s = w.shape
  const c = s.mid[0]
  const depth = Math.min(SD, Math.max(s.thick - 0.25 * IN, PL))
  if (w.exterior && w.out) {
    const so = Math.sign(w.out.x * s.nw.x + w.out.y * s.nw.y) || 1      // +1: the outside is at +v
    const outer = c + so * s.thick / 2
    const room = s.thick >= OSB + depth + 0.2 * IN ? outer - so * (OSB + depth) : c - so * depth / 2
    const out = room + so * depth
    return {so, outer, sv0: Math.min(room, out), sv1: Math.max(room, out)}
  }
  return {so: 0, outer: null, sv0: c - depth / 2, sv1: c + depth / 2}
}
const joinWalls = (walls) => {
  walls.forEach((w) => {
    const [lo, hi] = w.shape.span
    Object.assign(w.fr, {flo: lo, fhi: hi, shlo: lo, shhi: hi})
  })
  const tol = 0.06
  walls.forEach((A) => {
    ;[0, 1].forEach((end) => {
      const uE = A.shape.span[end]
      const P = xz(A, uE, A.shape.mid[0])
      const inward = end === 0 ? 1 : -1
      for (const B of walls) {
        if (B === A || Math.abs(A.shape.nw.dot(B.shape.nw)) > 0.3) continue
        const uB = uOf(B, P), vB = vOf(B, P)
        if (uB < B.shape.span[0] - tol || uB > B.shape.span[1] + tol) continue
        if (Math.abs(vB - B.shape.mid[0]) > B.shape.thick / 2 + tol) continue
        const bEndsHere = Math.min(uB - B.shape.span[0], B.shape.span[1] - uB) < A.shape.thick + tol
        if (bEndsHere) {
          const bEnd = Math.abs(uB - B.shape.span[0]) < Math.abs(B.shape.span[1] - uB) ? B.shape.span[0] : B.shape.span[1]
          const e = vOf(A, xz(B, bEnd, B.shape.mid[0])) - A.shape.mid[0]
          const body = vOf(A, xz(B, (B.shape.span[0] + B.shape.span[1]) / 2, B.shape.mid[0])) - A.shape.mid[0]
          let bThrough = e * body < 0
          if (Math.abs(e) < 0.01) bThrough = B.shape.length > A.shape.length || (B.shape.length === A.shape.length && B.index < A.index)
          if (!bThrough) continue                      // A runs through this corner
        }
        const vQ = vOf(B, xz(A, uE + inward * 0.3, A.shape.mid[0]))
        const face = vQ > (B.fr.sv0 + B.fr.sv1) / 2 ? B.fr.sv1 : B.fr.sv0
        const k = A.shape.tw.x * B.shape.nw.x + A.shape.tw.y * B.shape.nw.y
        const nn = A.shape.nw.x * B.shape.nw.x + A.shape.nw.y * B.shape.nw.y
        if (Math.abs(k) < 0.3) break
        const uNew = (face - A.shape.mid[0] * nn) / k
        if (end === 0) A.fr.flo = Math.max(A.fr.flo, Math.min(uNew, A.fr.fhi - 0.3))
        else A.fr.fhi = Math.min(A.fr.fhi, Math.max(uNew, A.fr.flo + 0.3))
        if (bEndsHere && A.fr.outer !== null && B.fr.outer !== null) {
          const uSh = (B.fr.outer - A.fr.outer * nn) / k
          if (end === 0) A.fr.shlo = Math.min(A.fr.shlo, uSh)
          else A.fr.shhi = Math.max(A.fr.shhi, uSh)
        }
        break
      }
    })
  })
}
const assignOpenings = (walls, openings) => {
  const by = new Map(walls.map(w => [w, []]))
  openings.forEach((o) => {
    const b = o.shape.box
    const c = [(b.min.x + b.max.x) / 2, (b.min.z + b.max.z) / 2]
    let best = null
    walls.forEach((w) => {
      const s = w.shape
      if (Math.abs(o.shape.nw.dot(s.nw)) < 0.7 && o.shape.vert > 0.2) return
      const dv = Math.abs(vOf(w, c) - s.mid[0])
      if (dv > s.thick / 2 + 0.25) return
      const us = [[b.min.x, b.min.z], [b.max.x, b.min.z], [b.min.x, b.max.z], [b.max.x, b.max.z]].map(p => uOf(w, p))
      const u0 = Math.min(...us), u1 = Math.max(...us)
      const uc = (u0 + u1) / 2
      if (uc < s.span[0] || uc > s.span[1] || u1 - u0 > s.length) return
      if (!best || dv < best.dv) best = {w, dv, u0, u1, y0: b.min.y, y1: b.max.y}
    })
    if (best) by.get(best.w).push(best)
  })
  return by
}

const headerDepth = span => (span <= 3 * FT ? 5.5 : span <= 5 * FT ? 7.25 : span <= 7 * FT ? 9.25 : 11.25) * IN
const pieces = (a, b, offset, cuts = []) => {
  let spans = [[a, b]]
  cuts.forEach(([c0, c1]) => {
    spans = spans.flatMap(([s0, s1]) => (c1 <= s0 || c0 >= s1 ? [[s0, s1]] : [[s0, c0], [c1, s1]].filter(([x, y]) => y - x > 0.5 * IN)))
  })
  const out = []
  spans.forEach(([s0, s1]) => {
    let x = s0
    let next = a + offset + Math.ceil((s0 - a - offset) / PLATE_MAX + 1e-6) * PLATE_MAX
    if (next <= x + 1 * FT) next += PLATE_MAX
    while (x < s1 - 1e-4) {
      const y = Math.min(next, s1)
      out.push([x, y])
      x = y
      next += PLATE_MAX
    }
  })
  return out
}
const frameWall = (w, ops) => {
  const s = w.shape
  const f = w.fr
  const lo = f.flo + 0.001, hi = f.fhi - 0.001
  const y0 = s.box.min.y, top = s.box.max.y - 0.002
  const ySl = y0 + PL                    // top of the sill plate
  const yPl = ySl + PL                   // top of a section's bottom plate
  const yTp = top - 2 * PL               // underside of the top plate (the cap plate is on it)
  const clip = (kind, u0, u1, ya, yb) => {
    u0 = Math.max(u0, lo); u1 = Math.min(u1, hi)
    return u1 - u0 > 0.3 * IN && yb - ya > 0.3 * IN ? {kind, u0, u1, y0: ya, y1: yb} : null
  }
  let ro = ops.map(o => ({a: o.u0 - 0.5 * IN, b: o.u1 + 0.5 * IN, door: o.y0 < y0 + 0.25,
    sill: o.y0 - 0.5 * IN, head: o.y1 + 0.5 * IN}))
    .filter(r => r.b > lo + PL && r.a < hi - PL).sort((p, q) => p.a - q.a)
  const merged = []
  ro.forEach((r) => {
    const m = merged[merged.length - 1]
    if (m && r.a < m.b + 6 * IN) {
      m.b = Math.max(m.b, r.b); m.door = m.door || r.door
      m.sill = Math.min(m.sill, r.sill); m.head = Math.max(m.head, r.head)
    } else merged.push({...r})
  })
  ro = merged
  ro.forEach((r) => {
    r.hd = headerDepth(r.b - r.a)
    r.head = Math.min(r.head, yTp - r.hd)
    r.sill = Math.max(r.sill, yPl + 2 * PL + 1 * IN)
    if (r.door) r.sill = y0
  })
  const doorCuts = ro.filter(r => r.door).map(r => [r.a, r.b])
  const sill = pieces(lo, hi, 0, doorCuts).map(([a, b]) => clip('sill plate', a, b, y0, ySl)).filter(Boolean)
  const zones = ro.map(r => [r.a - 2 * PL - 2 * IN, r.b + 2 * PL + 2 * IN])
  const len = hi - lo
  const n = Math.max(1, Math.round(len / PANEL))
  let joints = []
  for (let k = 1; k < n; k++) {
    let J = lo + (len * k) / n
    const z = zones.find(([z0, z1]) => J > z0 && J < z1)
    if (z) J = J - z[0] < z[1] - J ? z[0] : z[1]
    if (J - lo >= PANEL_MIN && hi - J >= PANEL_MIN && !zones.some(([z0, z1]) => J > z0 + 1e-6 && J < z1 - 1e-6)) joints.push(J)
  }
  joints = joints.sort((p, q) => p - q).filter((J, i, arr) => i === 0 || J - arr[i - 1] >= PANEL_MIN)
  const edges = [lo, ...joints, hi]
  const panels = edges.slice(0, -1).map((a, i) => ({u0: a, u1: edges[i + 1], list: []}))
  const panelOf = u => panels.find(p => u >= p.u0 - 1e-6 && u <= p.u1 + 1e-6) || panels[panels.length - 1]
  const add = (kind, u0, u1, ya, yb) => {
    const m = clip(kind, u0, u1, ya, yb)
    if (m) panelOf((m.u0 + m.u1) / 2).list.push(m)
  }
  panels.forEach((p) => {
    pieces(p.u0, p.u1, 0, doorCuts).forEach(([a, b]) => { const m = clip('bottom plate', a, b, ySl, yPl); if (m) p.list.push(m) })
  })
  const layout = []
  for (let u = lo + OC; u < hi - PL; u += OC) layout.push(u)
  const oz = ro.map(r => [r.a - 2 * PL - PL / 2, r.b + 2 * PL + PL / 2])
  const free = c => !oz.some(([z0, z1]) => c > z0 && c < z1)
  const ends = [lo + PL / 2, hi - PL / 2, ...joints.flatMap(J => [J - PL / 2, J + PL / 2])]
  const commons = [...ends, ...layout.filter(c => ends.every(e => Math.abs(c - e) > PL + 0.25 * IN))]
    .filter(free).sort((p, q) => p - q)
  const events = [...commons.map(c => ({u: c, c})), ...ro.map(r => ({u: r.a - 2 * PL, r}))].sort((p, q) => p.u - q.u)
  const onLayout = (a, b) => layout.filter(c => c > a + PL && c < b - PL)
  events.forEach(({c, r}) => {
    if (r === undefined) { add('stud', c - PL / 2, c + PL / 2, yPl, yTp); return }
    const hTop = r.head + r.hd
    add('king stud', r.a - 2 * PL, r.a - PL, yPl, yTp)
    add('jack stud', r.a - PL, r.a, yPl, r.head)
    if (!r.door) {
      const cs = [r.a + PL / 2, ...onLayout(r.a, r.b), r.b - PL / 2]
        .sort((p, q) => p - q).filter((x, i, arr) => i === 0 || x - arr[i - 1] > 3 * IN)
      cs.forEach(x => add('cripple', x - PL / 2, x + PL / 2, yPl, r.sill - PL))
      add('rough sill', r.a, r.b, r.sill - PL, r.sill)
    }
    add('jack stud', r.b, r.b + PL, yPl, r.head)
    add('king stud', r.b + PL, r.b + 2 * PL, yPl, yTp)
    add('header', r.a - PL, r.b + PL, r.head, hTop)
    if (yTp - hTop > 1 * IN) onLayout(r.a - PL, r.b + PL).forEach(x => add('cripple', x - PL / 2, x + PL / 2, hTop, yTp))
  })
  panels.forEach((p) => { const m = clip('top plate', p.u0, p.u1, yTp, yTp + PL); if (m) p.list.push(m) })
  const caps = []
  for (let a = lo; a < hi - 1e-4;) {
    let b = Math.min(a + PLATE_MAX, hi)
    if (b < hi) {
      const mids = panels.map(p => (p.u0 + p.u1) / 2).filter(m => m > a + 2 * FT && m <= a + PLATE_MAX)
      if (mids.length) b = mids[mids.length - 1]
    }
    const m = clip('cap plate', a, b, yTp + PL, top)
    if (m) caps.push(m)
    a = b
  }
  return {sill, panels: panels.filter(p => p.list.length), caps, ro, ySl}
}
const boltsAlong = (a, b) => {
  if (b - a < 2 * FT) return [(a + b) / 2]
  const k = Math.ceil((b - a - 2 * FT) / BOLT_MAX - 1e-6)
  return Array.from({length: k + 1}, (_, i) => a + 1 * FT + ((b - a - 2 * FT) * i) / Math.max(k, 1))
}
const sheetWall = (w, ro) => {
  const s = w.shape
  const f = w.fr
  const y0 = s.box.min.y, top = s.box.max.y
  const G = IN / 16
  const holes = ro.map(r => ({u0: r.a, u1: r.b, y0: r.door ? y0 - 1 : r.sill, y1: r.head}))
  const cut = (rects, h) => rects.flatMap((r) => {
    if (h.u1 <= r.u0 || h.u0 >= r.u1 || h.y1 <= r.y0 || h.y0 >= r.y1) return [r]
    const out = []
    if (h.u0 > r.u0) out.push({...r, u1: h.u0})
    if (h.u1 < r.u1) out.push({...r, u0: h.u1})
    const m0 = Math.max(r.u0, h.u0), m1 = Math.min(r.u1, h.u1)
    if (h.y0 > r.y0) out.push({u0: m0, u1: m1, y0: r.y0, y1: h.y0})
    if (h.y1 < r.y1) out.push({u0: m0, u1: m1, y0: h.y1, y1: r.y1})
    return out.filter(q => q.u1 - q.u0 > 0.5 * IN && q.y1 - q.y0 > 0.5 * IN)
  })
  const sheets = []
  for (let u = f.shlo; u < f.shhi - 2 * IN; u += SHEET_W) {
    let rects = [{u0: u + G, u1: Math.min(u + SHEET_W, f.shhi) - G, y0, y1: top}]
    holes.forEach((h) => { rects = cut(rects, h) })
    if (rects.length) sheets.push(rects)
  }
  return sheets
}
const simplify = (pts, tol) => {
  if (pts.length < 3) return pts
  const [a, b] = [pts[0], pts[pts.length - 1]]
  const dx = b[0] - a[0], dy = b[1] - a[1]
  const L = Math.hypot(dx, dy) || 1
  let worst = 0, at = 0
  for (let i = 1; i < pts.length - 1; i++) {
    const d = Math.abs((pts[i][0] - a[0]) * dy - (pts[i][1] - a[1]) * dx) / L
    if (d > worst) { worst = d; at = i }
  }
  if (worst <= tol) return [a, b]
  return [...simplify(pts.slice(0, at + 1), tol).slice(0, -1), ...simplify(pts.slice(at), tol)]
}

const roofSurface = (roofs) => {
  const tris = []
  const box = new THREE.Box3()
  roofs.forEach(r => r.parts.forEach(({P}) => {
    if (!P) return
    for (let i = 0; i < P.length; i += 9) {
      const ux = P[i + 3] - P[i], uy = P[i + 4] - P[i + 1], uz = P[i + 5] - P[i + 2]
      const vx = P[i + 6] - P[i], vy = P[i + 7] - P[i + 1], vz = P[i + 8] - P[i + 2]
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx
      const len = Math.hypot(nx, ny, nz)
      if (!len || ny / len < 0.35) continue                   // the top surface only
      tris.push(P.slice(i, i + 9))
      box.expandByPoint(new THREE.Vector3(P[i], P[i + 1], P[i + 2]))
      box.expandByPoint(new THREE.Vector3(P[i + 3], P[i + 4], P[i + 5]))
      box.expandByPoint(new THREE.Vector3(P[i + 6], P[i + 7], P[i + 8]))
    }
  }))
  if (!tris.length) return null
  const CELL = 0.5
  const grid = new Map()
  const cellKey = (i, j) => i * 100003 + j
  tris.forEach((t) => {
    const i0 = Math.floor(Math.min(t[0], t[3], t[6]) / CELL), i1 = Math.floor(Math.max(t[0], t[3], t[6]) / CELL)
    const j0 = Math.floor(Math.min(t[2], t[5], t[8]) / CELL), j1 = Math.floor(Math.max(t[2], t[5], t[8]) / CELL)
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const k = cellKey(i, j)
      if (!grid.has(k)) grid.set(k, [])
      grid.get(k).push(t)
    }
  })
  const over = (x, z) => {
    const list = grid.get(cellKey(Math.floor(x / CELL), Math.floor(z / CELL)))
    if (!list) return -Infinity
    let y = -Infinity
    for (const t of list) {
      const d = (t[5] - t[8]) * (t[0] - t[6]) + (t[6] - t[3]) * (t[2] - t[8])
      if (Math.abs(d) < 1e-12) continue
      const l1 = ((t[5] - t[8]) * (x - t[6]) + (t[6] - t[3]) * (z - t[8])) / d
      const l2 = ((t[8] - t[2]) * (x - t[6]) + (t[0] - t[6]) * (z - t[8])) / d
      const l3 = 1 - l1 - l2
      if (l1 < -1e-6 || l2 < -1e-6 || l3 < -1e-6) continue
      y = Math.max(y, l1 * t[1] + l2 * t[4] + l3 * t[7])
    }
    return y
  }
  return {over, box}
}
const wallCut = (w, c, longX, along = false) => {
  const s = w.shape
  const t = s.thick / 2
  const C = [[s.span[0], s.mid[0] - t], [s.span[1], s.mid[0] - t], [s.span[1], s.mid[0] + t], [s.span[0], s.mid[0] + t]]
    .map(([u, v]) => xz(w, u, v)).map(([x, z]) => (longX ? [x, z] : [z, x])).map(([L, S]) => (along ? [S, L] : [L, S]))
  const hits = []
  for (let i = 0; i < 4; i++) {
    const [L0, S0] = C[i], [L1, S1] = C[(i + 1) % 4]
    if ((L0 - c) * (L1 - c) > 0) continue
    if (Math.abs(L1 - L0) < 1e-9) { if (Math.abs(L0 - c) < 1e-6) hits.push(S0, S1); continue }
    hits.push(S0 + (S1 - S0) * (c - L0) / (L1 - L0))
  }
  return hits.length ? [Math.min(...hits), Math.max(...hits)] : null
}
const member3 = (B, a, b, n, hw, piece, seed, ext = 0) => {
  let d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
  const len = Math.hypot(...d)
  if (len < 1 * IN) return
  d = d.map(v => v / len)
  if (!n) {
    n = cross(d, [0, 1, 0])
    const l = Math.hypot(...n) || 1
    n = n.map(v => v / l)
  }
  let up = cross(n, d)
  if (up[1] < 0) up = up.map(v => -v)
  addBox(B, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], [d, up, n], [len / 2 + ext, hw, PL / 2], 0, 0.74, piece, seed)
}
const profileOf = (S, from, to) => {
  const prof = simplify(S.slice(from, to + 1), 0.4 * IN)
  const hAt = (t) => {
    if (t <= prof[0][0]) return prof[0][1]
    for (let i = 1; i < prof.length; i++) {
      if (t <= prof[i][0]) {
        const [ta, ha] = prof[i - 1], [tb2, hb] = prof[i]
        return ha + (hb - ha) * (t - ta) / Math.max(tb2 - ta, 1e-9)
      }
    }
    return prof[prof.length - 1][1]
  }
  const slopeAt = (t) => {
    for (let i = 1; i < prof.length; i++) {
      if (t <= prof[i][0]) return (prof[i][1] - prof[i - 1][1]) / Math.max(prof[i][0] - prof[i - 1][0], 1e-9)
    }
    return 0
  }
  return {prof, hAt, tb: t => hAt(t) - SD * Math.sqrt(1 + slopeAt(t) ** 2)}
}
const buildTrusses = (roofs, walls, B, timing) => {
  const surf = roofSurface(roofs)
  if (!surf) return null
  const bearing = walls.some(w => w.exterior) ? walls.filter(w => w.exterior) : walls
  if (!bearing.length) return null
  const tops = bearing.map(w => w.shape.box.max.y).sort((a, b) => a - b)
  const yb = tops[Math.floor(tops.length / 2)]           // top of the top plates
  const yBt = yb + SD                                     // top of the bottom chord
  const rb = surf.box
  const longX = rb.max.x - rb.min.x >= rb.max.z - rb.min.z
  const L3 = longX ? [1, 0, 0] : [0, 0, 1]
  const S3 = longX ? [0, 0, 1] : [1, 0, 0]
  const P3 = (p, q, y) => (longX ? [p, y, q] : [q, y, p])
  const over = (p, q) => surf.over(...(longX ? [p, q] : [q, p]))
  const sample = (m, t0, t1) => {
    const [a0, b0] = m(t0), [a1, b1] = m(t0 + 0.1)
    const dl = Math.hypot(a1 - a0, b1 - b0) || 1
    const hw = [-(b1 - b0) / dl * 1.6 * PL, (a1 - a0) / dl * 1.6 * PL]   // across the member: a 2-ply girder
    const e = 0.04
    const S = []
    for (let t = t0; t <= t1 + 1e-6; t += step) {
      const [p, q] = m(t)
      const y = Math.min(over(p, q), over(p + hw[0], q + hw[1]), over(p - hw[0], q - hw[1]))
      if (!Number.isFinite(y)) { S.push([t, NaN]); continue }
      const g = [(over(p + e, q) - over(p - e, q)) / (2 * e), (over(p, q + e) - over(p, q - e)) / (2 * e)]
      const gg = g.every(Number.isFinite) ? g[0] * g[0] + g[1] * g[1] : 0
      S.push([t, y - DECK_UNDER * Math.sqrt(1 + gg)])
    }
    return S
  }
  const wb = new THREE.Box3()
  bearing.forEach(w => wb.union(w.shape.box))
  const w0 = longX ? wb.min.x : wb.min.z, w1 = longX ? wb.max.x : wb.max.z
  const p0 = longX ? rb.min.x : rb.min.z, p1 = longX ? rb.max.x : rb.max.z
  const q0 = longX ? rb.min.z : rb.min.x, q1 = longX ? rb.max.z : rb.max.x
  const step = 1 * IN
  const trussAt = (p) => {
    let qc = Infinity, qd = -Infinity
    bearing.forEach((w) => { const c = wallCut(w, p, longX); if (c) { qc = Math.min(qc, c[0]); qd = Math.max(qd, c[1]) } })
    if (!(qd - qc > 2 * FT)) return null
    const S = sample(q => [p, q], q0, q1)
    const mid = (qc + qd) / 2
    const iMid = S.findIndex(([q]) => q >= mid)
    if (iMid < 0 || !Number.isFinite(S[iMid][1])) return null
    let ia = iMid, ib = iMid
    while (ia > 0 && Number.isFinite(S[ia - 1][1])) ia--
    while (ib < S.length - 1 && Number.isFinite(S[ib + 1][1])) ib++
    const t = {p, qc, qd, ...profileOf(S, ia, ib)}
    t.qL = Math.max(qc, t.prof[0][0]); t.qR = Math.min(qd, t.prof[t.prof.length - 1][0])
    while (t.qL < t.qR && t.hAt(t.qL) < yBt + 0.5 * IN) t.qL += step
    while (t.qR > t.qL && t.hAt(t.qR) < yBt + 0.5 * IN) t.qR -= step
    if (t.qR - t.qL < 2 * FT) return null
    t.top = -Infinity
    for (let q = t.qL; q <= t.qR; q += step) t.top = Math.max(t.top, t.hAt(q))
    t.f0 = Infinity; t.f1 = -Infinity                                   // the flat top, if any
    for (let q = t.qL; q <= t.qR; q += step) if (t.hAt(q) > t.top - 0.75 * IN) { t.f0 = Math.min(t.f0, q); t.f1 = Math.max(t.f1, q) }
    return t
  }
  const tA = trussAt(w0 + PL / 2), tM = trussAt((w0 + w1) / 2), tZ = trussAt(w1 - PL / 2)
  if (!tM) return null
  const hipA = !tA || tA.top < tM.top - 1 * FT
  const hipZ = !tZ || tZ.top < tM.top - 1 * FT
  const G = Math.min(8 * FT, Math.max(4 * FT, (tM.qd - tM.qc) / 4))     // girder set back from the end wall
  const pA = hipA ? w0 + G : w0 + PL / 2
  const pZ = hipZ ? w1 - G : w1 - PL / 2
  const ps = []
  for (let p = pA; p < pZ - 4 * IN; p += T_OC) ps.push(p)
  ps.push(pZ)

  const units = []          // what is lifted in one go, in order: [build(piece, seed), seconds]
  const count = {trusses: 0, girders: 0, jacks: 0, hips: 0}
  const trussMembers = (t, pp) => (piece, seed) => {
    const mem = (qa, ya, qb, yb2, ext = 0) => member3(B, P3(pp, qa, ya), P3(pp, qb, yb2), L3, SD / 2, piece, seed, ext)
    for (let k = 1; k < t.prof.length; k++) {
      const [qa, ha] = t.prof[k - 1], [qb, hb] = t.prof[k]
      const len = Math.hypot(qb - qa, hb - ha)
      if (len < 0.5 * IN) continue
      const ny = (qb - qa) / len, nq = -(hb - ha) / len
      mem(qa - nq * SD / 2, ha - ny * SD / 2, qb - nq * SD / 2, hb - ny * SD / 2)
    }
    mem(t.qL, yb + SD / 2, t.qR, yb + SD / 2)                          // bottom chord
    const pokes = (qb, qt) => {
      const yt = t.tb(qt)
      for (let k = 1; k < 20; k++) if (yBt + (yt - yBt) * k / 20 > t.hAt(qb + (qt - qb) * k / 20) - SD / 2) return true
      return false
    }
    const web = (qb, qt) => {
      for (let k = 0; k < 12 && pokes(qb, qt); k++) qt = (qt + qb) / 2
      const yt = t.tb(qt); if (yt - yBt > 3 * IN) mem(qb, yBt, qt, yt, 1.5 * IN)
    }
    const L = t.qR - t.qL
    const {f0, f1} = t
    if (f1 - f0 < 1 * FT) {                                             // common truss: Fink (W) webs
      const qp = (f0 + f1) / 2
      const b1 = t.qL + L / 3, b2 = t.qL + 2 * L / 3
      web(b1, (t.qL + qp) / 2); web(b1, qp); web(b2, qp); web(b2, (qp + t.qR) / 2)
    } else {                                                            // flat top: girder and step-downs
      const pts = [f0]
      const panels = Math.max(1, Math.ceil((f1 - f0) / (6 * FT)))
      for (let k = 1; k < panels; k++) pts.push(f0 + (f1 - f0) * k / panels)
      pts.push(f1)
      pts.forEach(q => web(q, q))
      if (f0 - t.qL > 2 * FT) web(f0, (t.qL + f0) / 2)
      if (t.qR - f1 > 2 * FT) web(f1, (f1 + t.qR) / 2)
      const cm = (t.qL + t.qR) / 2
      for (let k = 1; k < pts.length; k++) {
        const a = pts[k - 1], b = pts[k]
        if ((a + b) / 2 < cm) web(a, b); else web(b, a)
      }
    }
  }
  const main = ps.map(trussAt).filter(Boolean)
  if (!main.length) return null
  main.forEach((t, i) => {
    const girder = (i === 0 && hipA) || (i === main.length - 1 && hipZ)
    const out = i === 0 ? -1 : 1
    const plies = girder ? [t.p, t.p + out * PL] : [t.p]
    const builds = plies.map(pp => trussMembers(t, pp))
    units.push([(piece, seed) => builds.forEach(b => b(piece, seed)), girder ? PACE.truss * 1.5 : PACE.truss])
    count.trusses++
    if (girder) count.girders++
  })
  const jack = (m, n3, tE, tW, tLim) => {
    const S = sample(m, tE, tLim)
    let i0 = S.findIndex(s => Number.isFinite(s[1]))
    if (i0 < 0) return null
    let i1 = i0
    while (i1 < S.length - 1 && Number.isFinite(S[i1 + 1][1])) i1++
    const iW = S.findIndex(s => s[0] >= tW)
    if (iW < 0 || iW > i1) return null
    const s0 = (S[Math.min(iW + 6, i1)][1] - S[iW][1]) / Math.max(S[Math.min(iW + 6, i1)][0] - S[iW][0], 1e-9)
    let iH = i1, atHip = false
    if (s0 > 0.05) {
      for (let i = iW + 6; i + 6 <= i1; i++) {
        const s = (S[i + 6][1] - S[i][1]) / (S[i + 6][0] - S[i][0])
        if (s < 0.3 * s0) { iH = i; atHip = true; break }
      }
    }
    const pr = profileOf(S, i0, iH)
    const tEnd = S[iH][0]
    let tB = Math.max(tW, S[i0][0])
    while (tB < tEnd && pr.hAt(tB) < yBt + 0.5 * IN) tB += step
    if (tEnd - tB < 1 * FT) return null
    const at = (t, y) => { const [p, q] = m(t); return P3(p, q, y) }
    return {
      atHip, tEnd, hip: at(tEnd, pr.hAt(tEnd)),
      build: (piece, seed) => {
        const mem = (ta, ya, tb2, yb2, ext = 0) => member3(B, at(ta, ya), at(tb2, yb2), n3, SD / 2, piece, seed, ext)
        for (let k = 1; k < pr.prof.length; k++) {
          const [ta, ha] = pr.prof[k - 1], [tb2, hb] = pr.prof[k]
          const len = Math.hypot(tb2 - ta, hb - ha)
          if (len < 0.5 * IN) continue
          const ny = (tb2 - ta) / len, nt = -(hb - ha) / len
          mem(ta - nt * SD / 2, ha - ny * SD / 2, tb2 - nt * SD / 2, hb - ny * SD / 2)
        }
        mem(tB, yb + SD / 2, tEnd, yb + SD / 2)
        const tv = tEnd - PL / 2
        if (pr.tb(tv) - yBt > 3 * IN) mem(tv, yBt, tv, pr.tb(tv))                 // vertical at the high end
        if (tEnd - tB > 5 * FT) {
          const tm = (tB + tEnd) / 2
          if (pr.tb(tm) - yBt > 3 * IN) { mem(tm, yBt, tm, pr.tb(tm)); mem(tv, yBt, tm, pr.tb(tm), 1.5 * IN) }
        }
      },
    }
  }
  const qMid = (tM.qc + tM.qd) / 2
  const hipEnd = (sgn, wEnd, pRoof, girder) => {
    if (!girder) return
    const hips = [[], []]
    for (let q = tM.qc + T_OC / 2; q < tM.qd - 2 * IN; q += T_OC) {
      let tW = Infinity
      bearing.forEach((w) => { const c = wallCut(w, q, longX, true); if (c) tW = Math.min(tW, sgn > 0 ? c[0] : -c[1]) })
      if (!Number.isFinite(tW)) continue
      const j = jack(t => [sgn * t, q], S3, sgn * pRoof, tW, sgn * girder.p - 1.5 * PL)
      if (!j) continue
      units.push([j.build, PACE.truss * 0.4])
      count.jacks++
      if (j.atHip) hips[q < qMid ? 0 : 1].push(j.hip)
    }
    ;[[1, q0, tM.qc], [-1, q1, tM.qd]].forEach(([sq, qRoof, qWall], side) => {
      for (let p = wEnd + sgn * T_OC; sgn * p < sgn * girder.p - T_OC / 2; p += sgn * T_OC) {
        let tW = Infinity
        bearing.forEach((w) => { const c = wallCut(w, p, longX); if (c) tW = Math.min(tW, sq > 0 ? c[0] : -c[1]) })
        if (!Number.isFinite(tW)) tW = sq * qWall
        const j = jack(t => [p, sq * t], L3, sq * qRoof, tW, sq * qMid)
        if (!j) continue
        units.push([j.build, PACE.truss * 0.4])
        count.jacks++
        if (j.atHip) hips[side].push(j.hip)
      }
    })
    const gq = [girder.f0, girder.f1]
    hips.forEach((list, side) => {
      if (!list.length) return
      const low = list.reduce((a, b) => (b[1] < a[1] ? b : a))
      const top = P3(girder.p - sgn * PL, gq[side], girder.hAt(gq[side]))
      const d = [top[0] - low[0], top[1] - low[1], top[2] - low[2]]
      const len = Math.hypot(...d)
      if (len < 2 * FT) return
      units.push([(piece, seed) => {
        let n = cross(d.map(v => v / len), [0, 1, 0])
        const nl = Math.hypot(...n) || 1
        n = n.map(v => v / nl)
        let up = cross(n, d.map(v => v / len))
        if (up[1] < 0) up = up.map(v => -v)
        const o = 0.75 * IN + SD / 2
        member3(B, low.map((v, k) => v - up[k] * o), top.map((v, k) => v - up[k] * o), n, SD / 2, piece, seed)
      }, PACE.truss * 0.6])
      count.hips++
    })
  }
  hipEnd(1, w0, p0, hipA ? main[0] : null)
  hipEnd(-1, w1, p1, hipZ ? main[main.length - 1] : null)
  const n = units.length
  const [ts, te] = timing
  const dur = Math.min(3 * (te - ts) / n, (te - ts) * 0.25)
  units.forEach(([build, sec], i) => {
    const start = ts + (n > 1 ? i * (te - ts - dur) / (n - 1) : 0)
    build({t: [start, start + dur, 0, NEVER], mv: [0, RISE.truss, 0], h: [0, 0, 2, 0], el: timing.el}, (i * 0.618) % 1)
    timing.events.push({t: start, w: sec})
  })
  return count
}
const buildFraming = ({elements, all, stages}) => {
  const walls = elements.filter(e => e.role === 'studwall' && e.task)
  const roofs = elements.filter(e => e.role === 'roof' && e.task)
  if (!walls.length && !roofs.length) return null
  const openings = elements.filter(e => e.role === 'openingOut' || e.role === 'openingIn')
  walls.forEach((w) => { w.fr = studLayer(w) })
  joinWalls(walls)
  const opsBy = assignOpenings(walls, openings)

  const centre = all.getCenter(new THREE.Vector3())
  const c = new THREE.Vector3()
  const order = (w) => { w.shape.box.getCenter(c); return (w.exterior ? 0 : 100) + Math.atan2(c.z - centre.z, c.x - centre.x) }
  const lumber = newBuf()
  const osb = newBuf()
  const steel = newBuf()
  const events = []
  const stats = {walls: 0, members: 0, panels: 0, bolts: 0, openings: 0, sheets: 0, roof: null}
  const hangEnd = stages.hang ? stages.hang.e : NEVER
  const slabs = elements.filter(e => e.role === 'slab' && e.task)
  const slabDone = slabs.length ? Math.max(...slabs.map(e => e.e)) : null      // the bolts are cast in it
  const byTask = new Map()
  walls.forEach((w) => { if (!byTask.has(w.task.id)) byTask.set(w.task.id, []); byTask.get(w.task.id).push(w) })
  byTask.forEach((list) => {
    const {s, e, id} = list[0].task
    const L = e - s
    const ext = list.filter(w => w.exterior && w.fr.outer !== null)
    const sharesRoof = roofs.some(r => r.task.id === id)
    const ownSheath = stages.sheathing && stages.sheathing.id !== id ? stages.sheathing : null
    const frameEnd = sharesRoof ? s + 0.45 * L : (ext.length && !ownSheath ? s + 0.75 * L : e)
    const sheathWin = ownSheath ? [ownSheath.s, ownSheath.e] : (ext.length ? [frameEnd, sharesRoof ? s + 0.6 * L : e] : null)
    if (sharesRoof) roofs.filter(r => r.task.id === id).forEach((r) => { r.s = Math.max(r.s, s + 0.6 * L) })

    list.sort((a, b) => order(a) - order(b))
    const framed = list.map((w) => {
      const ops = opsBy.get(w) || []
      stats.openings += ops.length
      const f = frameWall(w, ops)
      w.fr.ro = f.ro                                    // the house wrap is cut around these
      return {w, ...f}
    })
    const units = [
      ...framed.flatMap(f => f.sill.map(m => ({f, kind: 'sill', members: [m]}))),
      ...framed.flatMap(f => f.panels.map(p => ({f, kind: 'panel', members: p.list}))),
      ...framed.flatMap(f => f.caps.map(m => ({f, kind: 'cap', members: [m]}))),
    ]
    if (!units.length) return
    const total = units.reduce((k, u) => k + PACE[u.kind], 0) + 1.5 * PACE.panel
    const avail = frameEnd - s
    const hide = Math.max(hangEnd, e)
    const boltAt = slabDone !== null && slabDone <= s ? slabDone : s
    let cum = 0
    units.forEach((u, k) => {
      const {w} = u.f
      const start = s + (avail * cum) / total
      const dur = Math.min((u.kind === 'panel' ? 2 : 3) * (avail * PACE[u.kind]) / total, avail * 0.3)
      cum += PACE[u.kind]
      w.s = w.framed ? Math.min(w.s, start) : start
      w.e = w.framed ? Math.max(w.e, start + dur) : start + dur
      w.framed = true
      const s3 = w.shape
      const tw3 = [s3.tw.x, 0, s3.tw.y], nw3 = [s3.nw.x, 0, s3.nw.y]
      const vm = (w.fr.sv0 + w.fr.sv1) / 2, vh = (w.fr.sv1 - w.fr.sv0) / 2
      const piece = {t: [start, start + dur, 0, hide], mv: [0, RISE.stud, 0], h: [0, 0, 0, 0], el: w.index,
        col: u.kind === 'sill' ? PT : undefined}
      u.members.forEach((m, j) => {
        const [x, z] = xz(w, (m.u0 + m.u1) / 2, vm)
        const H = [(m.u1 - m.u0) / 2, (m.y1 - m.y0) / 2, vh]
        addBox(lumber, [x, (m.y0 + m.y1) / 2, z], [tw3, [0, 1, 0], nw3], H, H[0] > H[1] ? 0 : 1, 0.74, piece, ((k * 7 + j) * 0.618) % 1)
      })
      stats.members += u.members.length
      if (u.kind === 'panel') stats.panels++
      events.push({t: start, w: PACE[u.kind]})
      if (u.kind !== 'sill' || !w.exterior) return
      const m = u.members[0]
      boltsAlong(m.u0, m.u1).forEach((ub) => {
        const [x, z] = xz(w, ub, vm)
        const y0 = m.y0
        const bolt = {t: [boltAt - 0.01, boltAt, 0, hide], mv: [0, 0, 0], h: [0, 0, 0, 0], el: w.index, col: GALV}
        addBox(steel, [x, y0 + 1.25 * IN, z], [tw3, [0, 1, 0], nw3], [0.25 * IN, 1.25 * IN, 0.25 * IN], 1, 1, bolt, 0)
        const nut = {t: [start + 0.7 * dur, start + dur, 0, hide], mv: [0, RISE.bolt, 0], h: [0, 0, 0, 0], el: w.index, col: GALV}
        addBox(steel, [x, m.y1 + 0.115 * IN, z], [tw3, [0, 1, 0], nw3], [1.5 * IN, 0.115 * IN, 1.5 * IN], 1, 1, nut, 0)
        addBox(steel, [x, m.y1 + 0.23 * IN + 0.25 * IN, z], [tw3, [0, 1, 0], nw3], [0.4 * IN, 0.25 * IN, 0.4 * IN], 1, 1, nut, 0)
        stats.bolts++
      })
    })
    framed.forEach(() => { stats.walls++ })
    if (sheathWin) {
      const sheets = []
      framed.filter(f => f.w.exterior && f.w.fr.outer !== null).forEach(f => sheetWall(f.w, f.ro).forEach(r => sheets.push({w: f.w, rects: r})))
      const M = sheets.length
      const [a, b] = sheathWin
      const sp = (b - a) / Math.max(M, 1)
      const d = Math.min(3 * sp, (b - a) * 0.3)
      sheets.forEach(({w, rects}, k) => {
        const start = a + (M > 1 ? k * (b - a - d) / (M - 1) : 0)
        const s3 = w.shape
        const tw3 = [s3.tw.x, 0, s3.tw.y], nw3 = [s3.nw.x, 0, s3.nw.y]
        const out = [w.out.x * RISE.sheet, 0, w.out.y * RISE.sheet]
        const v = w.fr.outer - w.fr.so * OSB / 2
        const piece = {t: [start, start + d, 0, NEVER], mv: out, h: [0, 0, 0, 0], el: w.index}
        rects.forEach((r) => {
          const [x, z] = xz(w, (r.u0 + r.u1) / 2, v)
          addBox(osb, [x, (r.y0 + r.y1) / 2, z], [tw3, [0, 1, 0], nw3], [(r.u1 - r.u0) / 2, (r.y1 - r.y0) / 2, OSB / 2], 1, 1.2192, piece, (k * 0.37) % 1)
        })
        events.push({t: start, w: PACE.sheet})
      })
      stats.sheets += M
    }
  })
  if (roofs.length) {
    const r0 = roofs.slice().sort((a, b) => a.s - b.s)[0]
    const fE = stages.roofing ? 1 : 0.6
    const timing = [r0.s, r0.s + (r0.e - r0.s) * fE * 0.5]
    timing.el = r0.index
    timing.events = events
    stats.roof = buildTrusses(roofs.filter(r => r.task.id === r0.task.id), walls, lumber, timing)
  }
  const bufs = buildEnvelope({elements, walls, all, stages, osb, events, stats})
  const geoms = {lumber: toGeometry(lumber), steel: toGeometry(steel)}
  Object.entries(bufs).forEach(([k, B]) => { geoms[k] = toGeometry(B) })
  return {geoms, events, stats}
}

return {RISE, PACE, buildFraming}
})()
M['model'] = (() => {
/* global THREE */

const {BY_ID} = M['library']
const {resolveKitId} = M['data']
const {elementKey, hash01, IN} = M['util']
const {buildFraming} = M['framing']
const {buildPace} = M['pieces']

const ROLE = {other: 0, slab: 1, floor: 2, ceiling: 3, roof: 4, masonry: 5, studwall: 6, openingOut: 7, openingIn: 8}
const ROLE_NAME = ['element', 'slab', 'floor finish', 'ceiling', 'roof', 'masonry wall', 'stud wall', 'window / exterior door', 'interior door']
const AXIS = {none: 0, x: 1, y: 2, z: 3}
const nodeName = (parser, o) => {
  const a = parser && parser.associations && parser.associations.get(o)
  if (a && a.nodes !== undefined) {
    const def = parser.json.nodes[a.nodes]
    return def && def.name !== undefined ? String(def.name) : null
  }
  return null
}

const idFromName = (name) => {
  if (!name) return null
  const s = name.trim()
  if (/^\d+$/.test(s)) return String(Number(s))
  const m = /(\d{3,})(?!.*\d)/.exec(s)      // trailing run of 3+ digits
  return m ? elementKey(m[1]) : null
}
const extractElements = (gltf, mm, misses) => {
  const scene = gltf.scene
  scene.updateMatrixWorld(true)
  const inv = new THREE.Matrix4().copy(scene.matrixWorld).invert()
  const m = new THREE.Matrix4()
  const v = new THREE.Vector3()
  const elements = new Map()
  const unnamed = []
  let meshCount = 0
  scene.traverse((o) => {
    if (!o.isMesh) return
    meshCount++
    let key = null
    let label = ''
    for (let n = o; n && n !== scene.parent; n = n.parent) {
      const nm = nodeName(gltf.parser, n) ?? n.name
      const k = idFromName(nm)
      if (k) { key = k; label = nm; break }
    }
    if (!key) {
      key = `no-id-${unnamed.length + 1}`
      unnamed.push(o.name || '(unnamed mesh)')
    }
    let el = elements.get(key)
    if (!el) {
      el = {key, label, parts: [], index: elements.size}
      elements.set(key, el)
    }
    m.multiplyMatrices(inv, o.matrixWorld)
    const g = o.geometry
    const pos = g.getAttribute('position')
    if (!pos) return
    const idx = g.index
    const mats = Array.isArray(o.material) ? o.material : [o.material]
    const groups = g.groups && g.groups.length && Array.isArray(o.material)
      ? g.groups : [{start: 0, count: idx ? idx.count : pos.count, materialIndex: 0}]
    groups.forEach((grp) => {
      const mat = mats[grp.materialIndex] || mats[0]
      const matName = (mat && mat.name) || ''
      const kitId = resolveKitId(mm, key, matName, misses)
      const n = grp.count - (grp.count % 3)
      const P = new Float32Array(n * 3)
      for (let i = 0; i < n; i++) {
        const vi = idx ? idx.getX(grp.start + i) : grp.start + i
        v.fromBufferAttribute(pos, vi).applyMatrix4(m)
        P[i * 3] = v.x; P[i * 3 + 1] = v.y; P[i * 3 + 2] = v.z
      }
      el.parts.push({kitId, matName, P})
    })
  })
  return {elements: [...elements.values()], unnamed, meshCount}
}
const tri = {a: null, b: null, c: null, n: null}
const shapeOf = (el) => {
  tri.a = tri.a || new THREE.Vector3(); tri.b = tri.b || new THREE.Vector3()
  tri.c = tri.c || new THREE.Vector3(); tri.n = tri.n || new THREE.Vector3()
  const box = new THREE.Box3()
  const kindArea = {}
  let up = 0, down = 0, vert = 0, slope = 0, total = 0
  let sxx = 0, sxz = 0, szz = 0
  el.parts.forEach(({kitId, P}) => {
    const kind = BY_ID[kitId].kind
    for (let i = 0; i < P.length; i += 9) {
      tri.a.set(P[i], P[i + 1], P[i + 2]); tri.b.set(P[i + 3], P[i + 4], P[i + 5]); tri.c.set(P[i + 6], P[i + 7], P[i + 8])
      box.expandByPoint(tri.a); box.expandByPoint(tri.b); box.expandByPoint(tri.c)
      tri.n.subVectors(tri.b, tri.a).cross(tri.c.clone().sub(tri.a))
      const area = tri.n.length() / 2
      if (!area) continue
      tri.n.normalize()
      total += area
      kindArea[kind] = (kindArea[kind] || 0) + area
      const ny = tri.n.y
      if (ny > 0.95) up += area
      else if (ny < -0.95) down += area
      else if (Math.abs(ny) < 0.2) {
        vert += area
        sxx += area * tri.n.x * tri.n.x; sxz += area * tri.n.x * tri.n.z; szz += area * tri.n.z * tri.n.z
      } else slope += area
    }
  })
  const ang = 0.5 * Math.atan2(2 * sxz, sxx - szz)
  const nw = new THREE.Vector2(Math.cos(ang), Math.sin(ang))
  const tw = new THREE.Vector2(-nw.y, nw.x)
  let lo = [Infinity, Infinity], hi = [-Infinity, -Infinity]
  el.parts.forEach(({P}) => {
    for (let i = 0; i < P.length; i += 3) {
      const a = P[i] * nw.x + P[i + 2] * nw.y
      const b = P[i] * tw.x + P[i + 2] * tw.y
      lo = [Math.min(lo[0], a), Math.min(lo[1], b)]
      hi = [Math.max(hi[0], a), Math.max(hi[1], b)]
    }
  })
  const kind = Object.entries(kindArea).sort((a, b) => b[1] - a[1])[0]
  return {
    box, total, kindArea, kind: kind ? kind[0] : 'paint',
    up: up / (total || 1), down: down / (total || 1), vert: vert / (total || 1), slope: slope / (total || 1),
    nw, tw, thick: hi[0] - lo[0], length: hi[1] - lo[1], mid: [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2], span: [lo[1], hi[1]],
  }
}

const OPENING_KINDS = new Set(['glass', 'frame', 'door'])
const MASONRY_KINDS = new Set(['masonry', 'cladding'])

const classify = (el, base) => {
  const s = el.shape
  const h = s.box.max.y - s.box.min.y
  const sx = s.box.max.x - s.box.min.x
  const sz = s.box.max.z - s.box.min.z
  const flat = h < 0.3 && Math.max(sx, sz) > 0.4
  const has = k => (s.kindArea[k] || 0) > 0.15 * s.total
  if (OPENING_KINDS.has(s.kind) || has('glass')) return 'opening'
  if (s.kind === 'roofing' || (s.slope > 0.35 && s.box.min.y > base + 1.8)) return 'roof'
  if (flat && s.box.min.y > base + 1.8) return 'ceiling'
  if (flat && s.box.max.y < base + 0.6) return s.kind === 'concrete' ? 'slab' : 'floor'
  if (h > 1.2 && s.thick < 0.7 && s.length > 0.25 && s.vert > 0.5) {
    return MASONRY_KINDS.has(s.kind) ? 'masonry' : 'studwall'
  }
  if (s.kind === 'concrete' && s.box.max.y < base + 0.6) return 'slab'
  if (['flooring', 'tile', 'carpet'].includes(s.kind) && s.box.max.y < base + 0.6) return 'floor'
  return 'other'
}
const findExterior = (walls, veneers, all) => {
  walls.forEach((w) => {
    const s = w.shape
    let best = null
    veneers.forEach((m) => {
      const t = m.shape
      if (Math.abs(s.nw.dot(t.nw)) < 0.95) return
      const sign = Math.sign(s.nw.dot(t.nw))
      const tMid = t.mid[0] * sign
      const gap = Math.abs(tMid - s.mid[0])
      if (gap > 0.45) return
      const ta = [t.span[0], t.span[1]].map(x => x * sign).sort((a, b) => a - b)
      const ov = Math.min(s.span[1], ta[1]) - Math.max(s.span[0], ta[0])
      if (ov < 0.3 * Math.min(s.length, t.length)) return
      if (!best || gap < best.gap) best = {gap, dir: Math.sign(tMid - s.mid[0]) || 1}
    })
    if (best) {
      w.exterior = true
      w.out = s.nw.clone().multiplyScalar(best.dir)
    }
  })
  if (veneers.length) return
  const box = new THREE.Box3()
  all.forEach(e => box.union(e.shape.box))
  const c = box.getCenter(new THREE.Vector3())
  walls.forEach((w) => {
    const b = w.shape.box
    const wc = b.getCenter(new THREE.Vector3())
    const near = Math.min(Math.abs(b.min.x - box.min.x), Math.abs(b.max.x - box.max.x),
      Math.abs(b.min.z - box.min.z), Math.abs(b.max.z - box.max.z))
    if (near < 0.45) {
      w.exterior = true
      const d = new THREE.Vector2(wc.x - c.x, wc.z - c.z)
      const dir = Math.sign(d.dot(w.shape.nw)) || 1
      w.out = w.shape.nw.clone().multiplyScalar(dir)
    }
  })
}
const RULES = {
  slab: {win: [0.25, 1], axis: 'x', order: 'x', each: 1},
  floor: {win: [0, 1], axis: 'z', order: 'x'},
  ceiling: {win: [0, 1], axis: 'x', order: 'x'},
  roof: {win: [0, 1], axis: 'none', order: 'x', each: 1},
  masonry: {win: [0, 1], axis: 'y', order: 'around', minDays: 3},
  studwall: {win: [0, 1], axis: 'y', order: 'framing', minDays: 1},
  openingOut: {win: [0, 1], move: 'out', order: 'around'},
  openingIn: {win: [0.1, 1], move: [0, 0.6, 0], order: 'around'},
  other: {win: [0, 1], move: [0, 0.4, 0], order: 'around'},
}
const splitAt = (P, y) => {                       // a part's triangles below and above a height
  const below = [], above = []
  const clip = (tri, keep) => {
    const out = []
    for (let i = 0; i < 3; i++) {
      const a = tri[i], b = tri[(i + 1) % 3]
      const ia = keep(a[1]), ib = keep(b[1])
      if (ia) out.push(a)
      if (ia !== ib) { const t = (y - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * t, y, a[2] + (b[2] - a[2]) * t]) }
    }
    return out
  }
  for (let i = 0; i < P.length; i += 9) {
    const tri = [[P[i], P[i + 1], P[i + 2]], [P[i + 3], P[i + 4], P[i + 5]], [P[i + 6], P[i + 7], P[i + 8]]]
    ;[[below, v => v <= y], [above, v => v >= y]].forEach(([dst, keep]) => {
      const poly = clip(tri, keep)
      for (let k = 1; k < poly.length - 1; k++) dst.push(...poly[0], ...poly[k], ...poly[k + 1])
    })
  }
  return [new Float32Array(below), new Float32Array(above)]
}
const OPEN_SEC = 2.5
const timeOpenings = (openings, events, ctx) => {
  if (!ctx.total) return
  openings.filter(o => o.task).sort((a, b) => a.s - b.s).forEach((o) => {
    const pace = buildPace(ctx.total, events, ctx.playSeconds || 40)
    const t0 = pace.tauOf(o.s)
    const maxD = Math.max(o.e - o.s, 0.02)
    const have = pace.tauOf(o.s + maxD) - t0
    if (have >= OPEN_SEC) { o.e = Math.min(o.s + maxD, pace.dayOf(t0 + OPEN_SEC)); return }
    o.e = o.s + maxD
    const nb = Math.max(1, Math.round(maxD / 0.02))
    for (let i = 0; i < nb; i++) events.push({t: o.s + ((i + 0.5) * maxD) / nb, w: (OPEN_SEC - have) / nb})
  })
}

const planOpening = (o) => {
  if (!o.task) return
  const kindOf = p => (BY_ID[p.kitId] || {}).kind
  const isDoor = o.parts.some(p => kindOf(p) === 'door')
  const leafOf = p => (isDoor ? ['door', 'glass'].includes(kindOf(p)) : kindOf(p) === 'glass')
  if (!o.parts.some(leafOf)) return
  const s = o.shape
  const tLeaf = o.s + 0.22 * (o.e - o.s)
  const inward = o.out ? [-o.out.x, -o.out.y] : [s.nw.x, s.nw.y]      // where a door swings to
  const pull = o.out ? [o.out.x * 1.2, 0, o.out.y * 1.2] : [s.nw.x * 0.9, 0, s.nw.y * 0.9]
  o.parts.forEach((p) => { p.win = leafOf(p) ? [tLeaf, o.e] : [o.s, tLeaf]; p.move = pull; p.sw = leafOf(p) ? [0, 0, 0, 3] : [0, 0, 0, 0] })
  let u0 = Infinity, v0 = Infinity, v1 = -Infinity, y0 = Infinity, y1 = -Infinity
  o.parts.filter(leafOf).forEach(({P}) => {
    for (let i = 0; i < P.length; i += 3) {
      const u = P[i] * s.tw.x + P[i + 2] * s.tw.y, v = P[i] * s.nw.x + P[i + 2] * s.nw.y
      u0 = Math.min(u0, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v)
      y0 = Math.min(y0, P[i + 1]); y1 = Math.max(y1, P[i + 1])
    }
  })
  if (isDoor) {
    const into = inward[0] * s.nw.x + inward[1] * s.nw.y > 0
    const hu = u0 + 0.5 * IN, hv = into ? v1 : v0
    const pivot = [hu * s.tw.x + hv * s.nw.x, hu * s.tw.y + hv * s.nw.y]
    const sgn = Math.sign(s.tw.y * inward[0] - s.tw.x * inward[1]) || 1
    o.parts.filter(leafOf).forEach((p) => { p.sw = [pivot[0], pivot[1], sgn * 1.45, 1] })
  } else {
    const yMid = (y0 + y1) / 2
    const inner = [inward[0] * 0.6 * IN, inward[1] * 0.6 * IN]
    o.parts = o.parts.flatMap((p) => {
      if (!leafOf(p)) return [p]
      const [lo, hi] = splitAt(p.P, yMid)
      return [{...p, P: lo, sw: [inner[0], inner[1], 0.9 * (yMid - y0), 2]}, {...p, P: hi}].filter(q => q.P.length)
    })
  }
}

const buildModel = (gltf, ctx) => {
  const {mm, sched, misses} = ctx
  const {elements, unnamed, meshCount} = extractElements(gltf, mm, misses)
  elements.forEach((el) => { el.shape = shapeOf(el) })
  const all = new THREE.Box3()
  elements.forEach(el => all.union(el.shape.box))
  const base = all.min.y
  elements.forEach((el) => { el.role = classify(el, base) })
  const walls = elements.filter(e => e.role === 'studwall')
  const veneers = elements.filter(e => e.role === 'masonry')
  findExterior(walls, veneers, elements)
  const outer = [...veneers, ...walls.filter(w => w.exterior)]
  elements.filter(e => e.role === 'opening').forEach((o) => {
    const c = o.shape.box.getCenter(new THREE.Vector3())
    const host = outer.find(w => w.shape.box.clone().expandByScalar(0.35).containsPoint(c))
    const glass = (o.shape.kindArea.glass || 0) > 0
    o.role = host || glass ? 'openingOut' : 'openingIn'
    if (o.role === 'openingOut') {
      const v = host ? (host.out || host.shape.nw) : o.shape.nw
      const cc = all.getCenter(new THREE.Vector3())
      const sign = Math.sign((c.x - cc.x) * v.x + (c.z - cc.z) * v.y) || 1
      o.out = v.clone().multiplyScalar(host && host.out ? 1 : sign)
    }
  })
  const centre = all.getCenter(new THREE.Vector3())
  const noTask = []
  elements.forEach((el) => {
    const ts = sched.byElement[el.key]
    if (ts && ts.length) {
      el.task = ts[0]
      el.tasks = ts
    } else noTask.push(el.key)
  })
  const byTask = {}
  elements.forEach((el) => {
    if (!el.task) { el.s = -2; el.e = -1; return }
    const k = `${el.task.id}|${el.role}`
    ;(byTask[k] = byTask[k] || []).push(el)
  })
  Object.values(byTask).forEach((list) => {
    const {s, e} = list[0].task
    const rule = RULES[list[0].role]
    const [w0, w1] = rule.win
    const c = new THREE.Vector3()
    const key = (it) => {
      it.shape.box.getCenter(c)
      const angle = Math.atan2(c.z - centre.z, c.x - centre.x)
      switch (rule.order) {
        case 'x': return c.x * 100 + c.z
        case 'framing': return (it.exterior ? 0 : 100) + angle   // outside walls first, then partitions
        case 'around': return angle + c.y * 0.001
        default: return 0
      }
    }
    list.sort((a, b) => key(a) - key(b))
    const n = list.length
    const span = Math.max((e - s) * (w1 - w0), 1e-3)
    const each = Math.min(1, rule.each || Math.max(2.5 / n, 1 / n, (rule.minDays || 0) / span))
    list.forEach((it, i) => {
      const fa = w0 + (w1 - w0) * (n > 1 ? (i / (n - 1)) * (1 - each) : 0)
      it.s = s + (e - s) * fa
      it.e = it.s + (e - s) * (w1 - w0) * each
    })
  })
  const framing = buildFraming({elements, all, stages: ctx.stages || {}})
  const events = framing ? framing.events : []
  const openings = elements.filter(e => e.role === 'openingOut' || e.role === 'openingIn')
  timeOpenings(openings, events, ctx)
  openings.forEach(planOpening)
  const counts = {}
  elements.forEach(el => el.parts.forEach((p) => { counts[p.kitId] = (counts[p.kitId] || 0) + p.P.length / 3 }))
  const buf = {}
  Object.entries(counts).forEach(([id, n]) => {
    buf[id] = {n: 0, pos: new Float32Array(n * 3), nrm: new Float32Array(n * 3), el: new Float32Array(n),
      t4: new Float32Array(n * 4), mv: new Float32Array(n * 3), misc: new Float32Array(n * 4), sw: new Float32Array(n * 4)}
  })
  const roofBox = new THREE.Box3()
  const a = new THREE.Vector3(), b = new THREE.Vector3(), cc = new THREE.Vector3(), nn = new THREE.Vector3()
  elements.forEach((el) => {
    const s = el.shape
    const role = el.role
    const rule = RULES[role]
    if (role === 'roof') roofBox.union(s.box)
    const ax = AXIS[rule.axis || 'none']
    const lo = ax === 1 ? s.box.min.x : ax === 2 ? s.box.min.y : ax === 3 ? s.box.min.z : s.box.min.x
    const hi = ax === 1 ? s.box.max.x : ax === 2 ? s.box.max.y : ax === 3 ? s.box.max.z : s.box.max.x
    let move = [0, 0, 0]
    if (rule.move === 'out' && el.out) move = [el.out.x * 1.2, 0, el.out.y * 1.2]
    else if (Array.isArray(rule.move)) move = rule.move
    const seed = hash01(Number(el.key.replace(/\D/g, '')) || el.index)
    const roleCode = ROLE[role]
    const outN = el.out ? new THREE.Vector3(el.out.x, 0, el.out.y) : null
    const wn = new THREE.Vector3(s.nw.x, 0, s.nw.y)
    el.parts.forEach(({kitId, P, win, move: pMove, sw}) => {
      const B = buf[kitId]
      const ps = win ? win[0] : el.s, pe = win ? win[1] : el.e
      const mvp = pMove || move
      for (let i = 0; i < P.length; i += 9) {
        a.set(P[i], P[i + 1], P[i + 2]); b.set(P[i + 3], P[i + 4], P[i + 5]); cc.set(P[i + 6], P[i + 7], P[i + 8])
        nn.subVectors(b, a).cross(cc.clone().sub(a))
        if (nn.lengthSq() < 1e-14) nn.set(0, 1, 0); else nn.normalize()
        let face = 0
        if (role === 'studwall' || role === 'masonry') {
          if (Math.abs(nn.dot(wn)) > 0.8) face = outN ? (nn.dot(outN) > 0 ? 1 : 3) : 0
          else face = 2
        } else if (role === 'roof') face = nn.y > 0.35 ? 0 : 2
        else if (role === 'ceiling') face = nn.y < -0.5 ? 0 : 2
        else if (role === 'slab' || role === 'floor') face = nn.y > 0.5 ? 0 : 2
        const code = roleCode * 4 + face
        for (let k = 0; k < 3; k++) {
          const j = B.n++
          B.pos[j * 3] = P[i + k * 3]; B.pos[j * 3 + 1] = P[i + k * 3 + 1]; B.pos[j * 3 + 2] = P[i + k * 3 + 2]
          B.nrm[j * 3] = nn.x; B.nrm[j * 3 + 1] = nn.y; B.nrm[j * 3 + 2] = nn.z
          B.el[j] = el.index
          B.t4[j * 4] = ps; B.t4[j * 4 + 1] = pe; B.t4[j * 4 + 2] = lo; B.t4[j * 4 + 3] = hi
          B.mv[j * 3] = mvp[0]; B.mv[j * 3 + 1] = mvp[1]; B.mv[j * 3 + 2] = mvp[2]
          if (sw) { B.sw[j * 4] = sw[0]; B.sw[j * 4 + 1] = sw[1]; B.sw[j * 4 + 2] = sw[2]; B.sw[j * 4 + 3] = sw[3] }
          B.misc[j * 4] = ax; B.misc[j * 4 + 1] = seed; B.misc[j * 4 + 2] = code; B.misc[j * 4 + 3] = el.framed ? 2 : 1
        }
      }
    })
  })
  const geometries = {}
  Object.entries(buf).forEach(([id, B]) => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(B.pos, 3))
    g.setAttribute('normal', new THREE.BufferAttribute(B.nrm, 3))
    g.setAttribute('aEl', new THREE.BufferAttribute(B.el, 1))
    g.setAttribute('a4d', new THREE.BufferAttribute(B.t4, 4))
    g.setAttribute('aMove', new THREE.BufferAttribute(B.mv, 3))
    g.setAttribute('aMisc', new THREE.BufferAttribute(B.misc, 4))
    g.setAttribute('aSw', new THREE.BufferAttribute(B.sw, 4))
    g.computeBoundingBox()
    g.computeBoundingSphere()
    geometries[id] = g
  })
  elements.forEach((el) => { el.parts.forEach((p) => { p.tris = p.P.length / 9; p.P = null }) })
  return {elements, geometries, bounds: all, base, roofBox, unnamed, noTask, meshCount, framing, events}
}

return {ROLE, ROLE_NAME, extractElements, buildModel}
})()
M['ui'] = (() => {

const {BY_ID} = M['library']
const {ROLE_NAME} = M['model']
const {costAt} = M['data']
const {$, esc, money, fmtDate, shortDate, DAY_MS, clamp} = M['util']

const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z"/></svg>',
  roof: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12.5 12 4l10 8.5-1.3 1.5L12 6.6 3.3 14z"/><path d="M5.5 13.5V20h13v-6.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z"/></svg>',
  sofa: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="6.5" rx="1.5"/><rect x="2" y="10" width="4" height="7" rx="1.5"/><rect x="18" y="10" width="4" height="7" rx="1.5"/><rect x="6.5" y="12.5" width="11" height="4.5" rx="1"/><rect x="3.5" y="17" width="2" height="2.5"/><rect x="18.5" y="17" width="2" height="2.5"/></svg>',
  fold: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z"/></svg>',
}

const buildShell = (kit) => {
  const font = document.createElement('style')
  font.textContent = `@font-face { font-family: 'K4 Archivo'; font-weight: 100 900; font-display: swap;
    src: url('${kit.base}fonts/archivo-roman.woff2') format('woff2'); }`
  document.head.appendChild(font)
  const root = document.createElement('div')
  root.id = 'k4-ui'
  root.className = `k4 k4-${kit.mode}`
  root.innerHTML = `
    <header class="k4-top">
      <div class="k4-title">
        <h1>${esc(kit.cfg.title)}</h1>
        ${kit.cfg.subtitle ? `<p>${esc(kit.cfg.subtitle)}</p>` : ''}
      </div>
      <div class="k4-status" id="k4-status">Loading…</div>
    </header>
    <div class="k4-tools">
      <button id="k4-roof" class="k4-btn k4-icon" aria-pressed="false" title="Hide the roof and ceilings">${ICON.roof}<span>Roof on</span></button>
      <button id="k4-furn" class="k4-btn k4-icon hidden" aria-pressed="true" title="Show or hide the furniture">${ICON.sofa}<span>Furniture on</span></button>
    </div>
    <aside id="k4-card" class="k4-card hidden" aria-live="polite">
      <button class="k4-x" id="k4-card-x" aria-label="Close">${ICON.close}</button>
      <div id="k4-card-body"></div>
    </aside>
    <section class="k4-sheet" id="k4-sheet">
      <div class="k4-head">
        <div class="k4-seg" role="tablist">
          <button role="tab" data-tab="sched" aria-selected="true">Schedule</button>
          <button role="tab" data-tab="cost" aria-selected="false" id="k4-tab-cost-btn">Cost estimate</button>
        </div>
        <button id="k4-fold" class="k4-fold" aria-expanded="true" aria-label="Hide the schedule and estimate">${ICON.fold}</button>
      </div>
      <div class="k4-panel" id="k4-panel">
        <div class="k4-tab" id="k4-tab-sched"><div class="k4-gantt" id="k4-gantt"></div></div>
        <div class="k4-tab hidden" id="k4-tab-cost"></div>
      </div>
      <div class="k4-row k4-now">
        <div class="k4-date"><b id="k4-date">–</b><span id="k4-week"></span></div>
        <div class="k4-cost" id="k4-cost-box">
          <div><b id="k4-cost">$0</b> <span id="k4-cost-of"></span></div>
          <div class="k4-bar"><i id="k4-cost-bar"></i></div>
        </div>
      </div>
      <div class="k4-row k4-time">
        <button id="k4-play" class="k4-btn k4-play" aria-label="Play">${ICON.play}</button>
        <button id="k4-speed" class="k4-btn k4-speed" aria-label="Play speed">1×</button>
        <div class="k4-slider">
          <input id="k4-day" type="range" min="0" max="1" step="0.01" value="0" aria-label="Schedule day">
          <div class="k4-ticks" id="k4-ticks"></div>
        </div>
      </div>
      <div class="k4-active" id="k4-active"></div>
    </section>
    <footer class="k4-foot"><button id="k4-credits-btn" class="k4-link">AEC 492 AR Kit · course use only · credits</button></footer>
    <div id="k4-credits" class="k4-modal hidden" role="dialog" aria-modal="true">
      <div class="k4-modal-box">
        <button class="k4-x" id="k4-credits-x" aria-label="Close">${ICON.close}</button>
        <h2>AEC 492 AR Kit</h2>
        <p>${esc(kit.license)}</p>
        <h3>Third-party parts</h3>
        <ul>
          <li>Material photos: Poly Haven and ambientCG, CC0 (public domain).</li>
          <li>AR tracking: 8th Wall engine, landing page and XRExtras (Niantic Spatial, MIT license).</li>
          <li>8frame (A-Frame for 8th Wall, MIT) with three.js (MIT); meshoptimizer decoder (MIT).</li>
          <li>Archivo typeface (SIL Open Font License 1.1).</li>
        </ul>
        <p class="k4-small">Kit ${esc(kit.version)} · <a href="${esc(kit.base)}THIRD_PARTY_NOTICES.txt" target="_blank" rel="noopener">full notices</a></p>
      </div>
    </div>
    <div id="k4-error" class="k4-error hidden" role="alert"></div>`
  document.body.appendChild(root)
  $('k4-credits-btn').onclick = () => $('k4-credits').classList.remove('hidden')
  $('k4-credits-x').onclick = () => $('k4-credits').classList.add('hidden')
  $('k4-card-x').onclick = () => kit.select(null)
  return root
}

const setStatus = (text, cls = '') => {
  const el = $('k4-status')
  if (!el) return
  el.textContent = text
  el.className = `k4-status ${cls}`
}

const showError = (kit, err) => {
  console.error('[AEC492Kit]', err)
  const box = $('k4-error')
  const msg = err && err.message ? err.message : String(err)
  if (!box) { alert(msg); return }
  box.innerHTML = `<h2>The AR Kit stopped</h2><p>${esc(msg)}</p>
    <p class="k4-small">Check the file named above against the kit README. If it still fails, email your
    instructor a screenshot of this box and the link to your page.</p>`
  box.classList.remove('hidden')
  setStatus('Error', 'bad')
}
const monthTicks = (kit) => {
  const {sched} = kit
  const box = $('k4-ticks')
  const out = []
  const d0 = new Date(sched.start)
  let m = Date.UTC(d0.getUTCFullYear(), d0.getUTCMonth() + 1, 1)
  while (m < sched.start + sched.total * DAY_MS) {
    const day = (m - sched.start) / DAY_MS
    out.push(`<span style="left:${(day / sched.total) * 100}%">${fmtDate(m, {month: 'short'})}</span>`)
    const d = new Date(m)
    m = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1)
  }
  box.innerHTML = out.join('')
}

const buildTimeline = (kit) => {
  const {sched} = kit
  const slider = $('k4-day')
  slider.max = String(sched.total)
  slider.step = '0.05'
  monthTicks(kit)
  slider.addEventListener('input', () => { kit.stop(); kit.setDay(Number(slider.value)) })
  $('k4-play').onclick = () => (kit.playing ? kit.stop() : kit.play())
  const speeds = [1, 2, 4, 0.5]
  $('k4-speed').onclick = () => {
    kit.speed = speeds[(speeds.indexOf(kit.speed || 1) + 1) % speeds.length]
    $('k4-speed').textContent = `${kit.speed === 0.5 ? '½' : kit.speed}×`
  }
  const roof = $('k4-roof')
  roof.onclick = () => kit.setRoof(!kit.roofOff)
  $('k4-furn').onclick = () => {
    kit.setFurniture(!kit.furnitureOn)
    const f = kit.furniture
    if (kit.furnitureOn && f && kit.day < f.start) {
      const el = $('k4-status')
      const prev = kit.statusPrev || {text: el.textContent, cls: el.className.replace('k4-status', '').trim()}
      kit.statusPrev = prev
      setStatus(`Furniture moves in from ${shortDate(kit.sched.start + Math.floor(f.start) * DAY_MS)}, in the last activity`, 'ok')
      clearTimeout(kit.statusTimer)
      kit.statusTimer = setTimeout(() => { setStatus(prev.text, prev.cls); kit.statusPrev = null }, 4000)
    }
  }
  if (!kit.cost) $('k4-cost-box').classList.add('hidden')
  const sheet = $('k4-sheet')
  const tabs = [...sheet.querySelectorAll('.k4-seg button')]
  tabs.forEach((b) => {
    b.onclick = () => {
      tabs.forEach(x => x.setAttribute('aria-selected', String(x === b)))
      $('k4-tab-sched').classList.toggle('hidden', b.dataset.tab !== 'sched')
      $('k4-tab-cost').classList.toggle('hidden', b.dataset.tab !== 'cost')
      if (sheet.classList.contains('folded')) $('k4-fold').click()
      ganttKey = ''
      costKey = ''
      lastKey = ''
      renderTime(kit)
    }
  })
  $('k4-fold').onclick = () => {
    const folded = sheet.classList.toggle('folded')
    $('k4-fold').setAttribute('aria-expanded', String(!folded))
    $('k4-fold').setAttribute('aria-label', folded ? 'Show the schedule and estimate' : 'Hide the schedule and estimate')
    lastKey = ''
    renderTime(kit)
  }
  if (window.innerHeight < 640 && window.innerWidth > window.innerHeight) sheet.classList.add('folded')
  buildGantt(kit)
  buildCostTab(kit)
}
let ganttKey = ''
const buildGantt = (kit) => {
  const {sched} = kit
  const T = sched.total
  const pct = d => `${((d / T) * 100).toFixed(3)}%`
  const months = []
  const d0 = new Date(sched.start)
  for (let m = Date.UTC(d0.getUTCFullYear(), d0.getUTCMonth() + 1, 1); m < sched.start + T * DAY_MS;) {
    months.push([(m - sched.start) / DAY_MS, fmtDate(m, {month: 'short'})])
    const d = new Date(m)
    m = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1)
  }
  const grid = months.map(([d]) => `<i class="k4-g-month" style="left:${pct(d)}"></i>`).join('')
  if (!months.length || months[0][0] / T > 0.1) months.unshift([0, fmtDate(sched.start, {month: 'short'})])
  const rows = sched.tasks.map((t, i) => `<button class="k4-g-row" data-i="${i}" title="${esc(`${t.id} · ${t.name} · ${shortDate(t.start)} – ${shortDate(t.finish)}${t.critical ? ' · critical' : ''}`)}">
      <span class="k4-g-name">${t.critical ? '<b class="k4-g-crit" aria-label="critical"></b>' : ''}${esc(t.name)}</span>
      <span class="k4-g-track">${grid}<i class="k4-g-bar${t.critical ? ' crit' : ''}" style="left:${pct(t.s)};width:max(3px, ${pct(t.e - t.s)})"></i></span>
    </button>`).join('')
  const g = $('k4-gantt')
  g.innerHTML = `<div class="k4-g-head"><span><em class="k4-g-count">${sched.tasks.length} activities · </em><b class="k4-g-crit"></b>critical</span>
      <span class="k4-g-track">${months.map(([d, name]) => `<em style="left:${pct(d)}">${esc(name)}</em>`).join('')}</span></div>
    <div class="k4-g-body">${rows}<div class="k4-g-nowwrap"><i class="k4-g-now" id="k4-g-now"></i></div></div>`
  g.onclick = (e) => {
    const r = e.target.closest('.k4-g-row')
    if (!r) return
    const t = sched.tasks[Number(r.dataset.i)]
    kit.stop()
    kit.setDay(t.s + Math.min(0.5, (t.e - t.s) / 2))
  }
}

const renderGantt = (kit, day) => {
  kit0 = kit
  const T = kit.sched.total
  const now = $('k4-g-now')
  if (now) now.style.left = `${(Math.min(day, T) / T) * 100}%`
  const st = kit.sched.tasks.map(t => (day >= t.e ? 'd' : day >= t.s ? 'a' : 'p')).join('')
  if (st === ganttKey) return
  ganttKey = st
  const rows = $('k4-gantt').querySelectorAll('.k4-g-row')
  rows.forEach((r, i) => { r.dataset.s = st[i] })
  const first = st.indexOf('a')
  if (first >= 0 && !$('k4-tab-sched').classList.contains('hidden')) keepInView(rows[first], 20)
}
const keepInView = (row, top = 0) => {
  const box = $('k4-panel')
  if (!box || !row) return
  const y = row.getBoundingClientRect().top - box.getBoundingClientRect().top
  if (y >= top && y + row.offsetHeight <= box.clientHeight) return
  box.scrollTo({top: Math.max(0, box.scrollTop + y - top - box.clientHeight * 0.3), behavior: kit0 && kit0.playing ? 'smooth' : 'auto'})
}
let kit0 = null
let costKey = ''
const buildCostTab = (kit) => {
  const {cost, sched} = kit
  const box = $('k4-tab-cost')
  if (!cost) {
    $('k4-tab-cost-btn').classList.add('hidden')
    box.innerHTML = '<p class="k4-c-note">No cost.json in ar/index.html.</p>'
    return
  }
  const T = sched.total
  const N = 80
  const pts = Array.from({length: N + 1}, (_, i) => {
    const d = (i / N) * T
    return `${((i / N) * 100).toFixed(2)},${(30 - (Math.min(costAt(cost, sched, d), cost.total) / (cost.total || 1)) * 28).toFixed(2)}`
  }).join(' ')
  const sum = kit.plan && kit.plan.summary
  const sf = sum && (Number(sum.outline_area_sf) || Number(sum.gross_area_sf) || Number(sum.area_sf))
  const rows = sched.tasks.filter(t => cost.tasks[t.id] > 0)
  const listed = rows.reduce((a, t) => a + cost.tasks[t.id], 0)
  const rest = cost.total - listed
  box.innerHTML = `
    <div class="k4-c-sum">
      <div><div class="k4-eyebrow">Total estimate</div><div class="k4-c-total">${money(cost.total)}</div>
        <div class="k4-c-meta">${sf ? `${money(cost.total / sf)}/SF · ${Math.round(sf).toLocaleString('en-US')} SF` : `${rows.length} activities with a cost`}</div></div>
      <div class="k4-c-right"><div class="k4-eyebrow">Cost to date</div><div class="k4-c-now" id="k4-c-now">$0</div>
        <div class="k4-c-meta" id="k4-c-pct"></div></div>
      <svg class="k4-c-curve" viewBox="0 0 100 30" preserveAspectRatio="none" aria-label="Cost to date over the schedule (S-curve)">
        <polygon points="0,30 ${pts} 100,30" class="k4-c-area"/><polyline points="${pts}" class="k4-c-line"/>
        <line id="k4-c-at" x1="0" x2="0" y1="0" y2="30" class="k4-c-at"/></svg>
    </div>
    <div class="k4-c-list">
      <div class="k4-c-h"><span>Cost by activity</span><span>Cost</span></div>
      ${rows.map(t => `<button class="k4-c-row" data-i="${sched.tasks.indexOf(t)}">
        <i class="k4-c-dot"></i>
        <span class="k4-c-desc">${esc(t.name)}<small>${esc(t.id)}${t.trade ? ` · ${esc(t.trade)}` : ''} · ${shortDate(t.start)} – ${shortDate(t.finish)}</small></span>
        <span class="k4-c-amt">${money(cost.tasks[t.id])}</span></button>`).join('') || '<p class="k4-c-note">cost.json gives no cost for each activity.</p>'}
      ${Math.abs(rest) >= 1 && rows.length ? `<div class="k4-c-sub"><span>Not in an activity</span><span>${money(rest)}</span></div>` : ''}
      <div class="k4-c-tot"><span>Total estimate</span><span>${money(cost.total)}</span></div>
      ${cost.note ? `<p class="k4-c-note">${esc(cost.note)}</p>` : ''}
    </div>`
  box.onclick = (e) => {
    const r = e.target.closest('.k4-c-row')
    if (!r) return
    const t = sched.tasks[Number(r.dataset.i)]
    kit.stop()
    kit.setDay(t.s + Math.min(0.5, (t.e - t.s) / 2))
  }
}

const renderCostTab = (kit, day, spent) => {
  const {cost, sched} = kit
  if (!cost || $('k4-tab-cost').classList.contains('hidden')) return
  $('k4-c-now').textContent = money(spent)
  $('k4-c-pct').textContent = `${Math.round((spent / (cost.total || 1)) * 100)}% of the estimate`
  const at = $('k4-c-at')
  const x = ((Math.min(day, sched.total) / sched.total) * 100).toFixed(2)
  at.setAttribute('x1', x); at.setAttribute('x2', x)
  const st = sched.tasks.map(t => (day >= t.e ? 'd' : day >= t.s ? 'a' : 'p')).join('')
  if (st === costKey) return
  costKey = st
  const rows = [...$('k4-tab-cost').querySelectorAll('.k4-c-row')]
  rows.forEach((r) => { r.dataset.s = st[Number(r.dataset.i)] })
  kit0 = kit
  keepInView(rows.find(x => x.dataset.s === 'a'))
}

const renderRoof = (kit) => {
  const b = $('k4-roof')
  b.setAttribute('aria-pressed', String(kit.roofOff))
  b.querySelector('span').textContent = kit.roofOff ? 'Roof off' : 'Roof on'
  b.classList.toggle('on', kit.roofOff)
}

const renderFurniture = (kit) => {
  const b = $('k4-furn')
  if (!b) return
  b.classList.toggle('hidden', !kit.furniture)
  b.setAttribute('aria-pressed', String(kit.furnitureOn))
  b.querySelector('span').textContent = kit.furnitureOn ? 'Furniture on' : 'Furniture off'
  b.classList.toggle('on', kit.furnitureOn)
}

const renderPlay = (kit) => {
  const b = $('k4-play')
  b.innerHTML = kit.playing ? ICON.pause : ICON.play
  b.setAttribute('aria-label', kit.playing ? 'Pause' : 'Play')
}

let lastKey = ''
const renderTime = (kit) => {
  const {sched, cost} = kit
  const day = kit.day
  const whole = clamp(Math.floor(day), 0, Math.max(0, Math.ceil(sched.total) - 1))
  const ms = sched.start + whole * DAY_MS
  $('k4-day').value = String(day)
  $('k4-date').textContent = fmtDate(ms, {weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'})
  const built = kit.model ? kit.builtShare(day) : 0
  $('k4-week').textContent = `Week ${Math.floor(whole / 7) + 1} · ${Math.round(built * 100)}% of elements in place`
  if (cost) {
    const spent = Math.min(costAt(cost, sched, day), cost.total * 1.5)
    $('k4-cost').textContent = money(spent)
    $('k4-cost-of').textContent = `of ${money(cost.total)} spent`
    $('k4-cost-bar').style.width = `${clamp(spent / (cost.total || 1), 0, 1) * 100}%`
    renderCostTab(kit, day, spent)
  }
  if (!$('k4-sheet').classList.contains('folded')) renderGantt(kit, day)
  const active = sched.tasks.filter(t => day >= t.s && day < t.e)
  const key = active.map(t => t.id).join('|')
  if (key === lastKey) return
  lastKey = key
  $('k4-active').innerHTML = active.length
    ? active.map(t => `<div class="k4-task${t.critical ? ' crit' : ''}">
        <i title="${t.critical ? 'On the critical path' : ''}"></i>
        <span class="k4-tname">${esc(t.name)}</span>
        <span class="k4-tmeta">${esc(t.trade)}${t.trade ? ' · ' : ''}${shortDate(t.start)} – ${shortDate(t.finish)}${cost && cost.tasks[t.id] ? ` · ${money(cost.tasks[t.id])}` : ''}</span>
      </div>`).join('')
    : `<div class="k4-task none"><span class="k4-tname">${day >= sched.total - 0.01 ? 'All activities finished' : 'No activity in progress on this day'}</span></div>`
}
const renderCard = (kit, el) => {
  const card = $('k4-card')
  if (!el) { card.classList.add('hidden'); return }
  const c = kit.cost && kit.cost.elements[el.key]
  const kitIds = [...new Set(el.parts.map(p => p.kitId))]
  const revit = [...new Set(el.parts.map(p => p.matName).filter(Boolean))]
  const name = (c && c.name) || el.label.replace(/[\s_-]*\d{3,}\s*$/, '') || ROLE_NAME[kit.roleCode(el.role)]
  const day = kit.day
  const t = el.task
  let status = 'No activity linked'
  if (t) status = day >= el.e ? 'In place' : day >= el.s ? 'Being built' : 'Not started'
  const tasks = (el.tasks || []).map(x => `${esc(x.id)} · ${esc(x.name)}${x.critical ? ' <em class="k4-crit">critical</em>' : ''}`)
  $('k4-card-body').innerHTML = `
    <h3>${esc(name)}</h3>
    <div class="k4-sub">${esc(kitIds.map(id => BY_ID[id].name).join(' + '))}${revit.length ? ` <span>· Revit: ${esc(revit.join(', '))}</span>` : ''}</div>
    <dl>
      <dt>Element ID</dt><dd>${esc(el.key.startsWith('no-id') ? '(none in the model)' : el.key)}</dd>
      <dt>Activity</dt><dd>${tasks.length ? tasks.join('<br>') : '<span class="k4-dim">none: add this ID to an activity in schedule.json</span>'}</dd>
      ${t ? `<dt>Dates</dt><dd>${shortDate(t.start)} – ${shortDate(t.finish)}</dd>` : ''}
      <dt>Status</dt><dd>${status}</dd>
      ${kit.cost ? `<dt>Cost</dt><dd>${c ? `<b>${money(c.cost)}</b>` : '<span class="k4-dim">not in cost.json</span>'}</dd>` : ''}
      ${c && c.line ? `<dt>Estimate line</dt><dd>${esc(c.line)}</dd>` : ''}
    </dl>`
  card.classList.remove('hidden')
}
const renderCheck = (kit, report) => {
  const box = document.createElement('div')
  box.className = 'k4-check'
  box.id = 'k4-check'
  const row = (ok, text) => `<li class="${ok === true ? 'ok' : ok === false ? 'bad' : ok === 'info' ? 'info' : 'warn'}">${text}</li>`
  box.innerHTML = `<button class="k4-x" aria-label="Close">${ICON.close}</button>
    <h2>Kit check</h2>
    <p class="k4-small">This report is what the kit understood from your files. Green is fine, amber is worth a look, red needs fixing, gray is for your information.</p>
    ${report.map(sec => `<h3>${esc(sec.title)}</h3><ul>${sec.items.map(i => row(i[0], i[1])).join('')}</ul>`).join('')}`
  box.querySelector('.k4-x').onclick = () => box.remove()
  document.body.appendChild(box)
}
const buildAlign = (kit) => {
  const box = document.createElement('div')
  box.className = 'k4-align'
  box.innerHTML = `<h2>Line up the model with the drawing</h2>
    <ol>
      <li>Drag with the left mouse button to slide the house.</li>
      <li>Mouse wheel: make it bigger or smaller (hold Shift for fine steps).</li>
      <li>Arrow keys nudge it one pixel; <b>[</b> and <b>]</b> turn it a quarter degree.</li>
      <li>Right-drag to look around. Walls should sit right on the drawn walls.</li>
      <li>Press <b>Copy settings</b> and paste them over <code>placement</code> in <code>ar/index.html</code>.</li>
    </ol>
    <pre id="k4-align-out"></pre>
    <button class="k4-btn" id="k4-align-copy">Copy settings</button> <span id="k4-align-msg" class="k4-small"></span>`
  document.body.appendChild(box)
  const show = () => {
    const p = kit.placement
    $('k4-align-out').textContent = `placement: {originPx: [${p.originPx.map(v => +v.toFixed(1)).join(', ')}], pxPerFt: ${+p.pxPerFt.toFixed(3)}, rotationDeg: ${+(p.rotationDeg || 0).toFixed(2)}},`
  }
  $('k4-align-copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText($('k4-align-out').textContent)
      $('k4-align-msg').textContent = 'Copied.'
    } catch (e) {
      $('k4-align-msg').textContent = 'Select the line above and copy it by hand.'
    }
  }
  show()
  return show
}

return {buildShell, setStatus, showError, buildTimeline, renderRoof, renderFurniture, renderPlay, renderTime, renderCard, renderCheck, buildAlign}
})()
M['shaders'] = (() => {
/* global THREE */

const {BY_ID} = M['library']
const {IN} = M['util']

const NOISE = `
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 x) {
  vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
}
float bandDist(float x, float pitch) { return abs(fract(x / pitch + 0.5) - 0.5) * pitch; }
`

const VERT_HEAD = `
attribute float aEl;
attribute vec4 a4d;
attribute vec3 aMove;
attribute vec4 aMisc;
attribute vec4 aSw;       // doors and windows: (pivot x, z | inner track x, z), swing or slide, mode
uniform float uDay;
varying vec4 v4d;
varying vec4 vMisc;
varying vec3 vMPos;
varying vec3 vMNrm;
varying float vEl;
varying float vMoving;
float swing4(float p) { float w = clamp((p - 0.3) / 0.7, 0.0, 1.0); return 0.5 - 0.5 * cos(12.566371 * w); }
`
const VERT_NRM = `
  if (aSw.w > 0.5 && aSw.w < 1.5) {
    float an4 = aSw.z * swing4(clamp((uDay - a4d.x) / max(a4d.y - a4d.x, 1e-3), 0.0, 1.0));
    float cn4 = cos(an4), sn4 = sin(an4);
    objectNormal.xz = vec2(objectNormal.x * cn4 + objectNormal.z * sn4, -objectNormal.x * sn4 + objectNormal.z * cn4);
  }`
const VERT_BODY = `
  float p4 = clamp((uDay - a4d.x) / max(a4d.y - a4d.x, 1e-3), 0.0, 1.0);
  float q4 = 1.0 - (aSw.w > 0.5 ? clamp(p4 / 0.3, 0.0, 1.0) : p4);
  if (aSw.w > 0.5 && aSw.w < 1.5) {                  // a door swings on its hinge
    float a4 = aSw.z * swing4(p4);
    float c4 = cos(a4), s4n = sin(a4);
    vec2 r4 = transformed.xz - aSw.xy;
    transformed.xz = aSw.xy + vec2(r4.x * c4 + r4.y * s4n, -r4.x * s4n + r4.y * c4);
  } else if (aSw.w > 1.5 && aSw.w < 2.5) {           // a lower sash slides up in its inner track
    transformed.y += aSw.z * swing4(p4);
    transformed.xz += aSw.xy;
  }
  transformed += aMove * q4 * q4 * q4;
  vMoving = (q4 > 0.0 && dot(aMove, aMove) > 0.0) ? 1.0 : 0.0;
  v4d = a4d; vMisc = aMisc; vMPos = position; vMNrm = normal; vEl = aEl;`

const FRAG_HEAD = `
uniform float uDay;
uniform float uHl;
uniform float uHide;
uniform float uSel;
uniform vec4 uSt[3];      // (wrap s,e, roofing s,e) (insulation s,e, hang s,e) (tape s,e, paint s,e)
uniform vec4 uRoof;       // roof box: x min, x max, y min, y max (m)
varying vec4 v4d;
varying vec4 vMisc;
varying vec3 vMPos;
varying vec3 vMNrm;
varying float vEl;
varying float vMoving;
${NOISE}
float stageAt(vec2 st, float seed, float s, float e, float share) {
  return st.x >= 0.0 ? st.x + (st.y - st.x) * seed : s + (e - s) * share;
}
`
const FRAG_VIS = `
  int code4 = int(vMisc.z + 0.5);
  int role4 = code4 / 4;
  int face4 = code4 - role4 * 4;
  if (uHide > 0.5 && (role4 == 4 || role4 == 3)) discard;
  float s4 = v4d.x, e4 = v4d.y, f4 = 0.0;
  int ax4 = int(vMisc.x + 0.5);
  if (ax4 == 1) f4 = (vMPos.x - v4d.z) / max(v4d.w - v4d.z, 1e-3);
  else if (ax4 == 2) f4 = (vMPos.y - v4d.z) / max(v4d.w - v4d.z, 1e-3);
  else if (ax4 == 3) f4 = (vMPos.z - v4d.z) / max(v4d.w - v4d.z, 1e-3);
  f4 = clamp(f4, 0.0, 1.0);
  if (role4 == 5 && ax4 == 2) {                      // brick: course by course (2-2/3")
    float cH = ${(8 / 3 * IN).toFixed(5)};
    f4 = clamp((floor(vMPos.y / cH + 0.001) * cH - v4d.z) / max(v4d.w - v4d.z, 1e-3), 0.0, 1.0);
  }
  bool framed4 = vMisc.w > 1.5;                      // built piece by piece by framing.js / envelope.js
  if (framed4 && role4 == 5) discard;                // brick laid one by one instead
  float tB = s4 + (e4 - s4) * f4 * (ax4 == 0 ? 0.0 : min(vMisc.w, 1.0));
  if (uDay < s4 || uDay < tB) discard;
  float act4 = uDay < e4 ? 1.0 : 0.0;
  vec3 an4 = abs(vMNrm);
  float wU = an4.x >= an4.z ? vMPos.z : vMPos.x;    // along a wall face (m)
  float seed4 = vMisc.y;
  int stage4 = 9;                                    // 9 = the finished product
#ifdef STAGES_WALL
  if (role4 == 6 || role4 == 3) {
    float tHang = stageAt(uSt[1].zw, seed4, s4, e4, 1.0);
    float tTape = stageAt(uSt[2].xy, seed4, tHang, tHang, 1.0);
    float tPaint = stageAt(uSt[2].zw, seed4, tTape, tTape, 1.0);
    if (role4 == 3) {                                // ceilings: board is hung by its own activity
      tHang = tB;
      tTape = max(tTape, e4);
      tPaint = max(tPaint, tTape);
    }
    if (face4 == 1) {                                // outside of an exterior wall
      float tWrap = uSt[0].x >= 0.0 ? uSt[0].x + (uSt[0].y - uSt[0].x) * f4 : 1e9;
      if (framed4) discard;                          // its studs, OSB sheets and house wrap show instead
      stage4 = uDay < tWrap ? 5 : 6;
    } else if (uDay < tHang) {
      float tIns = uSt[1].x >= 0.0 && face4 == 3 ? uSt[1].x + (uSt[1].y - uSt[1].x) * seed4 : 1e9;
      if (framed4 && uDay < tIns) discard;           // open framing: the real studs show
      stage4 = uDay < tIns ? 0 : 1;
    } else if (uDay < tTape) stage4 = 2;
    else if (uDay < tPaint) stage4 = 3;
  }
#endif
#ifdef FRAMING_ONLY
  if (framed4) discard;                              // a stud layer: framing.js builds the real one
  stage4 = 0;
#endif
#ifdef STAGES_ROOF
  float rx4 = clamp((vMPos.x - uRoof.x) / max(uRoof.y - uRoof.x, 1e-3), 0.0, 1.0);
  float ry4 = clamp((vMPos.y - uRoof.z) / max(uRoof.w - uRoof.z, 1e-3), 0.0, 1.0);
  bool ownRoofing = uSt[0].z < 0.0;
  float rS = ownRoofing ? s4 + (e4 - s4) * 0.6 : uSt[0].z;
  float rE = ownRoofing ? e4 : uSt[0].w;
  float fE = ownRoofing ? 0.6 : 1.0;                 // framing + decking share of the own window
  float tDeck = s4 + (e4 - s4) * fE * (0.5 + 0.5 * rx4);
  float tFelt = rS + (rE - rS) * 0.3 * ry4;
  float sinR = sqrt(max(1.0 - vMNrm.y * vMNrm.y, 0.04));
  float crs = max(uPat.x, 0.05) * sinR;               // one course, in height
  float ryq = clamp((floor((vMPos.y - uRoof.z) / crs) * crs) / max(uRoof.w - uRoof.z, 1e-3), 0.0, 1.0);
  float tShing = rS + (rE - rS) * (0.3 + 0.7 * ryq);
  if (framed4) {                                     // decking, underlayment and shingles are built
    if (face4 == 0 || uDay < rE) discard;            // piece by piece (envelope.js); then the fascia
    stage4 = 9;                                      // and soffit
  }
  if (uDay < tDeck) discard;                         // the trusses go up first (framing.js)
  if (face4 == 0) stage4 = uDay < tFelt ? 5 : (uDay < tShing ? 8 : 9);
#endif
  if (stage4 == 0 && (role4 == 6 || ${'FRAMING_DEF'})) {
    if (face4 != 2) {
      float dS = bandDist(wU, ${(16 * IN).toFixed(4)});
      bool plate = (vMPos.y - v4d.z) < ${(1.5 * IN).toFixed(4)} || (v4d.w - vMPos.y) < ${(3 * IN).toFixed(4)};
      if (dS > ${(0.75 * IN).toFixed(4)} && !plate) discard;
    }
  }
  if (stage4 == 7) {                                 // roof rafters, 24" o.c.
    vec2 ed = normalize(vec2(-vMNrm.z, vMNrm.x) + 1e-5);
    float eC = dot(vMPos.xz, ed);
    if (bandDist(eC, ${(24 * IN).toFixed(4)}) > ${(0.75 * IN).toFixed(4)}) discard;
  }`
const FRAG_UV = `
  vec2 bM = (an4.x >= an4.y && an4.x >= an4.z) ? vMPos.zy : (an4.y >= an4.z ? vMPos.xz : vMPos.xy);
  vec2 bUv = bM * uTile + seed4 * vec2(3.7, 6.1) * USE_SEED_K;`
const FRAG_STAGE = `
  float stFin = stage4 == 9 ? 1.0 : 0.0;
  float stRough = -1.0;
  float stMetal = -1.0;
  vec3 col9 = diffuseColor.rgb;
#ifdef PAINTED
  float lp = dot(col9, vec3(0.2126, 0.7152, 0.0722));
  col9 = uPaint * clamp(0.55 + 1.6 * lp, 0.45, 1.08);
#endif
#ifdef DESAT
  col9 = mix(col9, vec3(dot(col9, vec3(0.2126, 0.7152, 0.0722))), DESAT);
#endif
#ifdef PAT_SHINGLE
  {
    float sinT = sqrt(max(1.0 - vMNrm.y * vMNrm.y, 0.04));
    vec2 ed = normalize(vec2(-vMNrm.z, vMNrm.x) + 1e-5);
    float sC = (vMPos.y - uRoof.z) / sinT / uPat.x;
    float eC = dot(vMPos.xz, ed);
    float k = floor(sC);
    float t = fract(sC);
    float tabW = 0.13 + 0.09 * h21(vec2(k, 3.1));
    float j = floor((eC + h21(vec2(k, 7.7)) * 0.9) / tabW);
    float tone = 0.82 + 0.3 * h21(vec2(k, j));
    float edge = smoothstep(0.0, 0.1, t);              // shadow under the course above
    float lam = h21(vec2(k, j + 0.5)) > 0.55 && t < 0.42 ? 0.84 : 1.0;
    col9 *= tone * mix(0.6, 1.0, edge) * lam;
  }
#endif
#ifdef PAT_SEAMS
  {
    vec2 ed = normalize(vec2(-vMNrm.z, vMNrm.x) + 1e-5);
    float eC = dot(vMPos.xz, ed);
    float d = bandDist(eC, uPat.x);
    col9 *= d < 0.012 ? 1.25 : (d < 0.025 ? 0.72 : 1.0);
  }
#endif
#ifdef PAT_TILE
  if (an4.y > 0.5) {
    vec2 tq = bM / uPat.xy;
    tq.x += uPat.w * mod(floor(tq.y), 2.0);
    vec2 cell = floor(tq);
    vec2 g = abs(fract(tq) - 0.5) * uPat.xy;           // distance to the tile centre lines (m)
    vec2 toJ = uPat.xy * 0.5 - g;                      // distance to the joints
    float grout = 1.0 - smoothstep(uPat.z * 0.5, uPat.z * 0.5 + 0.0015, min(toJ.x, toJ.y));
    float tone = 0.94 + 0.1 * h21(cell + seed4 * 17.0);
    col9 = mix(col9 * tone, uPatColor, grout);
    if (grout > 0.5) stRough = 0.9;
  }
#endif
#ifdef PAT_SIDING
  if (an4.y < 0.5) {
    float c = fract(vMPos.y / uPat.x);
    col9 *= mix(0.6, 1.0, smoothstep(0.0, 0.07, c)) * (0.97 + 0.06 * c);
  }
#endif
#ifdef PAT_PANELS
  {
    vec2 pj = vec2(bandDist(bM.x, ${(48 * IN).toFixed(4)}), bandDist(bM.y, ${(96 * IN).toFixed(4)}));
    col9 *= 1.0 - 0.45 * (1.0 - smoothstep(0.002, 0.005, min(pj.x, pj.y)));
  }
#endif
#ifdef PAT_BATT
  col9 *= 0.9 + 0.2 * vnoise(vec2(wU, vMPos.y) * 18.0);
#endif
  col9 *= 0.965 + 0.07 * vnoise(bM * 0.35 + seed4 * 11.0);
  diffuseColor.rgb = col9;
#ifdef STAGE_MAPS
  if (stage4 == 0 || stage4 == 7) {                  // lumber: studs, plates, rafters, jambs
    diffuseColor.rgb = texture2D(uLumberMap, vec2(wU * 3.0, vMPos.y) / 0.74).rgb * vec3(1.0, 0.97, 0.92);
    stRough = 0.75;
  } else if (stage4 == 1) {                          // kraft-faced batts between the studs
    float dS = bandDist(wU, ${(16 * IN).toFixed(4)});
    diffuseColor.rgb = dS < ${(0.75 * IN).toFixed(4)}
      ? texture2D(uLumberMap, vec2(wU * 3.0, vMPos.y) / 0.74).rgb
      : vec3(0.74, 0.55, 0.32) * (0.86 + 0.22 * vnoise(vec2(wU * 40.0, vMPos.y * 6.0)));
    stRough = 0.95;
  } else if (stage4 == 2 || stage4 == 3) {            // gypsum board, then taped joints
    float jx = bandDist(role4 == 3 ? bM.x : wU, ${(48 * IN).toFixed(4)});
    float jy = role4 == 3 ? bandDist(bM.y, ${(144 * IN).toFixed(4)}) : 1.0;
    float j = min(jx, jy);
    vec3 board = vec3(0.70, 0.69, 0.65) * (0.97 + 0.05 * vnoise(bM * 3.0));
    float seam = 1.0 - smoothstep(0.002, 0.004, j);
    vec3 c = board * (1.0 - 0.35 * seam);
    if (stage4 == 3) c = mix(c, vec3(0.9, 0.9, 0.88), 1.0 - smoothstep(0.05, 0.11, j));   // mud stripes
    diffuseColor.rgb = c;
    stRough = 0.9;
  } else if (stage4 == 5) {                          // OSB sheathing / decking, 4' x 8' sheets
    vec2 o = role4 == 4 ? vMPos.xz : vec2(wU, vMPos.y);
    vec3 c = texture2D(uOsbMap, o / 1.2192).rgb;
    vec2 pj = vec2(bandDist(o.x, ${(48 * IN).toFixed(4)}), bandDist(o.y, ${(96 * IN).toFixed(4)}));
    c *= 1.0 - 0.5 * (1.0 - smoothstep(0.002, 0.005, min(pj.x, pj.y)));
    diffuseColor.rgb = c;
    stRough = 0.8;
  } else if (stage4 == 6) {                          // house wrap
    float band = step(0.5, fract(vMPos.y / 0.4)) * step(fract(wU / 1.5), 0.35);
    diffuseColor.rgb = vec3(0.86, 0.87, 0.86) * (0.95 + 0.06 * vnoise(vec2(wU, vMPos.y) * 4.0)) - band * vec3(0.05, 0.04, 0.0);
    stRough = 0.55;
  } else if (stage4 == 8) {                          // roofing felt
    diffuseColor.rgb = vec3(0.12, 0.12, 0.12) * (0.9 + 0.2 * vnoise(vMPos.xz * 2.0));
    stRough = 0.85;
  } else if (role4 == 4 && face4 != 0) {             // fascia and soffit: painted trim
    diffuseColor.rgb = vec3(0.9, 0.9, 0.88);
    stRough = 0.5;
  }
#endif
#ifdef STAGES_SLAB
  if (role4 == 1) {                                  // fresh concrete is dark and glossy, dries in a week
    float wet = 1.0 - smoothstep(0.0, 7.0, uDay - tB);
    diffuseColor.rgb *= mix(1.0, 0.52, wet);
    if (wet > 0.0) stRough = mix(roughness, 0.18, wet * wet);
  }
#endif
`

const FRAG_GLOW = `
  float glow4 = uHl * max(vMoving, act4 * (1.0 - smoothstep(0.0, 0.8, uDay - tB)));
  totalEmissiveRadiance += vec3(1.0, 0.72, 0.16) * 0.35 * glow4;
  totalEmissiveRadiance += vec3(1.0, 0.72, 0.16) * 0.012 * act4 * uHl;     // work in progress: a faint gold
  if (abs(vEl - uSel) < 0.5) {                                              // tapped: orange
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.95, 0.3, 0.02), 0.5);
    totalEmissiveRadiance += vec3(0.6, 0.16, 0.0) * 0.22;
  }`
const chunk = name => THREE.ShaderChunk[name].replace(/\bv(Map|NormalMap|RoughnessMap|MetalnessMap)Uv\b/g, 'bUv')

const srgb = hex => new THREE.Color(hex)

const createMaterials = (state) => {
  const shared = {
    uDay: state.dayU, uHl: state.hlU, uHide: state.hideU, uSel: state.selU,
    uSt: {value: [new THREE.Vector4(-1, -1, -1, -1), new THREE.Vector4(-1, -1, -1, -1), new THREE.Vector4(-1, -1, -1, -1)]},
    uRoof: {value: new THREE.Vector4(0, 1, 0, 1)},
  }
  const textures = {}
  let manifest = {}

  const loadTextures = async (base, ids, renderer) => {
    manifest = await fetch(`${base}tex/manifest.json`).then(r => r.json())
    const sets = new Set(['osb', 'lumber'])          // the framing and sheathing always need these
    ids.forEach((id) => {
      const m = BY_ID[id]
      if (m && m.tex) sets.add(m.tex)
      if (m && ['drywall', 'framing', 'sheathing', 'paint', 'trim', 'other', 'roofing', 'insulation'].includes(m.kind)) {
        sets.add('osb'); sets.add('lumber')
      }
    })
    const loader = new THREE.TextureLoader()
    loader.setCrossOrigin('anonymous')
    const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    const jobs = []
    sets.forEach((set) => {
      ;['c', 'n', 'r'].forEach((k) => {
        jobs.push(loader.loadAsync(`${base}tex/${set}_${k}.jpg`).then((t) => {
          t.wrapS = t.wrapT = THREE.RepeatWrapping
          t.colorSpace = k === 'c' ? THREE.SRGBColorSpace : THREE.NoColorSpace
          t.anisotropy = aniso
          textures[`${set}_${k}`] = t
        }))
      })
    })
    await Promise.all(jobs)
  }

  const patch = (material, kind, def) => {
    const isSurface = kind === 'surface'
    const textured = isSurface && def.tex
    const k = def.kind
    const wallish = ['drywall', 'framing', 'sheathing', 'paint', 'trim', 'other', 'insulation'].includes(k)
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, shared)
      shader.uniforms.uTile = {value: def.tile || new THREE.Vector2(1, 1)}
      shader.uniforms.uPat = {value: def.patVec || new THREE.Vector4()}
      shader.uniforms.uPatColor = {value: def.patColor || new THREE.Color()}
      shader.uniforms.uPaint = {value: def.paintColor || new THREE.Color()}
      if (isSurface && (wallish || k === 'roofing')) {
        shader.uniforms.uOsbMap = {value: textures.osb_c}
        shader.uniforms.uLumberMap = {value: textures.lumber_c}
      }
      const defs = []
      if (wallish) defs.push('#define STAGES_WALL')
      if (k === 'framing') defs.push('#define FRAMING_ONLY')
      if (k === 'roofing') defs.push('#define STAGES_ROOF')
      if (k === 'concrete') defs.push('#define STAGES_SLAB')
      if (isSurface && (wallish || k === 'roofing')) defs.push('#define STAGE_MAPS')
      if (def.pattern) defs.push(`#define PAT_${def.pattern.toUpperCase()}`)
      if (def.paint) defs.push('#define PAINTED')
      if (def.desat) defs.push(`#define DESAT ${Number(def.desat).toFixed(3)}`)
      const head = `${defs.join('\n')}\n#define USE_SEED_K ${['flooring', 'carpet'].includes(k) ? 'vec2(1.0)' : k === 'masonry' ? 'vec2(1.0, 0.0)' : 'vec2(0.0)'}
uniform vec2 uTile;\nuniform vec4 uPat;\nuniform vec3 uPatColor;\nuniform vec3 uPaint;
${isSurface && (wallish || k === 'roofing') ? 'uniform sampler2D uOsbMap;\nuniform sampler2D uLumberMap;\n' : ''}`
      shader.vertexShader = VERT_HEAD + shader.vertexShader
        .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>${VERT_NRM}`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>${VERT_BODY}`)
      const vis = FRAG_VIS.replace('FRAMING_DEF', k === 'framing' || k === 'roofing' ? 'true' : 'false')
      let f = head + FRAG_HEAD + shader.fragmentShader
      f = f.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>${vis}${isSurface ? FRAG_UV : ''}`)
      if (isSurface) {
        if (!textured) f = f.replace('vec2 bUv = bM * uTile', 'vec2 bUv = bM')
        ;['map_fragment', 'roughnessmap_fragment', 'normal_fragment_begin', 'normal_fragment_maps', 'metalnessmap_fragment']
          .forEach((n) => { f = f.replace(`#include <${n}>`, chunk(n)) })
        f = f.replace('#include <color_fragment>', `#include <color_fragment>${FRAG_STAGE}`)
          .replace(/(float roughnessFactor = roughness;[\s\S]*?#endif)/, '$1\n  if (stRough >= 0.0) roughnessFactor = stRough;')
          .replace(/(float metalnessFactor = metalness;[\s\S]*?#endif)/, '$1\n  if (stMetal >= 0.0) metalnessFactor = stMetal; if (stFin < 0.5) metalnessFactor = 0.0;')
        if (textured) {
          f = f.replace(/(normal = normalize\( tbn \* mapN \);)/, 'vec3 nGeo4 = normal;\n\t$1\n\tnormal = normalize(mix(nGeo4, normal, stFin));')
        }
        f = f.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>${FRAG_GLOW}`)
        if (def.clear) {
          f = f.replace(/#include <(opaque|output)_fragment>/, `
  gl_FragColor = vec4(totalDiffuse * diffuseColor.a + totalSpecular + totalEmissiveRadiance, diffuseColor.a);`)
            .replace('#include <premultiplied_alpha_fragment>', '')
        }
      }
      shader.fragmentShader = f
    }
    material.customProgramCacheKey = () => `aec492-${kind}-${def.id}`
    material.needsUpdate = true
  }

  const materials = {}
  const depths = {}

  const make = (id) => {
    const m0 = BY_ID[id]
    const def = {...m0}
    const params = {
      color: srgb(def.color || '#ffffff'),
      roughness: def.rough ?? 0.8,
      metalness: def.metal || 0,
      envMapIntensity: def.env ?? 0.4,
      side: THREE.DoubleSide,
    }
    if (def.tex && textures[`${def.tex}_c`]) {
      const t = manifest[def.tex] || {size_m: [1, 1]}
      const [su, sv] = Array.isArray(t.size_m) ? t.size_m : [t.size_m, t.size_m]
      const sc = def.scale || 1
      def.tile = new THREE.Vector2(1 / (su * sc), 1 / (sv * sc))
      params.map = textures[`${def.tex}_c`]
      params.normalMap = textures[`${def.tex}_n`]
      params.normalScale = new THREE.Vector2(def.normal ?? 0.8, def.normal ?? 0.8)
      params.roughnessMap = textures[`${def.tex}_r`]
      params.roughness = Math.min(1.5, (def.rough ?? 0.8) / (t.roughness_mean || 0.5))
    } else {
      def.tex = null
    }
    if (def.pat) {
      const p = def.pat
      if (def.pattern === 'shingle') def.patVec = new THREE.Vector4(p.exposure * IN, 0, 0, 0)
      if (def.pattern === 'seams') def.patVec = new THREE.Vector4(p.panel * IN, 0, 0, 0)
      if (def.pattern === 'siding') def.patVec = new THREE.Vector4(p.exposure * IN, 0, 0, 0)
      if (def.pattern === 'tile') {
        def.patVec = new THREE.Vector4(p.w * IN, p.h * IN, p.grout * IN, p.offset || 0)
        def.patColor = srgb(p.groutColor || '#999999')
      }
    }
    if (def.paint) def.paintColor = srgb(def.paint)
    if (def.opacity) Object.assign(params, {transparent: true, opacity: def.opacity, depthWrite: false})
    if (def.kind === 'glass') {
      def.clear = true
      Object.assign(params, {premultipliedAlpha: true, side: THREE.FrontSide})
    }
    if (def.ior) params.ior = def.ior
    if (['concrete', 'flooring', 'tile', 'carpet'].includes(def.kind)) Object.assign(params, {polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2})
    const m = def.physical ? new THREE.MeshPhysicalMaterial(params) : new THREE.MeshStandardMaterial(params)
    patch(m, 'surface', def)
    materials[id] = m
    const d = new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking})
    patch(d, 'depth', def)
    depths[id] = d
    return m
  }

  return {
    shared,
    textures,
    materials,
    depths,
    loadTextures,
    material: id => materials[id] || make(id),
    depth: (id) => { if (!depths[id]) make(id); return depths[id] },
    setStages(st, roofBox) {
      const v = (a, b) => [a ? a.s : -1, a ? a.e : -1, b ? b.s : -1, b ? b.e : -1]
      shared.uSt.value[0].set(...v(st.wrap, st.roofing))
      shared.uSt.value[1].set(...v(st.insulation, st.hang))
      shared.uSt.value[2].set(...v(st.finish, st.paint))
      if (roofBox && !roofBox.isEmpty()) shared.uRoof.value.set(roofBox.min.x, roofBox.max.x, roofBox.min.y, roofBox.max.y)
    },
  }
}

return {createMaterials}
})()
M['furniture'] = (() => {
/* global THREE */

const {FT} = M['util']
const {NEVER, newBuf, addBox, toGeometry} = M['pieces']

const RES = 0.25                 // ft: the grid the rooms are measured on
const GAP = 0.03                 // ft between a piece and the wall
const SPACE = 0.25               // ft between pieces
const PACE_FURN = 0.25    // seconds of Play for each piece

const WOOD = '#7a5638', OAK = '#b48c5f', WHITE = '#eeede8', FABRIC = '#8d9399', CUSHION = '#a4aab0',
  LINEN = '#f2efe8', DUVET = '#c3cfda', BLACK = '#1d1e21', STEEL = '#b4b8bb', QUARTZ = '#dcd9d3',
  PORCELAIN = '#f7f7f5', BASIN = '#dce5ea', RUG = '#cbbfa8', SHADE = '#efe6d2', DARK = '#3a3d41', MIRROR = '#c9d4da',
  BOX = '#b9935f'
const COL = {}
const col = (h) => { if (!COL[h]) { const c = new THREE.Color(h); COL[h] = [c.r, c.g, c.b] } return COL[h] }
const bed = (W, L) => {
  const b = [
    [-W / 2 - 1.5, W / 2 + 1.5, 0, 3, 0, 46, FABRIC],                 // headboard
    [-W / 2 - 1, W / 2 + 1, 3, L + 3, 4, 12, WOOD],                    // frame
    [-W / 2, W / 2, 3.5, L + 2.5, 12, 22, LINEN],                      // mattress
    [-W / 2 - 1, W / 2 + 1, L * 0.3, L + 3, 16, 23, DUVET],            // duvet over the foot
  ]
  if (W < 45) b.push([-W / 2 + 4, W / 2 - 4, 6, 22, 22, 27, LINEN])
  else b.push([-W / 2 + 3, -1.5, 6, 24, 22, 27, LINEN], [1.5, W / 2 - 3, 6, 24, 22, 27, LINEN])
  return b
}
const nightstand = x => [
  [x - 10, x + 10, 0, 16, 0, 24, WOOD],
  [x - 2, x + 2, 6, 10, 24, 37, DARK], [x - 6.5, x + 6.5, 1.5, 14.5, 36, 46, SHADE],
]
const dresser = W => [
  [-W / 2, W / 2, 0, 19, 0, 3, DARK], [-W / 2, W / 2, 0, 19, 3, 31, WOOD], [-W / 2 - 0.5, W / 2 + 0.5, 0, 20, 31, 32.5, OAK],
  ...[0, 1, 2].map(i => [-W / 2 + 1.5, W / 2 - 1.5, 19, 19.4, 5 + i * 8.7, 12 + i * 8.7, OAK]),
]
const sofa = (W) => {
  const n = W > 70 ? 3 : 2
  const cw = (W - 12) / n
  return [
    [-W / 2, W / 2, 0, 36, 3, 16, FABRIC], [-W / 2, W / 2, 0, 9, 16, 33, FABRIC],
    [-W / 2, -W / 2 + 6, 0, 36, 16, 25, FABRIC], [W / 2 - 6, W / 2, 0, 36, 16, 25, FABRIC],
    ...Array.from({length: n}, (_, i) => [-W / 2 + 6 + i * cw + 0.4, -W / 2 + 6 + (i + 1) * cw - 0.4, 9, 35, 16, 21, CUSHION]),
    ...Array.from({length: n}, (_, i) => [-W / 2 + 6 + i * cw + 0.6, -W / 2 + 6 + (i + 1) * cw - 0.6, 9, 15, 21, 31, CUSHION]),
  ]
}
const coffeeTable = [
  [-24, 24, 0, 24, 15, 17, OAK],
  ...[[-22, 2], [20, 2], [-22, 20], [20, 20]].map(([x, y]) => [x, x + 2, y, y + 2, 0, 15, BLACK]),
]
const rug = (W, D) => [[-W / 2, W / 2, 0, D, 0, 0.35, RUG]]
const tv = [
  [-30, 30, 0, 18, 0, 22, WHITE], [-30.5, 30.5, 0, 18.5, 22, 23, OAK],
  [-6, 6, 4, 11, 23, 24, BLACK], [-1.5, 1.5, 6, 7.5, 24, 27, BLACK], [-24.5, 24.5, 6.2, 7.6, 27, 55, BLACK],
]
const armchair = [
  [-16, 16, 0, 32, 3, 16, FABRIC], [-16, 16, 0, 8, 16, 32, FABRIC],
  [-16, -11, 0, 32, 16, 24, FABRIC], [11, 16, 0, 32, 16, 24, FABRIC], [-10.6, 10.6, 8, 31, 16, 21, CUSHION],
]
const chair = (x, y, turn) => {
  const local = [[-8.5, 8.5, -8.5, 8.5, 17, 19, WOOD], [-8.5, 8.5, -8.5, -6.5, 19, 34, WOOD],
    ...[[-8, -8], [6.5, -8], [-8, 6.5], [6.5, 6.5]].map(([a, b]) => [a, a + 1.5, b, b + 1.5, 0, 17, WOOD])]
  return local.map(([x0, x1, y0, y1, z0, z1, c]) => {
    const r = ([u, v]) => (turn === 0 ? [u, v] : turn === 2 ? [-u, -v] : turn === 1 ? [v, -u] : [-v, u])
    const p = r([x0, y0]), q = r([x1, y1])
    return [x + Math.min(p[0], q[0]), x + Math.max(p[0], q[0]), y + Math.min(p[1], q[1]), y + Math.max(p[1], q[1]), z0, z1, c]
  })
}
const dining = (W, D, seats, m = 20) => {
  const cy = m + D / 2
  const b = [[-W / 2, W / 2, m, m + D, 28, 30, OAK],
    ...[[-W / 2 + 2, m + 2], [W / 2 - 4.5, m + 2], [-W / 2 + 2, m + D - 4.5], [W / 2 - 4.5, m + D - 4.5]].map(([x, y]) => [x, x + 2.5, y, y + 2.5, 0, 28, WOOD])]
  const ends = seats >= 6 || W < 44
  const along = seats >= 6 || W >= 44 ? [-W / 4, W / 4] : [0]
  along.forEach((x) => { b.push(...chair(x, m - 2, 0), ...chair(x, m + D + 2, 2)) })
  if (ends) b.push(...chair(-W / 2 - m + 18, cy, 1), ...chair(W / 2 + m - 18, cy, 3))
  return b
}
const tub = [
  [-30, 30, 0, 30, 0, 5, PORCELAIN], [-30, 30, 0, 3, 5, 20, PORCELAIN], [-30, 30, 27, 30, 5, 20, PORCELAIN],
  [-30, -26, 3, 27, 5, 20, PORCELAIN], [26, 30, 3, 27, 5, 20, PORCELAIN], [-26, 26, 3, 27, 5, 5.3, BASIN],
]
const toilet = [[-10, 10, 0, 8, 15, 30, PORCELAIN], [-7.5, 7.5, 8, 27, 0, 15, PORCELAIN], [-7.5, 7.5, 9, 28, 15, 16.5, '#ffffff']]
const vanity = W => [
  [-W / 2, W / 2, 0, 20, 0, 4, DARK], [-W / 2, W / 2, 0, 20, 4, 32, WOOD], [-W / 2 - 0.5, W / 2 + 0.5, 0, 21.5, 32, 34, QUARTZ],
  [-8, 8, 4, 17, 33.95, 34.1, BASIN], [-1, 1, 1, 3, 34, 42, STEEL], [-W / 2 + 3, W / 2 - 3, 0, 1, 42, 72, MIRROR],
]
const washerDryer = [-14, 14].flatMap(x => [
  [x - 13.5, x + 13.5, 0, 30, 0, 38, WHITE], [x - 13.5, x + 13.5, 0, 5, 38, 43, WHITE], [x - 8, x + 8, 30, 30.4, 10, 26, DARK],
]).concat([[-28, 28, 0, 12, 56, 57, WHITE]])
const shelving = [
  ...[-23.5, 23.5].flatMap(x => [0.5, 17.5].map(y => [x - 0.6, x + 0.6, y - 0.6, y + 0.6, 0, 72, STEEL])),
  ...[3, 21, 39, 57, 71].map(z => [-24, 24, 0, 18, z, z + 1, STEEL]),
  [-20, -4, 2, 16, 4, 14, BOX], [2, 20, 3, 15, 22, 33, BOX], [-18, 0, 2, 16, 40, 52, BOX], [6, 21, 4, 14, 58, 66, BOX],
]
const closet = W => [[-W / 2, W / 2, 0, 12, 66, 67, WHITE], [-W / 2, W / 2, 9.5, 10.5, 62, 63, STEEL]]
const kitchenRun = (W, at, wins) => {
  const x0 = -W / 2, x1 = W / 2
  const fr = at < 0 ? [x0, x0 + 36] : [x1 - 36, x1]
  const base = at < 0 ? [x0 + 36.5, x1] : [x0, x1 - 36.5]
  const b = [
    [fr[0], fr[1], 0, 30, 0, 70, STEEL], [fr[0] + 17.8, fr[0] + 18.2, 30, 30.3, 2, 68, DARK], [fr[0], fr[1], 0, 24, 72, 96, WHITE],
  ]
  const L = base[1] - base[0]
  if (L < 30) return {boxes: b, tall: [fr]}
  b.push([base[0], base[1], 0, 21, 0, 4, DARK], [base[0], base[1], 0, 24, 4, 34.5, WHITE], [base[0], base[1], 0, 25.5, 34.5, 36, QUARTZ])
  const w = wins.find(([a, c]) => (a + c) / 2 > base[0] + 15 && (a + c) / 2 < base[1] - 15)
  const sx = w ? (w[0] + w[1]) / 2 : base[0] + L * (at < 0 ? 0.72 : 0.28)
  b.push([sx - 15, sx + 15, 4, 20, 35.95, 36.1, DARK], [sx - 1, sx + 1, 1, 3, 36, 46, STEEL])
  let rx = null
  if (L >= 72) {
    const cands = [base[0] + 15 + 6, base[1] - 15 - 6, (base[0] + base[1]) / 2].filter(x => Math.abs(x - sx) > 36)
    rx = cands.sort((p, q) => Math.abs(q - sx) - Math.abs(p - sx))[0]
    if (rx !== undefined) {
      b.push([rx - 15, rx + 15, 0, 25.6, 4, 36, STEEL], [rx - 15, rx + 15, 0, 25.6, 36, 36.6, BLACK], [rx - 15, rx + 15, 0, 20, 66, 72, STEEL])
    } else rx = null
  }
  let spans = [[base[0], base[1]]]
  const cut = (a, c) => { spans = spans.flatMap(([p, q]) => (c <= p || a >= q ? [[p, q]] : [[p, a], [c, q]].filter(([m, n]) => n - m > 9))) }
  wins.forEach(([a, c]) => cut(a - 2, c + 2))
  if (rx !== null) cut(rx - 15, rx + 15)
  spans.forEach(([p, q]) => b.push([p, q, 0, 13, 54, 96, WHITE]))
  return {boxes: b, tall: [fr]}
}
const segDist = (px, py, a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1]
  const L2 = dx * dx + dy * dy || 1e-9
  const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / L2))
  return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy)
}
const inside = (x, y, poly) => {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}
const maxRect = (ok, nx, ny) => {
  const h = new Int32Array(nx)
  let best = {area: 0}
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) h[i] = ok(i, j) ? h[i] + 1 : 0
    const st = []
    for (let i = 0; i <= nx; i++) {
      const hi = i < nx ? h[i] : 0
      let from = i
      while (st.length && st[st.length - 1][1] >= hi) {
        const [si, sh] = st.pop()
        if (sh * (i - si) > best.area) best = {area: sh * (i - si), i0: si, i1: i, j0: j - sh + 1, j1: j + 1}
        from = si
      }
      st.push([from, hi])
    }
  }
  return best
}

const overlap = (p, q, m) => p.x0 < q.x1 + m && q.x0 < p.x1 + m && p.y0 < q.y1 + m && q.y0 < p.y1 + m
const sidesOf = R => [
  {key: 'S', o: [R.x0, R.y0], a: [1, 0], n: [0, 1], L: R.x1 - R.x0, D: R.y1 - R.y0},
  {key: 'N', o: [R.x1, R.y1], a: [-1, 0], n: [0, -1], L: R.x1 - R.x0, D: R.y1 - R.y0},
  {key: 'W', o: [R.x0, R.y1], a: [0, -1], n: [1, 0], L: R.y1 - R.y0, D: R.x1 - R.x0},
  {key: 'E', o: [R.x1, R.y0], a: [0, 1], n: [-1, 0], L: R.y1 - R.y0, D: R.x1 - R.x0},
]
const OPP = {S: 'N', N: 'S', W: 'E', E: 'W'}
const toPlan = (sd, s, d) => [sd.o[0] + sd.a[0] * s + sd.n[0] * d, sd.o[1] + sd.a[1] * s + sd.n[1] * d]
const rectOf = (sd, s0, s1, d0, d1) => {
  const p = toPlan(sd, s0, d0), q = toPlan(sd, s1, d1)
  return {x0: Math.min(p[0], q[0]), x1: Math.max(p[0], q[0]), y0: Math.min(p[1], q[1]), y1: Math.max(p[1], q[1])}
}
const buildFurniture = ({plan, model, sched, units, events}) => {
  const rooms = (plan && Array.isArray(plan.rooms) ? plan.rooms : []).filter(r => Array.isArray(r.boundary) && r.boundary.length >= 3)
  if (!rooms.length || !sched.tasks.length) return null
  const k = units === 'ft' ? 1 : FT                             // model units per plan foot
  const floors = model.elements.filter(e => e.role === 'floor' || e.role === 'slab')
  const floorY = floors.length ? Math.max(...floors.map(e => e.shape.box.max.y)) : model.base
  const walls = (plan.walls || []).filter(w => w.start && w.end).map(w => ({a: w.start, b: w.end, t: Number(w.thickness) || 0.375}))
  const pts = rooms.flatMap(r => r.boundary).concat(walls.flatMap(w => [w.a, w.b]))
  const gx = Math.min(...pts.map(p => p[0])) - 1, gy = Math.min(...pts.map(p => p[1])) - 1
  const nx = Math.ceil((Math.max(...pts.map(p => p[0])) + 1 - gx) / RES), ny = Math.ceil((Math.max(...pts.map(p => p[1])) + 1 - gy) / RES)
  const wall = new Uint8Array(nx * ny)
  walls.forEach(({a, b, t}) => {
    const r = t / 2 + 0.06
    const i0 = Math.max(0, Math.floor((Math.min(a[0], b[0]) - r - gx) / RES)), i1 = Math.min(nx - 1, Math.ceil((Math.max(a[0], b[0]) + r - gx) / RES))
    const j0 = Math.max(0, Math.floor((Math.min(a[1], b[1]) - r - gy) / RES)), j1 = Math.min(ny - 1, Math.ceil((Math.max(a[1], b[1]) + r - gy) / RES))
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      if (segDist(gx + (i + 0.5) * RES, gy + (j + 0.5) * RES, a, b) <= r) wall[j * nx + i] = 1
    }
  })
  const wallAt = (x, y) => {
    let best = null
    walls.forEach((w) => { const d = segDist(x, y, w.a, w.b); if (!best || d < best.d) best = {d, w} })
    return best && best.d < 1.5 ? best.w : null
  }
  const dirOf = (w) => { const dx = w.b[0] - w.a[0], dy = w.b[1] - w.a[1], L = Math.hypot(dx, dy) || 1; return [dx / L, dy / L] }
  const blocks = []
  ;[...(plan.doors || []), ...(plan.open_passages || [])].forEach((d) => {
    const c = d.center
    if (!Array.isArray(c)) return
    const wd = (Number(d.width_in) || (Number(d.width_ft) || 3) * 12) / 12
    const w = wallAt(c[0], c[1])
    const t = w ? w.t : 0.375
    const [ax, ay] = w ? dirOf(w) : [1, 0]
    const al = wd / 2 + 0.3, ac = t / 2 + Math.min(wd, 3.2) + 0.25
    const xs = [-1, 1].flatMap(i => [-1, 1].map(j => c[0] + ax * al * i - ay * ac * j))
    const ys = [-1, 1].flatMap(i => [-1, 1].map(j => c[1] + ay * al * i + ax * ac * j))
    blocks.push({x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys)})
  })
  const windows = (plan.windows || []).filter(w => Array.isArray(w.center)).map((w) => {
    const ww = wallAt(w.center[0], w.center[1])
    return {c: w.center, w: (Number(w.width_in) || 36) / 12, t: ww ? ww.t : 0.375}
  })
  const B = newBuf()
  const placed = []                       // {room, boxes, sd, p, d}
  const bedrooms = rooms.filter(r => r.kind === 'Bedroom')
  const area = r => Math.abs(r.boundary.reduce((s, p, i) => {
    const q = r.boundary[(i + 1) % r.boundary.length]
    return s + p[0] * q[1] - q[0] * p[1]
  }, 0)) / 2
  const primary = bedrooms.slice().sort((p, q) => area(q) - area(p))[0]
  const hasDining = rooms.some(r => /dining/i.test(r.name || ''))
  const stats = {rooms: 0, pieces: 0}
  const ctx = []                          // each room's clear rectangle and its placeFree, for a second pass
  const noTable = []                      // dining rooms too small for a table once the walkways are kept clear
  const piece = (wIn, dIn, boxes, extra = {}) => ({w: wIn / 12, d: dIn / 12, boxes, ...extra})
  const DINING = [[72, 40, 6, 20], [60, 36, 6, 20], [48, 36, 4, 20], [40, 40, 4, 20], [40, 40, 4, 12], [36, 36, 4, 12]]
  let tables = 0
  const tryTable = (placeFree, target) => {
    const ok = DINING.some(([W, D, n, m]) => placeFree(piece(W + 2 * m, D + 2 * m, dining(W, D, n, m)), target))
    if (ok) tables++
    return ok
  }

  rooms.forEach((room) => {
    const poly = room.boundary
    const i0 = Math.max(0, Math.floor((Math.min(...poly.map(p => p[0])) - gx) / RES)), i1 = Math.min(nx, Math.ceil((Math.max(...poly.map(p => p[0])) - gx) / RES))
    const j0 = Math.max(0, Math.floor((Math.min(...poly.map(p => p[1])) - gy) / RES)), j1 = Math.min(ny, Math.ceil((Math.max(...poly.map(p => p[1])) - gy) / RES))
    const ok = (i, j) => !wall[(j + j0) * nx + i + i0] && inside(gx + (i + i0 + 0.5) * RES, gy + (j + j0 + 0.5) * RES, poly)
    const m = maxRect(ok, i1 - i0, j1 - j0)
    if (m.area * RES * RES < 12) return
    const R = {x0: gx + (m.i0 + i0) * RES, x1: gx + (m.i1 + i0) * RES, y0: gy + (m.j0 + j0) * RES, y1: gy + (m.j1 + j0) * RES}
    const sides = sidesOf(R)
    sides.forEach((sd) => {
      let n = 0, hit = 0
      sd.back = []                        // 1 where there is wall right behind this side, cell by cell
      for (let s = RES / 2; s < sd.L; s += RES) {
        let w = 0
        for (let m = 0; m < 3 && !w; m++) {
          const [x, y] = toPlan(sd, s, -RES / 2 - 0.02 - m * RES)
          const i = Math.floor((x - gx) / RES), j = Math.floor((y - gy) / RES)
          if (i >= 0 && j >= 0 && i < nx && j < ny && wall[j * nx + i]) w = 1
        }
        n++
        sd.back.push(w)
        hit += w
      }
      sd.wall = hit >= 0.6 * n
      sd.wins = !sd.wall ? [] : windows.map((w) => {
        const dx = w.c[0] - sd.o[0], dy = w.c[1] - sd.o[1]
        const dd = dx * sd.n[0] + dy * sd.n[1], s = dx * sd.a[0] + dy * sd.a[1]
        return dd < 0.15 && dd > -(w.t + 0.6) && s > -w.w / 2 && s < sd.L + w.w / 2 ? [s - w.w / 2, s + w.w / 2] : null
      }).filter(Boolean)
    })
    const items = []
    const block = blocks.filter(b => overlap(b, R, 0))
    const tryAt = (sd, p, it, d = GAP) => {
      const s0 = p - it.w / 2, s1 = p + it.w / 2
      if (s0 < -1e-6 || s1 > sd.L + 1e-6 || d < 0 || d + it.d > sd.D + 1e-6) return null
      const rect = rectOf(sd, s0, s1, d, d + it.d)
      if (block.some(b => overlap(b, rect, -0.01)) || items.some(b => overlap(b, rect, SPACE))) return null
      if ((it.tall || []).some(([x0, x1]) => sd.wins.some(([w0, w1]) => p + x1 / 12 > w0 && p + x0 / 12 < w1))) return null
      if (d === GAP && !loose && !it.loose) {
        const c0 = Math.max(0, Math.floor(s0 / RES)), c1 = Math.min(sd.back.length, Math.ceil(s1 / RES))
        let hit = 0
        for (let c = c0; c < c1; c++) hit += sd.back[c]
        if (c1 > c0 && hit < 0.9 * (c1 - c0)) return null
      }
      return {sd, p, d, rect}
    }
    let loose = false
    const positions = (L, w, how) => {
      const out = []
      const c = L / 2
      if (how === 'corner') {
        out.push(w / 2 + 0.01, L - w / 2 - 0.01)
        for (let s = w / 2; s <= L - w / 2; s += RES) out.push(s)
      } else {
        out.push(c)
        for (let o = RES; o <= L / 2; o += RES) out.push(c - o, c + o)
      }
      return out
    }
    const commit = (r, it) => {
      if (!it.ghost) items.push(r.rect)
      const boxes = typeof it.boxes === 'function' ? it.boxes(r) : it.boxes
      placed.push({room, sd: r.sd, p: r.p, d: r.d, boxes})
      return r
    }
    const place = (it, list, how = 'center') => {
      for (const lo of [false, true]) {
        loose = lo
        for (const sd of list) {
          for (const p of positions(sd.L, it.w, how)) {
            const r = tryAt(sd, p, it)
            if (r) { loose = false; return commit(r, it) }
          }
        }
      }
      loose = false
      return null
    }
    const placeFree = (it, target) => {
      const sd = sides[0]
      let best = null
      for (let d = GAP + 0.1; d + it.d <= sd.D - 0.1; d += RES / 2) {
        for (let p = it.w / 2 + 0.1; p + it.w / 2 <= sd.L - 0.1; p += RES / 2) {
          const r = tryAt(sd, p, it, d)
          if (!r || items.some(b => overlap(b, r.rect, SPACE * 2))) continue
          const c = toPlan(sd, p, d + it.d / 2)
          const score = target ? Math.hypot(c[0] - target[0], c[1] - target[1]) : Math.hypot(p - sd.L / 2, d + it.d / 2 - sd.D / 2)
          if (!best || score < best.score) best = {...r, score}
        }
      }
      return best ? commit(best, it) : null
    }
    ctx.push({room, R, placeFree})
    const byWall = sides.slice().sort((p, q) => (q.wall - p.wall) || (q.L - p.L))
    const kind = room.kind || ''
    const name = room.name || ''
    const short = Math.min(R.x1 - R.x0, R.y1 - R.y0)

    if (kind === 'Bedroom') {
      let [W, L] = short >= 10.5 ? [60, 80] : short >= 9 ? [54, 75] : [39, 75]
      if (room === primary && short >= 12.5) W = 76
      const withStands = piece(W + 3 + 2 * 22, L + 3, [...bed(W, L), ...nightstand(-(W + 3) / 2 - 12), ...nightstand((W + 3) / 2 + 12)])
      const r = place(withStands, byWall.filter(s => s.wall)) || place(piece(W + 3, L + 3, bed(W, L)), byWall)
      const opp = r ? sides.filter(s => s.key === OPP[r.sd.key]) : []
      const dw = short >= 10 ? 60 : 36
      place(piece(dw + 1, 20, dresser(dw)), [...opp, ...byWall.filter(s => !r || s !== r.sd)])
    } else if (kind === 'Living Room') {
      const sw = short >= 11 ? 84 : 64
      const r = place(piece(sw, 36, sofa(sw)), byWall.filter(s => s.wall && s.L >= sw / 12 + 1).concat(byWall))
      if (r) {
        const t = tryAt(r.sd, r.p, piece(48, 24, coffeeTable), GAP + 36 / 12 + 1.4)
        if (t) {
          const d0 = GAP + 36 / 12 - 0.6
          const rd = Math.min(60, (r.sd.D - d0) * 12 - 6), rw = Math.min(96, sw + 12, r.sd.L * 12 - 6)
          if (rd > 36) placed.push({room, sd: r.sd, p: r.p, d: d0, boxes: rug(rw, rd)})
          commit(t, piece(48, 24, coffeeTable))
        }
        const opp = sides.find(s => s.key === OPP[r.sd.key])
        const tvIt = piece(61, 19, tv, {tall: [[-30.5, 30.5]]})
        const at = opp.L - r.p
        const near = []
        for (let q = tvIt.w / 2; q <= opp.L - tvIt.w / 2; q += RES) near.push(q)
        near.sort((u, v) => Math.abs(u - at) - Math.abs(v - at))
        const tr = near.map(q => tryAt(opp, q, tvIt)).find(Boolean)
        if (tr) commit(tr, tvIt)
        else place(tvIt, sides.filter(s => s !== r.sd))
        place(piece(32, 32, armchair), sides.filter(s => s.key !== r.sd.key && s.key !== OPP[r.sd.key]), 'corner')
      }
    } else if (kind === 'Kitchen' && !/dining/i.test(name)) {
      let run = null
      for (const sd of byWall.filter(s => s.wall).sort((p, q) => (q.wins.length > 0) - (p.wins.length > 0))) {
        for (let L = Math.min(Math.floor(sd.L * 12 / 6) * 6, 168); L >= 60 && !run; L -= 6) {
          for (const at of [-1, 1]) {
            const it = piece(L, 25.5, null, {tall: [at < 0 ? [-L / 2, -L / 2 + 36] : [L / 2 - 36, L / 2]], fridgeAt: at})
            it.boxes = r => kitchenRun(L, at, r.sd.wins.map(([w0, w1]) => [(w0 - r.p) * 12, (w1 - r.p) * 12])).boxes
            for (const p of positions(sd.L, L / 12, 'corner')) {
              const r = tryAt(sd, p, it)
              if (r) { run = {...commit(r, it), it}; break }
            }
            if (run) break
          }
        }
        if (run) break
      }
      if (run) {
        const NEXT = {S: 'E', E: 'N', N: 'W', W: 'S'}, PREV = {S: 'W', W: 'N', N: 'E', E: 'S'}
        const half = run.it.w / 2, depth = GAP + 25.5 / 12
        const freeEnd = run.it.fridgeAt < 0 ? run.p + half : run.p - half
        const atEnd = freeEnd >= run.sd.L - 0.3, atStart = freeEnd <= 0.3
        const sd = atEnd ? sides.find(x => x.key === NEXT[run.sd.key]) : atStart ? sides.find(x => x.key === PREV[run.sd.key]) : null
        if (sd && sd.wall) {
          const mine = items.pop()
          for (let L = 96; L >= 36; L -= 12) {
            const ret = piece(L, 25.5, [[-L / 2, L / 2, 0, 21, 0, 4, DARK], [-L / 2, L / 2, 0, 24, 4, 34.5, WHITE], [-L / 2, L / 2, 0, 25.5, 34.5, 36, QUARTZ]])
            const p = atEnd ? depth + 0.02 + L / 24 : sd.L - depth - 0.02 - L / 24
            const r = tryAt(sd, p, ret)
            if (r && !overlap(r.rect, mine, -0.01)) { commit(r, ret); break }
          }
          items.unshift(mine)
        }
      }
      if (!hasDining && area(room) >= 120) placeFree(piece(48 + 40, 36 + 40, dining(48, 36, 4)))
    } else if (kind === 'Kitchen' || /dining/i.test(name)) {
      if (!tryTable(placeFree)) noTable.push(room)
    } else if (kind === 'Bathroom') {
      const fit = byWall.filter(s => s.wall && s.L >= 5)
      place(piece(60, 30, tub), fit.sort((p, q) => p.L - q.L), 'corner')
      place(piece(30, 28, toilet), byWall)
      place(piece(short >= 7 ? 48 : 30, 21.5, vanity(short >= 7 ? 48 : 30)), byWall)
    } else if (kind === 'Storage') {
      if (/laund|utility/i.test(name)) place(piece(56, 30, washerDryer), byWall, 'corner')
      else if (area(room) >= 40) {
        for (let i = 0; i < 3; i++) if (!place(piece(48, 18, shelving, {tall: [[-24, 24]]}), byWall.filter(s => s.wall), 'corner')) break
      } else {
        for (const sd of byWall) {
          let done = false
          for (let w = Math.floor((sd.L - 0.1) * 12); w >= 24 && !done; w -= 6) {
            done = !!place(piece(w, 12, closet(w), {ghost: true}), [sd])
          }
          if (done) break
        }
      }
    }
  })
  const mid = R => [(R.x0 + R.x1) / 2, (R.y0 + R.y1) / 2]
  noTable.forEach((room) => {
    const at = mid(ctx.find(c => c.room === room).R)
    ctx.filter(c => c.room.kind === 'Kitchen' && !/dining/i.test(c.room.name || ''))
      .sort((p, q) => Math.hypot(...mid(p.R).map((v, i) => v - at[i])) - Math.hypot(...mid(q.R).map((v, i) => v - at[i])))
      .some(c => tryTable(c.placeFree))
  })
  if (!tables) {
    const kitchens = ctx.filter(c => c.room.kind === 'Kitchen')
    ctx.filter(c => c.room.kind === 'Living Room').sort((p, q) => area(q.room) - area(p.room)).some((c) => {
      const at = mid(c.R)
      const kc = kitchens.map(x => mid(x.R)).sort((u, v) => Math.hypot(u[0] - at[0], u[1] - at[1]) - Math.hypot(v[0] - at[0], v[1] - at[1]))[0]
      return tryTable(c.placeFree, kc)
    })
  }
  const byRoom = ctx.map(({room, R}) => {
    const mine = placed.filter(p => p.room === room).length
    if (mine) stats.rooms++
    return {name: room.name || room.kind, kind: room.kind, pieces: mine, clear: [+(R.x1 - R.x0).toFixed(2), +(R.y1 - R.y0).toFixed(2)]}
  })
  if (!placed.length) return null
  const last = sched.tasks.slice().sort((p, q) => q.e - p.e || q.s - p.s)[0]
  const a = last.s + 0.2 * (last.e - last.s), b = last.s + 0.72 * (last.e - last.s)   // then the flag (flag.js)
  const n = placed.length
  const dur = Math.min((3 * (b - a)) / n, 0.3 * (b - a))
  const lift = (0.45 * k) / FT                                // 0.45 m, in model units
  const footprints = []                   // each piece's outline on the plan, for the check report and tests
  placed.forEach(({room, sd, p, d, boxes}, i) => {
    const t0 = a + (n > 1 ? (i * (b - a - dur)) / (n - 1) : 0)
    const cs = boxes.flatMap(([x0, x1, y0, y1]) => [[x0, y0], [x1, y1]].map(([x, y]) => toPlan(sd, p + x / 12, d + y / 12)))
    footprints.push({room: room.name || room.kind, x0: Math.min(...cs.map(c => c[0])), x1: Math.max(...cs.map(c => c[0])),
      y0: Math.min(...cs.map(c => c[1])), y1: Math.max(...cs.map(c => c[1]))})
    const a3 = [sd.a[0], 0, -sd.a[1]], n3 = [sd.n[0], 0, -sd.n[1]]
    boxes.forEach(([x0, x1, y0, y1, z0, z1, c]) => {
      const P = toPlan(sd, p + (x0 + x1) / 24, d + (y0 + y1) / 24)
      const piece = {t: [t0, t0 + dur, 0, NEVER], mv: [0, lift, 0], h: [0, 0, 0, 0], el: -5, col: col(c)}
      addBox(B, [P[0] * k, floorY + ((z0 + z1) / 24) * k, -P[1] * k], [a3, [0, 1, 0], n3],
        [((x1 - x0) / 24) * k, ((z1 - z0) / 24) * k, ((y1 - y0) / 24) * k], 0, 1, piece, 0)
    })
    events.push({t: t0, w: PACE_FURN})
  })
  stats.pieces = n
  return {geom: toGeometry(B), stats, byRoom, footprints, start: a, end: b, task: last}
}

return {PACE_FURN, buildFurniture}
})()
M['flag'] = (() => {
/* global THREE */

const DEG = Math.PI / 180
const POLE = {h: 30, rBase: 2.5 / 12, rTop: 1.75 / 12, footing: 1.5}  // ft: 30' above grade, 5" butt, 3-1/2" top
const FLAG = {L: 8, H: 5}                                             // 5' x 8', the usual flag for a 30' pole
const PACE = {footing: 0.8, pole: 1.8, raise: 4.5}                         // seconds of Play for each step
const MIN_CLEAR = 3                                                          // ft between the house and the flag
const ROPE_X = POLE.rBase + 0.07                                             // the halyard, on the flag's side
const LOW = 3, HIGH = POLE.h - 0.4 - FLAG.H                                 // the flag's bottom edge: hooked on, at the top
const GOLD = [1.0, 0.72, 0.16]
const lastTask = sched => sched.tasks.slice().sort((p, q) => q.e - p.e || q.s - p.s)[0]

const flagTimes = (sched) => {
  const last = lastTask(sched)
  if (!last) return null
  const at = f => last.s + f * (last.e - last.s)
  return {task: last, footing: [at(0.76), at(0.8)], pole: [at(0.81), at(0.87)], raise: [at(0.89), at(0.985)]}
}
const spread = (events, [a, b], sec) => {
  const n = Math.max(1, Math.ceil((b - a) / 0.02))
  for (let i = 0; i < n; i++) events.push({t: a + ((i + 0.5) * (b - a)) / n, w: sec / n})
}
const star = (g, x, y, r) => {
  g.beginPath()
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const q = i % 2 ? r * 0.382 : r
    g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a))
  }
  g.closePath()
  g.fill()
}
const flagTexture = () => {
  const W = 1536, H = 1024
  const c = document.createElement('canvas')
  c.width = W; c.height = H
  const g = c.getContext('2d')
  const head = Math.round(W * 0.03)
  const fw = W - head
  const row = i => Math.round((i * H) / 13)
  for (let i = 0; i < 13; i++) {
    g.fillStyle = i % 2 ? '#ffffff' : '#b22234'
    g.fillRect(head, row(i), fw, row(i + 1) - row(i))
  }
  const uw = fw * 0.4, uh = row(7)
  g.fillStyle = '#3c3b6e'
  g.fillRect(head, 0, uw, uh)
  g.fillStyle = '#ffffff'
  const r = uh * 0.0572                                   // star diameter 0.0616 of the hoist, union 0.5385
  for (let j = 0; j < 9; j++) {
    for (let i = 0; i < 11; i++) if ((i + j) % 2 === 0) star(g, head + (uw * (i + 1)) / 12, (uh * (j + 1)) / 10, r)
  }
  for (let i = 0; i < 9000; i++) {                        // the weave
    g.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,255,255'},${0.025 + Math.random() * 0.03})`
    g.fillRect(head + Math.random() * fw, Math.random() * H, 2, 2)
  }
  g.fillStyle = '#ece6d4'
  g.fillRect(0, 0, head, H)
  g.fillStyle = 'rgba(0,0,0,0.18)'
  g.fillRect(head - 3, 0, 3, H)
  ;[0.05, 0.95].forEach((y) => {
    g.fillStyle = '#b08a3e'
    g.beginPath(); g.arc(head / 2, y * H, head * 0.34, 0, 2 * Math.PI); g.fill()
    g.fillStyle = '#5c4a2a'
    g.beginPath(); g.arc(head / 2, y * H, head * 0.17, 0, 2 * Math.PI); g.fill()
  })
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}
const WAVE = `
uniform float uTime8;
uniform float uPhase8;
uniform float uWind8;
uniform float uDroop8;
const float L8 = ${FLAG.L.toFixed(1)};
const float H8 = ${FLAG.H.toFixed(1)};
float theta8(float sg, float v) {
  float k = 6.2831853 / (0.7 * L8);
  float x = sg * L8;
  float w = 2.0 * v - 1.0;
  float edge = 1.0 + 0.3 * w * w;                        // the hems flap a little more than the middle
  float wd = uWind8;
  float a1 = (0.05 + 0.45 * sg) * (0.6 + 0.7 * sin(3.1415927 * wd)) * edge;   // lazy in a calm, taut in a gale
  float a2 = (0.02 + 0.17 * sg) * (0.4 + 0.6 * wd) * edge;
  float a3 = 0.34 * sg * sg * sg * sg * wd;
  return a1 * sin(k * x - uPhase8 + 0.8 * v)
       + a2 * sin(1.9 * k * x - 1.7 * uPhase8 - 1.2 * v + 2.1)
       + a3 * sin(3.3 * k * x - 2.9 * uPhase8 + 2.3 * v + 0.6)
       + 0.03 * sin(0.9 * uTime8 + 1.7 * v) * sg;           // the whole flag swings a little
}
float psi8(float sg) {
  float c = 1.0 - uWind8;
  return uDroop8 * (0.05 + 1.25 * c * sqrt(c)) * pow(sg, 0.7);
}
vec3 cloth8(float s, float v) {
  float ds = s / 20.0;
  vec3 q = vec3(0.0);
  for (int i = 0; i < 20; i++) {
    float sg = (float(i) + 0.5) * ds;
    float th = theta8(sg, v), ps = psi8(sg);
    q += vec3(cos(ps) * cos(th), -sin(ps), cos(ps) * sin(th)) * ds * L8;
  }
  return vec3(q.x, v * H8 + q.y, q.z);
}
vec3 wave8(vec3 p, out vec3 n) {
  float s = clamp(p.x / L8, 0.0, 1.0), v = clamp(p.y / H8, 0.0, 1.0);
  vec3 P = cloth8(s, v);
  float th = theta8(s, v), ps = psi8(s);
  vec3 ts = L8 * vec3(cos(ps) * cos(th), -sin(ps), cos(ps) * sin(th));
  float e = v < 0.97 ? 0.025 : -0.025;
  vec3 ty = (cloth8(s, v + e) - P) * sign(e);
  n = normalize(cross(ts, ty));
  return P;
}
`

const waving = (m, uTime, normals) => {
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uTime)
    let v = WAVE + shader.vertexShader
    if (normals) {
      v = v.replace('#include <beginnormal_vertex>', 'vec3 n8; vec3 p8 = wave8(position, n8); vec3 objectNormal = n8;')
      v = v.replace('#include <begin_vertex>', 'vec3 transformed = p8;')
    } else v = v.replace('#include <begin_vertex>', 'vec3 n8w; vec3 transformed = wave8(position, n8w);')
    shader.vertexShader = v
  }
  m.customProgramCacheKey = () => `aec492-flag-${normals ? 's' : 'd'}`
  return m
}
const metal = (color, rough = 0.32, mt = 0.75) => new THREE.MeshStandardMaterial({color, roughness: rough, metalness: mt, envMapIntensity: 0.9})

const rope = (a, b, r, mat) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b)
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), 6), mat)
  m.position.copy(A).add(B).multiplyScalar(0.5)
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize())
  return m
}

const buildFlag = ({sched, events}) => {
  const times = flagTimes(sched)
  if (!times) return null
  spread(events, times.footing, PACE.footing)
  spread(events, times.pole, PACE.pole)
  spread(events, times.raise, PACE.raise)

  const group = new THREE.Group()
  group.name = 'built-flag'
  const shadowy = (m) => { m.castShadow = true; m.receiveShadow = true; return m }
  const concrete = new THREE.MeshStandardMaterial({color: '#bdb9b0', roughness: 0.95, metalness: 0})
  const footing = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(POLE.footing, POLE.footing * 1.03, 0.17, 40), concrete))
  footing.position.y = 0.085
  const footingHolder = new THREE.Group()
  footingHolder.add(footing)
  group.add(footingHolder)
  const pole = new THREE.Group()
  const alu = metal('#d6d9dc')
  const gold = metal('#d9a93a', 0.22, 1)
  const white = new THREE.MeshStandardMaterial({color: '#f4f2ec', roughness: 0.8})
  const shaft = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(POLE.rTop, POLE.rBase, POLE.h, 28), alu))
  shaft.position.y = POLE.h / 2
  const collar = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(POLE.rBase + 0.05, POLE.rBase + 0.2, 0.35, 28), alu))
  collar.position.y = 0.17 + 0.175
  const truck = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.32, 24), alu))
  truck.position.y = POLE.h + 0.16
  const ball = shadowy(new THREE.Mesh(new THREE.SphereGeometry(0.27, 28, 18), gold))
  ball.position.y = POLE.h + 0.32 + 0.25
  const cleatY = 4.5
  const cleat = shadowy(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.85, 0.13), alu))
  cleat.position.set(POLE.rBase + 0.02, cleatY, 0)
  const top = [POLE.rTop + 0.07, POLE.h + 0.1, 0], low = [ROPE_X, cleatY + 0.3, 0]
  pole.add(shaft, collar, truck, ball, cleat,
    shadowy(rope(top, low, 0.026, white)),
    shadowy(rope([POLE.rTop + 0.05, POLE.h + 0.1, 0.09], [ROPE_X - 0.02, cleatY + 0.3, 0.08], 0.026, white)))
  group.add(pole)
  const uTime = {uTime8: {value: 0}, uPhase8: {value: 0}, uWind8: {value: 0.6}, uDroop8: {value: 1}}
  const geo = new THREE.PlaneGeometry(FLAG.L, FLAG.H, 96, 48)
  geo.translate(FLAG.L / 2, FLAG.H / 2, 0)
  const cloth = waving(new THREE.MeshStandardMaterial({map: flagTexture(), side: THREE.DoubleSide, roughness: 0.82, metalness: 0, envMapIntensity: 0.5}), uTime, true)
  const flag = new THREE.Mesh(geo, cloth)
  flag.customDepthMaterial = waving(new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide}), uTime, false)
  flag.castShadow = true
  flag.receiveShadow = true
  flag.frustumCulled = false
  flag.position.x = ROPE_X + 0.03
  flag.name = 'flag'
  group.add(flag)

  const glowing = [concrete, alu, gold]
  const glow = (mats, k) => mats.forEach(m => m.emissive.setRGB(GOLD[0] * k, GOLD[1] * k, GOLD[2] * k))
  const ease = p => p * p * (3 - 2 * p)
  const part = (d, [a, b]) => Math.min(1, Math.max(0, (d - a) / Math.max(b - a, 1e-4)))
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
  const breeze = (t) => {
    const swell = 0.55 + 0.3 * Math.sin((2 * Math.PI * t) / 23) + 0.2 * Math.sin((2 * Math.PI * t) / 37 + 2.0)
    const gust = 0.12 * Math.sin(0.57 * t + 1.1) + 0.07 * Math.sin(1.33 * t + 0.3) + 0.1 * Math.sin(0.21 * t)
    return Math.min(1, Math.max(0.05, 0.08 + smooth(0.22, 0.5, swell) * (0.62 + gust)))
  }
  let last = null, phase = 0, wind = null
  const TURN = 2 * Math.PI * 100                         // the phase wraps round at a whole number of turns
  const out = {
    group, times, flag, pole, footing: footingHolder, uTime, place: null, where: null, wind: null, windOverride: null,
    update(day, sec, hl) {
      const dt = last === null ? 0 : Math.min(0.1, Math.max(0, sec - last))
      last = sec
      const want = out.windOverride ?? breeze(sec)          // windOverride: for tests
      wind = wind === null ? want : wind + (want - wind) * (1 - Math.exp(-dt / 1.5))
      phase = (phase + 2 * Math.PI * (0.3 + 1.5 * wind) * dt) % TURN
      uTime.uTime8.value = sec % ((2 * Math.PI * 140) / 0.9)   // wraps where the swing is back at its start
      uTime.uPhase8.value = phase
      uTime.uWind8.value = wind
      const pf = part(day, times.footing), pp = part(day, times.pole), pr = part(day, times.raise)
      footingHolder.visible = day >= times.footing[0]
      footingHolder.scale.y = Math.max(0.02, ease(pf))
      pole.visible = day >= times.pole[0]
      pole.position.y = 9 * (1 - pp) ** 3                   // lowered into its sleeve, easing out
      flag.visible = day >= times.raise[0]
      flag.position.y = LOW + (HIGH - LOW) * ease(pr)       // hoisted from the bottom to the top
      uTime.uDroop8.value = Math.min(1, Math.max(0, (flag.position.y - 0.8) / 5))   // never down onto the ground
      out.wind = wind
      const moving = (day >= times.footing[0] && day < times.footing[1]) || (day >= times.pole[0] && day < times.pole[1])
      glow(glowing, moving ? 0.35 * hl : 0)
    },
  }
  return out
}
const placeFlag = (kit, toPx) => {
  const fl = kit.flag
  if (!fl) return
  const {frame: f, placement: pl} = kit
  const k = pl.pxPerFt
  const toFt = kit.cfg.modelUnits === 'ft' ? 1 : 1 / 0.3048
  const box = new THREE.Box3()
  kit.meshes.forEach((m) => {
    if (!m.geometry.boundingBox) m.geometry.computeBoundingBox()
    box.union(m.geometry.boundingBox)
  })
  const pts = [[box.min.x, box.min.z], [box.max.x, box.min.z], [box.max.x, box.max.z], [box.min.x, box.max.z]]
    .map(([x, z]) => toPx(x * toFt, -z * toFt))
  const house = {x0: Math.min(...pts.map(p => p[0])), x1: Math.max(...pts.map(p => p[0])), y0: Math.min(...pts.map(p => p[1])), y1: Math.max(...pts.map(p => p[1]))}
  const printed = kit.cfg.target.printedWidthIn || (kit.targetJson && kit.targetJson.aec492 && kit.targetJson.aec492.printed_width_in)
  const m = printed ? (0.35 * f.W) / printed : 0.03 * Math.min(f.W, f.H)
  const gap = (a, b) => {
    const dx = Math.max(0, a.x0 - b.x1, b.x0 - a.x1), dy = Math.max(0, a.y0 - b.y1, b.y0 - a.y1)
    return Math.hypot(dx, dy)
  }
  const tries = [['top-right', 1, 0, 0], ['top-left', 0, 0, 0], ['top-right', 1, 0, 1], ['top-left', 0, 0, 1],
    ['bottom-right', 1, 1, 0], ['bottom-left', 0, 1, 0], ['bottom-right', 1, 1, 1], ['bottom-left', 0, 1, 1]]
  const swing = 1.5                                     // ft each side of the flag's plane, waving
  const scored = tries.map(([name, right, bottom, outward]) => {
    const x = right ? f.W - m : m, y = bottom ? f.H - m : m
    const inward = right ? -1 : 1
    const dir = outward ? -inward : inward
    const xe = x + dir * (FLAG.L + 0.6) * k
    const reach = {x0: Math.min(x - POLE.footing * k, xe), x1: Math.max(x + POLE.footing * k, xe), y0: y - Math.max(swing, POLE.footing) * k, y1: y + Math.max(swing, POLE.footing) * k}
    return {name, x, y, dir, outward: !!outward, clear: gap(reach, house) / k}
  })
  const pick = scored.find(s => s.clear >= MIN_CLEAR) || scored.slice().sort((a, b) => b.clear - a.clear)[0]
  fl.where = pick

  const ch = f.crop.height
  const g = fl.group
  g.position.set((pick.x - f.W / 2) / ch, (f.H / 2 - pick.y) / ch, 0)
  g.rotation.set(0, 0, 0)
  g.rotateX(90 * DEG)                                   // Y up out of the paper, as the model stands
  g.rotateY(pick.dir < 0 ? 180 * DEG : 0)               // the flag flies along +x of its own frame
  g.scale.setScalar(k / ch)
  g.updateMatrixWorld(true)
}

return {POLE, FLAG, flagTimes, buildFlag, placeFlag}
})()
M['pose-filter'] = (() => {

const DEG = Math.PI / 180
const lerp = (a, b, t) => a + (b - a) * t
const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0)
const len = a => Math.sqrt(dot(a, a))

const FAR = {rot: 0.3 * DEG, lat: 0.1 * DEG, depth: 0.005}    // camera a few sheet heights away
const NEAR = {rot: 1.1 * DEG, lat: 0.22 * DEG, depth: 0.018}  // camera about half a sheet height away
const GAIN_MIN = 0.012       // per 30 Hz frame, inside the dead band
const GAIN_MAX = 0.8         // per 30 Hz frame, well outside it
const OUTLIER = 14           // dead bands away from the held pose: suspicious for one frame

const gain = (error, band, dt) => {
  const g = lerp(GAIN_MIN, GAIN_MAX, smoothstep(1, 4.5, error / band))
  return 1 - (1 - g) ** (dt * 30)
}

class PoseFilter {
  constructor() { this.reset() }

  reset() {
    this.pose = null
    this.suspect = false
  }
  update(raw, camera, dt) {
    if (!this.pose) {
      this.pose = {p: [...raw.p], q: [...raw.q], s: raw.s}
      return this.pose
    }
    const {pose} = this
    const toSheet = sub(raw.p, camera)
    const dist = Math.max(len(toSheet), 1e-6)
    const ray = toSheet.map(v => v / dist)
    const close = 1 - smoothstep(0.6, 1.8, dist / raw.s)      // distance in sheet heights
    const band = {rot: lerp(FAR.rot, NEAR.rot, close), lat: lerp(FAR.lat, NEAR.lat, close),
      depth: lerp(FAR.depth, NEAR.depth, close)}

    const e = sub(raw.p, pose.p)
    const along = dot(e, ray)
    const lateral = sub(e, ray.map(v => v * along))
    const latError = len(lateral) / dist
    const depthError = Math.abs(along) / dist
    const q = dot(pose.q, raw.q) < 0 ? raw.q.map(v => -v) : raw.q   // same quaternion hemisphere
    const rotError = 2 * Math.acos(Math.min(1, Math.abs(dot(pose.q, q))))

    if (Math.max(rotError / band.rot, latError / band.lat, depthError / band.depth) > OUTLIER && !this.suspect) {
      this.suspect = true
      return pose
    }
    this.suspect = false

    const gLat = gain(latError, band.lat, dt)
    const gDepth = gain(depthError, band.depth, dt)
    pose.p = pose.p.map((v, i) => v + ray[i] * along * gDepth + lateral[i] * gLat)
    const gRot = gain(rotError, band.rot, dt)
    const blended = pose.q.map((v, i) => lerp(v, q[i], gRot))
    const norm = len(blended)
    pose.q = blended.map(v => v / norm)
    pose.s = lerp(pose.s, raw.s, gDepth)
    return pose
  }
}



return {PoseFilter}
})()
M['scene'] = (() => {
/* global THREE */

const {PoseFilter} = M['pose-filter']
const {FT} = M['util']

const DEG = Math.PI / 180
const SUN = {dir: [-1.1, -0.65, 1.6], color: 0xfff1e0, intensity: 1.6}   // sheet space: left-front, about 50 deg up
const frameOf = (tj, size) => {
  if (!tj) {
    const [W, H] = size || [1600, 1200]
    return {W, H, turned: false, crop: {left: 0, top: 0, width: W, height: H}, tw: W, th: H, guessed: !size}
  }
  const p = tj.properties || {}
  const k = tj.aec492 || {}
  const tw = Number(p.originalWidth) || Number(p.width)
  const th = Number(p.originalHeight) || Number(p.height)
  const turned = k.turned ? k.turned === 'cw' : !!p.isRotated
  const crop = {left: Number(p.left) || 0, top: Number(p.top) || 0, width: Number(p.width) || tw, height: Number(p.height) || th}
  return {W: turned ? th : tw, H: turned ? tw : th, turned, crop, tw, th}
}
const drawingToTarget = (f, x, y) => {
  const [xt, yt] = f.turned ? [f.H - y, x] : [x, y]
  const c = f.crop
  return [(xt - c.left - c.width / 2) / c.height, (c.top + c.height / 2 - yt) / c.height]
}
const targetToDrawing = (f, X, Y) => {
  const c = f.crop
  const xt = X * c.height + c.left + c.width / 2
  const yt = c.top + c.height / 2 - Y * c.height
  return f.turned ? [yt, f.H - xt] : [xt, yt]
}
const buildStage = (kit) => {
  const f = kit.frame
  const ch = f.crop.height
  const frameGroup = new THREE.Group()     // fixes an engine frame that is not the crop's (AR)
  const sheet = new THREE.Group()          // the drawing as printed
  const [cx, cy] = drawingToTarget(f, f.W / 2, f.H / 2)
  sheet.position.set(cx, cy, 0)
  sheet.rotation.z = f.turned ? -90 * DEG : 0
  frameGroup.add(sheet)
  const w = f.W / ch, h = f.H / ch         // drawing size in target units
  let paper = null
  if (kit.mode === '3d') {
    const mat = new THREE.MeshBasicMaterial({color: 0xfafaf7, toneMapped: false})
    paper = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
    paper.receiveShadow = false
    sheet.add(paper)
    const edge = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.004 + 0.01, h * 1.004 + 0.01),
      new THREE.MeshBasicMaterial({color: 0x000000, transparent: true, opacity: 0.08, toneMapped: false}))
    edge.position.z = -0.002
    sheet.add(edge)
  }
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.6, h * 1.6), new THREE.ShadowMaterial({opacity: 0.42, depthWrite: false}))
  catcher.position.z = 0.0006
  catcher.receiveShadow = true
  sheet.add(catcher)

  const D = Math.max(w, h)
  const sun = new THREE.DirectionalLight(SUN.color, SUN.intensity)
  sun.position.set(...SUN.dir.map(v => v * D))
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.bias = -0.0003
  sheet.add(sun, sun.target)

  const anchor = new THREE.Group()
  sheet.add(anchor)
  const root = new THREE.Group()           // the model, lifted so its lowest point is on the paper
  anchor.add(root)
  return {frameGroup, sheet, paper, catcher, sun, anchor, root, size: [w, h], D}
}
const placeAnchor = (kit) => {
  const {frame: f, placement: pl, stage} = kit
  const ch = f.crop.height
  const ftPerUnit = kit.cfg.modelUnits === 'ft' ? 1 : 1 / FT   // plan feet per model unit (metres)
  const [ox, oy] = pl.originPx
  stage.anchor.position.set((ox - f.W / 2) / ch, (f.H / 2 - oy) / ch, (pl.liftFt || 0) * pl.pxPerFt / ch)
  stage.anchor.rotation.set(0, 0, 0)
  stage.anchor.rotateZ((pl.rotationDeg || 0) * DEG)
  stage.anchor.rotateX(90 * DEG)                              // Y-up model stands out of the paper
  stage.anchor.scale.setScalar(pl.pxPerFt * ftPerUnit / ch)
  stage.anchor.updateMatrixWorld(true)
}
const fitSun = (stage, v = new THREE.Vector3()) => {
  const s = stage.sheet.getWorldScale(v).x
  if (!s || Math.abs(s - (stage.sunScale || 0)) < s * 1e-4) return
  stage.sunScale = s
  const cam = stage.sun.shadow.camera
  const r = 0.62 * stage.D * s
  cam.left = cam.bottom = -r
  cam.right = cam.top = r
  cam.near = 0.05 * stage.D * s
  cam.far = 4 * stage.D * s
  cam.updateProjectionMatrix()
  stage.sun.shadow.normalBias = 0.0012 * s
}
class Orbit {
  constructor(camera, canvas, opts = {}) {
    this.camera = camera
    this.canvas = canvas
    this.yaw = opts.yaw ?? 0.55
    this.pitch = opts.pitch ?? 0.62
    this.dist = opts.dist ?? 1.6
    this.target = new THREE.Vector3(...(opts.target || [0, 0, 0]))
    this.enabled = true
    this.pointers = new Map()
    this.moved = 0
    const on = (t, fn, o) => canvas.addEventListener(t, fn, o)
    on('contextmenu', e => e.preventDefault())
    on('pointerdown', (e) => {
      if (!this.enabled) return
      canvas.setPointerCapture(e.pointerId)
      this.pointers.set(e.pointerId, {x: e.clientX, y: e.clientY, pan: e.button === 2 || e.shiftKey})
      this.moved = 0
    })
    on('pointermove', (e) => {
      const p = this.pointers.get(e.pointerId)
      if (!p) return
      const dx = e.clientX - p.x, dy = e.clientY - p.y
      this.moved += Math.abs(dx) + Math.abs(dy)
      if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()]
        const before = Math.hypot(a.x - b.x, a.y - b.y)
        p.x = e.clientX; p.y = e.clientY
        const after = Math.hypot(a.x - b.x, a.y - b.y)
        if (before > 0 && after > 0) this.dist = Math.min(8, Math.max(0.08, this.dist * before / after))
        this.pan(dx / 2, dy / 2)
      } else {
        p.x = e.clientX; p.y = e.clientY
        if (p.pan) this.pan(dx, dy)
        else {
          this.yaw -= dx * 0.006
          this.pitch = Math.min(1.53, Math.max(0.04, this.pitch + dy * 0.006))
        }
      }
      this.update()
    })
    const up = (e) => { this.pointers.delete(e.pointerId) }
    on('pointerup', up)
    on('pointercancel', up)
    on('wheel', (e) => {
      if (!this.enabled) return
      e.preventDefault()
      this.dist = Math.min(8, Math.max(0.08, this.dist * (1 + Math.sign(e.deltaY) * 0.1)))
      this.update()
    }, {passive: false})
    window.addEventListener('resize', () => this.update())
    this.update()
  }

  pan(dx, dy) {
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw))
    const fwd = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw))
    this.target.addScaledVector(right, -dx * 0.0012 * this.dist).addScaledVector(fwd, -dy * 0.0012 * this.dist)
  }

  set(o) {
    if (o.yaw !== undefined) this.yaw = o.yaw
    if (o.pitch !== undefined) this.pitch = o.pitch
    if (o.dist !== undefined) this.dist = o.dist
    if (o.target) this.target.set(...o.target)
    this.update()
  }

  update() {
    const c = this.camera
    const aspect = innerWidth / Math.max(innerHeight, 1)
    const d = this.dist * Math.max(1, 0.9 / aspect)          // narrow (phone) screens step back
    c.position.set(this.target.x + Math.sin(this.yaw) * Math.cos(this.pitch) * d,
      this.target.y + Math.sin(this.pitch) * d,
      this.target.z + Math.cos(this.yaw) * Math.cos(this.pitch) * d)
    c.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(c.position, this.target, c.up))
  }
}
const LOST_HOLD_MS = 600

class Tracker {
  constructor(kit, targetEl) {
    this.kit = kit
    this.el = targetEl
    this.filter = new PoseFilter()
    this.camera = new THREE.Vector3()
    this.raw = null
    this.lostAt = 0
    this.last = 0
    this.framed = false
    targetEl.object3D.visible = false
    const scene = targetEl.sceneEl
    const name = kit.targetName
    const found = ({detail}) => {
      if (detail.name !== name) return
      if (!this.framed) this.fixFrame(detail)
      const {position: p, rotation: q} = detail
      this.raw = {p: [p.x, p.y, p.z], q: [q.x, q.y, q.z, q.w], s: detail.scale}
      if (this.lostAt || !targetEl.object3D.visible) kit.onTracking(true)
      this.lostAt = 0
    }
    scene.addEventListener('xrimagefound', found)
    scene.addEventListener('xrimageupdated', found)
    scene.addEventListener('xrimagelost', ({detail}) => {
      if (detail.name === name) this.lostAt = performance.now()
    })
  }
  fixFrame(detail) {
    this.framed = true
    const f = this.kit.frame
    const g = this.kit.stage.frameGroup
    const want = f.crop.width / f.crop.height
    const sw = detail.scaledWidth || want, sh = detail.scaledHeight || 1
    const got = sw / sh
    g.rotation.set(0, 0, 0)
    g.scale.setScalar(sh)
    if (Math.abs(got - want) > 0.08 && Math.abs(got - 1 / want) < 0.08) {
      console.warn(`[AEC492Kit] target frame is ${got.toFixed(3)} wide per unit high, the crop is ${want.toFixed(3)}: turning the frame a quarter turn`)
      g.rotation.z = 90 * DEG
      g.scale.setScalar(sw)
      this.kit.frameNote = 'The tracker reports the target turned a quarter turn; the kit turned the model to match.'
    }
  }

  tick(time) {
    const {object3D, sceneEl} = this.el
    if (this.lostAt && performance.now() - this.lostAt > LOST_HOLD_MS) {
      object3D.visible = false
      this.filter.reset()
      this.lostAt = 0
      this.kit.onTracking(false)
      return
    }
    if (!this.raw) return
    sceneEl.camera.getWorldPosition(this.camera)
    const dt = Math.min(Math.max(time - this.last, 1), 200) / 1000
    this.last = time
    const {p, q, s} = this.filter.update(this.raw, this.camera.toArray(), dt)
    this.raw = null
    object3D.position.set(p[0], p[1], p[2])
    object3D.quaternion.set(q[0], q[1], q[2], q[3])
    object3D.scale.setScalar(s)
    object3D.visible = true
  }
}
const pick = (kit, clientX, clientY) => {
  const sceneEl = kit.sceneEl
  const rect = sceneEl.canvas.getBoundingClientRect()
  const ndc = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1)
  const ray = kit.raycaster || (kit.raycaster = new THREE.Raycaster())
  ray.setFromCamera(ndc, sceneEl.camera)
  const hits = ray.intersectObjects(kit.meshes, false)
  const day = kit.dayU.value
  for (const h of hits) {
    const a = h.object.geometry.getAttribute('aEl')
    const i = Math.round(a.getX(h.face.a))
    const el = kit.model.elements[i]
    if (!el) continue
    if (el.task && day < el.s) continue
    if (kit.hideU.value > 0.5 && (el.role === 'roof' || el.role === 'ceiling')) continue
    const at = h.object.geometry.getAttribute('aT')        // a framing piece: only while it stands
    if (at && (day < at.getX(h.face.a) || day >= at.getW(h.face.a))) continue
    return el
  }
  return null
}

return {frameOf, drawingToTarget, targetToDrawing, buildStage, placeAnchor, fitSun, Orbit, Tracker, pick}
})()
M['index'] = (() => {

{const e = document.createElement('style'); e.textContent = "/* AEC 492 AR Kit: screen overlay. Everything is prefixed k4- so it never clashes with a student page. */\nhtml.k4-page, html.k4-page body { margin: 0; height: 100%; overflow: hidden; background: #dcdcd6; }\nhtml.k4-page a-scene { position: fixed; inset: 0; }\n\n.k4 {\n  --gold: #ffd046; --ink: #14171a; --panel: rgba(18, 20, 23, 0.84); --line: rgba(255, 255, 255, 0.12);\n  --dim: rgba(255, 255, 255, 0.62); --ok: #57c27a; --warn: #f0b429; --bad: #ef5b4c;\n  position: fixed; inset: 0; z-index: 20; pointer-events: none;\n  font: 14px/1.35 'K4 Archivo', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;\n  color: #fff; -webkit-font-smoothing: antialiased;\n}\n.k4 *, .k4-check *, .k4-align * { box-sizing: border-box; }\n.k4 button, .k4 input, .k4 a, .k4-card, .k4-sheet, .k4-modal, .k4-error, .k4-tools { pointer-events: auto; }\n.k4 .hidden, .k4-check.hidden { display: none !important; }\n\n/* title and status */\n.k4-top {\n  position: absolute; left: max(12px, env(safe-area-inset-left)); top: max(12px, env(safe-area-inset-top));\n  right: 140px; display: flex; flex-direction: column; align-items: flex-start; gap: 6px;\n}\n.k4-title { background: var(--panel); border-radius: 12px; padding: 8px 12px; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }\n.k4-title h1 { margin: 0; font-size: 16px; font-weight: 700; letter-spacing: 0.01em; }\n.k4-title p { margin: 2px 0 0; font-size: 12px; color: var(--dim); }\n.k4-status {\n  font-size: 12px; padding: 4px 10px; border-radius: 99px; background: var(--panel); color: var(--dim);\n  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);\n}\n.k4-status::before { content: ''; display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: #9aa0a6; margin-right: 6px; vertical-align: 1px; }\n.k4-status.ok::before { background: var(--ok); }\n.k4-status.warn::before { background: var(--warn); }\n.k4-status.bad::before { background: var(--bad); }\n\n/* buttons */\n.k4-tools { position: absolute; right: max(12px, env(safe-area-inset-right)); top: max(12px, env(safe-area-inset-top)); display: flex; gap: 8px; }\n.k4-btn {\n  appearance: none; border: 1px solid var(--line); background: var(--panel); color: #fff; border-radius: 10px;\n  font: inherit; font-size: 13px; padding: 8px 12px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;\n  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);\n}\n.k4-btn:hover { border-color: rgba(255, 255, 255, 0.3); }\n.k4-btn:focus-visible, .k4-link:focus-visible, .k4 input:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }\n.k4-btn svg { width: 18px; height: 18px; fill: currentColor; }\n.k4-btn.on { background: var(--gold); color: var(--ink); border-color: var(--gold); }\n.k4-link { appearance: none; background: none; border: 0; color: inherit; font: inherit; cursor: pointer; padding: 0; text-decoration: underline; text-underline-offset: 2px; }\n\n/* the bottom sheet: date, cost, timeline, activities */\n.k4-sheet {\n  position: absolute; left: 50%; transform: translateX(-50%); bottom: max(26px, calc(env(safe-area-inset-bottom) + 18px));\n  width: min(680px, calc(100vw - 24px)); background: var(--panel); border-radius: 16px; padding: 12px 14px 10px;\n  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);\n}\n.k4-row { display: flex; align-items: center; gap: 12px; }\n.k4-now { justify-content: space-between; align-items: flex-start; }\n.k4-date b { display: block; font-size: 17px; font-weight: 700; }\n.k4-date span { font-size: 12px; color: var(--dim); }\n.k4-cost { text-align: right; min-width: 170px; }\n.k4-cost b { font-size: 17px; color: var(--gold); font-variant-numeric: tabular-nums; }\n.k4-cost span { font-size: 12px; color: var(--dim); }\n.k4-bar { height: 4px; background: rgba(255, 255, 255, 0.14); border-radius: 2px; margin-top: 5px; overflow: hidden; }\n.k4-bar i { display: block; height: 100%; width: 0; background: var(--gold); }\n.k4-time { margin-top: 10px; }\n.k4-play { width: 42px; height: 42px; padding: 0; justify-content: center; border-radius: 50%; background: var(--gold); color: var(--ink); border: 0; flex: none; }\n.k4-play svg { width: 20px; height: 20px; }\n.k4-speed { min-width: 40px; height: 30px; padding: 0 8px; justify-content: center; font-weight: 700; font-size: 13px; flex: none; }\n.k4-slider { flex: 1; position: relative; padding-bottom: 14px; }\n.k4-slider input { width: 100%; margin: 0; accent-color: var(--gold); height: 22px; cursor: pointer; }\n.k4-ticks { position: absolute; left: 8px; right: 8px; bottom: 0; height: 12px; }\n.k4-ticks span { position: absolute; transform: translateX(-50%); font-size: 10px; color: var(--dim); text-transform: uppercase; letter-spacing: 0.04em; }\n.k4-active { margin-top: 6px; max-height: 92px; overflow-y: auto; border-top: 1px solid var(--line); padding-top: 6px; }\n.k4-task { display: flex; align-items: baseline; gap: 8px; font-size: 13px; padding: 2px 0; }\n.k4-task i { flex: none; width: 8px; height: 8px; border-radius: 2px; background: var(--gold); transform: translateY(-1px); }\n.k4-task.crit i { background: var(--bad); }\n.k4-task.none { color: var(--dim); }\n.k4-tname { font-weight: 600; }\n.k4-tmeta { color: var(--dim); font-size: 12px; margin-left: auto; text-align: right; white-space: nowrap; }\n\n/* tap card */\n.k4-card {\n  position: absolute; right: max(12px, env(safe-area-inset-right)); top: 70px; width: min(330px, calc(100vw - 24px));\n  background: rgba(255, 255, 255, 0.96); color: var(--ink); border-radius: 14px; padding: 12px 14px;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25); border-top: 4px solid #ff6a00;\n}\n.k4-card h3 { margin: 0 26px 2px 0; font-size: 16px; }\n.k4-card .k4-sub { font-size: 12px; color: #4b5157; margin-bottom: 8px; }\n.k4-card .k4-sub span { color: #7a8087; }\n.k4-card dl { margin: 0; display: grid; grid-template-columns: auto 1fr; gap: 4px 10px; font-size: 13px; }\n.k4-card dt { color: #6b7177; }\n.k4-card dd { margin: 0; }\n.k4-card .k4-dim { color: #8a9096; }\n.k4-crit { font-style: normal; font-size: 11px; color: #fff; background: var(--bad); border-radius: 4px; padding: 0 4px; margin-left: 4px; }\n.k4-x { position: absolute; right: 8px; top: 8px; width: 28px; height: 28px; border: 0; background: transparent; cursor: pointer; color: inherit; padding: 4px; border-radius: 6px; }\n.k4-x svg { width: 20px; height: 20px; fill: currentColor; }\n.k4-x:hover { background: rgba(0, 0, 0, 0.08); }\n\n/* footer, credits, error */\n.k4-foot { position: absolute; left: 0; right: 0; bottom: max(4px, env(safe-area-inset-bottom)); text-align: center; font-size: 11px; color: rgba(20, 23, 26, 0.7); }\n.k4-ar .k4-foot { color: rgba(255, 255, 255, 0.75); text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6); }\n.k4-modal { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.45); display: flex; align-items: center; justify-content: center; padding: 16px; }\n.k4-modal-box { position: relative; background: #fff; color: var(--ink); border-radius: 14px; padding: 18px 20px; max-width: 520px; font-size: 13px; }\n.k4-modal-box h2 { margin: 0 0 8px; font-size: 18px; }\n.k4-modal-box h3 { margin: 14px 0 4px; font-size: 14px; }\n.k4-modal-box ul { margin: 0; padding-left: 18px; }\n.k4-small { font-size: 12px; color: #6b7177; }\n.k4-error {\n  position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(520px, calc(100vw - 24px));\n  background: #fff; color: var(--ink); border-radius: 14px; padding: 16px 18px; border-top: 5px solid var(--bad);\n  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);\n}\n.k4-error h2 { margin: 0 0 6px; font-size: 17px; }\n.k4-error p { margin: 6px 0; word-break: break-word; }\n\n/* ?check=1 and ?align=1 panels */\n.k4-check, .k4-align {\n  position: fixed; z-index: 30; left: 12px; top: 92px; bottom: 210px; width: min(520px, calc(100vw - 24px)); overflow-y: auto;\n  background: rgba(255, 255, 255, 0.97); color: #14171a; border-radius: 14px; padding: 14px 16px;\n  font: 13px/1.4 'K4 Archivo', system-ui, sans-serif; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);\n}\n.k4-check h2, .k4-align h2 { margin: 0 0 4px; font-size: 17px; }\n.k4-check h3 { margin: 12px 0 4px; font-size: 14px; }\n.k4-check ul { margin: 0; padding: 0; list-style: none; }\n.k4-check li { padding: 3px 0 3px 18px; position: relative; }\n.k4-check li::before { content: ''; position: absolute; left: 2px; top: 8px; width: 9px; height: 9px; border-radius: 50%; background: #f0b429; }\n.k4-check li.ok::before { background: #57c27a; }\n.k4-check li.bad::before { background: #ef5b4c; }\n.k4-check li.info::before { background: #9aa0a6; }\n.k4-check code, .k4-align code { font-size: 12px; background: #f0f1f2; padding: 0 4px; border-radius: 4px; }\n.k4-check .k4-dim { color: #8a9096; }\n.k4-check .k4-x { color: #14171a; }\n.k4-align { bottom: auto; }\n\n/* the sheet's head: Schedule and Cost estimate tabs, and the chevron that folds them away */\n.k4-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }\n.k4-seg { display: inline-flex; background: rgba(255, 255, 255, 0.08); border-radius: 9px; padding: 3px; }\n.k4-seg button { appearance: none; border: 0; background: transparent; color: var(--dim); font: inherit; font-size: 12.5px; font-weight: 600; padding: 5px 12px; border-radius: 7px; cursor: pointer; }\n.k4-seg button[aria-selected=\"true\"] { background: var(--gold); color: var(--ink); }\n.k4-fold { appearance: none; border: 0; background: transparent; color: var(--dim); width: 30px; height: 30px; border-radius: 8px; cursor: pointer; padding: 3px; }\n.k4-fold:hover { background: rgba(255, 255, 255, 0.08); color: #fff; }\n.k4-fold svg { width: 24px; height: 24px; fill: currentColor; transition: transform 0.2s; }\n.k4-sheet.folded .k4-fold svg { transform: rotate(180deg); }\n.k4-sheet.folded .k4-panel { display: none; }\n.k4-sheet.folded .k4-head { margin-bottom: 6px; }\n.k4-sheet:not(.folded) .k4-active { display: none; }\n.k4-panel { position: relative; max-height: min(30vh, 250px); overflow-y: auto; margin: 0 -6px 10px; padding: 0 6px; border-bottom: 1px solid var(--line); overscroll-behavior: contain; scrollbar-width: thin; }\n\n/* the Gantt chart: one row per activity, the day as a gold line */\n.k4-gantt { --lab: 158px; font-size: 11.5px; padding-bottom: 6px; }\n.k4-g-head, .k4-g-row { display: grid; grid-template-columns: var(--lab) 1fr; align-items: center; }\n.k4-g-head { position: sticky; top: 0; z-index: 2; height: 20px; background: #1a1c1f; color: var(--dim); font-size: 10px; letter-spacing: 0.03em; }\n.k4-g-head .k4-g-count { font-style: normal; }\n.k4-g-track em { position: absolute; top: 3px; font-style: normal; text-transform: uppercase; transform: translateX(3px); }\n.k4-g-track { position: relative; height: 100%; }\n.k4-g-body { position: relative; }\n.k4-g-row { appearance: none; border: 0; background: transparent; color: inherit; font: inherit; width: 100%; height: 20px; padding: 0; cursor: pointer; border-radius: 5px; text-align: left; }\n.k4-g-row:hover { background: rgba(255, 255, 255, 0.06); }\n.k4-g-name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding: 0 8px 0 2px; color: rgba(255, 255, 255, 0.86); font-weight: 500; }\n.k4-g-row[data-s=\"p\"] .k4-g-name { color: var(--dim); }\n.k4-g-row[data-s=\"a\"] .k4-g-name { color: var(--gold); font-weight: 700; }\n.k4-g-crit { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: var(--bad); margin-right: 5px; vertical-align: 1px; }\n.k4-g-month { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.08); }\n.k4-g-bar { position: absolute; top: 6px; height: 8px; border-radius: 3px; background: rgba(255, 255, 255, 0.2); }\n.k4-g-bar.crit::after { content: ''; position: absolute; left: 0; right: 0; bottom: -3px; height: 2px; border-radius: 1px; background: var(--bad); }\n.k4-g-row[data-s=\"d\"] .k4-g-bar { background: rgba(255, 255, 255, 0.78); }\n.k4-g-row[data-s=\"a\"] .k4-g-bar { background: var(--gold); box-shadow: 0 0 6px rgba(255, 208, 70, 0.6); }\n.k4-g-nowwrap { position: absolute; top: 0; bottom: 0; left: var(--lab); right: 0; pointer-events: none; }\n.k4-g-now { position: absolute; top: 0; bottom: 0; width: 2px; margin-left: -1px; background: var(--gold); box-shadow: 0 0 4px rgba(255, 208, 70, 0.7); }\n\n/* the cost estimate: total, cost to date, the S-curve, cost by activity */\n.k4-eyebrow { font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--dim); font-weight: 700; }\n.k4-c-sum { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 12px; padding: 2px 2px 6px; }\n.k4-c-total { font-size: 20px; font-weight: 800; line-height: 1.15; font-variant-numeric: tabular-nums; }\n.k4-c-now { font-size: 17px; font-weight: 800; color: var(--gold); line-height: 1.25; font-variant-numeric: tabular-nums; }\n.k4-c-meta { font-size: 11px; color: var(--dim); }\n.k4-c-right { text-align: right; }\n.k4-c-curve { grid-column: 1 / -1; width: 100%; height: 40px; display: block; margin-top: 4px; }\n.k4-c-area { fill: rgba(255, 208, 70, 0.22); }\n.k4-c-line { fill: none; stroke: var(--gold); stroke-width: 1.5; vector-effect: non-scaling-stroke; }\n.k4-c-at { stroke: #fff; stroke-width: 1.5; vector-effect: non-scaling-stroke; }\n.k4-c-h, .k4-c-tot, .k4-c-sub { display: flex; justify-content: space-between; padding: 6px 4px 3px; border-top: 1px solid var(--line); }\n.k4-c-h { font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--dim); font-weight: 700; }\n.k4-c-sub { font-size: 12px; color: var(--dim); }\n.k4-c-tot { font-size: 13.5px; font-weight: 800; }\n.k4-c-row { appearance: none; border: 0; background: transparent; color: inherit; font: inherit; width: 100%; display: grid; grid-template-columns: 10px 1fr auto; gap: 8px; align-items: center; text-align: left; padding: 4px; border-radius: 6px; cursor: pointer; }\n.k4-c-row:hover { background: rgba(255, 255, 255, 0.06); }\n.k4-c-dot { width: 9px; height: 9px; border-radius: 50%; border: 1px dashed rgba(255, 255, 255, 0.5); }\n.k4-c-row[data-s=\"a\"] .k4-c-dot { background: var(--gold); border: 0; }\n.k4-c-row[data-s=\"d\"] .k4-c-dot { background: rgba(255, 255, 255, 0.85); border: 0; }\n.k4-c-row[data-s=\"a\"] .k4-c-desc { color: var(--gold); }\n.k4-c-desc { font-size: 12.5px; font-weight: 600; line-height: 1.25; }\n.k4-c-desc small { display: block; font-weight: 400; font-size: 10.5px; color: var(--dim); }\n.k4-c-amt { font-size: 12.5px; font-weight: 700; font-variant-numeric: tabular-nums; }\n.k4-c-note { font-size: 10.5px; color: var(--dim); margin: 6px 4px 2px; line-height: 1.4; }\n\n.k4-align ol { padding-left: 18px; margin: 6px 0; }\n.k4-align pre { background: #14171a; color: #ffd046; padding: 8px 10px; border-radius: 8px; white-space: pre-wrap; font-size: 12px; }\n.k4-align .k4-btn { background: #14171a; }\n\n@media (max-width: 560px) {\n  .k4-top { right: 140px; }\n  .k4-tools { flex-direction: column; align-items: flex-end; }\n  .k4-gantt { --lab: 112px; }\n  .k4-g-count { display: none; }\n  .k4-panel { max-height: 21vh; }\n  .k4-seg button { padding: 5px 9px; font-size: 12px; }\n  .k4-title h1 { font-size: 14px; }\n  .k4-sheet { padding: 10px 12px 8px; bottom: max(22px, calc(env(safe-area-inset-bottom) + 16px)); }\n  .k4-date b, .k4-cost b { font-size: 15px; }\n  .k4-cost { min-width: 0; }\n  .k4-tmeta { display: none; }\n  .k4-active { max-height: 64px; }\n  .k4-card { top: 112px; bottom: auto; }\n  .k4-check, .k4-align { top: 80px; bottom: 200px; }\n}\n"; document.head.appendChild(e)}
const {normalizeConfig, readSchedule, readCost, readMaterialMap, findStages, parseDrawingScale, costAt} = M['data']
const {buildModel, ROLE, ROLE_NAME} = M['model']
const {createMaterials} = M['shaders']
const {createPieceMaterials, buildPace} = M['pieces']
const {buildFurniture} = M['furniture']
const {buildFlag, placeFlag} = M['flag']
const {frameOf, buildStage, placeAnchor, fitSun, Orbit, Tracker, pick} = M['scene']
const ui = M['ui']
const {BY_ID, LIBRARY} = M['library']
const {loadScript, fetchJSON, FT, clamp, money, shortDate, esc} = M['util']

const VERSION = "v1.0.0"
const LICENSE = 'Copyright © 2027 Dr. Salar Kamari, School of Construction and Design, The University of '
  + 'Southern Mississippi. Licensed only for use by students and the instructor of AEC 492 (AI in Construction) '
  + 'for that course. Do not copy the kit\'s code or textures into your own repository or reuse them elsewhere.'
const SCRIPT = document.currentScript
const KIT_BASE = SCRIPT && SCRIPT.src ? new URL('./', SCRIPT.src).href : new URL('./', location.href).href
const CDN = {
  xr: 'https://cdn.jsdelivr.net/npm/@8thwall/engine-binary@1/dist/xr.js',
  landing: 'https://cdn.jsdelivr.net/npm/@8thwall/landing-page@1/dist/landing-page.js',
  extras: 'https://cdn.jsdelivr.net/npm/@8thwall/xrextras@1/dist/xrextras.js',
  draco: 'https://www.gstatic.com/draco/versioned/decoders/1.5.6/',
}
const Q = new URLSearchParams(location.search)
const touch = () => matchMedia('(pointer: coarse)').matches && navigator.maxTouchPoints > 0

const sceneMarkup = mode => (mode === '3d' ? `
  <a-scene id="k4-scene" aec492-kit loading-screen="enabled: false" vr-mode-ui="enabled: false"
           device-orientation-permission-ui="enabled: false"
           renderer="colorManagement: true; antialias: true; toneMapping: ACESFilmic; exposure: 0.9; maxCanvasWidth: 2560; maxCanvasHeight: 2560"
           shadow="type: pcfsoft" background="color: #dcdcd6">
    <a-entity light="type: hemisphere; color: #ffffff; groundColor: #8a8378; intensity: 0.3"></a-entity>
    <a-entity id="k4-camera" camera="fov: 40; near: 0.005; far: 60; active: true"></a-entity>
    <a-entity id="k4-target"></a-entity>
  </a-scene>` : `
  <a-scene id="k4-scene" aec492-kit landing-page xrextras-loading xrextras-runtime-error vr-mode-ui="enabled: false"
           renderer="colorManagement: true; toneMapping: ACESFilmic; exposure: 0.9" shadow="type: pcfsoft"
           xrweb="disableWorldTracking: true">
    <a-camera id="k4-camera" position="0 4 10"></a-camera>
    <a-entity light="type: hemisphere; color: #ffffff; groundColor: #8a8378; intensity: 0.3"></a-entity>
    <a-entity id="k4-target"></a-entity>
  </a-scene>`)
const loadImage = url => new Promise((resolve, reject) => {
  const img = new Image()
  img.crossOrigin = 'anonymous'
  img.onload = () => resolve(img)
  img.onerror = () => reject(new Error(`Could not load the image ${url}`))
  img.src = url
})
const inkBox = (img) => {
  const s = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight))
  const w = Math.round(img.naturalWidth * s), h = Math.round(img.naturalHeight * s)
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  const g = c.getContext('2d', {willReadFrequently: true})
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h)
  g.drawImage(img, 0, 0, w, h)
  const d = g.getImageData(0, 0, w, h).data
  const xs = [], ys = []
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      if (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11 < 90) { xs.push(x); ys.push(y) }
    }
  }
  if (xs.length < 50) return null
  xs.sort((a, b) => a - b); ys.sort((a, b) => a - b)
  const q = (a, p) => a[Math.floor((a.length - 1) * p)]
  return {x0: q(xs, 0.01) / s, x1: q(xs, 0.99) / s, y0: q(ys, 0.01) / s, y1: q(ys, 0.99) / s}
}
const planToPx = (pl, x, y) => {
  const t = (pl.rotationDeg || 0) * Math.PI / 180
  const k = pl.pxPerFt
  return [pl.originPx[0] + k * (x * Math.cos(t) - y * Math.sin(t)), pl.originPx[1] - k * (x * Math.sin(t) + y * Math.cos(t))]
}
const createKit = (cfg, mode) => {
  const kit = {
    version: VERSION,
    license: LICENSE,
    base: KIT_BASE,
    cfg,
    mode,
    check: Q.has('check'),
    align: Q.has('align') && mode === '3d',
    day: 0,
    playing: false,
    roofOff: false,
    furnitureOn: true,
    dayU: {value: 1e9},
    hlU: {value: 1},
    hideU: {value: 0},
    selU: {value: -1},
    meshes: [],
    selected: null,
    report: [],
    frameNote: '',
  }
  kit.roleCode = r => ROLE[r] ?? 0

  kit.setDay = (d, fromPlay) => {
    if (!fromPlay) kit.tau = null                   // Play picks up from here on its own clock
    kit.day = clamp(d, 0, kit.sched.total)
    kit.dayU.value = kit.day
    ui.renderTime(kit)
    if (kit.selected) ui.renderCard(kit, kit.selected)
  }
  kit.play = () => {
    if (kit.day >= kit.sched.total - 0.01) kit.setDay(0)
    kit.playing = true
    ui.renderPlay(kit)
  }
  kit.stop = () => {
    kit.playing = false
    ui.renderPlay(kit)
  }
  kit.setRoof = (off) => {
    kit.roofOff = off
    kit.hideU.value = off ? 1 : 0
    if (off && kit.selected && ['roof', 'ceiling'].includes(kit.selected.role)) kit.select(null)
    ui.renderRoof(kit)
  }
  kit.setFurniture = (on) => {
    kit.furnitureOn = on
    if (kit.furnitureMesh) kit.furnitureMesh.visible = on
    ui.renderFurniture(kit)
  }
  kit.select = (el) => {
    kit.selected = el
    kit.selU.value = el ? el.index : -1
    ui.renderCard(kit, el)
  }
  kit.builtShare = (day) => {
    const e = kit.doneDays
    if (!e || !e.length) return 1
    let lo = 0, hi = e.length
    while (lo < hi) { const m = (lo + hi) >> 1; if (e[m] <= day) lo = m + 1; else hi = m }
    return lo / e.length
  }
  kit.onTracking = (on) => {
    ui.setStatus(on ? 'Tracking your plan' : 'Point the camera at your printed plan', on ? 'ok' : 'warn')
  }
  kit.tick = (time, dt) => {
    if (kit.tracker) kit.tracker.tick(time)
    if (kit.stage) fitSun(kit.stage)
    if (kit.flag) kit.flag.update(kit.dayU.value, time / 1000, kit.hlU.value)
    if (kit.playing && kit.sched) {
      const sec = (Math.min(dt || 16, 100) / 1000) * (kit.speed || 1)
      let next
      if (kit.pace) {                               // slower while pieces go in, one by one
        if (kit.tau === null || kit.tau === undefined) kit.tau = kit.pace.tauOf(kit.day)
        kit.tau += sec
        next = kit.pace.dayOf(kit.tau)
      } else next = kit.day + sec * kit.sched.total / kit.cfg.playSeconds
      if (next >= kit.sched.total) { kit.setDay(kit.sched.total); kit.stop() } else kit.setDay(next, true)
    }
  }
  return kit
}
const start = async (settings) => {
  let kit = null
  try {
    const cfg = normalizeConfig(settings, location.href)
    const want = (Q.get('mode') || '').toLowerCase()
    const mode = want === '3d' || want === 'ar' ? want : (touch() ? 'ar' : '3d')
    kit = createKit(cfg, mode)
    window.AEC492Kit.kit = kit
    document.documentElement.classList.add('k4-page')
    ui.buildShell(kit)
    ui.setStatus('Loading…')
    const files = Promise.all([
      fetchJSON(cfg.schedule, 'schedule.json'),
      cfg.cost ? fetchJSON(cfg.cost, 'cost.json') : null,
      cfg.materials ? fetchJSON(cfg.materials, 'material-map.json') : null,
      cfg.target.json ? fetchJSON(cfg.target.json, 'target file (target.json)') : null,
      cfg.plan ? fetchJSON(cfg.plan, 'plan file (plan)').catch((e) => { console.warn('[AEC492Kit]', e); return {failed: String(e.message || e)} }) : null,
    ])
    await loadScript(`${KIT_BASE}vendor/8frame-1.5.0.min.js`)
    await loadScript(`${KIT_BASE}vendor/meshopt_decoder.js`)
    if (mode === 'ar') {
      loadScript(CDN.xr, {async: true, attrs: {'data-preload-chunks': 'slam'}}).catch(e => ui.showError(kit, e))
      await loadScript(CDN.landing)
      await loadScript(CDN.extras)
    }
    const loader = new THREE.GLTFLoader()
    loader.setCrossOrigin('anonymous')
    if (window.MeshoptDecoder) loader.setMeshoptDecoder(window.MeshoptDecoder)
    if (THREE.DRACOLoader) {
      const draco = new THREE.DRACOLoader()
      draco.setDecoderPath(CDN.draco)
      loader.setDRACOLoader(draco)
    }
    const gltfP = (window.MeshoptDecoder ? window.MeshoptDecoder.ready : Promise.resolve())
      .then(() => loader.loadAsync(cfg.model))
      .catch((e) => { throw new Error(`model: could not load ${cfg.model} (${e.message || e}). Check the "model" path in ar/index.html.`) })
    gltfP.catch(() => {})
    const [schedRaw, costRaw, mapRaw, targetJson, planRaw] = await files
    kit.plan = planRaw
    kit.sched = readSchedule(schedRaw)
    kit.cost = readCost(costRaw, kit.sched)
    kit.mm = readMaterialMap(mapRaw)
    kit.stages = findStages(kit.sched, cfg.stages)
    kit.targetJson = targetJson
    if (mode === 'ar' && !targetJson) throw new Error('AR needs the image target: set target.json in ar/index.html (see the README, "The image target").')
    const extra = (targetJson && targetJson.aec492) || {}
    const drawingUrl = cfg.target.image || (extra.drawing && cfg.target.json ? new URL(extra.drawing, cfg.target.json).href : null)
    const drawing = drawingUrl ? await loadImage(drawingUrl).catch(() => null) : null
    kit.frame = frameOf(targetJson, drawing ? [drawing.naturalWidth, drawing.naturalHeight] : null)
    if (mode === 'ar') {
      const {aec492, ...clean} = targetJson
      clean.imagePath = new URL(clean.imagePath, cfg.target.json).href
      kit.targetName = clean.name
      const configure = () => window.XR8.XrController.configure({imageTargetData: [clean]})
      window.XR8 ? configure() : window.addEventListener('xrloaded', configure)
    }
    if (mode === 'ar' && !window.XR8) {
      ui.setStatus('Loading AR engine…')
      await new Promise((r) => { window.addEventListener('xrloaded', r, {once: true}); setTimeout(r, 25000) })
    }
    AFRAME.registerComponent('aec492-kit', {tick(time, dt) { kit.tick(time, dt) }})
    const holder = document.createElement('div')
    holder.innerHTML = sceneMarkup(mode)
    const sceneEl = holder.firstElementChild
    if (mode === '3d' && !window.XR8) {
      sceneEl.addEventListener('cameraready', () => setTimeout(() => window.dispatchEvent(new Event('xrloaded'))), {once: true})
    }
    document.body.insertBefore(sceneEl, document.body.firstChild)
    kit.sceneEl = sceneEl
    await new Promise(r => (sceneEl.hasLoaded ? r() : sceneEl.addEventListener('loaded', r)))
    const renderer = sceneEl.renderer
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    new THREE.TextureLoader().setCrossOrigin('anonymous').load(`${KIT_BASE}env.jpg`, (tex) => {
      tex.mapping = THREE.EquirectangularReflectionMapping
      tex.colorSpace = THREE.SRGBColorSpace
      const pmrem = new THREE.PMREMGenerator(renderer)
      sceneEl.object3D.environment = pmrem.fromEquirectangular(tex).texture
      tex.dispose()
      pmrem.dispose()
    })
    ui.setStatus('Loading model…')
    const gltf = await gltfP
    const misses = {}
    kit.model = buildModel(gltf, {mm: kit.mm, sched: kit.sched, misses, stages: kit.stages, total: kit.sched.total, playSeconds: kit.cfg.playSeconds})
    kit.misses = misses
    if (planRaw && !planRaw.failed) {
      try {
        kit.furniture = buildFurniture({plan: planRaw, model: kit.model, sched: kit.sched, units: cfg.modelUnits, events: kit.model.events})
      } catch (e) {
        console.warn('[AEC492Kit] furniture', e)
        kit.furnitureError = String(e.message || e)
      }
    }
    if (Q.get('flag') !== 'off') {
      try { kit.flag = buildFlag({sched: kit.sched, events: kit.model.events}) } catch (e) { console.warn('[AEC492Kit] flag', e) }
    }
    kit.doneDays = kit.model.elements.filter(e => e.task).map(e => e.e).sort((a, b) => a - b)
    const mats = createMaterials(kit)
    kit.mats = mats
    const ids = Object.keys(kit.model.geometries)
    ui.setStatus('Loading materials…')
    await mats.loadTextures(KIT_BASE, ids, renderer)
    mats.setStages(kit.stages, kit.model.roofBox)
    kit.stage = buildStage(kit)
    const targetEl = sceneEl.querySelector('#k4-target')
    targetEl.object3D.add(kit.stage.frameGroup)
    if (mode === '3d') targetEl.object3D.rotation.set(-Math.PI / 2, 0, kit.frame.turned ? Math.PI / 2 : 0)
    if (kit.stage.paper && drawing) {
      const tex = new THREE.Texture(drawing)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
      tex.needsUpdate = true
      kit.stage.paper.material.map = tex
      kit.stage.paper.material.needsUpdate = true
    }
    ids.forEach((id) => {
      const mesh = new THREE.Mesh(kit.model.geometries[id], mats.material(id))
      mesh.customDepthMaterial = mats.depth(id)
      const glass = BY_ID[id].kind === 'glass'
      mesh.castShadow = !glass
      mesh.receiveShadow = true
      mesh.frustumCulled = false
      mesh.renderOrder = glass ? 2 : 0
      mesh.name = id
      kit.stage.root.add(mesh)
      kit.meshes.push(mesh)
    })
    const fr = kit.model.framing
    if (fr || kit.furniture) {
      const roof = kit.model.elements.find(e => e.role === 'roof' && e.parts.length)
      const rd = roof ? BY_ID[roof.parts[0].kitId] : null
      const fm = createPieceMaterials(kit, mats, rd && rd.pattern === 'shingle'
        ? {shingle: {color: rd.color || '#8a8e93', exposure: (rd.pat ? rd.pat.exposure : 5.625) * 0.0254}} : {})
      const geoms = {...(fr ? fr.geoms : {}), ...(kit.furniture ? {furniture: kit.furniture.geom} : {})}
      Object.entries(geoms).forEach(([k, g]) => {
        if (!g || !fm[k]) return
        const mesh = new THREE.Mesh(g, fm[k].surface)
        mesh.customDepthMaterial = fm[k].depth
        mesh.castShadow = true
        mesh.receiveShadow = true
        mesh.frustumCulled = false
        mesh.name = `built-${k}`
        kit.stage.root.add(mesh)
        kit.meshes.push(mesh)
        if (k === 'furniture') kit.furnitureMesh = mesh
      })
    }
    if (kit.model.events.length) kit.pace = buildPace(kit.sched.total, kit.model.events, kit.cfg.playSeconds)
    kit.stage.root.position.y = -kit.model.base
    kit.placement = resolvePlacement(kit, drawing, extra)
    placeAnchor(kit)
    kit.placeFlag = () => placeFlag(kit, (x, y) => planToPx(kit.placement, x, y))
    if (kit.flag) {
      kit.stage.sheet.add(kit.flag.group)
      kit.placeFlag()
    }

    if (mode === '3d') setup3D(kit)
    else {
      kit.tracker = new Tracker(kit, targetEl)
      setupTap(kit, sceneEl.canvas)
    }

    ui.buildTimeline(kit)
    kit.setDay(Q.has('day') ? Number(Q.get('day')) : kit.sched.total)
    ui.renderRoof(kit)
    ui.renderFurniture(kit)
    ui.renderPlay(kit)
    ui.setStatus(mode === '3d' ? '3D view · drag to turn · click a part' : 'Point the camera at your printed plan', mode === '3d' ? 'ok' : '')
    kit.report = buildReport(kit, drawing)
    logReport(kit)
    if (kit.check) ui.renderCheck(kit, kit.report)
    if (kit.align) startAlign(kit)
    if (Q.has('roof') && Q.get('roof') === 'off') kit.setRoof(true)
    if (Q.has('furniture') && Q.get('furniture') === 'off') kit.setFurniture(false)
    if (Q.has('play')) kit.play()
    kit.ready = true
    return kit
  } catch (e) {
    ui.showError(kit, e)
    throw e
  }
}
const resolvePlacement = (kit, drawing, extra) => {
  const p = kit.cfg.placement
  const f = kit.frame
  const out = {originPx: p.originPx, pxPerFt: p.pxPerFt, rotationDeg: p.rotationDeg, liftFt: p.liftFt, source: 'ar/index.html'}
  if (!out.originPx && Array.isArray(extra.origin_px)) { out.originPx = extra.origin_px.map(Number); out.source = 'target file' }
  if (!out.pxPerFt && Number(extra.px_per_ft)) { out.pxPerFt = Number(extra.px_per_ft); out.source = 'target file' }
  const inPerFt = parseDrawingScale(p.drawingScale || extra.drawing_scale)
  const printed = kit.cfg.target.printedWidthIn || Number(extra.printed_width_in) || null
  if (!out.pxPerFt && inPerFt && printed) {
    out.pxPerFt = (f.W / printed) * inPerFt
    out.source = 'drawing scale and printed width'
  }
  if (out.originPx && out.pxPerFt) return out
  const walls = kit.model.elements.filter(e => ['studwall', 'masonry'].includes(e.role))
  const box = new THREE.Box3()
  ;(walls.length ? walls : kit.model.elements).forEach(e => box.union(e.shape.box))
  const toFt = kit.cfg.modelUnits === 'ft' ? 1 : 1 / FT
  const fx = [box.min.x * toFt, box.max.x * toFt]
  const fy = [-box.max.z * toFt, -box.min.z * toFt]
  let ink = drawing ? inkBox(drawing) : null
  if (ink) {                     // the shown image may be smaller than the drawing the target was made from
    const sx = f.W / drawing.naturalWidth, sy = f.H / drawing.naturalHeight
    ink = {x0: ink.x0 * sx, x1: ink.x1 * sx, y0: ink.y0 * sy, y1: ink.y1 * sy}
  }
  const ib = ink || {x0: f.W * 0.15, x1: f.W * 0.85, y0: f.H * 0.15, y1: f.H * 0.85}
  if (!out.pxPerFt) out.pxPerFt = Math.min((ib.x1 - ib.x0) / (fx[1] - fx[0]), (ib.y1 - ib.y0) / (fy[1] - fy[0])) * 0.97
  if (!out.originPx) {
    const cx = (fx[0] + fx[1]) / 2, cy = (fy[0] + fy[1]) / 2
    out.originPx = [(ib.x0 + ib.x1) / 2 - cx * out.pxPerFt, (ib.y0 + ib.y1) / 2 + cy * out.pxPerFt]
    out.rotationDeg = out.rotationDeg || 0
  }
  out.source = 'estimated by the kit (line it up with ?align=1)'
  out.estimated = true
  return out
}
const setup3D = (kit) => {
  const sceneEl = kit.sceneEl
  const camera = sceneEl.querySelector('#k4-camera').object3D
  const box = new THREE.Box3().setFromObject(kit.stage.root)
  const c = box.getCenter(new THREE.Vector3())
  const size = box.getSize(new THREE.Vector3())
  const r = Math.max(size.x, size.z, 0.2)
  const num = k => (Q.has(k) ? Number(Q.get(k)) : undefined)
  const fit = frame3D(kit)                       // the screen space left free by the panels
  kit.orbit = new Orbit(camera, sceneEl.canvas, {
    yaw: num('yaw') ?? 0.6, pitch: num('pitch') ?? 0.6, target: [c.x, size.y * 0.25, c.z],
    dist: num('dist') ?? r * Math.max(1.9, 0.95 * fit.focal / fit.free),
  })
  let t = 0
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => frame3D(kit), 120) })
  setupTap(kit, sceneEl.canvas)
}
const frame3D = (kit) => {
  const cam = kit.sceneEl.camera, cv = kit.sceneEl.canvas
  const W = cv.clientWidth || innerWidth, H = cv.clientHeight || innerHeight
  const box = id => document.querySelector(id)?.getBoundingClientRect()
  const top = Math.max(0, box('.k4-top')?.bottom || 0) * (W < 600 ? 1 : 0)
  const bot = Math.min(H, box('#k4-sheet')?.top || H)
  const mid = (top + bot) / 2
  cam.setViewOffset(W, H, 0, H / 2 - mid, W, H)
  cam.updateProjectionMatrix()
  return {focal: (H / 2) / Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), free: Math.max(120, Math.min(W, bot - top))}
}
const setupTap = (kit, canvas) => {
  let down = null
  canvas.addEventListener('pointerdown', (e) => { down = {x: e.clientX, y: e.clientY, t: performance.now()} })
  canvas.addEventListener('pointerup', (e) => {
    if (!down || kit.aligning) return
    const far = Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7
    down = null
    if (far || (kit.orbit && kit.orbit.pointers.size > 0)) return
    kit.select(pick(kit, e.clientX, e.clientY))
  })
}
const startAlign = (kit) => {
  const show = ui.buildAlign(kit)
  kit.setRoof(true)
  kit.setDay(kit.sched.total)
  const sb = kit.stage.size
  kit.orbit.set({pitch: 1.53, yaw: 0, dist: Math.max(sb[0], sb[1]) * 1.25, target: [0, 0, 0]})
  const canvas = kit.sceneEl.canvas
  const plane = new THREE.Plane()
  const hit = new THREE.Vector3()
  const ray = new THREE.Raycaster()
  const toPx = (e) => {
    const rect = canvas.getBoundingClientRect()
    ray.setFromCamera(new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1), kit.sceneEl.camera)
    const s = kit.stage.sheet
    s.updateMatrixWorld(true)
    const n = new THREE.Vector3(0, 0, 1).transformDirection(s.matrixWorld)
    plane.setFromNormalAndCoplanarPoint(n, new THREE.Vector3().setFromMatrixPosition(s.matrixWorld))
    if (!ray.ray.intersectPlane(plane, hit)) return null
    const local = s.worldToLocal(hit.clone())
    const ch = kit.frame.crop.height
    return [kit.frame.W / 2 + local.x * ch, kit.frame.H / 2 - local.y * ch]
  }
  const centreFt = () => {
    const b = new THREE.Box3()
    kit.model.elements.forEach(e => b.union(e.shape.box))
    const u = kit.cfg.modelUnits === 'ft' ? 1 : 1 / FT
    return [(b.min.x + b.max.x) / 2 * u, -(b.min.z + b.max.z) / 2 * u]
  }
  const keepCentre = (fn) => {
    const [cx, cy] = centreFt()
    const before = planToPx(kit.placement, cx, cy)
    fn()
    const after = planToPx(kit.placement, cx, cy)
    kit.placement.originPx = [kit.placement.originPx[0] + before[0] - after[0], kit.placement.originPx[1] + before[1] - after[1]]
  }
  const apply = () => { placeAnchor(kit); kit.placeFlag(); show() }
  let drag = null
  window.addEventListener('pointerdown', (e) => {
    if (e.target !== canvas || e.button !== 0 || e.shiftKey) return
    e.stopPropagation()
    kit.aligning = true
    drag = toPx(e)
  }, true)
  window.addEventListener('pointermove', (e) => {
    if (!drag) return
    const p = toPx(e)
    if (!p) return
    kit.placement.originPx = [kit.placement.originPx[0] + p[0] - drag[0], kit.placement.originPx[1] + p[1] - drag[1]]
    drag = p
    apply()
  })
  window.addEventListener('pointerup', () => { drag = null; setTimeout(() => { kit.aligning = false }, 0) })
  window.addEventListener('wheel', (e) => {
    if (e.target !== canvas || e.ctrlKey) return
    e.stopPropagation()
    e.preventDefault()
    const f = 1 + Math.sign(-e.deltaY) * (e.shiftKey ? 0.001 : 0.01)
    keepCentre(() => { kit.placement.pxPerFt *= f })
    apply()
  }, {capture: true, passive: false})
  window.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 10 : 1
    const o = kit.placement.originPx
    const moves = {ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step]}
    if (moves[e.key]) { kit.placement.originPx = [o[0] + moves[e.key][0], o[1] + moves[e.key][1]]; e.preventDefault() }
    else if (e.key === '[' || e.key === ']') keepCentre(() => { kit.placement.rotationDeg = (kit.placement.rotationDeg || 0) + (e.key === '[' ? 0.25 : -0.25) })
    else return
    apply()
  })
}
const buildReport = (kit, drawing) => {
  const {model, sched, cost, mm, frame: f, placement: pl, cfg} = kit
  const out = []
  const els = model.elements
  const named = els.filter(e => !e.key.startsWith('no-id'))
  const roles = {}
  els.forEach((e) => { roles[e.role] = (roles[e.role] || 0) + 1 })
  out.push({title: 'Model', items: [
    [true, `${model.meshCount} meshes in ${els.length} elements; ${named.length} carry a Revit Element ID in their name.`],
    [model.unnamed.length ? false : true, model.unnamed.length
      ? `${model.unnamed.length} meshes have no Element ID in their node name (first: ${esc(model.unnamed.slice(0, 3).join(', '))}). Name each node by its Element ID.`
      : 'Every mesh belongs to a node named by its Element ID.'],
    ['info', `The kit sees: ${Object.entries(roles).map(([r, n]) => `${n} ${ROLE_NAME[ROLE[r]] || r}`).join(', ')}.`],
  ]})
  const fs = model.framing && model.framing.stats
  if (fs) {
    out.push({title: 'Framing (built by the kit)', items: [
      [fs.walls ? true : null, fs.walls
        ? `${fs.walls} stud walls framed with ${fs.members} pieces around ${fs.openings} windows and doors: pressure-treated sill plates on ${fs.bolts} anchor bolts, then ${fs.panels} wall sections set one at a time (bottom plate, studs at 16" o.c., king and jack studs, headers, sills, cripples, top plate), then the cap plates.`
        : 'No stud wall is in an activity, so none was framed.'],
      ['info', `${fs.sheets} OSB sheets on the exterior walls, after the framing and before the trusses.`],
      [fs.roof ? true : null, fs.roof
        ? `${fs.roof.trusses} roof trusses at 24" o.c., cut to the roof's shape${fs.roof.girders ? `: ${fs.roof.girders} two-ply hip girders, step-downs and commons, plus ${fs.roof.jacks} end and corner jacks and ${fs.roof.hips} hip lines` : ''}.`
        : 'No trusses: the roof was not found or has no activity.'],
      ...(fs.deck ? [[true, `Roof: ${fs.deck} OSB deck sheets, ${fs.felt} underlayment courses, ${fs.shingleRows} shingle rows (with the starter strips) and ${fs.caps} hip and ridge caps, one at a time.`]] : []),
      ...(fs.wrap ? [[true, `${fs.wrap} house wrap courses unrolled around the building, lapped 6".`]] : []),
      ...(fs.bricks ? [[true, `${fs.bricks.toLocaleString('en-US')} bricks laid in ${fs.brickLifts.toLocaleString('en-US')} lifts of up to 8, course by course, with steel lintels over the openings, trim round them and quoins at ${(fs.quoins || 0) / 2} outside corners.`]] : []),
      ['info', kit.pace ? `Play takes about ${Math.round(kit.pace.seconds)} s: it slows down while the pieces go in.` : 'Play runs at an even pace.'],
    ]})
  }
  const fu = kit.furniture
  out.push({title: 'Furniture (built by the kit)', items: [
    !cfg.plan ? [null, 'No furniture: add <code>plan: \'../plan/plan_&lt;ID&gt;.json\'</code> to ar/index.html (make_poster.py prints the line).']
      : kit.plan && kit.plan.failed ? [false, `The plan file could not be read: ${esc(kit.plan.failed)}`]
        : fu ? [true, `${fu.stats.pieces} pieces of furniture in ${fu.stats.rooms} rooms, laid out from the plan file; they move in during ${esc(fu.task.id)} ${esc(fu.task.name)} (${shortDate(fu.task.start)} – ${shortDate(fu.task.finish)}).`]
          : [null, `No furniture: the plan file has no rooms the kit could furnish${kit.furnitureError ? ` (${esc(kit.furnitureError)})` : ''}.`],
  ]})
  const fl = kit.flag
  if (fl && fl.where) {
    const w = fl.where
    out.push({title: 'Flag (built by the kit)', items: [
      [w.clear >= 3 ? true : null, `A 30 ft flagpole with a 5 ft × 8 ft U.S. flag at the ${w.name} corner of the sheet, flying ${w.outward ? 'off' : 'along'} the ${w.name.split('-')[0]} edge, ${w.clear.toFixed(1)} ft clear of the house${w.clear >= 3 ? '' : ' (less than 3 ft: check it in 3D)'}.`],
      ['info', `It goes up at the end of ${esc(fl.times.task.id)} ${esc(fl.times.task.name)}, after the furniture: footing, then the pole, then the flag hoisted from the bottom to the top. The flag waves all the time.`],
    ]})
  }
  const usage = {}
  els.forEach(e => e.parts.forEach((p) => {
    const k = p.matName || '(no material name)'
    const u = usage[k] || (usage[k] = {kit: new Set(), n: 0, how: ''})
    u.kit.add(p.kitId)
    u.n++
    const low = String(p.matName || '').trim().toLowerCase()
    const ov = mm.elements[e.key]
    u.how = ov && (ov[low] || ov['*']) ? 'element override' : mm.map[low] ? 'material-map.json' : mm.default ? 'default' : 'guessed by the kit'
  }))
  const mItems = Object.entries(usage).map(([name, u]) => [u.how === 'guessed by the kit' ? null : true,
    `${esc(name)} → ${[...u.kit].map(id => `<code>${id}</code>`).join(', ')} <span class="k4-dim">(${u.how})</span>`])
  if (!cfg.materials) mItems.unshift([null, 'No material-map.json given: every material was guessed from its name.'])
  mm.unknownIds.forEach(x => mItems.push([false, `Not a kit material id: ${esc(x)}. Use an id from the README's material table.`]))
  out.push({title: 'Materials', items: mItems})
  const inModel = new Set(named.map(e => e.key))
  const missing = Object.keys(sched.byElement).filter(k => !inModel.has(k))
  const noTask = model.noTask.filter(k => !k.startsWith('no-id'))
  const st = Object.entries(kit.stages).filter(([, v]) => v).map(([k, v]) => `${k}: ${esc(v.id)} ${esc(v.name)}`)
  out.push({title: 'Schedule', items: [
    [true, `${sched.tasks.length} activities, ${shortDate(sched.start)} to ${shortDate(sched.finish)} (${Math.round(sched.total)} calendar days).`],
    ...sched.problems.map(p => [false, esc(p)]),
    [noTask.length ? null : true, noTask.length
      ? `${noTask.length} elements are in no activity and stand from day one: ${esc(noTask.slice(0, 12).join(', '))}${noTask.length > 12 ? ' …' : ''}`
      : 'Every element is linked to an activity.'],
    [missing.length ? null : true, missing.length
      ? `${missing.length} Element IDs in schedule.json are not in the model: ${esc(missing.slice(0, 12).join(', '))}${missing.length > 12 ? ' …' : ''}`
      : 'Every Element ID in schedule.json is in the model.'],
    ['info', st.length ? `Finishing stages from activities: ${st.join('; ')}.` : 'No house wrap / roofing / insulation / drywall / paint activities found by name: stages play inside each element\'s own activity.'],
  ]})
  if (cost) {
    const elSum = Object.values(cost.elements).reduce((a, c) => a + (c.cost || 0), 0)
    const tSum = Object.values(cost.tasks).reduce((a, b) => a + b, 0)
    const end = costAt(cost, sched, sched.total)
    const near = (a, b) => Math.abs(a - b) <= Math.max(1, Math.abs(b) * 0.001)
    const noCost = named.filter(e => !cost.elements[e.key]).length
    out.push({title: 'Cost', items: [
      [Number.isFinite(cost.total), `Estimate total: ${money(cost.total)}.`],
      [!Object.keys(cost.elements).length ? null : near(elSum, cost.total) || (elSum < cost.total && near(tSum, cost.total)) || null,
        `Element costs add up to ${money(elSum)}${near(elSum, cost.total) ? ' = the estimate total.' : near(tSum, cost.total) ? `; the other ${money(cost.total - elSum)} is in activity costs (permits, general conditions and so on).` : ` (estimate total ${money(cost.total)}; the rest should be in activity costs such as permits and general conditions).`}`],
      [Object.keys(cost.tasks).length ? near(tSum, cost.total) : null, `Activity costs add up to ${money(tSum)}.`],
      [cost.daily.length ? near(end, cost.total) : null, cost.daily.length ? `Daily cost to date: ${cost.daily.length} days, ending at ${money(end)}.` : 'No daily list: the counter spreads each activity\'s cost over its days.'],
      [costAt(cost, sched, 0) < cost.total * 0.02, `Counter on day one: ${money(costAt(cost, sched, 0.5))}.`],
      [noCost ? null : true, noCost ? `${noCost} model elements have no cost in cost.json.` : 'Every model element has a cost.'],
    ]})
  } else out.push({title: 'Cost', items: [[false, 'No cost.json given: the cost counter is hidden.']]})
  const tj = kit.targetJson
  const printed = cfg.target.printedWidthIn || (tj && tj.aec492 && tj.aec492.printed_width_in)
  const ftPerIn = printed ? 1 / (pl.pxPerFt * printed / f.W) : null
  out.push({title: 'Image target and placement', items: [
    [tj ? true : (kit.mode === 'ar' ? false : null), tj
      ? `Target "${esc(tj.name)}": crop ${f.crop.width}×${f.crop.height} px of a ${f.tw}×${f.th} px image${f.turned ? ' (drawing turned a quarter turn clockwise)' : ''}.`
      : 'No target file given (fine in 3D mode, needed for AR).'],
    [tj ? (f.crop.width / f.crop.height > 0.74 && f.crop.width / f.crop.height < 0.76) : null, tj ? `Crop shape ${(f.crop.width / f.crop.height).toFixed(3)} (must be 0.750, portrait 3:4).` : 'Crop: –'],
    [tj && f.crop.width * f.crop.height / (f.W * f.H) > 0.5 ? true : null, tj ? `The tracked crop covers ${Math.round(100 * f.crop.width * f.crop.height / (f.W * f.H))}% of the drawing.` : 'Coverage: –'],
    [drawing ? true : null, drawing ? `Drawing image ${drawing.naturalWidth}×${drawing.naturalHeight} px.` : 'No drawing image: the 3D sheet is blank.'],
    [printed ? true : null, printed ? `Printed width ${printed} in: on paper 1 in = ${ftPerIn.toFixed(2)} ft (1:${Math.round(ftPerIn * 12)}).` : 'No printed width given (target.printedWidthIn).'],
    [pl.estimated ? null : true, `Placement (${esc(pl.source)}): originPx [${pl.originPx.map(v => v.toFixed(1)).join(', ')}], pxPerFt ${pl.pxPerFt.toFixed(3)}, rotationDeg ${(pl.rotationDeg || 0).toFixed(2)}.`],
  ]})
  return out
}

const logReport = (kit) => {
  const strip = s => s.replace(/<[^>]+>/g, '')
  const lines = kit.report.flatMap(sec => [`[${sec.title}]`, ...sec.items.map(([ok, t]) => `  ${ok === true ? 'OK ' : ok === false ? 'BAD' : '-- '} ${strip(t)}`)])
  console.info(`AEC 492 AR Kit ${VERSION} check\n${lines.join('\n')}`)
}

window.AEC492Kit = {version: VERSION, base: KIT_BASE, start, library: LIBRARY}

return {}
})()
})()
