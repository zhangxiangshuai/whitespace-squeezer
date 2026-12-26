# Whitespace Squeezer

Entry for the make.fun bounty: https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36

## What it does
`main.ts` is a fast whitespace normalizer for Node 22: it collapses runs of spaces/tabs to a single space, trims each line, and preserves blank lines and the trailing-newline state. It processes the input in a single pass over bytes for speed.

## Usage
On make.fun graders it reads each `/input/<id>.in` file and writes the normalized text to `/output/<id>.out`. Locally:

```bash
node main.ts
```

Verified against a reference implementation on randomized inputs.

## License
MIT (see LICENSE).
