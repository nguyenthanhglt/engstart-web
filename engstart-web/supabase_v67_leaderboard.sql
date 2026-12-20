-- Chạy một lần trong SQL Editor để chia sẻ linh vật và khung trên các điểm mới.
-- Chỉ lưu mã có sẵn trong Shop. Giữ nguyên điểm cũ và các chính sách RLS.
alter table public.engstart_leaderboard
  add column if not exists mascot_id varchar(24),
  add column if not exists frame_id varchar(16);
