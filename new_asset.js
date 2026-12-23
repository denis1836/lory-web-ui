document.addEventListener('DOMContentLoaded', () => {
    const ans = document.getElementById('f-msg');
    const addNewAssetBtn = document.getElementById('f-add_new_a_btn');
    
    const pIdInput = document.getElementById('f-p_id');
    const aFile = document.getElementById('f-a_file');
    const aType = document.getElementById('f-a_type');
    const aComm = document.getElementById('f-a_comment');

    const addNewAsset = async () => {
        ans.style.color = '';
        ans.innerText = '';

        const pId = parseInt(pIdInput.value, 10);
        const file = aFile.files?.[0];

        if (Number.isNaN(pId) || pId <= 0) {
            ans.style.color = 'red';
            ans.innerText = 'invalid project id';
            return;
        }

        if (!file) {
            ans.style.color = 'red';
            ans.innerText = 'choose a file first';
            return;
        }

        const formData = new FormData();
        formData.append('project_id', String(pId));
        formData.append('asset_type', aType.value);
        formData.append('comment', aComm.value);
        formData.append('file', file);

        try {
            const res = await fetch('/api/assets/new', {
                method: 'POST',
                body: formData,
            });

            if (!res.ok) {
                const errText = await res.text();
                ans.style.color = 'red';
                ans.innerText = `error adding asset (${res.status}): ${errText}`;
                return;
            }

            const data = await res.json();
            ans.style.color = 'green';
            ans.innerText = data.message ?? 'asset added';
            if (data.url) {
                console.log('Uploaded asset URL:', data.url);
            }
        } catch (err) {
            ans.style.color = 'red';
            ans.innerText = 'add new asset error: ' + err;
            console.error(err);
        }
    };

    addNewAssetBtn.addEventListener('click', addNewAsset);
});
