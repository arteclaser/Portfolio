// "Quero ir": a lista de lugares que a pessoa marcou com o coração. Fica guardada só no aparelho dela.
const CHAVE = 'mostraqui:quero-ir';

let memoria: string[] | null = null;

export function lerQuero(): string[] {
  if (memoria) return memoria;
  try {
    const lido = JSON.parse(localStorage.getItem(CHAVE) ?? '[]');
    return Array.isArray(lido) ? lido.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function gravarQuero(ids: string[]) {
  const unicos = [...new Set(ids)];
  try {
    localStorage.setItem(CHAVE, JSON.stringify(unicos));
  } catch {
    // Sem armazenamento: a lista vale só enquanto a página estiver aberta.
    memoria = unicos;
  }
  pintarBotoes(unicos);
  document.dispatchEvent(new CustomEvent('quero', { detail: unicos }));
}

export function alternarQuero(id: string): boolean {
  const ids = lerQuero();
  const ligado = !ids.includes(id);
  gravarQuero(ligado ? [...ids, id] : ids.filter((outro) => outro !== id));
  return ligado;
}

export function pintarBotoes(ids: string[] = lerQuero()) {
  for (const botao of document.querySelectorAll<HTMLElement>('[data-quero]')) {
    const ligado = ids.includes(botao.dataset.quero!);
    botao.setAttribute('aria-pressed', String(ligado));
    const rotulo = botao.querySelector<HTMLElement>('[data-quero-rotulo]');
    if (rotulo) rotulo.textContent = ligado ? 'Tá na lista' : 'Quero ir';
  }
  for (const contador of document.querySelectorAll<HTMLElement>('[data-quero-n]')) contador.textContent = String(ids.length);
}

document.addEventListener('click', (evento) => {
  const botao = (evento.target as Element | null)?.closest<HTMLElement>('[data-quero]');
  if (!botao) return;
  evento.preventDefault();
  evento.stopPropagation();
  alternarQuero(botao.dataset.quero!);
});

// Outra aba mudou a lista: acompanha.
addEventListener('storage', (evento) => {
  if (evento.key !== CHAVE) return;
  pintarBotoes();
  document.dispatchEvent(new CustomEvent('quero', { detail: lerQuero() }));
});

pintarBotoes();
