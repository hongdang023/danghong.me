#!/bin/zsh
# usage: ./run_ep.sh e10   (factory + voice,music,compose,render,mix,export)
cd "$(dirname "$0")"
python3 engine/factory.py scripts/$1.json || exit 1
python3 engine/build.py $1 --steps voice,music,compose --check 2>&1 | tail -3
(cd episodes/$1/project && npx --yes hyperframes@0.9.69 render -o ../raw_video.mp4 --skill=hyperframes 2>&1 | grep -E "MB video|rror")
python3 engine/build.py $1 --steps mix,export 2>&1 | grep -E "9x16_v1.mp4|4x5_v1.mp4|rror"
ffmpeg -nostats -i out/$1/*9x16*.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:" | tail -1
