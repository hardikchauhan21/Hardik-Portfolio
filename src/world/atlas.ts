import * as THREE from 'three'
import { B, random, type Biome } from './terrain'

/** Draws the 8 x 8 pixel block textures. Every biome has its own colors. */

export const TILES = 16
const PX = 8

interface Palette { grass: string; dirt: string; stone: string; sand: string; trunk: string; leafA: string; leafB: string; flower: string }

const PALETTES: Record<Biome, Palette> = {
  sunset: { grass: '#a7ae55', dirt: '#8a5a3c', stone: '#7d7482', sand: '#e8c48f', trunk: '#5d4037', leafA: '#ef8a3c', leafB: '#f7b04a', flower: '#fff0c9' },
  blossom: { grass: '#7fb069', dirt: '#96654a', stone: '#8b8794', sand: '#f0dcb4', trunk: '#4e342e', leafA: '#f39ab5', leafB: '#fbc4d4', flower: '#ffffff' },
  snow: { grass: '#7b9e73', dirt: '#7a5a48', stone: '#76808f', sand: '#d9d2c5', trunk: '#54402f', leafA: '#3d7562', leafB: '#dfeaf0', flower: '#ffffff' },
  night: { grass: '#4f8a6d', dirt: '#6b4f52', stone: '#666a86', sand: '#b9ad9e', trunk: '#46363d', leafA: '#8f7bd8', leafB: '#b9a3f0', flower: '#ffd9a0' },
}

// Tile numbers. Each block has [top, side, bottom].
const T = { grass: 0, grassSide: 1, dirt: 2, stone: 3, sand: 4, trunk: 5, trunkTop: 6, leafA: 7, leafB: 8, snow: 9, snowSide: 10, lamp: 11, brick: 12, ore: 13, flower: 14, plain: 15 }

export const FACES: Record<number, [number, number, number]> = {
  [B.grass]: [T.grass, T.grassSide, T.dirt],
  [B.dirt]: [T.dirt, T.dirt, T.dirt],
  [B.stone]: [T.stone, T.stone, T.stone],
  [B.sand]: [T.sand, T.sand, T.sand],
  [B.water]: [T.plain, T.plain, T.plain],
  [B.trunk]: [T.trunkTop, T.trunk, T.trunkTop],
  [B.leafA]: [T.leafA, T.leafA, T.leafA],
  [B.leafB]: [T.leafB, T.leafB, T.leafB],
  [B.snow]: [T.snow, T.snowSide, T.dirt],
  [B.snowyLeaf]: [T.snow, T.leafA, T.leafA],
  [B.lamp]: [T.lamp, T.lamp, T.lamp],
  [B.brick]: [T.brick, T.brick, T.brick],
  [B.ore]: [T.stone, T.ore, T.stone],
  [B.flower]: [T.flower, T.flower, T.flower],
}

export function blockColor(biome: Biome, block: number) {
  const p = PALETTES[biome]
  const map: Record<number, string> = {
    [B.grass]: p.grass, [B.dirt]: p.dirt, [B.stone]: p.stone, [B.sand]: p.sand, [B.trunk]: p.trunk, [B.leafA]: p.leafA, [B.leafB]: p.leafB,
    [B.snow]: '#f4f7fb', [B.snowyLeaf]: p.leafA, [B.lamp]: '#ffd98a', [B.brick]: '#ff9d5c', [B.ore]: '#7fe0d4', [B.flower]: p.flower,
  }
  return map[block] ?? '#ffffff'
}

export function makeAtlas(biome: Biome) {
  const p = PALETTES[biome]
  const canvas = document.createElement('canvas')
  canvas.width = TILES * PX
  canvas.height = PX
  const g = canvas.getContext('2d')!
  const next = random(7)
  const c = new THREE.Color()
  const pixel = (tile: number, x: number, y: number, hex: string, light = 0) => {
    c.set(hex)
    const hsl = c.getHSL({ h: 0, s: 0, l: 0 }, THREE.SRGBColorSpace)
    c.setHSL(hsl.h, hsl.s, Math.max(0, Math.min(1, hsl.l + light)), THREE.SRGBColorSpace)
    g.fillStyle = `#${c.getHexString(THREE.SRGBColorSpace)}`
    g.fillRect(tile * PX + x, y, 1, 1)
  }
  const fill = (tile: number, hex: string, spread: number) => {
    for (let y = 0; y < PX; y++) for (let x = 0; x < PX; x++) pixel(tile, x, y, hex, (Math.floor(next() * 5) / 4 - 0.5) * spread)
  }
  fill(T.grass, p.grass, 0.1)
  for (const [tile, top] of [[T.grassSide, p.grass], [T.snowSide, '#f4f7fb']] as const) {
    fill(tile, p.dirt, 0.1)
    for (let x = 0; x < PX; x++) for (let y = 0; y < 2 + Math.floor(next() * 2); y++) pixel(tile, x, y, top, (next() - 0.5) * 0.06)
  }
  fill(T.dirt, p.dirt, 0.1)
  fill(T.stone, p.stone, 0.09)
  fill(T.sand, p.sand, 0.06)
  for (let x = 0; x < PX; x++) {
    const d = (x % 3 === 0 ? -0.05 : 0.02) + next() * 0.03
    for (let y = 0; y < PX; y++) pixel(T.trunk, x, y, p.trunk, d + (next() - 0.5) * 0.05)
  }
  for (let y = 0; y < PX; y++) for (let x = 0; x < PX; x++) pixel(T.trunkTop, x, y, p.trunk, Math.max(Math.abs(x - 3.5), Math.abs(y - 3.5)) % 2 < 1 ? 0.14 : 0.05)
  fill(T.leafA, p.leafA, 0.17)
  fill(T.leafB, p.leafB, 0.15)
  fill(T.snow, '#f1f5fa', 0.045)
  for (let y = 0; y < PX; y++) for (let x = 0; x < PX; x++) {
    const edge = x === 0 || y === 0 || x === 7 || y === 7
    pixel(T.lamp, x, y, edge ? '#7a5230' : '#ffe3a1', edge ? 0 : (next() - 0.5) * 0.08)
    const mortar = y % 4 === 3 || (y < 4 ? x === 3 : x === 7)
    pixel(T.brick, x, y, mortar ? '#ffd9b8' : '#f58a4b', (next() - 0.5) * 0.06)
  }
  fill(T.ore, p.stone, 0.09)
  for (const [x, y] of [[1, 1], [2, 1], [2, 2], [5, 3], [6, 3], [5, 4], [2, 6], [3, 6], [6, 6]]) pixel(T.ore, x, y, '#7fe0d4', (next() - 0.5) * 0.2)
  fill(T.flower, p.flower, 0.05)
  g.fillStyle = '#fff'
  g.fillRect(T.plain * PX, 0, PX, PX)

  const texture = new THREE.CanvasTexture(canvas)
  texture.magFilter = THREE.NearestFilter
  texture.minFilter = THREE.LinearFilter
  texture.generateMipmaps = false
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}
