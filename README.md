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

## Echo tails (browser)

Compare the last displayed repeat as feedback changes. The preview caps at 13 repeats.

Choose **Capture A** below the workspace, adjust the controls, then choose **Capture B**. The two snapshots stay fixed while you experiment. Replace B to try another variation. A new A starts a fresh pair. Clear pair discards both without changing the current view. Captures are local to this page and disappear on reload.

![Two captured browser results](docs/comparison.webp)
