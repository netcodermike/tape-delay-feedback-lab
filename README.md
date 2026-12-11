# Tape Delay Feedback Lab

Shape repeating echoes with delay and feedback controls and hear the result.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/tape-delay-feedback-lab/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

The dry tap starts at zero. Each later tap is one delay interval farther and its gain drops geometrically. The plot truncates below 2% gain or after fourteen taps. Audio is synthesized locally on demand.

Echo level changes the returned echoes while keeping the dry tap at full scale. Set it to zero to hear and see only the dry tap.

## Verify

Run the following command with Node.js 22 or newer.

    node --test
