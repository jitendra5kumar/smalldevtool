#!/bin/sh
# Backs up the database to a compressed file and deletes backups older than KEEP_DAYS.
# Needs the MongoDB Database Tools (mongodump).
#
#   MONGO_URL="..." infra/backup-mongo.sh [folder]
#
# Restore: mongorestore --uri "..." --gzip --archive=<file>
set -eu
umask 077
: "${MONGO_URL:?Set MONGO_URL}"
dir="${1:-backups}"
mkdir -p "$dir"
file="$dir/smalldevtool-$(date -u +%Y%m%d-%H%M%S).archive.gz"
config="$(mktemp)"
trap 'rm -f "$config" "$file.part"' EXIT
# In a file, so that the password does not appear in the process list.
printf "uri: '%s'\n" "$(printf %s "$MONGO_URL" | sed "s/'/''/g")" > "$config"
mongodump --config "$config" --gzip --archive="$file.part"
[ -s "$file.part" ] || { echo "The backup is empty" >&2; exit 1; }
mv "$file.part" "$file"
find "$dir" -name 'smalldevtool-*.archive.gz' -mtime "+${KEEP_DAYS:-14}" -delete
echo "Saved $file"
