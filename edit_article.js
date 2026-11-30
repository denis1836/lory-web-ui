document.addEventListener('DOMContentLoaded', () => {
    const ans = document.getElementById('f-ans');
    const loadBtn = document.getElementById("f-load_art_btn");
    const editBtn = document.getElementById('f-edit_btn');

    const titleInput = document.getElementById('f-title');
    const contentInput = document.getElementById('f-content');
    
    const loadArticle = async () => {
        ans.innerText = "";
        const articleId = parseInt(document.getElementById('f-art_id').value, 10);

        if (Number.isNaN(articleId)) {
            ans.innerText = "wrong article id format";
            return;
        }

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
                return;
            }

            const data = await res.json();
            const article = data.article ?? data;
            
            document.title = `Edit "${article.title}" - lory`;
            titleInput.value = article.title ?? '';
            contentInput.value = article.content ?? '';
        } catch (err) {
            ans.innerText = "conn error";
            console.error(err);
        }
    };

    const editArticle = async () => {
        ans.innerText = "";
        const articleId = parseInt(document.getElementById('f-art_id').value, 10);

        if (Number.isNaN(articleId)) {
            ans.innerText = "wrong article id format";
            return;
        }

        ans.innerText = "Not implemented";
    }

    loadBtn.addEventListener('click', loadArticle);
    editBtn.addEventListener('click', editArticle)
});