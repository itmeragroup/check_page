// Lấy username/ID page từ link Facebook. Trả null nếu không phải link Facebook.
// facebook.com/abc, m.facebook.com/abc/?ref=x, fb.com/abc, profile.php?id=123, /pages/ten/123
export function pageKey(input) {
  let s = (input || '').trim();
  if (!s) return null;
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
  let u;
  try { u = new URL(s); } catch { return null; }
  if (!/(^|\.)(facebook\.com|fb\.com)$/i.test(u.hostname)) return null;
  const id = u.searchParams.get('id');
  if (id) return id.toLowerCase();
  const parts = u.pathname.split('/').filter(Boolean);
  if (!parts.length) return null;
  return (parts[0].toLowerCase() === 'pages' ? parts[parts.length - 1] : parts[0]).toLowerCase();
}
