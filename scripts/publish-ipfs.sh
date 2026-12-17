#!/bin/sh
# Builds the censorship-resistant version and adds it to the local IPFS node.
#
#   git clone <repo> && cd portfolio-app && sh scripts/publish-ipfs.sh
#
# - Uses local Node.js if present, otherwise falls back to Docker (node:22-alpine).
# - Needs the `ipfs` CLI (Kubo) talking to your node.
# - Prints the new CID: update the contenthash of your ENS name with it
#   (app.ens.domains -> alessandro-cavaliere.eth -> Records -> Content Hash -> ipfs://<CID>).
set -eu
cd "$(dirname "$0")/.."

echo "==> Building (IPFS flavour)"
if command -v npm >/dev/null 2>&1; then
  npm install --no-audit --no-fund
  npx vite build --mode ipfs
elif command -v docker >/dev/null 2>&1; then
  docker run --rm -v "$PWD":/app -w /app node:22-alpine \
    sh -c "npm install --no-audit --no-fund && npx vite build --mode ipfs"
else
  echo "Neither npm nor docker found: install one of them." >&2
  exit 1
fi

[ -f dist/index.html ] || { echo "dist/index.html missing, build failed" >&2; exit 1; }

if ! command -v ipfs >/dev/null 2>&1; then
  echo "ipfs CLI not found. The build is in ./dist (zip it or add it manually)." >&2
  exit 1
fi

echo "==> Adding to IPFS"
CID=$(ipfs add -r -Q --cid-version 1 --pin dist)
echo
echo "CID: $CID"
echo "Local:   http://127.0.0.1:8080/ipfs/$CID/"
echo "Gateway: https://dweb.link/ipfs/$CID/"
echo "ENS:     set contenthash to ipfs://$CID"

# Optional: also produce a zip of the build to move around
if command -v zip >/dev/null 2>&1; then
  (cd dist && zip -qr ../portfolio-ipfs-"$CID".zip .)
  echo "Zip:     portfolio-ipfs-$CID.zip"
fi
