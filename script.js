'use strict';
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const lightboxCaption = document.querySelector('#lightbox-caption');
document.querySelectorAll('[data-image]').forEach(button => {
  button.addEventListener('click', () => {
    lightboxImage.src = button.dataset.image;
    lightboxImage.alt = button.querySelector('img').alt;
    lightboxCaption.textContent = button.dataset.caption;
    lightbox.showModal();
  });
});
const requestDialog = document.querySelector('#request-dialog');
const requestForm = document.querySelector('#request-form');
const requestStatus = document.querySelector('#request-status');
document.querySelectorAll('[data-request]').forEach(button => {
  button.addEventListener('click', () => {
    requestForm.elements.kind.value = button.dataset.request;
    requestStatus.textContent = '';
    requestDialog.showModal();
  });
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});
requestForm.addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(requestForm);
  const text = [
    'CLOSED village — запрос',
    'Тип запроса: ' + values.get('kind'),
    'Коллекция: ' + values.get('collection'),
    'Образец: ' + values.get('sample'),
    'Площадь, м²: ' + (values.get('area') || 'Не указана'),
    'Комментарий: ' + (values.get('comment') || 'Нет')
  ].join('\n');
  const url = URL.createObjectURL(new Blob([text], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ClosedVillage-FogFog-request.txt';
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  requestStatus.textContent = 'Запрос подготовлен для скачивания. В студию он не отправлен.';
});
