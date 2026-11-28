import test from 'node:test';
import assert from 'node:assert/strict';
import { getReply, type ChatMessage } from './asesor';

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
