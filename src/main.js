import './style.css'

const checkoutUrl = 'https://pay.kiwify.com.br/0UyMd2f'

const impactBullets = [
  'Motivação não é falta de caráter — é sinal de algo não resolvido na base',
  'Quem entende a causa do desânimo para de lutar contra si mesmo',
  'Quando você vai na raiz, a mudança não precisa de força — ela acontece de forma natural',
]

const symptoms = [
  '😔 Acorda cansado mesmo depois de dormir bem — como se o dia já chegasse pesado antes de começar',
  '🔄 Começa projetos, metas e planos com energia — e abandona tudo poucos dias depois',
  '🧠 Sabe exatamente o que precisa fazer, mas fica paralisado sem conseguir agir',
  '💬 Tem pensamentos repetitivos de autocrítica: "por que eu sou assim?", "de novo isso"',
  '🎭 Por fora parece que está bem — por dentro sente um vazio que não sabe explicar',
  '⚡ Tem picos de motivação seguidos de quedas bruscas, sem conseguir manter o ritmo',
]

const risks = [
  '🔁 Buscar motivação em conteúdo externo (vídeos, podcasts) sem nunca virar para dentro',
  '📋 Criar listas e sistemas de produtividade como forma de evitar o que realmente precisa ser resolvido',
  '🚫 Acreditar que "quando as coisas melhorarem, eu vou me sentir motivado" — e esperar indefinidamente',
  '💊 Usar estímulos externos (cafeína, redes sociais, urgências) para funcionar no automático',
  '🤐 Não conversar com ninguém sobre o que está sentindo por medo de parecer fraco ou incapaz',
  '⏳ Deixar o tempo passar acreditando que vai passar sozinho — enquanto o ciclo se repete',
]

const raizSteps = [
  {
    letter: 'R',
    icon: '',
    title: 'Reconhecer',
    text: 'Entender de onde veio o desânimo e quais crenças ainda comandam suas decisões sem você perceber.',
  },
  {
    letter: 'A',
    icon: '',
    title: 'Analisar',
    text: 'Observar o ciclo que te mantém parado — sem julgamento, sem culpa.',
  },
  {
    letter: 'I',
    icon: '',
    title: 'Integrar',
    text: 'Ferramentas de terapias integrativas aplicáveis no dia a dia. Só presença e intenção.',
  },
  {
    letter: 'Z',
    icon: '',
    title: 'Zerar e Recomeçar',
    text: 'Motivação nasce de direção. Você sai com um plano concreto de 30 dias — em movimento.',
  },
]

const modules = [
  {
    number: '0',
    badge: 'PREPARAÇÃO',
    title: 'Boas-vindas e Preparação',
    icon: '🧭',
    image: '/images/modulo-01.webp',
    text: 'Você começa com intenção, não no automático.',
  },
  {
    number: '1',
    badge: 'R | RECONHECER',
    title: 'R | Reconhecer',
    icon: '🔎',
    image: '/images/modulo-02.webp',
    text: 'Por que você perdeu a motivação — e o que está travando seu movimento por dentro.',
  },
  {
    number: '2',
    badge: 'A | ANALISAR',
    title: 'A | Analisar',
    icon: '🧠',
    image: '/images/modulo-03.webp',
    text: 'O ciclo do desânimo, da ansiedade e da paralisia. Como ele funciona e por que força de vontade só piora.',
  },
  {
    number: '3',
    badge: 'I | INTEGRAR',
    title: 'I | Integrar',
    icon: '🛠️',
    image: '/images/modulo-04.webp',
    text: 'Ferramentas práticas de terapias integrativas para aplicar no dia a dia — sem depender de condições perfeitas.',
  },
  {
    number: '4',
    badge: 'Z | ZERAR E RECOMEÇAR',
    title: 'Z | Zerar e Recomeçar',
    icon: '🌅',
    image: '/images/modulo-05.webp',
    text: 'Um plano de 30 dias concreto. Você sai em movimento — não em espera.',
  },
]

const resourceCards = [
  ['🎬', 'Videoaulas por Etapa', 'Conteúdo gravado com profundidade e clareza — você assiste no seu tempo, sem pressão.'],
  ['📋', 'Exercícios Práticos por Etapa', 'Cada etapa tem atividades para você aplicar o conteúdo na sua realidade — não só entender na teoria.'],
  ['🧭', 'Plano de 30 Dias', 'Você sai do curso com um plano concreto e personalizado para os próximos 30 dias. Não com intenções — com ações.'],
  ['📲', 'Acesso Multiplataforma', 'Kiwify funciona em qualquer dispositivo. Assista no celular, no tablet, no notebook — onde for melhor pra você.'],
  ['♾️', '1 Ano de Acesso', 'O conteúdo fica disponível por 1 ano completo. Volte quando precisar, no seu ritmo.'],
  ['🔒', 'Compra 100% Segura', 'Pagamento processado pela Kiwify com criptografia. Pix, cartão de crédito ou boleto.'],
]

const faqs = [
  ['Para quem é o Método R.A.I.Z.?', 'Para qualquer pessoa que sente que perdeu a motivação, vive no piloto automático, começa coisas e não termina, ou simplesmente não consegue se mover na direção que quer — mesmo sabendo o que precisa fazer. Não é necessária nenhuma experiência prévia com terapia ou desenvolvimento pessoal.'],
  ['Preciso ter algum conhecimento prévio?', 'Não. O método foi desenvolvido para ser acessível a qualquer pessoa. Você começa do zero e o próprio processo te guia em cada etapa.'],
  ['Em quanto tempo verei resultado?', 'O Módulo Z inclui um plano de 30 dias concreto — você sai do curso já em movimento. A profundidade da transformação depende do quanto você se entregar ao processo, mas os primeiros sinais de clareza costumam aparecer ainda no Módulo 1.'],
  ['Por quanto tempo tenho acesso?', 'Acesso vitalício. Você pode acessar o conteúdo quando quiser, rever quantas vezes precisar e refazer os exercícios em qualquer momento da sua vida.'],
  ['Como vou receber o acesso após a compra?', 'Imediatamente após a confirmação do pagamento, você recebe um email com o link de acesso à plataforma Kiwify. Em menos de 5 minutos você já está no primeiro módulo.'],
  ['E se eu não gostar? Posso pedir reembolso?', 'Sim. Você tem 7 dias de garantia incondicional. Se por qualquer motivo não estiver satisfeito, basta entrar em contato e devolvemos 100% do seu investimento — sem perguntas, sem burocracia.'],
  ['Esse método substitui terapia?', 'Não. O Método R.A.I.Z. é um processo de autoconhecimento e desenvolvimento — não é atendimento clínico. Ele pode ser um excelente complemento a um processo terapêutico, mas não substitui acompanhamento profissional de saúde mental.'],
  ['Quanto tempo por dia preciso dedicar?', 'As aulas têm entre 8 e 15 minutos cada. Você pode avançar no seu ritmo — dedicando 15 a 30 minutos por dia já é suficiente para concluir o processo em menos de 2 semanas.'],
]

const bullets = (items, className = 'bullet-list') =>
  `<ul class="${className}">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`

const visualPlaceholder = (kicker, title, caption) => `
  <figure class="visual-placeholder">
    <div class="placeholder-art" aria-hidden="true">
      <span>${kicker}</span>
    </div>
    <figcaption>${caption || title}</figcaption>
  </figure>
`

document.querySelector('#app').innerHTML = `
  <header class="topbar" aria-label="Navegação principal">
    <a class="brand" href="#hero"><span>R.A.I.Z.</span> Dr. Luis Paulo</a>
    <nav>
      <a href="#processo">Método</a>
      <a href="#modulos">Módulos</a>
      <a href="#faq">Dúvidas</a>
    </nav>
  </header>

  <main>
    <section class="hero-mobile-raiz">
      <div class="hero-mobile-raiz__bg"></div>

      <div class="hero-mobile-raiz__content">
        <div class="hero-mobile-raiz__image-wrap">
          <img
            class="hero-mobile-raiz__background-probe"
            src="/images/hero-mobile-principal.webp"
            alt=""
            aria-hidden="true"
            width="1122"
            height="1402"
          />
          <img
            class="hero-mobile-raiz__fallback-person"
            src="/dr-luis-paulo.webp"
            alt="Dr. Luis Paulo"
            width="1122"
            height="1402"
          />
        </div>

        <div class="hero-mobile-raiz__badge">
          🧠 Desenvolvimento Humano & Motivação
        </div>

        <h1>
          <span>Você acorda todo dia sabendo o que precisa fazer</span>
          — e mesmo assim não faz. Por quê?
        </h1>

        <p>
          O Método R.A.I.Z. vai direto à causa real do seu desânimo e te entrega
          <strong>clareza, direção e movimento</strong> em menos de 30 dias.
        </p>

        <div class="hero-mobile-raiz__credentials">
          <div>🎓 Formação avançada em Terapias Integrativas</div>
          <div>🧠 Especialista em Coach & Desenvolvimento Humano</div>
        </div>

        <a href="${checkoutUrl}" class="hero-mobile-raiz__cta">
          QUERO ACESSAR O MÉTODO R.A.I.Z. →
        </a>

        <div class="hero-mobile-raiz__safe">
          🔒 Acesso imediato · Garantia de 7 dias · Kiwify
        </div>
      </div>
    </section>

    <section id="hero">
      <div class="hero-inner">
        <div class="hero-left">
          <span class="badge">🧠 Desenvolvimento Humano & Motivação</span>
          <h1 class="hero-headline">
            <span class="gold">Você acorda todo dia sabendo o que precisa fazer</span> — e mesmo assim não faz. Por quê?
          </h1>
          <p class="hero-sub">
            O Método R.A.I.Z. vai direto à causa real do seu desânimo e te entrega <span class="gold">clareza, direção e movimento</span> em menos de 30 dias.
          </p>
          <a href="${checkoutUrl}" class="hero-btn">QUERO ACESSAR O MÉTODO R.A.I.Z. →</a>
          <p class="hero-trust">🔒 Acesso imediato · Garantia de 7 dias · Kiwify</p>
        </div>
        <div class="hero-right" aria-hidden="true">
          <div class="hero-photo-frame">
            <img src="/images/hero-dr-luis-paulo-cutout.webp" alt="" class="hero-photo" width="1122" height="1402" />
            <div class="hero-photo-caption">
              <strong>DR. LUIS PAULO</strong>
              <span>Especialista em Desenvolvimento Humano</span>
            </div>
          </div>
          <div class="credenciais-wrapper">
            <div class="credencial credencial-1">
              🎓 Formação avançada em Terapias Integrativas
            </div>
            <div class="credencial credencial-2">
              🧠 Especialista em Coach & Desenvolvimento Humano
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-insight" id="importancia">
      <div class="container section-insight-layout">
        <div class="section-insight-copy">
          <p class="section-insight-badge">A CAUSA ANTES DO SINTOMA</p>
          <h2 class="section-insight-title">Você não perdeu sua motivação. Você está resolvendo pelo lugar errado.</h2>
          <p class="section-insight-text">Disciplina, organização, força de vontade. Você já tentou. E funcionou por alguns dias — até travar de novo e voltar a se culpar.</p>
          <p class="section-insight-text section-insight-text-highlight">O Método R.A.I.Z. começa antes da ação. Vai direto ao que está travando seu movimento por dentro. Não é falta de vontade. É falta de clareza sobre a raiz.</p>
        </div>
        <figure class="section-insight-card">
          <div class="section-insight-visual">
            <img src="/images/sessao2.webp" alt="Dr. Luis Paulo em atendimento, conversando com um paciente" width="1536" height="1024" loading="lazy" decoding="async" />
          </div>
          <figcaption></figcaption>
        </figure>
      </div>
    </section>

    <section class="section" id="problema">
      <div class="container">
        <div class="section-heading centered">
          <p class="eyebrow">RESULTADO × REALIDADE</p>
          <h2>Veja a diferença de quem foi na raiz — e quem ainda está no ciclo</h2>
        </div>
        <div class="contrast-grid">
          <figure class="contrast-card">
            <img src="/images/resultado-raiz.webp" alt="Mulher com clareza e energia em ambiente de trabalho" width="1280" height="720" loading="lazy" decoding="async" />
            <figcaption>Clareza sobre o que está travando. Energia de volta. Movimento real.</figcaption>
          </figure>
          <figure class="contrast-card">
            <img src="/images/problema-ciclo.webp" alt="Homem cansado e travado diante do trabalho" width="1280" height="720" loading="lazy" decoding="async" />
            <figcaption>Acorda cansado. Sabe o que fazer. Não consegue começar. Volta a se culpar. Repete.</figcaption>
          </figure>
        </div>
        <p class="impact-phrase"><em>A diferença não é força de vontade. É diagnóstico.</em></p>
      </div>
    </section>

    <section class="section alt" id="sintomas">
      <div class="container symptom-layout">
        <div class="symptom-block">
          <div class="symptom-copy">
            <p class="eyebrow">SINAIS DE ALERTA</p>
            <h2>Você reconhece algum desses sinais?</h2>
            <ul class="symptom-pill-list">
              <li><span aria-hidden="true">×</span>Acorda cansado sem motivo</li>
              <li><span aria-hidden="true">×</span>Começa e não termina</li>
              <li><span aria-hidden="true">×</span>Sabe o que fazer — e não faz</li>
              <li><span aria-hidden="true">×</span>Se critica o tempo todo</li>
              <li><span aria-hidden="true">×</span>Por fora bem, por dentro pesado</li>
              <li><span aria-hidden="true">×</span>Motivação some sem avisar</li>
            </ul>
          </div>
          <div class="symptom-photo-grid" aria-label="Expressões de cansaço, paralisia, frustração e peso emocional">
            <img src="/images/sintomas-alerta.webp" alt="Montagem de expressões de cansaço, paralisia, frustração e peso emocional" width="1448" height="1086" loading="lazy" decoding="async" />
          </div>
        </div>
        <div class="symptom-block symptom-block-reverse">
          <div class="symptom-photo-stack" aria-label="Padrões de comportamento que mantêm o ciclo ativo">
            <img src="/images/sintomas-ciclo.webp" alt="Montagem de padrões de comportamento que mantêm o ciclo ativo" width="1448" height="1086" loading="lazy" decoding="async" />
          </div>
          <div class="symptom-copy">
            <h2>O que está mantendo esse ciclo ativo</h2>
            <ul class="symptom-pill-list">
              <li><span aria-hidden="true">×</span>Busca motivação fora, nunca olha dentro</li>
              <li><span aria-hidden="true">×</span>Cria sistemas novos para adiar o real</li>
              <li><span aria-hidden="true">×</span>Espera o momento certo — que não vem</li>
              <li><span aria-hidden="true">×</span>Acha que mais disciplina vai resolver</li>
              <li><span aria-hidden="true">×</span>Guarda tudo pra não parecer fraco</li>
            </ul>
            <strong class="symptom-warning">Se você se identificou, o ciclo não vai se resolver sozinho.</strong>
          </div>
        </div>
      </div>
    </section>

    <section class="section acronym-section" id="processo">
      <div class="container">
        <div class="section-heading centered">
          <p class="eyebrow">A solução</p>
          <h2>Existe um Caminho. E Ele Começa Pela Raiz.</h2>
          <p>O Método R.A.I.Z. não trata o sintoma. Vai direto à causa — de dentro para fora.</p>
        </div>
        <div class="acronym-grid">
          ${raizSteps
            .map(
              (step) => `
                <article class="acronym-card">
                  <div class="letter">${step.letter}</div>
                  <h3><span>${step.icon}</span> ${step.title}</h3>
                  <p>${step.text}</p>
                </article>
              `,
            )
            .join('')}
        </div>
        <p class="promise">Quem passa pelo R.A.I.Z. não sai com mais informação. Sai com mais clareza.</p>
      </div>
    </section>

    <section class="section" id="modulos">
      <div class="container">
        <h2>Como o Método R.A.I.Z. <span>funciona por dentro</span></h2>
        <p class="modulos-intro">Da preparação ao recomeço, cada etapa conduz você com clareza, prática e direção.</p>
        <div class="modules-list">
          ${modules
            .map(
              (module, index) => `
                <div class="modulo-item">
                  <img src="${module.image}" alt="Etapa" class="modulo-img" width="1672" height="941" loading="lazy" decoding="async" />
                  <span class="modulo-num">${String(index + 1).padStart(2, '0')}</span>
                  <div class="modulo-texto">
                    <span class="modulo-badge">${module.badge}</span>
                    <p>${module.text}</p>
                  </div>
                </div>
              `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section alt" id="quem-sou">
      <div class="container split">
        <figure class="portrait-panel">
          <img src="/images/quem-sou.webp" alt="Retrato profissional do Dr. Luis Paulo" width="1122" height="1402" loading="lazy" decoding="async" />
        </figure>
        <div class="copy-block">
          <p class="eyebrow">QUEM SOU EU</p>
          <h2>Quem Vai Te Guiar Nessa Jornada</h2>
          <p><strong>Dr. Luis Paulo</strong><br />Especialista em Desenvolvimento Humano & Motivação<br />Tecnólogo em Terapias Integrativas · Coach & Desenvolvimento Humano</p>
          <p>Passei anos estudando por que pessoas inteligentes e dedicadas ficam travadas — mesmo sabendo o que precisam fazer.</p>
          <p>A resposta não estava nos livros de produtividade. Estava nas raízes: nos padrões herdados, nas experiências não processadas, nas emoções que nunca tiveram espaço.</p>
          <p>Por isso criei o Método R.A.I.Z. — um processo que une desenvolvimento humano, terapias integrativas e neurociência aplicada para ir direto ao que a maioria ignora.</p>
          <p>Não prometo resultado sem esforço. Prometo que, se você se entregar, vai sair com mais clareza sobre quem você é e o que precisa mudar.</p>
          <p><strong>A jornada começa quando você decide ir na raiz.</strong></p>
        </div>
      </div>
    </section>

    <section class="section" id="recursos">
      <div class="container">
        <div class="section-heading centered">
          <p class="eyebrow">Ferramentas</p>
          <h2>O Que Estará à Sua Disposição Durante o Processo</h2>
        </div>
        <div class="resources-grid">
          ${resourceCards
            .map(
              ([icon, title, text]) => `
                <article class="resource-card">
                  <span>${icon}</span>
                  <h3>${title}</h3>
                  <p>${text}</p>
                </article>
              `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section alt" id="faq">
      <div class="container narrow">
        <div class="section-heading centered">
          <p class="eyebrow">FAQ</p>
          <h2>Ficou Alguma Dúvida?</h2>
        </div>
        <div class="accordion">
          ${faqs
            .map(
              ([question, answer], index) => `
                <article class="faq-item">
                  <button class="faq-question" type="button" aria-expanded="${index === 0 ? 'true' : 'false'}">
                    <span>${index + 1}. ${question}</span>
                    <span class="faq-icon">+</span>
                  </button>
                  <div class="faq-answer" ${index === 0 ? '' : 'hidden'}>
                    <p>${answer}</p>
                  </div>
                </article>
              `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section final-cta" id="oferta">
      <div class="container narrow">
        <p class="eyebrow">Método R.A.I.Z.</p>
        <h2>A Raiz do Seu Problema Já Tem Nome. Agora Ela Tem Solução.</h2>
        ${bullets([
          '✦ Método R.A.I.Z. completo — 4 módulos + módulo de boas-vindas em videoaula',
          '✦ Exercícios práticos + Plano de 30 dias para sair em movimento',
          '✦ Acesso vitalício na Kiwify + Garantia incondicional de 7 dias',
        ], 'offer-list')}
        <div class="price-box">
          <span>De R$ 197,00</span>
          <strong>Por apenas R$ 59,00</strong>
          <small>ou em até 3x no cartão</small>
        </div>
        <a class="button primary large" href="${checkoutUrl}">Quero acessar agora →</a>
        <p class="security">🔒 Compra 100% segura · Kiwify · Pix · Cartão · Boleto</p>
        <p class="guarantee">Garantia incondicional de 7 dias — se não gostar, devolvemos tudo.</p>
      </div>
    </section>
  </main>
`

document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    const answer = button.nextElementSibling
    const isOpen = button.getAttribute('aria-expanded') === 'true'

    button.setAttribute('aria-expanded', String(!isOpen))
    answer.hidden = isOpen
  })
})

const removeConnectedLightBackground = (img) => {
  if (img.dataset.processed === 'true') return

  if (!img.complete || !img.naturalWidth) {
    img.addEventListener('load', () => removeConnectedLightBackground(img), { once: true })
    return
  }

  const width = img.naturalWidth
  const height = img.naturalHeight
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d', { willReadFrequently: true })

  canvas.width = width
  canvas.height = height
  context.drawImage(img, 0, 0)

  const imageData = context.getImageData(0, 0, width, height)
  const { data } = imageData
  const total = width * height
  const visited = new Uint8Array(total)
  const queue = new Int32Array(total)
  let head = 0
  let tail = 0

  const isLightNeutral = (index) => {
    const offset = index * 4
    const r = data[offset]
    const g = data[offset + 1]
    const b = data[offset + 2]
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)

    return r > 218 && g > 218 && b > 218 && max - min < 18
  }

  const push = (index) => {
    if (visited[index] || !isLightNeutral(index)) return
    visited[index] = 1
    queue[tail] = index
    tail += 1
  }

  for (let x = 0; x < width; x += 1) {
    push(x)
    push((height - 1) * width + x)
  }

  for (let y = 0; y < height; y += 1) {
    push(y * width)
    push(y * width + width - 1)
  }

  while (head < tail) {
    const index = queue[head]
    head += 1

    const x = index % width
    const y = Math.floor(index / width)

    if (x > 0) push(index - 1)
    if (x < width - 1) push(index + 1)
    if (y > 0) push(index - width)
    if (y < height - 1) push(index + width)
  }

  for (let index = 0; index < total; index += 1) {
    if (!visited[index]) continue
    data[index * 4 + 3] = 0
  }

  context.putImageData(imageData, 0, 0)
  img.dataset.processed = 'true'
  img.src = canvas.toDataURL('image/png')
  img.classList.add('processed-cutout')
}

document.querySelectorAll('[data-remove-light-bg]').forEach(removeConnectedLightBackground)

document.querySelectorAll('.hero-mobile-raiz__background-probe').forEach((img) => {
  const activateFallback = () => {
    img.hidden = true
    img.closest('.hero-mobile-raiz__image-wrap')?.classList.add('hero-mobile-raiz__image-wrap--fallback')
  }

  img.addEventListener('error', activateFallback)

  if (img.complete && img.naturalWidth === 0) {
    activateFallback()
  }
})
