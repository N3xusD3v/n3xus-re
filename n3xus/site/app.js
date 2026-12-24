// Melhorias sobre o HTML. Sem JavaScript a página continua completa: comando, pedido e demonstração.
const $ = (s) => document.querySelector(s);
const marcado = (nome) => $(`input[name="${nome}"]:checked`).value;
const aviso = $('#aviso');

// Copiar
if (navigator.clipboard) {
  for (const botao of document.querySelectorAll('[data-copia]')) {
    const rotulo = botao.textContent;
    let volta;
    botao.hidden = false;
    botao.addEventListener('click', async () => {
      const alvo = document.getElementById(botao.dataset.copia);
      clearTimeout(volta);
      try {
        await navigator.clipboard.writeText(alvo.textContent.trim());
        botao.textContent = aviso.textContent = 'Copiado';
      } catch {
        getSelection().selectAllChildren(alvo);
        botao.textContent = 'Selecionado';
        aviso.textContent = 'Não foi possível copiar. O texto está selecionado.';
      }
      volta = setTimeout(() => { botao.textContent = rotulo; aviso.textContent = ''; }, 2000);
    });
  }
}

// Comando de instalação por agente
$('.agente').hidden = false;
const comando = () => {
  const a = marcado('agente');
  $('#c-setup').textContent = 'npx rea-agents@latest setup' + (a ? ` --client ${a}` : '');
};
$('.agente').addEventListener('change', comando);
comando();

// Montador de pedido. Nada é enviado nem guardado.
const COMO = {
  dotnet: 'Use a análise .NET do próprio REA, sem o Ghidra.',
  js: 'Use a análise estática de JavaScript do REA.',
  nativo: 'Antes de começar, confira se o Ghidra ou o IDA está pronto no REA.',
  apk: 'Antes de começar, confira se o JADX está pronto no REA.',
  firmware: 'Comece listando as regiões e os arquivos que dá para extrair.',
};
const ARQUIVO = { dotnet: 'C:\\copias\\Mod.dll', js: 'C:\\copias\\app.asar', nativo: 'C:\\copias\\programa.exe', apk: 'C:\\copias\\app.apk', firmware: '/home/eu/copias/firmware.bin' };
$('.campos').hidden = false;
const pedido = () => {
  const parte = (campo, vazio) => {
    const m = document.createElement('mark');
    m.textContent = $(campo).value.trim().replace(/[.\s]+$/, '') || vazio;
    return m;
  };
  const alvo = marcado('alvo');
  $('#f-arq').placeholder = ARQUIVO[alvo];
  $('#c-prompt').replaceChildren(
    'Use o REA para analisar ', parte('#f-arq', '[caminho da cópia]'), `, só leitura e sem executar o programa. ${COMO[alvo]} Quero entender `,
    parte('#f-que', '[o que você quer entender]'),
    '. Mostre as partes do código envolvidas, a prova de cada conclusão e o que não deu para confirmar. Salve o relatório em analise.md.',
  );
};
$('#pedir').addEventListener('input', pedido);
pedido();

// Demonstração: roda uma vez sozinha e para assim que a pessoa mexe.
const raio = $('.raio');
const etapas = [...raio.querySelectorAll('input')];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const trocar = (i) => {
  const muda = () => { etapas[i].checked = true; };
  if (document.startViewTransition && !calmo) document.startViewTransition(muda); else muda();
};
let fila = [];
const parar = () => { fila.forEach(clearTimeout); fila = []; };
if (!calmo) {
  etapas[0].checked = true;
  fila = [setTimeout(() => trocar(1), 1400), setTimeout(() => trocar(2), 4200)];
}
raio.addEventListener('pointerdown', parar);
raio.addEventListener('focusin', parar);
// No clique o navegador já marcou a etapa nova: volta à anterior para a transição ter de onde sair.
let atual = () => etapas.findIndex((e) => e.checked);
let antes = atual();
raio.addEventListener('pointerdown', () => { antes = atual(); });
raio.addEventListener('keydown', () => { antes = atual(); });
raio.addEventListener('change', () => {
  const nova = atual();
  if (calmo || !document.startViewTransition || antes === nova) return;
  etapas[antes].checked = true;
  trocar(nova);
});
