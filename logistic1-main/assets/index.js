function toggleSidebar() {
    const nav = document.querySelector('nav');
    const container = document.querySelector('.container');
    const notification = document.querySelector('.notification');

    nav.classList.toggle('collapsed');
    container.classList.toggle('collapsed');
    notification.classList.toggle('collapsed');
}

document.addEventListener('DOMContentLoaded', function() {
    function loadContent(page, push = true) {
    fetch(page + '.php')
        .then(response => {
            if (!response.ok) throw new Error('Page not found');
            return response.text();
        })
        .then(html => {
            const mainContent = document.getElementById('main-content');
            mainContent.innerHTML = html;

            // Execute all <script> tags in the loaded content
            mainContent.querySelectorAll('script').forEach(oldScript => {
                const newScript = document.createElement('script');
                if (oldScript.src) {
                    newScript.src = oldScript.src;
                    newScript.defer = oldScript.defer;
                } else {
                    newScript.textContent = oldScript.textContent;
                }
                document.body.appendChild(newScript); // safer to append to body
                oldScript.remove(); // optional cleanup
            });

            if (push) {
                history.pushState({page: page}, '', '#' + page);
            }
        })
        .catch(() => {
            document.getElementById('main-content').innerHTML = '<h2>Page not found</h2>';
        });
}

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const content = btn.getAttribute('data-content');
            loadContent(content);
        });
    });

    window.addEventListener('popstate', function(event) {
        const page = location.hash.replace('#', '') || 'home';
        loadContent(page, false);
    });

    const initialPage = location.hash.replace('#', '') || 'home';
    if (initialPage !== 'home') {
        loadContent(initialPage, false);
    }
});