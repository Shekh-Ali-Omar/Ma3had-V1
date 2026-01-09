/**
 * Profile completion logic:
 * profileCompleted = true only if:
 * - fullName exists (trimmed)
 * - phone exists (trimmed)
 * - country exists (trimmed)
 * - avatar exists (trimmed, non-empty URL)
 */
function computeProfileCompleted(userLike) {
  const fullNameOk = !!(userLike?.fullName && String(userLike.fullName).trim());
  const phoneOk = !!(userLike?.phone && String(userLike.phone).trim());
  const countryOk = !!(userLike?.country && String(userLike.country).trim());
  const avatarOk = !!(userLike?.avatar && String(userLike.avatar).trim());

  return fullNameOk && phoneOk && countryOk && avatarOk;
}

module.exports = { computeProfileCompleted };


