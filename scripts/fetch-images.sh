#!/usr/bin/env bash
# Downloads every image the site loads from static.wixstatic.com into images/
# and rewrites the HTML to use the local copies.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p images
urls=$(grep -oh 'https://static.wixstatic.com/media/[^"]*' ./*.html | sort -u)
for url in $urls; do
  id=$(echo "$url" | sed -E 's#https://static.wixstatic.com/media/([^/]+)/.*#\1#' | sed -E 's/[~.].*//')
  file="images/${id}.jpg"
  [ -f "$file" ] || curl -fsSL "${url}" -o "$file"
  # use | as sed delimiter; escape & in url
  esc=$(printf '%s' "$url" | sed 's/[&|]/\\&/g')
  sed -i.bak "s|${esc}|${file}|g" ./*.html
done
rm -f ./*.html.bak
echo "Done: images saved in images/ and HTML updated."
