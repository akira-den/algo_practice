#!/usr/bin/env bash

#FROM mysql:8.0.35-debian
FROM mysql:Japanese

mysql --user=root --password="$MYSQL_ROOT_PASSWORD" 

# RUN apt-get update && \
#     apt-get install locales -y && \
#     rm -rf /var/lib/apt/lists/* && \
#     echo "ja_JP.UTF-8 UTF-8" > /etc/locale.gen && \
#     locale-gen && \
#     update-locale LANG=ja_JP.UTF-8
# ENV LC_ALL=ja_JP.UTF-8
# ENV LANG=ja_JP.UTF-8
# ENV TZ=Asia/Tokyo

# RUN { \
#     echo '[mysqld]'; \
#     echo 'character-set-server=utf8mb4'; \
#     echo 'collation-server=utf8mb4_general_ci'; \
#     echo '[client]'; \
#     echo 'default-character-set=utf8mb4'; \
# } > /etc/mysql/conf.d/charset.cnf

EXPOSE 3306

<<-EOSQL
    CREATE DATABASE IF NOT EXISTS testing;
    GRANT ALL PRIVILEGES ON \`testing%\`.* TO '$MYSQL_USER'@'%';
EOSQL
