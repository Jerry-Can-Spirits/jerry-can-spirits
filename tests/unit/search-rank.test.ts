import { describe, expect, it } from 'vitest'
import { rankByTitle, type SearchResult } from '@/lib/search-content'

const r = (title: string, type: SearchResult['type'] = 'recipe'): SearchResult => ({ type, title, url: '/x/' })

describe('rankByTitle', () => {
  it('puts the drink named for the query above drinks that only mention it', () => {
    const ranked = rankByTitle([r('Pearl Diver'), r('Fog Cutter'), r('Zombie'), r('Blender', 'equipment'), r('Zombie Glass', 'equipment')], 'zombie')
    expect(ranked.map((x) => x.title)).toEqual(['Zombie', 'Zombie Glass', 'Pearl Diver', 'Fog Cutter', 'Blender'])
  })

  it('keeps the incoming order within a tier', () => {
    const ranked = rankByTitle([r('B'), r('A'), r('C')], 'rum')
    expect(ranked.map((x) => x.title)).toEqual(['B', 'A', 'C'])
  })

  it('matches whole words in a title before part-words', () => {
    const ranked = rankByTitle([r('Rumble'), r('Dark Rum', 'ingredient'), r('Rum')], 'rum')
    expect(ranked.map((x) => x.title)).toEqual(['Rum', 'Dark Rum', 'Rumble'])
  })

  it('reads punctuation in a title as a word break', () => {
    const ranked = rankByTitle([r('Navy Grog'), r("Dark 'n' Stormy")], 'dark n stormy')
    expect(ranked[0].title).toBe("Dark 'n' Stormy")
  })
})
