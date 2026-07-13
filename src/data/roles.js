// Maps internal role keys to the badge label shown on cards & modals.
// `null` (no role) maps to no badge.
export const ROLE_LABELS = {
  ketua: "Ketua Kelas",
  wakil_ketua: "Wakil Ketua",
  bendahara_1: "Bendahara I",
  bendahara_2: "Bendahara II",
  sekretaris_1: "Sekretaris I",
  sekretaris_2: "Sekretaris II",
  seksi_perlengkapan_1: "Perlengkapan I",
  seksi_perlengkapan_2: "Perlengkapan II",
  seksi_kesehatan_1: "Kesehatan I",
  seksi_kesehatan_2: "Kesehatan II",
  seksi_olahraga_1: "Olahraga I",
  seksi_olahraga_2: "Olahraga II",
  seksi_kebersihan_1: "Kebersihan I",
  seksi_kebersihan_2: "Kebersihan II",
  keamanan_1: "Keamanan I",
  keamanan_2: "Keamanan II",
};

export function roleLabel(role) {
  if (!role) return null;
  return ROLE_LABELS[role] ?? null;
}
