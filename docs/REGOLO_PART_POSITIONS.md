# Regolo Arabic-part positions — experimental

`calculateRegoloArabicPartPositions` resolves the existing Regolo compatibility
formula offsets against caller-supplied planets, axes and cusps. It adds a
normalized `longitude` to each resolved row without changing the existing
`calculateRegoloArabicParts` offset contract. The special legacy `MC` and
night `DAIMON` reference spellings are resolved explicitly. An unresolved
reference is omitted rather than replaced by an invented position.

Inputs, including day/night sect, must be explicit. The optional previous-new-
moon longitude is never guessed: without it the two dependent entries are
omitted. The caller must provide separately computed Tyche and Daimon and the
other required planets. No ephemeris, interpretation or birth data is bundled.

The separate `virgostars-kleroi` profile was reused from local Studio-shared
commit `c6ecfde`. Its longitude-based Sun/Ascendant day/night rule is a named
legacy convention, not observed sunrise, and requires a known chart time.
Synthetic tests are compatibility evidence, not scientific validation or
distribution approval. The package remains unpublished without an outbound
license.
