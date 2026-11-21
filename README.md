# Tape Delay Feedback Lab

Shape repeating echoes with delay and feedback controls and hear the result.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/tape-delay-feedback-lab/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

The dry tap starts at zero. Each later tap is one delay interval farther and its gain drops geometrically. The plot truncates below 2% gain or after fourteen taps. Audio is synthesized locally on demand.

## Verify

Run the following command with Node.js 22 or newer.

    node --test
