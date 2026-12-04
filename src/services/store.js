import { createClient } from "@supabase/supabase-js";
const url = import.meta.env.VITE_SUPABASE_URL,
  key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = url && key ? createClient(url, key) : null;
export const blank = () => ({
  profile: {
    name: "",
    education: "Undergraduate",
    degree: "",
    field: "",
    interests: "",
    weekly: 8,
    onboarded: false,
  },
  skills: {},
  favorites: [],
  target: null,
  roadmaps: [],
  active: null,
  activity: [],
});
export async function loadRemote(id) {
  const { data, error } = await supabase
    .from("profiles")
    .select("data,revision")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data
    ? { state: data.data, revision: data.revision }
    : { state: blank(), revision: 0 };
}
export async function saveRemote(state, revision) {
  const { data, error } = await supabase.rpc("save_workspace", {
    payload: state,
    expected_revision: revision,
  });
  if (error) throw error;
  return data;
}
const LOCAL = "gyanomirai-local-v1";
export function loadLocal() {
  const raw = localStorage.getItem(LOCAL);
  if (!raw) return blank();
  const s = JSON.parse(raw);
  if (!s.profile || !Array.isArray(s.roadmaps) || !s.skills)
    throw Error(
      "Local data is invalid. Export or clear browser data before retrying.",
    );
  return s;
}
export function saveLocal(state) {
  localStorage.setItem(LOCAL, JSON.stringify(state));
}
