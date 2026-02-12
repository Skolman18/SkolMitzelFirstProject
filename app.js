const coachingPools = {
  nfl: [
    { name: "Andy Reid", role: "Head Coach", team: "Kansas City Chiefs" },
    { name: "Ben Johnson", role: "Head Coach", team: "Chicago Bears" },
    { name: "Sean McVay", role: "Head Coach", team: "Los Angeles Rams" },
    { name: "Kyle Shanahan", role: "Head Coach", team: "San Francisco 49ers" },
    { name: "Bobby Slowik", role: "Offensive Coordinator", team: "Houston Texans" },
    { name: "Todd Monken", role: "Offensive Coordinator", team: "Baltimore Ravens" },
    { name: "Brian Flores", role: "Defensive Coordinator", team: "Minnesota Vikings" },
    { name: "Jesse Minter", role: "Defensive Coordinator", team: "Los Angeles Chargers" },
    { name: "Dave Toub", role: "Special Teams Coordinator", team: "Kansas City Chiefs" },
    { name: "Ken Dorsey", role: "Quarterbacks Coach", team: "Dallas Cowboys" },
    { name: "Bill Callahan", role: "Offensive Line Coach", team: "Tennessee Titans" },
  ],
  college: [
    { name: "Kirby Smart", role: "Head Coach", team: "Georgia" },
    { name: "Kalen DeBoer", role: "Head Coach", team: "Alabama" },
    { name: "Dan Lanning", role: "Head Coach", team: "Oregon" },
    { name: "Ryan Day", role: "Head Coach", team: "Ohio State" },
    { name: "Mike Denbrock", role: "Offensive Coordinator", team: "Notre Dame" },
    { name: "Will Stein", role: "Offensive Coordinator", team: "Oregon" },
    { name: "Glenn Schumann", role: "Defensive Coordinator", team: "Georgia" },
    { name: "Jim Knowles", role: "Defensive Coordinator", team: "Ohio State" },
    { name: "Jeff Banks", role: "Special Teams Coordinator", team: "Texas" },
    { name: "G.J. Kinne", role: "Quarterbacks Coach", team: "Texas State" },
    { name: "Phil Trautwein", role: "Offensive Line Coach", team: "Penn State" },
  ],
};

const staffRoles = [
  "Head Coach",
  "Offensive Coordinator",
  "Defensive Coordinator",
  "Special Teams Coordinator",
  "Quarterbacks Coach",
  "Offensive Line Coach",
];

const state = {
  source: "nfl",
  search: "",
  roleFilter: "all",
  idealStaff: Object.fromEntries(staffRoles.map((role) => [role, null])),
};

const coachList = document.getElementById("coachList");
const roleFilter = document.getElementById("roleFilter");
const searchInput = document.getElementById("searchInput");
const idealStaffList = document.getElementById("idealStaff");
const summary = document.getElementById("summary");
const template = document.getElementById("coachItemTemplate");

function renderRoleOptions() {
  const uniqueRoles = [...new Set(Object.values(coachingPools).flat().map((coach) => coach.role))];
  uniqueRoles.forEach((role) => {
    const option = document.createElement("option");
    option.value = role;
    option.textContent = role;
    roleFilter.append(option);
  });
}

function getFilteredCoaches() {
  return coachingPools[state.source].filter((coach) => {
    const searchHaystack = `${coach.name} ${coach.team} ${coach.role}`.toLowerCase();
    const matchesSearch = searchHaystack.includes(state.search.toLowerCase());
    const matchesRole = state.roleFilter === "all" || coach.role === state.roleFilter;
    return matchesSearch && matchesRole;
  });
}

function renderCoachPool() {
  coachList.innerHTML = "";
  const coaches = getFilteredCoaches();

  if (!coaches.length) {
    coachList.innerHTML = `<li class="empty">No coaches found with the current filters.</li>`;
    return;
  }

  coaches.forEach((coach) => {
    const item = template.content.firstElementChild.cloneNode(true);
    item.querySelector(".coach-name").textContent = coach.name;
    item.querySelector(".coach-meta").textContent = `${coach.role} • ${coach.team}`;
    item.querySelector(".add-btn").addEventListener("click", () => {
      state.idealStaff[coach.role] = coach;
      renderIdealStaff();
    });
    coachList.append(item);
  });
}

function renderIdealStaff() {
  idealStaffList.innerHTML = "";

  staffRoles.forEach((role) => {
    const li = document.createElement("li");
    li.className = "ideal-item";

    const selectedCoach = state.idealStaff[role];

    li.innerHTML = `
      <div>
        <p class="role-name">${role}</p>
        <p class="staff-meta">${
          selectedCoach ? `${selectedCoach.name} • ${selectedCoach.team}` : "Open position"
        }</p>
      </div>
      ${
        selectedCoach
          ? '<button class="remove-btn" type="button">Remove</button>'
          : '<span class="staff-meta">Add a coach</span>'
      }
    `;

    if (selectedCoach) {
      li.querySelector(".remove-btn").addEventListener("click", () => {
        state.idealStaff[role] = null;
        renderIdealStaff();
      });
    }

    idealStaffList.append(li);
  });

  const selectedCount = Object.values(state.idealStaff).filter(Boolean).length;
  summary.textContent = `You have filled ${selectedCount} of ${staffRoles.length} positions.`;
}

function setupListeners() {
  document.querySelectorAll(".source-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.source = btn.dataset.source;
      document.querySelectorAll(".source-btn").forEach((sourceBtn) => {
        sourceBtn.classList.toggle("active", sourceBtn === btn);
        sourceBtn.setAttribute("aria-selected", String(sourceBtn === btn));
      });
      renderCoachPool();
    });
  });

  searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderCoachPool();
  });

  roleFilter.addEventListener("change", (event) => {
    state.roleFilter = event.target.value;
    renderCoachPool();
  });

  document.getElementById("clearBtn").addEventListener("click", () => {
    state.idealStaff = Object.fromEntries(staffRoles.map((role) => [role, null]));
    renderIdealStaff();
  });
}

renderRoleOptions();
setupListeners();
renderCoachPool();
renderIdealStaff();
