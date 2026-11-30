import { describe, expect, test } from 'vitest'

import {
  breedListText,
  breedOptions,
  breeds,
  getBreedCode,
  getBreedName,
  isTooLongBreed,
  matchBreedCode,
  MAX_BREED_LENGTH
} from '../src/breeds.js'

describe('breeds.js', () => {
  test('breeds maps non-empty upper-case codes to non-empty names', () => {
    // Arrange
    const nonBlank = /\S/

    // Act
    const entries = Object.entries(breeds)

    // Assert
    expect(entries.length).toBeGreaterThan(0)
    for (const [code, name] of entries) {
      expect(code).toEqual(code.toUpperCase())
      expect(name).toMatch(nonBlank)
    }
  })

  test('breed names are unique ignoring case, so every name resolves to one code', () => {
    // Arrange
    const names = Object.values(breeds).map((name) => name.toLowerCase())

    // Act
    const uniqueNames = new Set(names)

    // Assert
    expect(uniqueNames.size).toBe(names.length)
  })

  test('getBreedName returns the name for a known code', () => {
    // Arrange
    const code = 'AA'

    // Act
    const result = getBreedName(code)

    // Assert
    expect(result).toEqual('Aberdeen Angus')
  })

  test('getBreedName ignores the case of the code', () => {
    // Arrange
    const code = 'aax'

    // Act
    const result = getBreedName(code)

    // Assert
    expect(result).toEqual('Aberdeen Angus Cross')
  })

  test('getBreedName returns undefined for an unknown code', () => {
    // Arrange
    const code = 'NOT-A-BREED'

    // Act
    const result = getBreedName(code)

    // Assert
    expect(result).toBeUndefined()
  })

  test('getBreedName does not resolve inherited object keys', () => {
    // Arrange
    const code = 'constructor'

    // Act
    const result = getBreedName(code)

    // Assert
    expect(result).toBeUndefined()
  })

  test('getBreedName returns undefined for a missing code', () => {
    // Arrange
    const code = undefined

    // Act
    let result, error
    try {
      result = getBreedName(code)
    } catch (e) {
      error = e
    }

    // Assert
    expect(error).toBeUndefined()
    expect(result).toBeUndefined()
  })

  test('getBreedCode returns the code for a known name', () => {
    // Arrange
    const name = 'Aberdeen Angus'

    // Act
    const result = getBreedCode(name)

    // Assert
    expect(result).toEqual('AA')
  })

  test('getBreedCode ignores the case of the name', () => {
    // Arrange
    const name = 'aberdeen ANGUS cross'

    // Act
    const result = getBreedCode(name)

    // Assert
    expect(result).toEqual('AAX')
  })

  test('getBreedCode matches a straight apostrophe against a curly one', () => {
    // Arrange
    const name = "Blonde D'Aquitaine"

    // Act
    const result = getBreedCode(name)

    // Assert
    expect(result).toEqual('BA')
  })

  test('getBreedCode matches a curly apostrophe', () => {
    // Arrange
    const name = 'blonde d’aquitaine cross'

    // Act
    const result = getBreedCode(name)

    // Assert
    expect(result).toEqual('BAX')
  })

  test('getBreedCode matches a name typed without its apostrophe', () => {
    // Arrange
    const name = 'Blonde DAquitaine'

    // Act
    const result = getBreedCode(name)

    // Assert
    expect(result).toEqual('BA')
  })

  test('breed names stay unique once apostrophes are ignored', () => {
    // Arrange
    const names = Object.values(breeds).map((name) =>
      name.toLowerCase().replace(/['‘’]/g, '')
    )

    // Act
    const uniqueNames = new Set(names)

    // Assert
    expect(uniqueNames.size).toBe(names.length)
  })

  test('getBreedCode returns undefined for an unknown name', () => {
    // Arrange
    const name = 'Not a breed'

    // Act
    const result = getBreedCode(name)

    // Assert
    expect(result).toBeUndefined()
  })

  test('getBreedCode does not resolve inherited object keys', () => {
    // Arrange
    const name = 'constructor'

    // Act
    const result = getBreedCode(name)

    // Assert
    expect(result).toBeUndefined()
  })

  test('getBreedCode returns undefined for a missing name', () => {
    // Arrange
    const name = undefined

    // Act
    let result, error
    try {
      result = getBreedCode(name)
    } catch (e) {
      error = e
    }

    // Assert
    expect(error).toBeUndefined()
    expect(result).toBeUndefined()
  })

  test('every breed round-trips through getBreedCode and getBreedName', () => {
    // Arrange
    const entries = Object.entries(breeds)

    // Act
    const result = entries.map(([, name]) => getBreedName(getBreedCode(name)))

    // Assert
    expect(result).toEqual(entries.map(([, name]) => name))
  })

  test('MAX_BREED_LENGTH is 50', () => {
    // Arrange
    // Act
    const result = MAX_BREED_LENGTH

    // Assert
    expect(result).toBe(50)
  })

  test('every breed list text fits within MAX_BREED_LENGTH', () => {
    // Arrange
    const texts = breedOptions.map(({ text }) => text)

    // Act
    const tooLong = texts.filter((text) => isTooLongBreed(text))

    // Assert
    expect(tooLong).toEqual([])
  })

  test('breedOptions shows each breed as its name and code, and submits the code', () => {
    // Arrange
    // Act
    const [first] = breedOptions

    // Assert
    expect(first).toEqual({ value: 'AA', text: 'Aberdeen Angus (AA)' })
  })

  test('breedOptions has one option per breed, in the order of breeds', () => {
    // Arrange
    const codes = Object.keys(breeds)

    // Act
    const result = breedOptions.map(({ value }) => value)

    // Assert
    expect(result).toEqual(codes)
  })

  test.each([
    ['its code', 'AA', 'AA'],
    ['its code in lower case', 'aa', 'AA'],
    ['its name', 'Aberdeen Angus', 'AA'],
    ['its name in any case and spacing', '  aberdeen   ANGUS ', 'AA'],
    [
      'its name and code, as the breed list shows it',
      'Aberdeen Angus (AA)',
      'AA'
    ],
    ['a cross by its name', 'Aberdeen Angus Cross', 'AAX'],
    ['a cross with X for Cross', 'Aberdeen Angus X', 'AAX'],
    ['a cross with a lower case x', 'aberdeen angus x', 'AAX'],
    ['a name typed with a straight apostrophe', "Blonde D'Aquitaine", 'BA'],
    ['a name typed with a curly apostrophe', 'Blonde D’Aquitaine', 'BA'],
    ['a name typed with an opening quote mark', 'Blonde D‘Aquitaine', 'BA'],
    [
      'a cross with X for Cross before its code',
      'Aberdeen Angus X (AAX)',
      'AAX'
    ],
    ['its name and code with no space between', 'Aberdeen Angus(AA)', 'AA'],
    [
      'its list text in any case and spacing',
      ' aberdeen  angus   CROSS (aax) ',
      'AAX'
    ]
  ])(
    'matchBreedCode gives the code of a breed typed as %s',
    (_description, typed, code) => {
      // Arrange
      // Act
      const result = matchBreedCode(typed)

      // Assert
      expect(result).toBe(code)
    }
  )

  test.each(['', 'Not a breed', 'Aberdeen', 'X', '__proto__', 'constructor'])(
    'matchBreedCode gives no code for %j, which names no breed',
    (typed) => {
      // Arrange
      // Act
      const result = matchBreedCode(typed)

      // Assert
      expect(result).toBeUndefined()
    }
  )

  test('matchBreedCode gives no code for a missing breed', () => {
    // Arrange
    const typed = undefined

    // Act
    let result, error
    try {
      result = matchBreedCode(typed)
    } catch (e) {
      error = e
    }

    // Assert
    expect(error).toBeUndefined()
    expect(result).toBeUndefined()
  })

  test('every breed matches from its code, its name and its list text', () => {
    // Arrange
    const entries = Object.entries(breeds)

    // Act
    const result = entries.map(([code, name]) => [
      matchBreedCode(code),
      matchBreedCode(name),
      matchBreedCode(`${name} (${code})`)
    ])

    // Assert
    expect(result).toEqual(entries.map(([code]) => [code, code, code]))
  })

  test('every breed list text matches back to its code', () => {
    // Arrange
    const codes = Object.keys(breeds)

    // Act
    const result = codes.map((code) => matchBreedCode(breedListText(code)))

    // Assert
    expect(result).toEqual(codes)
  })

  test.each([
    ["a breed's code", 'AA', 'Aberdeen Angus (AA)'],
    ['a cross', 'AAX', 'Aberdeen Angus Cross (AAX)'],
    ['what was typed for no breed', 'Not a breed', 'Not a breed'],
    ['a code in lower case, which is not a code as held', 'aa', 'aa'],
    ['an inherited object key', '__proto__', '__proto__'],
    ['another inherited object key', 'constructor', 'constructor'],
    ['nothing', '', '']
  ])('breedListText shows %s', (_description, breed, text) => {
    // Arrange
    // Act
    const result = breedListText(breed)

    // Assert
    expect(result).toBe(text)
  })

  test.each([
    ['50 characters', 'a'.repeat(50)],
    [
      '50 characters and a run of spaces',
      `${'a'.repeat(24)}${' '.repeat(10)}${'a'.repeat(25)}`
    ],
    ['a run of spaces counted as one', `Not${' '.repeat(60)}a breed`]
  ])('isTooLongBreed takes %s', (_description, typed) => {
    // Arrange
    // Act
    const result = isTooLongBreed(typed)

    // Assert
    expect(result).toBe(false)
  })

  test.each([
    ['51 characters', 'a'.repeat(51)],
    [
      '51 characters and a run of spaces',
      `${'a'.repeat(25)}${' '.repeat(10)}${'a'.repeat(25)}`
    ]
  ])('isTooLongBreed refuses %s', (_description, typed) => {
    // Arrange
    // Act
    const result = isTooLongBreed(typed)

    // Assert
    expect(result).toBe(true)
  })

  test('breedOptions and each of its items are frozen', () => {
    // Arrange
    const [first] = breedOptions

    // Act
    const frozen = [
      Object.isFrozen(breedOptions),
      Object.isFrozen(first),
      breedOptions.every((option) => Object.isFrozen(option))
    ]

    // Assert
    expect(frozen).toEqual([true, true, true])
  })

  test('matchBreedCode gives no code for an inherited object key', () => {
    // Arrange
    const typed = 'toString'

    // Act
    const result = matchBreedCode(typed)

    // Assert
    expect(result).toBeUndefined()
  })

  test('isTooLongBreed counts a space before and after the breed', () => {
    // Arrange
    const typed = ` ${'a'.repeat(50)} `

    // Act
    const result = [isTooLongBreed(typed), isTooLongBreed(typed.trim())]

    // Assert
    expect(result).toEqual([true, false])
  })
})
