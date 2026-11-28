// HTMLの要素を取得
const yearSelect = document.getElementById('filter-year');
const categorySelect = document.getElementById('filter-category');
const workItems = document.querySelectorAll('.work-item');

// 絞り込みを実行する関数
// 絞り込みを実行する関数
function filterWorks() {
    const selectedYear = yearSelect.value;
    const selectedCategory = categorySelect.value;

    workItems.forEach(item => {
        const itemYear = item.dataset.year;
        // 半角スペースで区切って配列（リスト）にする（例: "web design" → ["web", "design"]）
        const itemCategories = item.dataset.category.split(' ');

        // 年代が一致するか判定
        const matchYear = (selectedYear === 'all' || itemYear === selectedYear);
        // ジャンルリストの中に、選ばれたジャンルが含まれているか判定
        const matchCategory = (selectedCategory === 'all' || itemCategories.includes(selectedCategory));

        if (matchYear && matchCategory) {
            item.classList.remove('hidden'); // 表示する
        } else {
            item.classList.add('hidden');    // 隠す
        }
    });
}

// プルダウンが変更されたときに filterWorks を実行
yearSelect.addEventListener('change', filterWorks);
categorySelect.addEventListener('change', filterWorks);

