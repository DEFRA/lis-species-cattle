import { describe, expect, it } from 'vitest'

import * as breedsModule from '../src/breeds.js'
import * as earTagsModule from '../src/ear-tags.js'
import * as index from '../src/index.js'

const { species } = index

describe('species', () => {
  it('exports the cattle metadata', () => {
    expect(species).toEqual({
      id: 'cattle',
      label: 'Cattle',
      summary: 'Shared behaviour and wording for cattle journeys.'
    })
  })
})

describe('breed exports', () => {
  it('re-exports the breed lookups from breeds.js', () => {
    expect(index.breeds).toBe(breedsModule.breeds)
    expect(index.getBreedName).toBe(breedsModule.getBreedName)
    expect(index.getBreedCode).toBe(breedsModule.getBreedCode)
  })

  it('re-exports the breed rules from breeds.js', () => {
    expect(index.MAX_BREED_LENGTH).toBe(breedsModule.MAX_BREED_LENGTH)
    expect(index.breedOptions).toBe(breedsModule.breedOptions)
    expect(index.matchBreedCode).toBe(breedsModule.matchBreedCode)
    expect(index.breedListText).toBe(breedsModule.breedListText)
    expect(index.isTooLongBreed).toBe(breedsModule.isTooLongBreed)
  })
})

describe('ear tag exports', () => {
  it('re-exports the ear tag rules from ear-tags.js', () => {
    expect(index.MAX_EAR_TAG_LENGTH).toBe(earTagsModule.MAX_EAR_TAG_LENGTH)
    expect(index.MAX_TYPED_EAR_TAG_LENGTH).toBe(
      earTagsModule.MAX_TYPED_EAR_TAG_LENGTH
    )
    expect(index.plainEarTag).toBe(earTagsModule.plainEarTag)
    expect(index.isTooLongEarTagNumber).toBe(
      earTagsModule.isTooLongEarTagNumber
    )
  })
})
