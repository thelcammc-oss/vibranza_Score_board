// Set these values from Supabase > Project Settings > API.
// Use the Project URL and the publishable (anon) key only. Never put a
// secret/service_role key in a browser file.
const SUPABASE_URL = "https://uxkststnvjgzrafwxupy.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_TqHT3xnunny6bcqEVHTVxg_QpgxxZTa";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

function resultFromDatabase(row) {
  return {
    id: row.id,
    event: row.event,
    house: row.house,
    participant: row.participant,
    regNo: row.reg_no || "",
    rank: row.result_rank,
    points: row.points,
    date: row.event_date || "",
    remarks: row.remarks || "",
    createdAt: row.created_at
  };
}

function resultToDatabase(row) {
  return {
    event: row.event,
    house: row.house,
    participant: row.participant,
    reg_no: row.regNo || null,
    result_rank: row.rank,
    points: Number(row.points),
    event_date: row.date || null,
    remarks: row.remarks || null
  };
}
