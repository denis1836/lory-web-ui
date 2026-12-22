document.addEventListener('DOMContentLoaded', () => {
    const ans = document.getElementById("f-p_msg");
    const loadBtn = document.getElementById("f-load_p_btn");
    const editBtn = document.getElementById("f-edit_p_btn");

    const pName = document.getElementById("f-p_name");
    const pDesc = document.getElementById("f-p_desc");
    const loadProject = async () => {
        ans.innerText = "";
        const pId = parseInt(document.getElementById("f-p_id").value, 10);

        if (Number.isNaN(pId)) {
            ans.innerText = "wrong project id format";
            return;
        }

        try {
            const res = await fetch(`/api/project/${pId}/info/more`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!res.ok) {
                const errorText = await res.text();
                ans.innerText = `api error (${res.status}): ${errorText}`;
                console.error("api response error", res.status, errorText);
                return;
            }

            const data = await res.json();
            const p = data.project ?? project;

            document.title = `Edit "${p.name}" - lory`
            pName.value = p.name;
            pDesc.value = p.description;
        } catch (err) {
            ans.innerText = "project data fetching error";
            console.error(err);
        }
    };

    const editProject = async () => {
        ans.innerText = "";
        const pId = parseInt(document.getElementById("f-p_id").value, 10);

        if (Number.isNaN(pId)) {
            ans.innerText = "wrong article id format";
            return;
        }

        try {
            const res = await fetch(`/api/project/edit/${pId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: pId,
                    name: pName.value,
                    description: pDesc.value,
                }),
            });

            if (!res.ok) {
                const errorText = await res.text();
                ans.innerText = `api error (${res.status}): ${errorText}`;
                console.error("api response error", res.status, errorText);
                return;
            }

            const data = await res.json();

            ans.innerText = `Project successfully edited: "${JSON.stringify(data)}"`
        } catch (err) {
            ans.innerText = "edit project error";
            console.error(err);
        }
    };

    loadBtn.addEventListener('click', loadProject);
    editBtn.addEventListener('click', editProject);
});