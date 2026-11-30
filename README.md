# lis-species-cattle

Part of the Livestock Information Service (LIS), which lets livestock keepers, owners, agents and
delegates record and manage their animals.

`@defra/lis-species-cattle` is a shared npm package that holds the cattle species definition used by
the cattle microsites: the species identity, the list of cattle breeds and breed codes, and the
breed and ear tag rules the cattle journeys share.

It is a species package. The taxonomy packages (`lis-taxonomy-*`, for example home, move and
register) describe what a journey does. This package says which species it is for. A cattle
microsite combines the two, for example to build its path from `taxonomy.id` and `species.id`. The
package does not import any taxonomy package. The sibling [lis-species-sheep](https://github.com/DEFRA/lis-species-sheep)
package follows the same pattern for sheep.

Used by:

- spokes: [lis-apps-cattle-home](https://github.com/DEFRA/lis-apps-cattle-home), [lis-apps-cattle-register](https://github.com/DEFRA/lis-apps-cattle-register), [lis-apps-cattle-move](https://github.com/DEFRA/lis-apps-cattle-move), [lis-apps-cattle-death](https://github.com/DEFRA/lis-apps-cattle-death)
- fake services: [lis-fake-service](https://github.com/DEFRA/lis-fake-service) (breed-code validation and breed names)

## Installation

```bash
npm install @defra/lis-species-cattle
```

The package has no peer dependencies.

## Usage

The package has one entry point, `@defra/lis-species-cattle`.

### `species`

The species identity: `{ id: 'cattle', label: 'Cattle', summary: '...' }`. Use `species.id` to
build microsite paths.

```js
import { species } from '@defra/lis-species-cattle'

export const ROOT_PATH = buildMicrositePath(taxonomy.id, species.id)
```

### `breeds`

The canonical list of cattle breeds, as an object keyed by upper-case breed code. For example
`breeds.AA` is `'Aberdeen Angus'`. Crossbreeds have their own codes, for example `AAX` is
`'Aberdeen Angus Cross'`.

```js
import { breeds } from '@defra/lis-species-cattle'

const items = Object.entries(breeds).map(([value, text]) => ({ value, text }))
```

### `getBreedName(code)`

Returns the breed name for a breed code. The code is case-insensitive. Returns `undefined` for an
unknown code.

```js
import { getBreedName } from '@defra/lis-species-cattle'

getBreedName('aa') // 'Aberdeen Angus'
getBreedName('nope') // undefined
```

### `getBreedCode(name)`

Returns the breed code for a breed name. The name is case-insensitive, and apostrophes (straight,
curly or missing) are ignored. Returns `undefined` for an unknown name.

```js
import { getBreedCode } from '@defra/lis-species-cattle'

getBreedCode('aberdeen angus') // 'AA'
getBreedCode("Blonde D'Aquitaine") // 'BA'
```

### Breed rules for journeys

The rules the cattle journeys share for a breed typed into a breed autocomplete.

- `breedOptions`: each breed as `{ value: code, text: 'Name (CODE)' }`, in the order of `breeds`.
  Use `text` for the autocomplete's items.
- `matchBreedCode(typed)`: the code of the breed typed, or `undefined` when it names none. It
  accepts a code, a name or the list text `Name (CODE)`, in any case, with runs of spaces
  collapsed, with a straight or curly apostrophe (which must be typed: `Blonde DAquitaine` is
  `undefined`), and with a trailing `X` for `Cross`. It is for what a person typed in a form and is
  strict about the name, unlike `getBreedCode`, which takes only a name and ignores apostrophes
  whether or not they are present.
- `breedListText(breed)`: the list text `Name (CODE)` for a breed code as it is held (upper case),
  or what was given when it is not a breed code.
- `MAX_BREED_LENGTH` (50) and `isTooLongBreed(typed)`: whether a breed as typed is longer than
  `MAX_BREED_LENGTH`, counting each run of spaces as one.

```js
import { breedListText, matchBreedCode } from '@defra/lis-species-cattle'

matchBreedCode('aberdeen angus x') // 'AAX'
matchBreedCode('Aberdeen Angus (AA)') // 'AA'
breedListText('AA') // 'Aberdeen Angus (AA)'
```

### Ear tag rules

- `plainEarTag(earTagNumber)`: the ear tag number in capitals with no spaces, the form an animal
  is known by and the one two ear tag numbers are compared in.
- `MAX_EAR_TAG_LENGTH` (15), `MAX_TYPED_EAR_TAG_LENGTH` (30) and `isTooLongEarTagNumber(typed)`:
  whether an ear tag number as typed is too long, that is longer than `MAX_EAR_TAG_LENGTH` without
  its spaces, or longer than `MAX_TYPED_EAR_TAG_LENGTH` as typed.

```js
import { isTooLongEarTagNumber, plainEarTag } from '@defra/lis-species-cattle'

plainEarTag('uk 123456 301550') // 'UK123456301550'
isTooLongEarTagNumber('UK 123456 40156011') // true
```

To show an ear tag number spaced, as `UK 123456 301550`, use `formatEarTag` from
`@defra/lis-infra-ui-services/nunjucks/filters`.

## Prerequisites

- Node.js 24 (see `.nvmrc`, use `nvm use`)
- To check changes against a consuming app: a local clone of [lis-dev](https://github.com/DEFRA/lis-dev) with its one-time setup done

## Setup

### Development

```bash
nvm use
npm install
```

### Test

There are no tools to install beyond `npm install`. Tests use [Vitest](https://vitest.dev/).

## Running in development

This is a library, so it has no server of its own. To try a change in a consuming app without
publishing, link the local copy into the lis-dev stack:

```bash
cd lis-dev
.bin/sideload link species/cattle       # every installed copy now points at this repo
.bin/sideload up cattle-home            # optional: run a consumer locally with hot reload
.bin/sideload unlink species/cattle     # when done
```

## Running tests

```bash
npm test                 # unit tests
npm run test:coverage    # with coverage
npm run lint             # ESLint
npm run format:check     # Prettier
```

Before releasing a change, also run the tests of each consuming repo against the linked package.

## Pipelines

Build, versioning and publishing run in GitHub Actions (`.github/workflows`) using the shared
composite actions in [lis-github-actions](https://github.com/DEFRA/lis-github-actions):

- **Pull request to `main`**: validate (format, lint, test), Sonar analysis, version check
- **Push to a `feature/` or `hotfix/` branch**: prerelease version and tag
- **Merge to `main`**: release tag, then publish to [npm](https://www.npmjs.com/package/@defra/lis-species-cattle)

Versions come from git tags (SemVer). After a merge, wait for the publish job to finish before bumping the package in consuming repos.

### Testing the GitHub Actions workflow locally

Install [`act`](https://github.com/nektos/act) (for example `brew install act`), then run:

```bash
act -W .github/workflows/prerelease.yml
```

## Branching policy

The repo uses mainline development. Branch from `main` and name the branch:

- `feature/LREG-<ticket>-<short-kebab-description>`
- `hotfix/LREG-<ticket>-<short-kebab-description>`

`LREG` must be uppercase, because the GitHub ruleset rejects other branch names. Rebase onto `main`
rather than merging `main` in.

## Contributing to this project

- Follow the [Defra software development standards](https://github.com/DEFRA/software-development-standards).
- `npm install` sets up a pre-commit hook (Husky) that runs the security audit, format check and lint.
- Open a pull request against `main` using the PR template. CI must pass and the Sonar quality gate must be green before merge.

## Licence

THIS INFORMATION IS LICENSED UNDER THE CONDITIONS OF THE OPEN GOVERNMENT LICENCE found at:

<http://www.nationalarchives.gov.uk/doc/open-government-licence/version/3>

The following attribution statement MUST be cited in your products and applications when using this information.

> Contains public sector information licensed under the Open Government licence v3

### About the licence

The Open Government Licence (OGL) was developed by the Controller of His Majesty's Stationery Office (HMSO) to enable information providers in the public sector to license the use and re-use of their information under a common open licence.

It is designed to encourage use and re-use of information freely and flexibly, with only a few conditions.
