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
    const aBox = document.getElementById("ast_space");

    const pIdInput = document.getElementById('f-a_pid');
    const uIdInput = document.getElementById('f-a_uid');
    const assetType = document.getElementById('f-a_type');
    const comment = document.getElementById('f-a_comment');

    const listAssetsBtn = document.getElementById("f-a_list_btn");
    
    const listAssets = async () => {
        aBox.innerHTML = "";
        aBox.style.color = "black";

        const pId = parseInt(pIdInput.value, 10);
        const uId = parseInt(uIdInput.value, 10);

        const payload = {
            project_id: pId || null,
            user_id: uId || null,
            asset_type: assetType.value.trim() || null,
            comment: comment.value.trim() || null,
        };
        if (assetType.value.trim() == "all") {
            payload.asset_type = null;
        }
        try {
            const res = await fetch('/api/assets/list', {
                method: 'QUERY',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                throw new Error(`error fetching assets list: ${res.status} - ${res.statusText}`);
            }

            const data = await res.json();
            const assets = Array.isArray(data) ? data : data.assets;

            if (!Array.isArray(assets) || assets.length === 0) {
                aBox.innerHTML = "<p>No assets.</p>";
                return;
            }

            let html = "";
            for (const a of assets) {
                if (a.comment.length >= 100) {
                    a.comment += "...";

                }

                const resU = await fetch(`/api/user/${a.user_id}/info/name`);
                if (!resU.ok) {
                    throw new Error(`error fetching user name: ${resU.status} - ${resU.statusText}`);
                }

                const dataU = await resU.json();
                const user = Array.isArray(dataU) ? dataU[0] : dataU.user;

                let mediaHtml = "";
                if (a.asset_type === "photo" || a.asset_type === "sketch") {
                    const imagePath = `/media/uploads/assets/${a.asset_type}/${a.hash}.png`;
                    mediaHtml = `<img src="${imagePath}" alt="${a.asset_type} ${a.hash}">`;
                } else if (a.asset_type === "video") {
                    const videoPath = `/media/uploads/assets/video/${a.hash}.mp4`;
                    mediaHtml = `<video src="${videoPath}" controls preload="metadata"></video>`;
                } else {
                    throw new Error(`wrong asset type: ${a.asset_type} for asset: ${a.ast_id}`);
                }

                html += `
                    <div class="assets">
                        ${mediaHtml}
                        <div class="asset_details">
                            <h4>Added by: ${user.name} [uid: ${a.user_id}]</h4>
                            <p>
                                asset id: ${a.ast_id}<br>
                                hash: ${a.hash}<br>
                                asset_type: ${a.asset_type}<br>
                                Created at: ${formatLocalShort(a.created_at)}
                            </p>
                            <p>${a.comment}</p>
                        </div>
                    </div>
                    <hr>
                `;
            }

            aBox.innerHTML = html;
        } catch (err) {
            console.error(err);
            aBox.style.color = "red";
            aBox.innerText = "Error loading projects list: " + err;
        }
    };

    listAssetsBtn.addEventListener('click', listAssets);
});