function applyTheme(theme) {
    document.body.className = theme;
}

const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

document.getElementById('toggleTheme').addEventListener('click', () => {
    let currentTheme = document.body.className;
    if (currentTheme == 'light') {  currentTheme = 'dark'; } else { currentTheme = 'light'; }
    const newTheme = currentTheme;
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
});
