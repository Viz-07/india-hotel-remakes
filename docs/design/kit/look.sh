#!/bin/bash
# look.sh dir outprefix page W H scrolls [settle]   serves dir, shoots, stops
cd "$(dirname "$0")/../../.."; port=$((7500 + RANDOM % 400)); node docs/design/site-check/static.mjs $port="$1" & p=$!; sleep .6
node docs/design/site-check/shot.mjs "$2" "http://127.0.0.1:$port/$3" $4 $5 $6 ${7:-1800}; kill $p
