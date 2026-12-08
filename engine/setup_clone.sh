#!/usr/bin/env bash
# One-time per container: venv with Chatterbox for the cloned Arabic voice (about 5 min).
# Needs Hugging Face hosts allowed (huggingface.co, us.aws.cdn.hf.co); downloads use HF_HUB_DISABLE_XET=1.
set -e
V=${CLONE_VENV:-$HOME/.cache/cbvenv}
if [ ! -x "$V/bin/python" ] || ! "$V/bin/python" -c "import chatterbox" 2>/dev/null; then
  python3 -m venv "$V"
  "$V/bin/pip" install -q chatterbox-tts "setuptools<81" faster-whisper librosa
fi
echo "$V/bin/python"
