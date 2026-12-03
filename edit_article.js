document.addEventListener('DOMContentLoaded', () => {
    const ans = document.getElementById('f-ans');
    const loadBtn = document.getElementById("f-load_art_btn");
    const editBtn = document.getElementById('f-edit_btn');

    const titleInput = document.getElementById('f-title');
    const contentInput = document.getElementById('f-content');
    const messageInput = document.getElementById('f-message');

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
            messageInput.value = article.message ?? '';
        } catch (err) {
            ans.innerText = "conn error";
            console.error(err);
        }
    };

    const editArticle = async () => {
        ans.innerText = "";
        const articleId = parseInt(document.getElementById('f-art_id').value, 10);
        const title = titleInput.value;
        const content = contentInput.value;
        const message = messageInput.value;
        
        if(message == "") {
            ans.innerText = "enter rev message text";
            return;
        }

        if (Number.isNaN(articleId)) {
            ans.innerText = "wrong article id format";
            return;
        }

        try {
            const res = await fetch(`/api/article/edit/${articleId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: articleId,
                    title: title,
                    content: content,
                    message: message,
                }),
            });

            if (!res.ok) {
                const errorText = await res.text();
                ans.innerText = `api error (${res.status}): ${errorText}`;
                console.error("api response error", res.status, errorText);
                return;
            }

            const data = await res.json();
            const article = data.article ?? data;
            const articleRev = data.art_rev ?? data;

            ans.innerText = `Article edited, see: ID: ${article.id} | Hash: ${articleRev.content_hash}`
        } catch (err) {
            ans.innerText = "conn error";
            console.error(err);
        }
    }

    loadBtn.addEventListener('click', loadArticle);
    editBtn.addEventListener('click', editArticle)
});
