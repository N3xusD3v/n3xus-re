// Botões de copiar. Sem JavaScript eles ficam escondidos e o texto continua selecionável.
const aviso = document.getElementById('aviso');
for (const botao of document.querySelectorAll('[data-copia]')) {
  if (!navigator.clipboard) break;
  const rotulo = botao.textContent;
  let volta;
  botao.hidden = false;
  botao.addEventListener('click', async () => {
    const alvo = document.getElementById(botao.dataset.copia);
    clearTimeout(volta);
    try {
      await navigator.clipboard.writeText(alvo.textContent.trim());
      botao.textContent = 'Copiado';
      aviso.textContent = 'Copiado';
    } catch {
      getSelection().selectAllChildren(alvo);
      botao.textContent = 'Selecionado';
      aviso.textContent = 'Não foi possível copiar. O texto está selecionado.';
    }
    volta = setTimeout(() => { botao.textContent = rotulo; aviso.textContent = ''; }, 2000);
  });
}
