document.addEventListener('DOMContentLoaded', async () => {
    const msg = document.getElementById("f-msg");
    const crtBtn = document.getElementById("f-t_crt_btn");

    const nameInput = document.getElementById("f-t_name");
    const pIdInput = document.getElementById("f-p_id");
    const descInput = document.getElementById("f-t_desc");
    const colorInput = document.getElementById("f-t_clr");
    const isGlobalInput = document.getElementById("f-t_ig");

    const createTag = async () => {
        try {
            msg.innerText = "";
        
            const name = nameInput.value.trim();
            if (name === "") {
                msg.innerText = "tag name field is required";
                return;
            }

            const rawPId = pIdInput.value.trim();
            const pId = rawPId === "" ? null : Number.parseInt(rawPId, 10);
            if (rawPId !== "" && Number.isNaN(pId)) {
                msg.innerText = "project id must be a valid number";
                return;
            }

            const desc = descInput.value.trim();
            const color = colorInput.value;
            const isGlobal = Boolean(isGlobalInput.checked);

            const res = await fetch('/api/tag/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name,
                    project_id: pId,
                    description: desc,
                    color: color,
                    global: isGlobal,
                })
            });

            if (res.ok) {
                const responseText = await res.text();
                msg.innerText = "tag created successfully: " + responseText;
            } else {
                const errorText = await res.text();
                msg.innerText = `api error (${res.status}): ${errorText}`;
                console.error("api response error", res.status, errorText);
            }
        } catch (err) {
            msg.innerText = "tag creation error";
            console.error(err);
        }
    };

    crtBtn.addEventListener('click', createTag);
});