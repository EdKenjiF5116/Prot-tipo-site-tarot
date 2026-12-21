// Abre a carta tocada com a descrição e prepara a mensagem do pedido.
const leitura = document.getElementById('leitura');
const el = (id) => document.getElementById('leitura-' + id);
let mensagem = '';

document.querySelectorAll('.carta').forEach((carta) => {
  carta.addEventListener('click', () => {
    const nome = carta.querySelector('.nome').textContent;
    const preco = carta.querySelector('.preco').textContent;
    el('arte').src = carta.querySelector('img').src;
    el('nome').textContent = nome;
    el('preco').textContent = preco;
    el('texto').innerHTML = carta.nextElementSibling.innerHTML;
    mensagem = `Oi! Quero fazer a tiragem "${nome}" (${preco}).`;
    el('aviso').textContent = 'O botão copia o pedido pronto. É só colar na conversa.';
    leitura.showModal();
    leitura.scrollTop = 0;
  });
});

el('pedir').addEventListener('click', () => {
  if (!navigator.clipboard) return falhou();
  navigator.clipboard.writeText(mensagem)
    .then(() => { el('aviso').textContent = 'Pedido copiado. Cole na conversa do Instagram.'; })
    .catch(falhou);
});

function falhou() {
  el('aviso').textContent = 'Não deu para copiar. Escreva na conversa: ' + mensagem;
}

leitura.querySelector('.fechar').addEventListener('click', () => leitura.close());
leitura.addEventListener('click', (e) => { if (e.target === leitura) leitura.close(); });
