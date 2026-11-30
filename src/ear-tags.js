/**
 * The longest an ear tag number may be, not counting the spaces it is typed
 * with.
 */
export const MAX_EAR_TAG_LENGTH = 15

/**
 * The longest an ear tag number may be as typed: a space after each of its
 * characters.
 */
export const MAX_TYPED_EAR_TAG_LENGTH = 30

/**
 * @param {string} earTagNumber - as typed, or as it is held
 * @returns {string} the number in capitals with no spaces: the form an
 *   animal is known by, and the one two numbers are compared in
 */
export const plainEarTag = (earTagNumber) =>
  earTagNumber.toUpperCase().replaceAll(/\s/g, '')

/**
 * @param {string} typed - an ear tag number as typed
 * @returns {boolean} true for one too long to be an ear tag number, however
 *   it is spaced
 */
export const isTooLongEarTagNumber = (typed) =>
  plainEarTag(typed).length > MAX_EAR_TAG_LENGTH ||
  typed.length > MAX_TYPED_EAR_TAG_LENGTH
