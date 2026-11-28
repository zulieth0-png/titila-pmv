import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractKitRecommendation,
  getReply,
  getReplyWithMode,
  type ChatMessage,
} from './asesor';

function makeMsg(content: string): ChatMessage[] {
  return [
    {
      id: '1',
      role: 'user',
      content,
      timestamp: '10:00',
    },
  ];
}

test('getReply calculates tree kits when space and number are given', async () => {
  const reply = await getReply(
    makeMsg('Necesito luces para un árbol de 2,5 m con instalación'),
  );
  assert.match(reply, /Estoy en modo básico/);
  assert.match(reply, /825 luces/);
  assert.match(reply, /9 series/);
  assert.match(reply, /\$299\.000/);
});

test('getReply calculates balcony kits with 15% slack', async () => {
  const reply = await getReply(makeMsg('Tengo un balcón de 8 metros'));
  assert.match(reply, /9,2 m con holgura/);
  assert.match(reply, /1 serie de 10 m/);
  assert.match(reply, /\$179\.000/);
});

test('getReply answers installation and storage questions', async () => {
  const reply = await getReply(makeMsg('¿Cuánto cuesta la instalación y guardado?'));
  assert.match(reply, /\$80\.000/);
  assert.match(reply, /\$50\.000/);
});

test('getReply answers guarantee and section replacement questions', async () => {
  const reply = await getReply(makeMsg('¿Qué garantía tiene si un tramo se apaga?'));
  assert.match(reply, /independiente/i);
  assert.match(reply, /reemplazamos/i);
});

test('getReply answers catalog price questions', async () => {
  const reply = await getReply(makeMsg('¿Qué precio tiene el catálogo clásico?'));
  assert.match(reply, /\$59\.900/);
  assert.match(reply, /\$79\.900/);
  assert.match(reply, /\$159\.900/);
});

test('getReplyWithMode uses /api/chat when response is ok and falls back on error', async () => {
  const originalFetch = globalThis.fetch;
  try {
    let capturedBody = '';
    globalThis.fetch = (async (_input, init) => {
      capturedBody = typeof init?.body === 'string' ? init.body : '';
      return new Response(
        JSON.stringify({
          reply: 'Te recomiendo el Kit Clásico Completo ($79.900).',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }) as typeof fetch;

    const okResult = await getReplyWithMode(makeMsg('Quiero decorar mi árbol'));
    assert.equal(okResult.isBasicMode, false);
    assert.equal(
      okResult.reply,
      'Te recomiendo el Kit Clásico Completo ($79.900).',
    );
    const parsed = JSON.parse(capturedBody) as {
      messages: Array<{ role: string; content: string }>;
    };
    assert.equal(parsed.messages.length, 1);
    assert.equal(parsed.messages[0].role, 'user');

    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ error: 'Error' }), {
        status: 502,
      })) as typeof fetch;

    const fallbackResult = await getReplyWithMode(makeMsg('Balcón de 8 m'));
    assert.equal(fallbackResult.isBasicMode, true);
    assert.match(fallbackResult.reply, /\$179\.000/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('extractKitRecommendation detects kits and ignores welcome or pure questions', () => {
  assert.equal(
    extractKitRecommendation(
      '¡Hola! Soy el Asesor Arma tu kit de titila. Cuéntame qué espacio quieres iluminar (árbol, balcón, fachada o vitrina) y su medida en metros.',
    ),
    null,
  );

  assert.equal(
    extractKitRecommendation(
      '¿Qué altura tiene tu árbol y qué color de luces prefieres?',
    ),
    null,
  );

  assert.equal(
    extractKitRecommendation(
      'Para calcular tu kit de **árbol** (desde $159.000 hasta 1,5 m), dime la altura en metros entre 0,5 m y 3 m.',
    ),
    null,
  );

  assert.equal(
    extractKitRecommendation(
      'El Kit Clásico Completo cuesta $79.900 y el Premium $159.900. ¿Cuál prefieres?',
    ),
    null,
  );

  assert.equal(
    extractKitRecommendation(
      'El Kit Árbol desde $159.000 o el de Balcón desde $119.000, ¿cuál prefieres?',
    ),
    null,
  );

  assert.deepEqual(
    extractKitRecommendation(
      'Te recomiendo el Kit Clásico Completo ($79.900). ¿Quieres reservarlo?',
    ),
    {
      kitLabel: 'Kit Clásico Completo ($79.900)',
    },
  );

  assert.deepEqual(
    extractKitRecommendation(
      'Para un **árbol de 2,5 m**, te recomendamos:\n• **825 luces LED**\n• Modalidad: **Con instalación**.\n• **Precio estimado: $299.000**.',
    ),
    {
      kitLabel: 'Kit Árbol a la medida (desde $159.000)',
      installation: 'Con instalación',
    },
  );

  assert.deepEqual(
    extractKitRecommendation(
      'Para tu local te recomiendo el Kit Vitrina a la medida ($189.000) con instalación y guardado.',
    ),
    {
      kitLabel: 'Kit Vitrina a la medida (desde $189.000)',
      installation: 'Instalación y guardado',
    },
  );

  assert.deepEqual(
    extractKitRecommendation(
      'El Kit Clásico Básico ($59.900) es ideal para ti, yo lo cuelgo.',
    ),
    {
      kitLabel: 'Kit Clásico Básico ($59.900)',
      installation: 'Yo lo cuelgo',
    },
  );
});
