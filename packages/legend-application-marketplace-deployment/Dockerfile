FROM finos/legend-shared-server:1.0.7
COPY dist/marketplace /app/bin/webapp-content/web/marketplace/

RUN mkdir -p /config
COPY docker/server-config.json /config/server-config.json
COPY docker/config.json /config/config.json
COPY docker/entrypoint.sh /entrypoint.sh

CMD /entrypoint.sh
