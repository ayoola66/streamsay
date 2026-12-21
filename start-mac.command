#!/bin/zsh -f
# Finder and Terminal use the same setup, including when Finder has a minimal PATH.
cd -- "${0:A:h}" || exit 1
export PATH="$PATH:/usr/local/bin:/opt/homebrew/bin"

fail() {
  print -u2 -r -- "$1"
  [[ -t 0 && -z "$STREAMSAY_NO_BROWSER" ]] && read -k 1 "?Press any key to close..."
  exit 1
}

# The TikTok connector is an ES module loaded by the CommonJS server.
supported_node() {
  "$1" -e 'process.exit(process.features.require_module ? 0 : 1)' >/dev/null 2>&1
}

# Install only the executable, in this user's cache. Check the executable on reuse
# as well as on first launch so an interrupted download can never become active.
install_node() {
  local version=24.24.0 arch digest cache work archive
  case "$(/usr/bin/uname -m)" in
    arm64) arch=arm64; digest=83f766c7d54f39f0f8f99bf6ae4364c1db505399c2fb270155d3d975d2789c37 ;;
    x86_64) arch=x64; digest=2e7ddcf69ddc3c213d7bf1e9d01cfa979e8b2d55473968f74c3f2f8d7de987b1 ;;
    *) fail "StreamSay needs an Intel or Apple silicon Mac." ;;
  esac
  cache="$HOME/Library/Caches/StreamSay/node-v$version-$arch"
  node_bin="$cache/node"
  if [[ -x "$node_bin" ]] && verify_node "$node_bin" "$digest" && supported_node "$node_bin"; then
    return
  fi
  echo "Downloading Node.js for StreamSay..."
  /bin/mkdir -p "$cache" && work=$(/usr/bin/mktemp -d "$cache/setup.XXXXXXXX") ||
    fail "StreamSay couldn't create its cache. Check your disk space and folder permissions."
  archive="node-v$version-darwin-$arch"
  trap "/bin/rm -rf -- ${(q)work}" EXIT
  /usr/bin/curl -q -fsSL --proto '=https' --retry 2 --connect-timeout 15 --max-time 300 \
    "https://nodejs.org/dist/v$version/$archive.tar.gz" -o "$work/node.tar.gz" ||
    fail "Couldn't download Node.js. Check your connection and open StreamSay again."
  /usr/bin/tar -xzOf "$work/node.tar.gz" "$archive/bin/node" > "$work/node" &&
    verify_node "$work/node" "$digest" ||
    fail "Couldn't verify Node.js. Open StreamSay again to retry the download."
  /bin/chmod 755 "$work/node" && supported_node "$work/node" &&
    /bin/mv -f "$work/node" "$node_bin" ||
    fail "Couldn't start Node.js. Check your macOS version and available disk space."
}

verify_node() {
  local sum
  sum=$(/usr/bin/shasum -a 256 < "$1") && [[ "${sum%% *}" == "$2" ]]
}

[[ -f server.js && -f lib/setup.js && -f package-lock.json ]] ||
  fail "Extract the entire StreamSay ZIP and keep its files together."
# Try each PATH entry and nvm without running interactive shell configuration.
node_bin=""
for candidate in "${^path[@]}"/node(N-*) "${NVM_DIR:-$HOME/.nvm}"/versions/node/*/bin/node(NOn); do
  if supported_node "$candidate"; then
    node_bin="$candidate"
    break
  fi
done
[[ -n "$node_bin" ]] || install_node
"$node_bin" lib/setup.js || fail "Setup stopped. Check your connection and disk space, then open StreamSay again."
export STREAMSAY_DESKTOP_LAUNCH=1
exec "$node_bin" server.js
