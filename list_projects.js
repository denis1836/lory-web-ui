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


document.addEventListener('DOMContentLoaded', async () => {
    const pBox = document.getElementById('prjs-space')

    try {
        const res = await fetch('/api/projects/all', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!res.ok) {
            throw new Error(`error fetching projects list: ${res.status} - ${res.statusText}`);
        }

        const data = await res.json();
        const projects = Array.isArray(data) ? data : data.projects;

        if (!Array.isArray(projects) || projects.length === 0) {
            pBox.innerHTML = "<p>No projects.</p>";
            return;
        }

        let html = "";
        for (const p of projects) {
            html += `
                <div class="prjs">
                    <h2>${p.name}</h2>
                    <sup><h4>Owner: ${p.owner_id}</h4></sup>
                    <p>
                        id: ${p.id}<br>
                        Created at: ${formatLocalShort(p.created_at)}<br>
                    </p>
                    <p>${p.description}</p>
                </div>
                <hr>
            `;
        }

        pBox.innerHTML = html;
    } catch (err) {
        console.error(err);
        pBox.style.color = "red";
        pBox.innerText = "Error loading projects list"
    }
});