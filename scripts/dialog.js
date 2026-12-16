const saveButton = document.querySelector('.save-button');
const saveDialog = document.querySelector('.dialog');

saveButton.addEventListener('click', () => {
  saveDialog.showModal();
});

// Состояние лайка должно быть понятно и без цвета иконки.
document.querySelectorAll('.card').forEach((card) => {
  const heart = card.querySelector('.like-icon');
  const buttons = card.querySelectorAll(
    '.card__like-button, .card__icon-button',
  );

  buttons.forEach((button) => {
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      const liked = heart.classList.contains('is-liked');
      buttons.forEach((item) =>
        item.setAttribute('aria-pressed', String(liked)),
      );
      card
        .querySelector('.card__icon-button')
        .setAttribute(
          'aria-label',
          liked ? 'Убрать отметку «Нравится»' : 'Поставить отметку «Нравится»',
        );
    });
  });
});
