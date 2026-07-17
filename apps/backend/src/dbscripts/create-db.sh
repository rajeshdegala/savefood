#!/bin/bash

export PGPASSWORD='postgres123'

psql -h localhost -U postgres -d mahaatithi_db_v1 -f mahaatithi-db-script-create-tables.sql
psql -h localhost -U postgres -d mahaatithi_db_v1 -f mahaatithi-db-script-seed-data.sql
psql -h localhost -U postgres -d mahaatithi_db_v1 -f mahaatithi-db-script-test-data.sql
psql -h localhost -U postgres -d mahaatithi_db_v1 -f mahaatithi-db-script-materalized-views.sql

echo "Database setup complete!"