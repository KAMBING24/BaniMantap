#!/bin/bash
# Daily backup DB bani_mantap - retain 30d, encrypted with gpg
set -e
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups"
mkdir -p $BACKUP_DIR
pg_dump $DATABASE_URL | gzip | gpg --encrypt --recipient bani@mantap.id > $BACKUP_DIR/bani_mantap_$DATE.sql.gz.gpg
find $BACKUP_DIR -name "*.gpg" -mtime +30 -delete
echo "Backup done: bani_mantap_$DATE.sql.gz.gpg"
