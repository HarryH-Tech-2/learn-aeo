"""Reproduce Learn AEO's counts with Python 3. Run with product_sources_responses.csv.
Nguyen et al., https://doi.org/10.57967/hf/10584 (CC BY 4.0).
Revision b45f889d11af2e9d8a3db7d3ba9fe48a879b74f1. Only derived counts are exported.
"""
from collections import Counter, defaultdict
import csv
import json
from pathlib import Path
import sys

groups = defaultdict(list)
seen = set()
with Path(sys.argv[1]).open(encoding="utf-8-sig", newline="") as source:
    for row in csv.DictReader(source):
        if row["language"] != "en":
            continue
        assert row["cell_id"] not in seen
        seen.add(row["cell_id"])
        domains = set(row["source_domains"].split(" || ")) - {""}
        assert len(domains) == int(row["n_unique_domains"])
        key = (row["provider"], row["variant"], row["topic"])
        groups[key].append(domains)

assert len(seen) == 600 and len(groups) == 120
records = []
for (platform, variant, topic), runs in sorted(groups.items()):
    assert len(runs) == 5
    appearances = Counter(domain for run in runs for domain in run)
    bins = Counter(appearances.values())
    records.append(dict(platform=platform, variant=variant, topic=topic,
                        empty=runs.count(set()), counts=[bins[i] for i in range(1, 6)]))
Path("repeat-citations.json").write_text(json.dumps(records, indent=1) + "\n", encoding="utf-8")
