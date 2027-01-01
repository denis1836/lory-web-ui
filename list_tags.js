function formatLocalShort(isoString) {
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) {
    throw new Error(`invalid date: ${isoString}`);
  }

  const pad = (n) => String(n).padStart(2, "0");

  return (
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ` +
    `${pad(d.getHours())}:${pad(d.getMinutes())}`
  );
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

document.addEventListener('DOMContentLoaded', async () => {
    const tBox = document.getElementById("tags_space");

    const pIdInput = document.getElementById('f-t_pid');
    const nameInput = document.getElementById('f-t_name');
    const descInput = document.getElementById('f-t_desc');
    const colorInput = document.getElementById('f-t_color');
    const colorAllInput = document.getElementById('f-t_colors_all');
    const globalInput = document.getElementById('f-t_ig');

    const listTagsBtn = document.getElementById("f-t_list_btn");

    const listTags = async () => {
        tBox.innerHTML = "";
        tBox.style.color = "black";

        const pId = parseInt(pIdInput.value, 10);
        const color = colorAllInput.checked ? null : (colorInput.value.trim() || null);

        const payload = {
            project_id: pId || null,
            name: nameInput.value.trim() || null,
            description: descInput.value.trim() || null,
            color: color,
            global: Boolean(globalInput.checked),
        };

        try {
            const res = await fetch('/api/tags/list', {
                method: 'QUERY',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                throw new Error(`error fetching tags list: ${res.status} - ${res.statusText}`);
            }

            const data = await res.json();
            const tags = Array.isArray(data) ? data : data.tags;

            if (!Array.isArray(tags) || tags.length === 0) {
                tBox.innerHTML = "<p>No tags.</p>";
                return;
            }

            let html = "";
            for (const t of tags) {
                let desc = t.description ?? "";
                if (desc.length >= 100) {
                    desc += "...";
                }

                const badgeColor = /^#[0-9a-fA-F]{3,8}$/.test(t.color ?? "") ? t.color : "#000000";
                const projectText = t.project_id == null ? "none (unassigned)" : t.project_id;

                html += `
                    <div class="tags">
                        <span class="tag_color" style="background-color: ${badgeColor};">color</span>
                        <div class="tag_details">
                            <h4>${escapeHtml(t.name)} [id: ${t.id}]</h4>
                            <p>
                                project_id: ${escapeHtml(projectText)}<br>
                                color: ${escapeHtml(t.color ?? "")}<br>
                                global: ${t.global ? "yes" : "no"}<br>
                                Created at: ${formatLocalShort(t.created_at)}
                            </p>
                            <p>${escapeHtml(desc)}</p>
                        </div>
                    </div>
                    <hr>
                `;
            }

            tBox.innerHTML = html;
        } catch (err) {
            console.error(err);
            tBox.style.color = "red";
            tBox.innerText = "Error loading tags list: " + err;
        }
    };

    const syncColorDisplay = () => {
        colorInput.style.display = colorAllInput.checked ? "none" : "";
    };

    listTagsBtn.addEventListener('click', listTags);
    colorAllInput.addEventListener("change", syncColorDisplay);
    
    syncColorDisplay();
});
