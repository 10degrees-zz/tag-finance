# TAG Finance v3 acceptance criteria

Release only after all gates are verified. Keep main and existing localStorage data unchanged during development.

| Requirement | Status |
|---|---|
| Central budget calculations and rounding | Implemented; regression tests pass |
| Annual provision vs actual cash transactions | Implemented; regression tests pass |
| Savings commitments and shortfalls | Implemented; regression tests pass |
| Vehicle maintenance overlap prevention | Implemented; regression tests pass |
| Wider responsibility and budget linkage validation | Open |
| Persistent financial review, dates, history and funding | Implemented; full UI verification open |
| Car finance and specific replacement scenarios | Implemented; regression tests pass |
| Independent living and stress scenarios | Implemented; full UI verification open |
| Editing on demand | Implemented on principal screens; full UI verification open |
| Interactive reporting and direct editing | Implemented; browser verification open |
| Contextual guidance and missing vs zero estimates | Implemented; browser verification open |
| Comprehensive responsive visual design | Open |
| Evidence-based UK guidance with source register | Open |
| Backup and legacy migration | Open: comprehensive compatibility tests |
| End-to-end browser tests | Open |
| Production deployment | Blocked until release gates pass |

## Release gates
- All agreed features implemented and tested.
- No unresolved material financial integrity defects.
- Legacy backups and local storage preserved; recovery verified.
- Desktop and mobile browser workflows verified.
- Evidence register reviewed against authoritative UK sources.
- No Open Banking or cloud synchronisation in v3.
