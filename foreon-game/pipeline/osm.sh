#!/bin/bash
# OSM 자료 다시 받기(단지 주변 넓게)
cd "$(dirname "$0")/../ref/osm"; B="37.512,127.120,37.538,127.162"
q(){ for u in https://overpass-api.de/api/interpreter https://overpass.kumi.systems/api/interpreter https://maps.mail.ru/osm/tools/overpass/api/interpreter; do for k in 1 2; do curl -s -m 100 -A 'map-fetch' --data-urlencode "data=$2" $u -o $1.tmp && python3 -c "import json;d=json.load(open('$1.tmp'));assert len(d['elements'])>3;print('$1',len(d['elements']))" 2>/dev/null && mv $1.tmp $1.json && return; sleep 4; done; done; echo "$1 실패"; }
q bld "[out:json][timeout:90];(way[building]($B);relation[building]($B););out body geom;" &
q hwy "[out:json][timeout:90];way[highway]($B);out body geom;" &
wait
q area "[out:json][timeout:90];(way[~'^(landuse|leisure|natural|amenity|waterway|barrier|man_made|railway|tourism|historic)$'~'.']($B);relation[~'^(landuse|leisure|natural|amenity)$'~'.']($B););out body geom;" &
q node "[out:json][timeout:90];node[~'^(amenity|leisure|natural|barrier|entrance|highway|tourism|shop|railway|man_made|historic|name)$'~'.'](37.519,127.132,37.530,127.146);out body;" &
wait
