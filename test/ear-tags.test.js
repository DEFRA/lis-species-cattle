import { describe, expect, test } from 'vitest'

import {
  isTooLongEarTagNumber,
  MAX_EAR_TAG_LENGTH,
  MAX_TYPED_EAR_TAG_LENGTH,
  plainEarTag
} from '../src/ear-tags.js'

describe('ear-tags.js', () => {
  test('an ear tag number may be 15 characters, or 30 as typed', () => {
    // Arrange
    // Act
    const limits = [MAX_EAR_TAG_LENGTH, MAX_TYPED_EAR_TAG_LENGTH]

    // Assert
    expect(limits).toEqual([15, 30])
  })

  test.each([
    ['UK123456301550', 'UK123456301550'],
    ['UK 123456 301550', 'UK123456301550'],
    ['uk123456301550', 'UK123456301550'],
    [' uk\t123456  301550 ', 'UK123456301550'],
    ['', '']
  ])('plainEarTag gives %j as %j', (earTagNumber, expected) => {
    // Arrange
    const typed = earTagNumber

    // Act
    const result = plainEarTag(typed)

    // Assert
    expect(result).toBe(expected)
  })

  test('plainEarTag makes numbers typed differently compare equal', () => {
    // Arrange
    const one = 'uk 123456 301550'
    const other = 'UK123456301550'

    // Act
    const result = plainEarTag(one) === plainEarTag(other)

    // Assert
    expect(result).toBe(true)
  })

  test('plainEarTag throws for a missing ear tag number', () => {
    // Arrange
    const earTagNumber = undefined

    // Act
    let error
    try {
      plainEarTag(earTagNumber)
    } catch (e) {
      error = e
    }

    // Assert
    expect(error).toBeInstanceOf(TypeError)
  })

  test.each([
    ['15 characters', '9'.repeat(15)],
    ['15 characters typed with spaces', 'UK 1234567 401560'],
    ['15 characters typed with extra spaces', ' UK  123456  401560 1 '],
    ['30 characters as typed', '9 '.repeat(15)],
    ['nothing', '']
  ])('isTooLongEarTagNumber takes %s', (_description, typed) => {
    // Arrange
    // Act
    const result = isTooLongEarTagNumber(typed)

    // Assert
    expect(result).toBe(false)
  })

  test.each([
    ['16 characters', '9'.repeat(16)],
    ['16 characters typed with spaces', 'UK 123456 40156011'],
    [
      'over 30 characters as typed with spaces',
      'U  K  1  2  3  4  5  6  4  0  1  5  6  0'
    ]
  ])('isTooLongEarTagNumber refuses %s', (_description, typed) => {
    // Arrange
    // Act
    const result = isTooLongEarTagNumber(typed)

    // Assert
    expect(result).toBe(true)
  })
})
