# Candidate engine evaluation — not approved for production

Candidate: @spensercai/qimen-rs 0.2.1 (MIT). Reviewed upstream main commit c4e7fb140402245a3dc3409b362d6ccaad60755b; package contents must independently be verified by CI. No dependency added to production. Two user-supplied Congzhen screenshots transcribed as separate fixtures, no original screenshots or proprietary assets committed. Default test convention UTC+8 civil time, zi_start, always_kun, Tianqin follows Tianrui; midnight comparison is explicit, neither day boundary nor true solar time is finally approved by instructor. Minute-of-term check follows screenshot and may reveal rounding or ephemeris differences; do not suppress mismatches.

Upstream: https://github.com/SpenserCai/qimen-rs
License: https://github.com/SpenserCai/qimen-rs/blob/c4e7fb140402245a3dc3409b362d6ccaad60755b/LICENSE
Source reviewed: crates/qimen-core/src/engine.rs, crates/qimen-core/src/extensions/placement.rs, crates/qimen-calendar/src/calculation.rs, docs/algorithm-sources.md, bindings/node/README.md.

Release gate: compare full raw results and independent screenshots; confirm date/term boundary convention, additional cases including hidden stem fallback, all eighteen ju, zi hour, and deployment platform compatibility. MIT requires retention of original copyright and license; review dependencies before distribution. Passing two fixtures does not prove general correctness. No production changes or automatic merge.
