/* Páginas de servicio. Cada entrada devuelve { slug, title, desc, url, image, body, jsonld }.
   Para agregar otra (cafeterías, hamburgueserías, alojamientos…), copiá la de restaurantes y cambiá
   textos, proyectos y preguntas. Corré `node build.js` después. */
module.exports = ({ P, L, esc, attr, WA, exists, caseUrl, crumbs, breadcrumbLd, PERSON, arrowOut }) => {
  const byId = id => P.find(p => p.id === id);
  const proof = (ids, lang = 'es') => `<ul class="svc__proof">${ids.map(byId).filter(Boolean).map(p => {
    const tx = o => (o && (o[lang] || o.es)) || '';
    const media = p.poster && exists(p.poster)
      ? `<img src="/${p.poster}" alt="${lang === 'pt' ? 'Site de' : 'Web de'} ${attr(p.name)} ${lang === 'pt' ? 'no celular' : 'en celular'}" loading="lazy" width="720" height="900">`
      : `<div class="brand${p.round ? ' is-round' : ''}" style="--brand:${p.brand}" data-ink="${p.ink}">${p.logo ? `<img src="/${p.logo}" alt="Logo de ${attr(p.name)}" loading="lazy">` : `<span>${esc(p.name)}</span>`}</div>`;
    return `<li class="reveal"><a href="${caseUrl(p)}"><figure style="margin:0">${media}<figcaption>${esc(p.name)}<small>${esc(tx(p.kind))} · ${esc(tx(p.place))}</small></figcaption></figure></a></li>`;
  }).join('')}</ul>`;
  const faqHTML = qs => `<ul class="faq">${qs.map(([q, a]) => `<li><details><summary>${esc(q)}</summary><p>${a}</p></details></li>`).join('')}</ul>`;
  const faqLd = qs => ({ '@type': 'FAQPage', mainEntity: qs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
  const waT = s => `${WA}?text=${encodeURIComponent(s)}`;

  /* ---------------- Restaurantes ---------------- */
  const restoFaq = [
    ['¿Cuánto cuesta una página web para un restaurante?', 'Desde USD 390 una web con tu identidad, carta para mostrar y botón de WhatsApp. Desde USD 690 si querés que reciba reservas o pedidos con Mercado Pago. Es un pago inicial más un abono mensual que cubre hosting, base de datos y mantenimiento, sin comisiones por pedido.'],
    ['¿Cuánto tarda?', 'Una web de presentación suele estar lista en 1 o 2 semanas. Con reservas, pedidos o carta editable, entre 3 y 5 semanas según el contenido. Seguís el avance en un link en vivo desde el primer día.'],
    ['¿Puedo cambiar la carta y los precios yo mismo?', 'Sí. En los planes Funcional y Completa tenés una carta editable: cambiás precios, platos y fotos desde un panel simple, sin tocar código ni depender de nadie.'],
    ['¿Sirve si ya tengo Instagram?', 'Instagram trae gente; la web la convierte. Cuando alguien busca en Google "restaurante en Devoto" o toca el link de tu bio, necesita ver la carta, la ubicación, los horarios y reservar en dos toques. Eso Instagram no lo hace.'],
    ['¿Qué pasa con las reservas y los pedidos?', 'Entran a un panel tuyo y te llega un aviso por WhatsApp o mail en cada reserva o pedido. Los pedidos se pueden cobrar con Mercado Pago, sin comisión por pedido como en las apps de delivery.'],
    ['¿Incluye dominio y hosting?', 'Te ayudo a registrar tu dominio (.com.ar o .com) y la web queda publicada. El hosting arranca gratis para negocios chicos.'],
    ['¿Trabajás con restaurantes de Brasil?', 'Sí. Hice demos para Maceió y Salvador. Trabajo por escrito, en español o portugués, como te quede más cómodo.']
  ];
  const restaurantes = {
    slug: 'diseno-web-restaurantes',
    url: '/diseno-web-restaurantes',
    title: 'Diseño web para restaurantes: carta, reservas y pedidos a medida',
    desc: 'Páginas web a medida para restaurantes de Argentina y Brasil: carta editable, reservas online y pedidos con Mercado Pago, con tu identidad. Desde USD 390.',
    image: 'video/maravela.jpg',
    body: `
  <div class="pg">
    ${crumbs([['Inicio', '/'], ['Servicios'], ['Diseño web para restaurantes']])}
    <div class="svc__hero">
      <div>
        <p class="pg__eyebrow">Diseño web · Restaurantes y casas de comida</p>
        <h1 class="pg__title">Páginas web para restaurantes que se ven como tu cocina</h1>
        <p class="pg__lead">Una web con <strong>tu identidad</strong>, la <strong>carta siempre actualizada</strong>, <strong>reservas</strong> y <strong>pedidos</strong> adentro. Sin plantillas y sin comisiones por pedido: un pago inicial y un solo abono que la mantiene andando.</p>
        <div class="caso__ctas">
          <a class="btn btn--light magnetic" href="${waT('Hola Alejo! Tengo un restaurante y quiero ver cómo podría ser su web.')}" target="_blank" rel="noopener">Contame de tu restaurante</a>
          <a class="btn btn--ghost" href="#ejemplos">Ver ejemplos</a>
        </div>
      </div>
      <div>${proof(['maravela'])}</div>
    </div>

    <h2>Lo que un cliente busca en 10 segundos</h2>
    <p>Alguien te encontró en Instagram o en Google Maps, está con el celular en la mano y quiere decidir. Si la web no responde rápido, se va al de al lado. Por eso cada sitio que hago para un restaurante resuelve esto arriba de todo:</p>
    <ul>
      <li><strong>La carta, con precios, legible en el celular</strong>, no un PDF que hay que hacer zoom.</li>
      <li><strong>Dónde estás, cuándo abrís y cómo llegar</strong>, con un toque a Maps.</li>
      <li><strong>Reservar o pedir</strong> sin salir de la web ni esperar a que alguien conteste el WhatsApp.</li>
      <li><strong>Fotos y tipografía de tu marca</strong>: que al entrar se sienta tu lugar, no una plantilla de restaurante genérico.</li>
    </ul>

    <h2 id="ejemplos">Webs de restaurantes que diseñé</h2>
    <p>Algunas son clientes y otras son demos que armé por iniciativa propia para negocios reales que me gustan. En cada caso vas a ver qué hice y cómo se ve en el celular.</p>
    ${proof(['maravela', 'bodega', 'pepe', 'alacena', 'lpr', 'meat'])}
    <p><a class="link-arrow" href="/proyectos">Ver todos los proyectos ${arrowOut}</a></p>

    <h2>Qué incluye, según lo que necesite tu restaurante</h2>
    <ul class="plans-inline reveal">
      <li><small>Identidad</small><b>desde USD 390</b><p>Diseño a medida con tu marca, hasta 5 secciones, carta o menú para mostrar, botón de WhatsApp y publicación con tu dominio.</p></li>
      <li><small>Funcional · el más elegido</small><b>desde USD 690</b><p>Todo lo anterior más reservas online o pedidos con carrito y Mercado Pago, panel para ver lo que entra y aviso en cada reserva o pedido.</p></li>
      <li><small>Completa</small><b>desde USD 990</b><p>Reservas y pedidos, carta editable para cambiar precios vos, panel de administración propio y carga de hasta 40 productos.</p></li>
    </ul>
    <p style="color:var(--muted);font-size:14px">Un abono, no tres. Hoy un restaurante suele pagar aparte una tienda online, un sistema de reservas y una carta QR, todos los meses. Acá las tres cosas viven en tu propio sitio, con un solo abono (hosting, base de datos y mantenimiento) y sin comisiones por pedido. <a class="inl" href="/#precios">Ver el detalle de los planes</a>.</p>

    <h2>Cómo trabajamos</h2>
    <ol class="steps reveal">
      <li><b>Charlamos</b><span>Me contás qué querés, qué no, y cómo es tu marca. Por WhatsApp o por escrito, como prefieras.</span></li>
      <li><b>Propuesta</b><span>Alcance, etapas por semana y precio, por escrito, antes de empezar.</span></li>
      <li><b>Diseño y desarrollo</b><span>Seguís el avance en un link en vivo. Primero la versión para celular.</span></li>
      <li><b>Prueba y entrega</b><span>Una semana de prueba con tu equipo y la web queda online con tu dominio.</span></li>
    </ol>

    <h2>Preguntas frecuentes</h2>
    ${faqHTML(restoFaq)}

    <section class="cta-band reveal">
      <h2>¿Querés ver cómo se vería la web de tu restaurante?</h2>
      <p>Mandame el Instagram de tu local y te respondo con ideas concretas. Sin compromiso.</p>
      <a class="btn btn--light magnetic" href="${waT('Hola Alejo! Tengo un restaurante y quiero ver cómo podría ser su web.')}" target="_blank" rel="noopener">WhatsApp</a>
      <a class="btn btn--ghost" href="mailto:fernandezmalejo@gmail.com">Mail</a>
    </section>
  </div>`,
    jsonld: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'Diseño web para restaurantes',
          serviceType: 'Diseño y desarrollo de sitios web para restaurantes',
          description: 'Páginas web a medida para restaurantes: carta editable, reservas online y pedidos con Mercado Pago en una web con identidad propia. Pago inicial + abono mensual.',
          provider: PERSON,
          areaServed: [{ '@type': 'Country', name: 'Argentina' }, { '@type': 'Country', name: 'Brasil' }],
          url: 'https://alejomfernandez.com.ar/diseno-web-restaurantes',
          offers: [
            { '@type': 'Offer', name: 'Identidad', price: '390', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Funcional', price: '690', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Completa', price: '990', priceCurrency: 'USD' }
          ]
        },
        faqLd(restoFaq),
        breadcrumbLd([['Inicio', '/'], ['Diseño web para restaurantes', '/diseno-web-restaurantes']])
      ]
    }
  };

  /* ---------------- Alojamientos ---------------- */
  const stayIds = ['enero', 'pintor', 'kala-hotel-boutique', 'la-perla-domos', 'treehouse-ecolodge', 'posada-del-faro', 'la-posadita', 'pueblo-barrancas'];
  const stayFaq = [
    ['¿Cuánto cuesta una página web para un hotel, una posada o cabañas?', 'Desde USD 390 una web con tu identidad, las habitaciones con sus fotos y botón de WhatsApp. Desde USD 690 si querés que reciba pedidos de reserva con fechas, directo en la web. Es un pago inicial más un abono mensual que cubre hosting, base de datos y mantenimiento.'],
    ['¿Para qué quiero web si ya estoy en Booking y Airbnb?', 'Las plataformas te traen huéspedes nuevos y se quedan con una comisión por cada reserva. Tu web es para el que ya te encontró: en Instagram, en Google Maps o porque volvió. Ahí puede ver todo y reservarte directo, sin intermediarios.'],
    ['¿Cómo funcionan las reservas directas?', 'El huésped elige fechas y unidad en tu web y ve el total antes de escribirte. El pedido te llega con todos los datos, por WhatsApp o mail, y vos confirmás. En Pousada Enero, por ejemplo, la reserva directa tiene un descuento para quien reserva por la web.'],
    ['¿Puede estar en varios idiomas?', 'Sí. La web de Pousada Enero, en Maragogi, está en portugués, español e inglés, porque recibe turistas de Brasil, Argentina y otros países.'],
    ['¿Cuánto tarda?', 'Una web de presentación suele estar lista en 1 a 3 semanas. Con reservas, según la cantidad de unidades y fotos. Seguís el avance en un link en vivo desde el primer día y hay una semana de prueba antes de entregar.'],
    ['¿La web y el dominio quedan a mi nombre?', 'Sí. El dominio se registra a tu nombre y el código también es tuyo. Yo lo configuro y el abono mensual mantiene la web andando.'],
    ['¿Trabajás con alojamientos de Uruguay y Brasil?', 'Sí. Tengo un cliente en Maragogi (Brasil) y diseñé demos para posadas, cabañas y hoteles de la costa de Uruguay. Trabajo por escrito, en español o portugués.']
  ];
  const alojamientos = {
    slug: 'diseno-web-alojamientos',
    url: '/diseno-web-alojamientos',
    title: 'Diseño web para alojamientos: hoteles, posadas y cabañas',
    desc: 'Páginas web a medida para hoteles boutique, posadas y cabañas de Argentina, Uruguay y Brasil: habitaciones, fotos y reservas directas. Desde USD 390.',
    image: 'img/og/kala-hotel-boutique.jpg',
    body: `
  <div class="pg">
    ${crumbs([['Inicio', '/'], ['Servicios'], ['Diseño web para alojamientos']])}
    <div class="svc__hero">
      <div>
        <p class="pg__eyebrow">Diseño web · Hoteles, posadas y cabañas</p>
        <h1 class="pg__title">Páginas web para alojamientos que dan ganas de quedarse</h1>
        <p class="pg__lead">Una web con <strong>la identidad de tu lugar</strong>, <strong>cada habitación con sus fotos</strong> y <strong>reservas directas</strong>, sin depender solo de Booking o Airbnb. Sin plantillas: un pago inicial y un solo abono que la mantiene andando.</p>
        <div class="caso__ctas">
          <a class="btn btn--light magnetic" href="${waT('Hola Alejo! Tengo un alojamiento y quiero ver cómo podría ser su web.')}" target="_blank" rel="noopener">Contame de tu alojamiento</a>
          <a class="btn btn--ghost" href="#ejemplos">Ver ejemplos</a>
        </div>
      </div>
      <div>${proof(['enero'])}</div>
    </div>

    <h2>Lo que un huésped quiere ver antes de reservar</h2>
    <p>Alguien vio tu lugar en Instagram, en Google Maps o se lo recomendaron. Está comparando con el celular en la mano. Si no encuentra rápido lo que busca, reserva en otro lado. Por eso cada sitio que hago para un alojamiento resuelve esto arriba de todo:</p>
    <ul>
      <li><strong>Cada habitación o cabaña con sus fotos</strong>, para cuántos es y qué incluye.</li>
      <li><strong>Dónde está, qué hay cerca y cómo llegar</strong>, con un toque a Maps.</li>
      <li><strong>Elegir fechas y pedir la reserva directo</strong>, viendo el total antes de escribir.</li>
      <li><strong>La identidad de tu lugar</strong>: que la web se sienta como llegar, no como una ficha más de Booking.</li>
    </ul>

    <h2 id="ejemplos">Webs de alojamientos que diseñé</h2>
    <p>Pousada Enero y Refugio del Pintor son clientes. Las demás son demos que armé por iniciativa propia para alojamientos reales de Uruguay. En cada caso vas a ver qué hice y cómo se ve en el celular.</p>
    ${proof(stayIds)}
    <p><a class="link-arrow" href="/proyectos">Ver los ${P.filter(p => p.sector === 'stay').length + 2} alojamientos y el resto de los proyectos ${arrowOut}</a></p>

    <h2>Qué incluye, según lo que necesite tu alojamiento</h2>
    <ul class="plans-inline reveal">
      <li><small>Identidad</small><b>desde USD 390</b><p>Diseño a medida con tu marca, hasta 5 secciones, habitaciones con fotos, botón de WhatsApp y publicación con tu dominio.</p></li>
      <li><small>Funcional · el más elegido</small><b>desde USD 690</b><p>Todo lo anterior más reservas online: el huésped elige fechas y unidad, y te llega el pedido con aviso por WhatsApp o mail.</p></li>
      <li><small>Completa</small><b>desde USD 990</b><p>Reservas, panel de administración propio y la posibilidad de cambiar tarifas, fotos y textos vos mismo.</p></li>
    </ul>
    <p style="color:var(--muted);font-size:14px">Un solo abono mensual (hosting, base de datos y mantenimiento) y sin comisión por reserva. <a class="inl" href="/#precios">Ver el detalle de los planes</a>.</p>

    <h2>Cómo trabajamos</h2>
    <ol class="steps reveal">
      <li><b>Charlamos</b><span>Me contás cómo es tu lugar, qué unidades tenés y cómo reservan hoy. Por WhatsApp o por escrito.</span></li>
      <li><b>Propuesta</b><span>Alcance, etapas por semana y precio, por escrito, antes de empezar.</span></li>
      <li><b>Diseño y desarrollo</b><span>Seguís el avance en un link en vivo. Primero la versión para celular.</span></li>
      <li><b>Prueba y entrega</b><span>Una semana de prueba y la web queda online con tu dominio.</span></li>
    </ol>

    <h2>Preguntas frecuentes</h2>
    ${faqHTML(stayFaq)}
    <p style="color:var(--muted);font-size:14px">¿Tu alojamiento está en Brasil? <a class="inl" href="/criacao-de-sites-para-pousadas" hreflang="pt-BR">Esta página en portugués</a>.</p>

    <section class="cta-band reveal">
      <h2>¿Querés ver cómo se vería la web de tu alojamiento?</h2>
      <p>Mandame el Instagram de tu lugar y te respondo con ideas concretas. Sin compromiso.</p>
      <a class="btn btn--light magnetic" href="${waT('Hola Alejo! Tengo un alojamiento y quiero ver cómo podría ser su web.')}" target="_blank" rel="noopener">WhatsApp</a>
      <a class="btn btn--ghost" href="mailto:fernandezmalejo@gmail.com">Mail</a>
    </section>
  </div>`,
    jsonld: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'Diseño web para alojamientos',
          serviceType: 'Diseño y desarrollo de sitios web para hoteles, posadas y cabañas',
          description: 'Páginas web a medida para hoteles boutique, posadas y cabañas: habitaciones con fotos y reservas directas en una web con identidad propia. Pago inicial + abono mensual.',
          provider: PERSON,
          areaServed: [{ '@type': 'Country', name: 'Argentina' }, { '@type': 'Country', name: 'Uruguay' }, { '@type': 'Country', name: 'Brasil' }],
          url: 'https://alejomfernandez.com.ar/diseno-web-alojamientos',
          offers: [
            { '@type': 'Offer', name: 'Identidad', price: '390', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Funcional', price: '690', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Completa', price: '990', priceCurrency: 'USD' }
          ]
        },
        faqLd(stayFaq),
        breadcrumbLd([['Inicio', '/'], ['Diseño web para alojamientos', '/diseno-web-alojamientos']])
      ]
    }
  };

  /* ---------------- Pousadas (Brasil, em português) ---------------- */
  const pousadaFaq = [
    ['Quanto custa um site para pousada?', 'A partir de USD 390 um site com a identidade da pousada, os quartos com fotos e botão de WhatsApp. A partir de USD 690 se você quiser receber pedidos de reserva com datas, direto no site. É um pagamento inicial mais uma mensalidade que cobre hospedagem, banco de dados e manutenção.'],
    ['Por que ter site se já estou no Booking e no Airbnb?', 'As plataformas trazem hóspedes novos e ficam com uma comissão de cada reserva. O seu site é para quem já te encontrou: no Instagram, no Google Maps ou porque voltou. Ali a pessoa vê tudo e reserva direto com você, sem intermediários.'],
    ['Como funcionam as reservas diretas?', 'O hóspede escolhe datas e quarto no site e vê o total antes de escrever. O pedido chega com todos os dados, pelo WhatsApp ou e-mail, e você confirma. Na Pousada Enero, por exemplo, quem reserva pelo site tem desconto.'],
    ['O site pode ter vários idiomas?', 'Sim. O site da Pousada Enero, em Maragogi, está em português, espanhol e inglês, porque recebe turistas do Brasil, da Argentina e de outros países.'],
    ['Quanto tempo leva?', 'Um site de apresentação costuma ficar pronto em 1 a 3 semanas. Com reservas, depende da quantidade de quartos e fotos. Você acompanha tudo num link ao vivo desde o primeiro dia e tem uma semana de teste antes da entrega.'],
    ['O site e o domínio ficam no meu nome?', 'Sim. O domínio é registrado no seu nome e o código também é seu. Eu configuro tudo e a mensalidade mantém o site funcionando.'],
    ['Você fala português?', 'Escrevo em português e prefiro conversar por escrito, pelo WhatsApp ou e-mail. Assim tudo fica registrado e claro para os dois lados.']
  ];
  const pousadas = {
    slug: 'criacao-de-sites-para-pousadas',
    url: '/criacao-de-sites-para-pousadas',
    lang: 'pt-BR',
    title: 'Criação de sites para pousadas: quartos, fotos e reservas',
    desc: 'Sites sob medida para pousadas e hotéis boutique no Brasil: quartos com fotos, vários idiomas e reservas diretas pelo site. A partir de USD 390.',
    image: 'img/og/enero.jpg',
    body: `
  <div class="pg">
    ${crumbs([['Início', '/'], ['Serviços'], ['Sites para pousadas']])}
    <div class="svc__hero">
      <div>
        <p class="pg__eyebrow">Criação de sites · Pousadas e hotéis boutique</p>
        <h1 class="pg__title">Sites para pousadas com a cara do seu lugar</h1>
        <p class="pg__lead">Um site com <strong>a identidade da sua pousada</strong>, <strong>cada quarto com suas fotos</strong> e <strong>reservas diretas</strong>, sem depender só do Booking ou do Airbnb. Nada de modelo pronto: um pagamento inicial e uma mensalidade que mantém tudo funcionando.</p>
        <div class="caso__ctas">
          <a class="btn btn--light magnetic" href="${waT('Olá Alejo! Tenho uma pousada e quero ver como poderia ser o site.')}" target="_blank" rel="noopener">Me conte da sua pousada</a>
          <a class="btn btn--ghost" href="#exemplos">Ver exemplos</a>
        </div>
      </div>
      <div>${proof(['enero'], 'pt')}</div>
    </div>

    <h2>O que o hóspede quer ver antes de reservar</h2>
    <p>Alguém viu sua pousada no Instagram, no Google Maps ou por indicação. Está comparando pelo celular. Se não encontra rápido o que procura, reserva em outro lugar. Por isso cada site que faço para uma pousada resolve isto logo de cara:</p>
    <ul>
      <li><strong>Cada quarto com suas fotos</strong>, para quantas pessoas é e o que inclui.</li>
      <li><strong>Onde fica, o que tem perto e como chegar</strong>, com um toque no Maps.</li>
      <li><strong>Escolher datas e pedir a reserva direto</strong>, vendo o total antes de escrever.</li>
      <li><strong>A identidade do lugar</strong>: que o site pareça a chegada na pousada, não mais um anúncio do Booking.</li>
    </ul>

    <h2 id="exemplos">Sites de hospedagem que criei</h2>
    <p>A Pousada Enero, em Maragogi, é cliente: em novembro de 2026 refiz o site antigo, com reserva direta e três idiomas. O Refugio del Pintor, em Tilcara (Argentina), também é cliente. Os outros são demos que criei por iniciativa própria para hospedagens reais do Uruguai.</p>
    ${proof(stayIds, 'pt')}

    <h2>O que inclui</h2>
    <ul class="plans-inline reveal">
      <li><small>Identidade</small><b>a partir de USD 390</b><p>Design sob medida com a sua marca, até 5 seções, quartos com fotos, botão de WhatsApp e publicação com o seu domínio.</p></li>
      <li><small>Funcional · o mais escolhido</small><b>a partir de USD 690</b><p>Tudo isso mais reservas online: o hóspede escolhe datas e quarto, e o pedido chega com aviso pelo WhatsApp ou e-mail.</p></li>
      <li><small>Completo</small><b>a partir de USD 990</b><p>Reservas, painel de administração próprio e a possibilidade de mudar tarifas, fotos e textos você mesmo.</p></li>
    </ul>
    <p style="color:var(--muted);font-size:14px">Uma só mensalidade (hospedagem, banco de dados e manutenção) e sem comissão por reserva.</p>

    <h2>Como trabalhamos</h2>
    <ol class="steps reveal">
      <li><b>Conversamos</b><span>Você me conta como é a pousada, os quartos e como recebe reservas hoje. Por WhatsApp ou e-mail.</span></li>
      <li><b>Proposta</b><span>Escopo, etapas por semana e preço, por escrito, antes de começar.</span></li>
      <li><b>Design e desenvolvimento</b><span>Você acompanha num link ao vivo. Primeiro a versão para celular.</span></li>
      <li><b>Teste e entrega</b><span>Uma semana de teste e o site fica no ar com o seu domínio.</span></li>
    </ol>

    <h2>Perguntas frequentes</h2>
    ${faqHTML(pousadaFaq)}
    <p style="color:var(--muted);font-size:14px">Em espanhol: <a class="inl" href="/diseno-web-alojamientos" hreflang="es">Diseño web para alojamientos</a>.</p>

    <section class="cta-band reveal">
      <h2>Quer ver como ficaria o site da sua pousada?</h2>
      <p>Me mande o Instagram da pousada e eu respondo com ideias concretas. Sem compromisso.</p>
      <a class="btn btn--light magnetic" href="${waT('Olá Alejo! Tenho uma pousada e quero ver como poderia ser o site.')}" target="_blank" rel="noopener">WhatsApp</a>
      <a class="btn btn--ghost" href="mailto:fernandezmalejo@gmail.com">E-mail</a>
    </section>
  </div>`,
    jsonld: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'Criação de sites para pousadas',
          serviceType: 'Design e desenvolvimento de sites para pousadas e hotéis boutique',
          description: 'Sites sob medida para pousadas: quartos com fotos, vários idiomas e reservas diretas num site com identidade própria. Pagamento inicial + mensalidade.',
          inLanguage: 'pt-BR',
          provider: PERSON,
          areaServed: [{ '@type': 'Country', name: 'Brasil' }],
          url: 'https://alejomfernandez.com.ar/criacao-de-sites-para-pousadas',
          offers: [
            { '@type': 'Offer', name: 'Identidade', price: '390', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Funcional', price: '690', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Completo', price: '990', priceCurrency: 'USD' }
          ]
        },
        faqLd(pousadaFaq),
        breadcrumbLd([['Início', '/'], ['Criação de sites para pousadas', '/criacao-de-sites-para-pousadas']])
      ]
    }
  };

  return [restaurantes, alojamientos, pousadas];
};
