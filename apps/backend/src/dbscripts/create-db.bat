
psql "postgresql://postgres:postgres123@localhost/postgres" -f ddma-db-script-create-tables.sql
psql "postgresql://postgres:postgres123@localhost/postgres" -f ddma-db-script-seed-data.sql
psql "postgresql://postgres:postgres123@localhost/postgres" -f ddma-db-script-test-data.sql
psql "postgresql://postgres:postgres123@localhost/postgres" -f ddma-db-script-materalized-views.sql
