document.addEventListener('DOMContentLoaded', () => {
    const ans = document.getElementById('f-ans'); 
    const loadBtn = document.getElementById("f-load_art_btn");
    const editBtn = document.getElementById('f-edit_btn');

    const loadArticle = async () => {
        const articleId = parseInt(document.getElementById('f-art_id').value, 10);
        let title = document.getElementById('f-title').value;
        let content = document.getElementById('f-content').value;

        try {
            const res = await fetch(`/api/article/${articleId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!res.ok) {
                const errorText = await res.text();
                ans.innerText = `api error (${res.status}): ${errorText}`;
                console.error("api response error", res.status, errorText);
            }

            const data = res.json();
            title = data.title;
            content = data.content;
        } catch (err) {
            ans.innerText = "conn error";
            console.error(err);
        }
    };

    const editArticle = async () => {
        ans.innerText = "Not implemented";
    }

    loadBtn.addEventListener('click', loadArticle);
    editBtn.addEventListener('click', editArticle)
});