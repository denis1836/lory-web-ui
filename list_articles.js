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
    const aBox = document.getElementById('arts-space');
    let html;
    try {
        const res = await fetch('/api/articles/list/all', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!res.ok) {
            throw new Error(`error fetching article list: ${res.status} - ${res.statusText}`);
        }

        const data = await res.json();
        const articles = Array.isArray(data) ? data : data.articles;

        if (!Array.isArray(articles) || articles.length === 0) {
            aBox.innerHTML = "<p>No articles.</p>";
            return;
        }

        let html = "";
        for (const a of articles) {
            if (a.content.length >= 200) {
                a.content += "...";
            }
                
            const resU = await fetch(`/api/user/${a.user_id}/info/name`, {
                method: 'GET',
                header: {
                    'Content-Type': 'application/json',
                },
            })

            if (!resU.ok) {
                throw new Error(`error fetching user name: ${resU.status} - ${resU.statusText}`);
            }

            const dataU = await resU.json();
            const user = Array.isArray(dataU) ? dataU : dataU.user;

            const resP = await fetch(`/api/project/${a.project_id}/info/name`, {
                method: 'GET',
                header: {
                    'Content-Type': 'application/json',
                },
            })

            if (!resP.ok) {
                throw new Error(`error fetching project name: ${resP.status} - ${resP.statusText}`);
            }

            const dataP = await resP.json();
            const proj = Array.isArray(dataP) ? dataP : dataP.project;

            html += `
                <div class="arts">
                    <h2>${a.title}</h2>
                    <sup><h4>project: ${proj.name}</h4></sup>
                    <p>
                        Created by: ${user.name}<br>
                        Created at: ${formatLocalShort(a.created_at)}<br>
                        Last updated at: ${formatLocalShort(a.updated_at)}<br>
                    </p>
                    <p>${a.content}</p>
                </div>
                <hr>
            `;
        }

        aBox.innerHTML = html;
    } catch (err) {
        console.error(err);
        aBox.style.color = "red";
        aBox.innerText = "Error loading article list"
    }
});

