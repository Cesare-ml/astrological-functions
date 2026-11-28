# Studio stellar contact compatibility (experimental)

`calculateVirgoStarsStudioStarContacts` is an opt-in pure geometry profile in
`astrological-functions/virgostars-star-contacts`. It preserves the strict
orb and horizon/azimuth ordering used by the local Studio compatibility code
at `virgostars-desktop` commit `aea1bcd` and its shared-functions ancestor
`c6ecfde`. It is distinct from the existing inclusive
`calculateVirgoStarsStarContacts` API; that API is unchanged.

Inputs are caller-provided longitude, true altitude and north-through-east
azimuth in degrees, a map of point longitudes and an explicit orb in (0, 30].
Contacts are strict: a separation exactly equal to the orb is excluded.
Within the horizon band, east is AS and west is DS; otherwise azimuth near
180 is labelled MC and near 0 IC, in that order. The caller must explicitly
convert any south-through-west azimuth and decide which points participate.

This legacy azimuth convention is a compatibility rule, not independent
astronomical validation: meridian labels can be misleading for circumpolar
stars. No catalogue, astronomy, provenance or interpretation is supplied.
Synthetic unit tests establish the described behavior only. The package is
unpublished, without an outbound reuse license; this adds no release rights.
