const OWNER_KEY = "zelloo_no_track";

// Opening any page with ?notrack=1 once marks this device as the owner's; ?notrack=0 undoes it.
export function isOwnerDevice() {
  try {
    const flag = new URLSearchParams(window.location.search).get("notrack");
    if (flag === "1") window.localStorage.setItem(OWNER_KEY, "1");
    if (flag === "0") window.localStorage.removeItem(OWNER_KEY);
    return window.localStorage.getItem(OWNER_KEY) === "1";
  } catch {
    return false;
  }
}
