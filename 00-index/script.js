
const homeworks = [
    {
        num: '00',
        title: 'index',
        note: 'Сам файл индекса',
        subject: 'index',
        date: '01.11',
        url: './index.html'
    }
];

function renderList() {
    const listContainer = document.getElementById('hw-list');
    
    listContainer.innerHTML = homeworks.map(item => `
        <a href="${item.url}" class="hw-item">
            <div class="hw-left">
                <span class="hw-num">${item.num}</span>
                <div>
                    <span class="hw-title">${item.title}</span>
                    ${item.note ? `<span class="hw-note">${item.note}</span>` : ''}
                </div>
            </div>
            <div class="hw-right">
                ${item.subject ? `<span class="hw-subject">${item.subject}</span>` : ''}
                <span class="hw-date">${item.date}</span>
            </div>
        </a>
    `).join('');
}

document.addEventListener('DOMContentLoaded', renderList);
