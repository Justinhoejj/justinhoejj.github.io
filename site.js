const grid = document.querySelector("#project-grid");
const template = document.querySelector("#project-card");
const filters = document.querySelector("#filters");
const status = document.querySelector("#filter-status");
const detail = document.querySelector("#project-detail");
const detailPrefix = "#project/";
const records = new Map();
let trigger;
let originalHash;

for (const project of projects) {
  const card = template.content.firstElementChild.cloneNode(true);
  const link = card.querySelector(".project-link");
  const detailUrl = detailPrefix + project.id;
  if (project.launch) {
    link.href = project.launch.url;
    link.querySelector(".project-action").textContent = project.launch.label;
    const more = document.createElement("a");
    more.href = detailUrl;
    more.className = "project-details";
    more.setAttribute("aria-label", "Details about " + project.name);
    more.setAttribute("aria-haspopup", "dialog");
    more.textContent = "Details";
    card.append(more);
  } else {
    link.href = detailUrl;
    link.setAttribute("aria-haspopup", "dialog");
  }
  link.setAttribute("aria-labelledby", "title-" + project.id);
  const visual = card.querySelector(".project-visual");
  visual.classList.add("theme-" + project.theme);
  project.mark.forEach((word) => {
    const node = document.createElement("span");
    node.textContent = word;
    visual.firstElementChild.append(node);
  });
  card.querySelector(".project-category").textContent = project.category;
  card.querySelector(".project-year").textContent = project.year;
  const title = card.querySelector("h3");
  title.id = "title-" + project.id;
  title.textContent = project.name;
  card.querySelector(".project-copy p").textContent = project.summary;
  records.set(project.id, { project, card, link });
  grid.append(card);
}

const categories = ["All", ...new Set(projects.map((project) => project.category))];
for (const category of categories) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.category = category;
  button.textContent = category;
  button.setAttribute("aria-pressed", String(category === "All"));
  filters.append(button);
}
filters.hidden = categories.length < 3;

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const category = button.dataset.category;
  let shown = 0;
  for (const { project, card } of records.values()) {
    card.hidden = category !== "All" && project.category !== category;
    if (!card.hidden) shown++;
  }
  for (const filter of filters.children) {
    filter.setAttribute("aria-pressed", String(filter === button));
  }
  status.textContent = shown === 1 ? "Showing 1 project" : "Showing " + shown + " projects";
});

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#project/"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  originalHash = location.hash;
  trigger = link;
});

function syncProject() {
  const id = location.hash.startsWith(detailPrefix) ? location.hash.slice(detailPrefix.length) : "";
  const record = records.get(id);
  if (!record) {
    if (detail.open) detail.close();
    return;
  }

  const { project } = record;
  detail.querySelector(".detail-meta").textContent = [project.category, project.year].filter(Boolean).join(" / ");
  detail.querySelector("h2").textContent = project.name;
  detail.querySelector(".detail-body").textContent = project.detail;
  detail.querySelector(".detail-tags").replaceChildren(...project.tags.map((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    return item;
  }));
  const links = project.launch ? [project.launch, ...project.links] : project.links;
  detail.querySelector(".detail-links").replaceChildren(...links.map(({ label, url }, index) => {
    const link = document.createElement("a");
    link.textContent = label;
    link.href = url;
    link.className = index ? "button button-quiet" : "button button-dark";
    return link;
  }));
  if (!detail.open) detail.showModal();
}

detail.addEventListener("close", () => {
  if (location.hash.startsWith(detailPrefix)) {
    const url = originalHash || (trigger ? location.pathname + location.search : "#projects");
    history.replaceState(null, "", url);
  }
  if (trigger) trigger.focus({ preventScroll: true });
  trigger = undefined;
  originalHash = undefined;
});

window.addEventListener("hashchange", syncProject);
syncProject();

const repositoryList = document.querySelector("#repo-list");
for (const repository of repositories) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = repository.url;
  link.textContent = repository.name;
  item.append(link);
  const labels = [repository.language, repository.fork ? "Fork" : null].filter(Boolean);
  if (labels.length) {
    const meta = document.createElement("span");
    meta.textContent = labels.join(" / ");
    item.append(meta);
  }
  repositoryList.append(item);
}
document.querySelector("#repo-count").textContent = repositories.length;
document.querySelector("#repositories").hidden = repositories.length === 0;

function initializeSkillRadar(radar) {
  const canvas = radar.querySelector("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;

  const maxRating = 5;
  const labels = [...radar.querySelectorAll(".radar-labels li")];
  const axes = labels.map((label, index) => {
    const angle = -Math.PI / 2 + (index - 0.5) * 2 * Math.PI / labels.length;
    return {
      label,
      rating: Number(label.querySelector("data").value),
      x: Math.cos(angle),
      y: Math.sin(angle),
    };
  });

  function drawChart() {
    const { width, height } = radar.getBoundingClientRect();
    if (!width || !height) return;

    const pixelRatio = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);

    const centerX = width / 2;
    const centerY = height / 2;
    const labelPadding = 3;
    const bottomLabelClearance = Math.max(0, (260 - width) * 0.36);
    const labelGap = (axis) => axis.y > 0.99 ? 24 + bottomLabelClearance : 24;
    const radiusLimits = axes.flatMap((axis) => {
      const { label, x, y } = axis;
      const horizontalLimit = (centerX - label.offsetWidth / 2 - labelPadding) / Math.abs(x);
      const verticalLimit = (centerY - label.offsetHeight / 2 - labelPadding) / Math.abs(y);
      return [horizontalLimit - labelGap(axis), verticalLimit - labelGap(axis)];
    });
    const radius = Math.max(0, Math.min(width * .35, height * .37, ...radiusLimits));
    const pointOnAxis = (axis, distance) => ({
      x: centerX + axis.x * distance,
      y: centerY + axis.y * distance,
    });

    function tracePolygon(points) {
      context.beginPath();
      context.moveTo(points[0].x, points[0].y);
      for (const { x, y } of points.slice(1)) context.lineTo(x, y);
      context.closePath();
    }

    context.lineWidth = 1;
    for (let level = 1; level <= maxRating; level++) {
      tracePolygon(axes.map((axis) => pointOnAxis(axis, radius * level / maxRating)));
      context.strokeStyle = level === maxRating ? "#7891b3" : "#4c6485";
      context.stroke();
    }

    context.beginPath();
    for (const axis of axes) {
      const edge = pointOnAxis(axis, radius);
      context.moveTo(centerX, centerY);
      context.lineTo(edge.x, edge.y);

      const labelPosition = pointOnAxis(axis, radius + labelGap(axis));
      axis.label.style.left = labelPosition.x + "px";
      axis.label.style.top = labelPosition.y + "px";
    }
    context.strokeStyle = "#4c6485";
    context.stroke();

    const ratings = axes.map((axis) => pointOnAxis(axis, radius * axis.rating / maxRating));
    tracePolygon(ratings);
    context.fillStyle = "#75b5f94f";
    context.fill();
    context.strokeStyle = "#a8d4ff";
    context.lineWidth = 2;
    context.stroke();

    context.fillStyle = "#dcecff";
    for (const point of ratings) {
      context.beginPath();
      context.arc(point.x, point.y, 3, 0, 2 * Math.PI);
      context.fill();
    }
  }

  radar.classList.add("is-plotted");
  const observer = new ResizeObserver(drawChart);
  observer.observe(radar);
  document.fonts.ready.then(drawChart);
  drawChart();
}

initializeSkillRadar(document.querySelector(".skill-radar"));
