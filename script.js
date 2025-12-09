const languageSelect = document.getElementById('languageSelect');
const searchBtn = document.getElementById('searchBtn');
const refreshBtn = document.getElementById('refreshBtn');
const state = document.getElementById('state');
const repo = document.getElementById('repo');

let currentLanguage = '';

function showState(type) {
    document.querySelectorAll('.state > p').forEach(p => p.style.display = 'none');
    if (type) document.querySelector(`.state .${type}`).style.display = 'block';
    repo.style.display = 'none';
}

function fetchRandomRepo() {
    const lang = languageSelect.value;
    if (!lang) {
        showState('empty');
        return;
    }

    currentLanguage = lang;
    showState('loading');

    fetch(`https://api.github.com/search/repositories?q=language:${lang}&sort=stars&order=desc&per_page=100`)
        .then(res => res.json())
        .then(data => {
            if (!data.items || data.items.length === 0) throw new Error('No repos');

            const random = data.items[Math.floor(Math.random() * data.items.length)];
            displayRepo(random);
        })
        .catch(() => showState('error'));
}

function displayRepo(r) {
    document.getElementById('repoName').textContent = r.full_name;
    document.getElementById('repoDescription').textContent = r.description || 'No description';
    document.getElementById('stars').textContent = r.stargazers_count;
    document.getElementById('forks').textContent = r.forks_count;
    document.getElementById('issues').textContent = r.open_issues_count;

    showState('');
    repo.style.display = 'block';
}

function retry() {
    fetchRandomRepo();
}

searchBtn.addEventListener('click', fetchRandomRepo);
refreshBtn.addEventListener('click', fetchRandomRepo);