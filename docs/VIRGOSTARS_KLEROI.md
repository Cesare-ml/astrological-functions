# VirgoStars legacy kleroi

Status: **IMPLEMENTED_ISOLATED**. The experimental `virgostars-kleroi` subpath reproduces the VirgoStars-owned legacy calculation in `backend/services/astrology/func.js`: four luminary lots (Daimon, Tyche, Ananke, Basis) and five planetary lots (Eros, Hermes, Tolma, Nike, Nemesi). Positions and Ascendant must be explicit, tropical and from one chart with known birth time; unavailable planets produce no corresponding lot.

The legacy sect rule uses the Sun's longitude relative to the Ascendant: `[0°,180°)` is night and `[180°,360°)` is day. This is a compatibility rule, not an independently computed solar altitude or a claim that it matches every traditional convention, especially near the horizon. The separate `classical-lots` module instead requires an externally established sect. Results contain symbolic facts only, not prose. Local synthetic tests do not establish astronomical accuracy or UI integration.
