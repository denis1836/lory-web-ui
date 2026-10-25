document.addEventListener('DOMContentLoaded', () => {
    const msg = document.getElementById("f-p_msg");
    const btn = document.getElementById("f-p_crt_btn");

    const createProject = async () => {
        const name = document.getElementById("f-p_name").value;
        const description = document.getElementById("f-p_desc").value;

        if (!name) {
            msg.innerText = "'Name' field is required";
            return;
        }

        try {
            const res = await fetch('/api/project/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name,
                    description: description
                })
            });
            
            if (res.ok) {
                const responseText = await res.text();
                msg.innerText = "project created successfully: " + responseText;
            } else {
                const errorText = await res.text();
                msg.innerText = `api error (${res.status}): ${errorText}`;
                console.error("api response error", res.status, errorText);
            }
        } catch (err) {
            msg.innerText = "conn error";
            console.error(err);
        }
    }

    btn.addEventListener('click', createProject);
})