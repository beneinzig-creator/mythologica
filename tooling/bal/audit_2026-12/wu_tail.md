## Suggested order

1. An engine and AI playbook pass for the 32 opponents without one, following `tooling/bal/aipilot/README.md` (playbook, trace, posture sweep). For bosses: arrive on a fixed turn or trigger.
2. Rule fixes that don't depend on numbers: the Cicones' dawn earlier, the Sirens' pass-by, Cattle's double text, Circe's hint, the Lotus Titan.
3. Rerun this audit and only then tune numbers, including Odysseus's strength and Thoth's weakness.

## Rerun

```
tooling/bal/audit_2026-12/run_full.sh      # 64 shards, about 2.5 hours on 11 cores
python3 tooling/bal/audit_2026-11/st.py "tooling/bal/audit_2026-12/data/full_*.jsonl" e
cd tooling/bal/audit_2026-12 && python3 build_report.py   # summary.json + REPORT.md
node tooling/bal/audit_2026-12/dump_opp.js tooling/n1.html opponents_dump.md
node tooling/ut79_fuzz.js tooling/n1.html 8 <seed>
```
