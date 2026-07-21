document.addEventListener('DOMContentLoaded', function () {
    var trigger = document.getElementById('how-it-works-link');
    var overlay = document.getElementById('video-modal-overlay');
    var closeBtn = document.getElementById('video-modal-close');
    var iframe = document.getElementById('video-modal-iframe');

    if (!trigger || !overlay || !closeBtn || !iframe) return;

    function openModal(e) {
        e.preventDefault();
        iframe.src = iframe.dataset.src;
        overlay.hidden = false;
    }

    function closeModal() {
        overlay.hidden = true;
        iframe.src = '';
    }

    trigger.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !overlay.hidden) closeModal();
    });
});
