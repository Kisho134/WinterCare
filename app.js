const STORAGE_KEY = "wintercare-v1";
let selectedStatus = "";

const $ = (id) => document.getElementById(id);
const readData = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
};
const saveData = (data) => localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
};
const prettyDate = () => new Intl.DateTimeFormat("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"}).format(new Date());
const safeText = (value) => String(value || "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

$("todayLabel").textContent = prettyDate();

document.querySelectorAll(".mood").forEach(button => {
  button.addEventListener("click", () => {
    selectedStatus = button.dataset.status;
    document.querySelectorAll(".mood").forEach(b => b.classList.toggle("selected", b === button));
  });
});

$("profileForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = readData();
  data.profile = {
    person: $("personName").value.trim(),
    contact: $("contactName").value.trim(),
    phone: $("contactPhone").value.trim(),
    reminder: $("reminderTime").value || "09:00"
  };
  saveData(data);
  $("profileMessage").textContent = "Care profile saved on this device.";
  render();
});

$("saveCheckin").addEventListener("click", () => {
  if (!selectedStatus) {
    $("checkinMessage").textContent = "Please select a wellness status first.";
    $("checkinMessage").style.color = "#b45309";
    return;
  }
  const data = readData();
  data.checkins = data.checkins || [];
  data.checkins.unshift({
    date: todayKey(),
    status: selectedStatus,
    note: $("note").value.trim(),
    time: new Date().toISOString()
  });
  data.checkins = data.checkins.slice(0, 30);
  saveData(data);
  $("note").value = "";
  $("checkinMessage").textContent = "Today's check-in saved successfully.";
  $("checkinMessage").style.color = "#16824a";
  render();
});

function render() {
  const data = readData();
  const profile = data.profile;
  const latestToday = (data.checkins || []).find(item => item.date === todayKey());
  if (profile) {
    $("personName").value = profile.person || "";
    $("contactName").value = profile.contact || "";
    $("contactPhone").value = profile.phone || "";
    $("reminderTime").value = profile.reminder || "09:00";
  }
  $("summaryStatus").textContent = latestToday ? latestToday.status : "No check-in yet";
  $("summaryTime").textContent = latestToday ? new Date(latestToday.time).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}) : "Not recorded";
  $("summaryReminder").textContent = profile ? `Daily at ${profile.reminder}` : "Set a daily check-in";

  if (latestToday) {
    $("alertTitle").textContent = latestToday.status === "Good" ? `${profile?.person || "User"} checked in today` : `${latestToday.status}: follow-up recommended`;
    $("alertText").textContent = latestToday.status === "Good"
      ? "Today's wellness check-in is complete. Keep in touch and check again tomorrow."
      : `A check-in was recorded${latestToday.note ? ": " + latestToday.note : ". Please contact the person to understand what support is needed."}`;
  } else {
    $("alertTitle").textContent = profile ? "Today's check-in is still pending" : "You're all set to begin";
    $("alertText").textContent = profile
      ? `No check-in has been saved for today. Reminder time: ${profile.reminder}. This is an on-screen reminder when the dashboard is opened.`
      : "Save a care profile and complete a daily check-in to see your care status here.";
  }

  const call = $("callContact");
  if (profile && profile.phone) {
    call.href = `tel:${profile.phone.replace(/[^\d+]/g,"")}`;
    call.classList.remove("disabled");
    call.removeAttribute("aria-disabled");
  } else {
    call.href = "#";
    call.classList.add("disabled");
    call.setAttribute("aria-disabled","true");
  }
}
render();
