// Lấy ở Supabase Dashboard > Project Settings > API.
// publishable key là key public (được phép lộ ra trình duyệt); quyền thật do RLS trong schema.sql quyết định.
// KHÔNG bao giờ dán service_role key vào đây.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

export const supabase = createClient(
  'https://uugnkltemrzcvhnkmuuw.supabase.co',
  'sb_publishable_Tws0w77TTikoXIQfxmtutg_02Jv3-DM'
);
