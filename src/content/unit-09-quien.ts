import type { Unit } from './types';

/**
 * Unit 9 — ¿Quién eres? (her class's Unit 2, "Who are you?", from 10 Nov).
 *
 * FOLLOWS HER CLASS: so far the class has done lesson 1 — the idea of
 * identity (what people see and what they cannot), the textbook's
 * "¿Quién eres? ¿Cómo te llamas?" with ¿Qué es? / ¿Quién es?, and the
 * Identity Iceberg homework (set in English). No new describing words have
 * been taught yet, so this unit talks about identity with words she already
 * knows. When her teacher gives new vocabulary, add it here as new lessons.
 *
 * 20 Nov homework ("describe yourself", from Adele's own submitted page on
 * ManageBac): the describing words she used — inteligente, amable, simpática,
 * divertida, positiva, negativa — are the two "¿Cómo eres?" lessons below.
 * The teacher's word list was not posted, so only her own words are here.
 *
 * 24 Nov homework ("create a character", from Adele's own submitted pages on
 * ManageBac): Nombre, Género, six "tiene …" lines (looks and clothes), six
 * "es …" lines (personality), and two "Mi personaje es especial / diferente
 * porque …" sentences. Lessons "Mi personaje", "Su ropa y su estilo" and "¿Por qué es especial?"
 * use the words she wrote. No teacher sheet was posted.
 *
 * 4 Dec homework (task 49836612, from Adele's own submitted pages on
 * ManageBac): a family of five — Carlos, Laura, Elena, Sofía, Diego. Who is
 * who (el padre, la madre, la abuela, la hija, el hijo, el hermano de …),
 * hair and eyes (pelo largo / corto, castaño / rubio / negro, ojos verdes /
 * cafés) and character (tranquila, muy amable, la persona más divertida de la
 * familia). Lessons "Mi familia", "¿Cómo son?" use her words, spelled
 * correctly. No teacher sheet was posted.
 */
export const unit9: Unit = {
  id: 'u9',
  number: 9,
  title: '¿Quién eres?',
  subtitle: 'Identity — who you are, with the Spanish you know',
  colour: '#25ab9f',
  tips: {
    title: 'Can you know someone just by looking at them?',
    lines: [
      'That is your teacher’s question for this unit. Think of an iceberg: a small part is above the water, most of it is hidden below.',
      '¿Quién eres? = Who are you? → Soy Adele.',
      '¿Quién es? = Who is it / who is he / she? → Es mi compañera.',
      '¿Qué es? = What is it? → Es mi mochila. (¿Quién? is for people, ¿Qué? is for things.)',
      'You can already say a lot about who you are: Soy de Georgia. Vivo en Tiflis. Hablo georgiano. Tengo un hermano. Me gusta el arte porque es divertido.',
    ],
  },
  items: [
    { id: 'q.quieneres', es: '¿quién eres?', en: 'who are you?', kind: 'phrase', icon: 'question' },
    { id: 'q.quienes', es: '¿quién es?', en: 'who is it? / who is he / she?', kind: 'phrase', icon: 'p-ella' },
    { id: 'q.quees', es: '¿qué es?', en: 'what is it?', kind: 'phrase', icon: 'backpack' },
    { id: 'q.identidad', es: 'la identidad', en: 'identity', kind: 'word', icon: 'iceberg' },

    // describing yourself (her 20 Nov homework)
    { id: 'q.inteligente', es: 'inteligente', en: 'intelligent', kind: 'word', icon: 'brain' },
    { id: 'q.amable', es: 'amable', en: 'kind', kind: 'word', icon: 'heart' },
    { id: 'q.simpatica', es: 'simpática', en: 'nice, friendly (for a girl)', kind: 'word', icon: 'handshake', alt: ['simpático'], note: 'A boy is simpático, a girl is simpática.' },
    { id: 'q.divertida', es: 'divertida', en: 'fun, funny (for a girl)', kind: 'word', icon: 'thumbsup', alt: ['divertido'], note: 'A boy is divertido, a girl is divertida.' },
    { id: 'q.positiva', es: 'positiva', en: 'positive (for a girl)', kind: 'word', icon: 'tick', alt: ['positivo'] },
    { id: 'q.negativa', es: 'negativa', en: 'negative (for a girl)', kind: 'word', icon: 'cross', alt: ['negativo'] },
    // describing a character (her 24 Nov homework)
    { id: 'q.personaje', es: 'el personaje', en: 'the character', kind: 'word', icon: 'girl' },
    { id: 'q.pelolargo', es: 'el pelo largo', en: 'long hair', kind: 'phrase', icon: 'girl' },
    { id: 'q.pelonegro', es: 'el pelo negro', en: 'black hair', kind: 'phrase', icon: 'girl' },
    { id: 'q.peloliso', es: 'el pelo liso', en: 'straight hair', kind: 'phrase', icon: 'girl' },
    { id: 'q.ojosmarrones', es: 'los ojos marrones', en: 'brown eyes', kind: 'phrase', icon: 'p-ella' },
    { id: 'q.ropaelegante', es: 'la ropa elegante', en: 'smart, elegant clothes', kind: 'phrase', icon: 'girl' },
    { id: 'q.chaquetanegra', es: 'una chaqueta negra', en: 'a black jacket', kind: 'phrase', icon: 'girl' },
    { id: 'q.estilo', es: 'un estilo moderno', en: 'a modern style', kind: 'phrase', icon: 'palette' },
    { id: 'q.trabajadora', es: 'trabajadora', en: 'hard-working (for a girl)', kind: 'word', icon: 'study', alt: ['trabajador'], note: 'A boy is trabajador, a girl is trabajadora.' },
    { id: 'q.segura', es: 'segura de sí misma', en: 'self-confident (for a girl)', kind: 'phrase', icon: 'thumbsup', alt: ['seguro de sí mismo'], note: 'A boy is seguro de sí mismo.' },
    { id: 'q.independiente', es: 'independiente', en: 'independent', kind: 'word', icon: 'p-yo' },
    { id: 'q.especial', es: 'especial', en: 'special', kind: 'word', icon: 'heart' },
    { id: 'q.diferente', es: 'diferente', en: 'different', kind: 'word', icon: 'lightbulb' },
    { id: 'q.unico', es: 'un estilo único', en: 'a unique style', kind: 'phrase', icon: 'palette' },
    // a family (her 4 Dec homework)
    { id: 'q.familia', es: 'la familia', en: 'the family', kind: 'word', icon: 'family' },
    { id: 'q.padre', es: 'el padre', en: 'the father', kind: 'word', icon: 'father' },
    { id: 'q.madre', es: 'la madre', en: 'the mother', kind: 'word', icon: 'mother' },
    { id: 'q.abuela', es: 'la abuela', en: 'the grandmother', kind: 'word', icon: 'grandparents', alt: ['el abuelo'], note: 'Grandfather is el abuelo.' },
    { id: 'q.hija', es: 'la hija', en: 'the daughter', kind: 'word', icon: 'girl' },
    { id: 'q.hijo', es: 'el hijo', en: 'the son', kind: 'word', icon: 'boy' },
    { id: 'q.hermanode', es: 'el hermano de …', en: 'the brother of …', kind: 'phrase', icon: 'boy', note: 'Spanish says "the brother of Sofía": el hermano de Sofía = Sofía’s brother.' },
    { id: 'q.pelocorto', es: 'el pelo corto', en: 'short hair', kind: 'phrase', icon: 'shorthair' },
    { id: 'q.pelocastano', es: 'el pelo castaño', en: 'brown hair', kind: 'phrase', icon: 'longhair' },
    { id: 'q.pelorubio', es: 'el pelo rubio', en: 'blond hair', kind: 'phrase', icon: 'longhair' },
    { id: 'q.ojosverdes', es: 'los ojos verdes', en: 'green eyes', kind: 'phrase', icon: 'eyes' },
    { id: 'q.ojoscafes', es: 'los ojos cafés', en: 'brown eyes', kind: 'phrase', icon: 'eyes', alt: ['los ojos marrones'], note: 'Cafés and marrones both mean brown for eyes.' },
    { id: 'q.tranquila', es: 'tranquila', en: 'calm (for a girl)', kind: 'word', icon: 'cloud', alt: ['tranquilo'], note: 'A boy is tranquilo, a girl is tranquila.' },
    { id: 'q.masdivertida', es: 'la persona más divertida', en: 'the funniest person', kind: 'phrase', icon: 'thumbsup' },
    { id: 'q.asisoy', es: '¡así soy yo!', en: 'that is me!', kind: 'phrase', icon: 'girl' },
  ],
  sentences: [
    { id: 'u9.s1', es: '¿Quién eres? Soy Adele.', en: 'Who are you? I am Adele.', items: ['q.quieneres'] },
    { id: 'u9.s2', es: '¿Quién es? Es mi compañera.', en: 'Who is it? It is my classmate.', items: ['q.quienes'] },
    { id: 'u9.s3', es: '¿Qué es? Es mi mochila.', en: 'What is it? It is my backpack.', items: ['q.quees'] },
    { id: 'u9.s4', es: '¿Quién es él? Es Carlos.', en: 'Who is he? It is Carlos.', items: ['q.quienes'] },
    { id: 'u9.s5', es: '¿Qué es? Es un diccionario.', en: 'What is it? It is a dictionary.', items: ['q.quees'] },

    // who she is, with words from Units 2, 5, 6 and 8
    { id: 'u9.i1', es: 'Soy de Georgia y vivo en Tiflis.', en: 'I am from Georgia and I live in Tbilisi.', items: ['w.soyde', 'v.vivo'] },
    { id: 'u9.i2', es: 'Hablo georgiano, inglés y un poco de español.', en: 'I speak Georgian, English and a little Spanish.', items: ['v.hablo', 'w.unpoco'] },
    { id: 'u9.i3', es: 'Tengo un hermano y un gato.', en: 'I have a brother and a cat.', items: ['w.hermano', 'w.gato'] },
    { id: 'u9.i4', es: 'Me gusta el arte porque es divertido.', en: 'I like art because it is fun.', items: ['g.megusta', 'g.divertido'] },
    { id: 'u9.i5', es: 'Soy estudiante y tengo doce años.', en: 'I am a student and I am twelve.', items: ['w.estudiante', 'v.tengo'] },

    // describing yourself — the sentences from her own homework
    { id: 'u9.p1', es: 'Soy una persona inteligente y amable.', en: 'I am an intelligent and kind person.', items: ['q.inteligente', 'q.amable'] },
    { id: 'u9.p2', es: 'También soy simpática y divertida.', en: 'I am also nice and fun.', items: ['q.simpatica', 'q.divertida'] },
    { id: 'u9.p3', es: 'Me gusta hacer reír a mis amigos.', en: 'I like making my friends laugh.', items: ['g.megusta'] },
    { id: 'u9.p4', es: 'A veces soy un poco negativa, pero intento ser positiva.', en: 'Sometimes I am a little negative, but I try to be positive.', items: ['q.negativa', 'q.positiva'] },
    { id: 'u9.p5', es: 'Soy inteligente y positiva. ¡Así soy yo!', en: 'I am intelligent and positive. That is me!', items: ['q.asisoy', 'q.positiva'] },
    { id: 'u9.pg1', es: 'Soy una persona ___ y amable.', en: 'I am an intelligent and kind person.', items: ['q.inteligente'], gap: { answer: 'inteligente', options: ['inteligente', 'identidad', 'mochila'] } },
    { id: 'u9.pg2', es: 'También ___ simpática y divertida.', en: 'I am also nice and fun.', items: ['q.simpatica'], gap: { answer: 'soy', options: ['soy', 'eres', 'es'], hint: 'ser' } },
    { id: 'u9.pg3', es: 'A veces soy un poco negativa, pero intento ser ___.', en: 'Sometimes I am a little negative, but I try to be positive.', items: ['q.positiva'], gap: { answer: 'positiva', options: ['positiva', 'negativa', 'amable'] } },

    // describing a character — the sentences from her 24 Nov homework
    { id: 'u9.c1', es: 'Mi personaje se llama Valentina. Es una chica.', en: 'My character is called Valentina. She is a girl.', items: ['q.personaje'] },
    { id: 'u9.c2', es: 'Tiene el pelo largo y negro.', en: 'She has long black hair.', items: ['q.pelolargo', 'q.pelonegro', 'v.tiene'] },
    { id: 'u9.c3', es: 'Tiene el pelo liso y los ojos marrones.', en: 'She has straight hair and brown eyes.', items: ['q.peloliso', 'q.ojosmarrones'] },
    { id: 'u9.c4', es: 'Tiene ropa elegante y una chaqueta negra.', en: 'She has smart clothes and a black jacket.', items: ['q.ropaelegante', 'q.chaquetanegra'] },
    { id: 'u9.c5', es: 'Tiene un estilo moderno.', en: 'She has a modern style.', items: ['q.estilo'] },
    { id: 'u9.c6', es: 'Es inteligente, amable y trabajadora.', en: 'She is intelligent, kind and hard-working.', items: ['q.trabajadora', 'q.inteligente'] },
    { id: 'u9.c7', es: 'Es segura de sí misma e independiente.', en: 'She is self-confident and independent.', items: ['q.segura', 'q.independiente'] },
    { id: 'u9.c8', es: 'Mi personaje es especial porque es inteligente y divertida.', en: 'My character is special because she is intelligent and fun.', items: ['q.especial', 'g.porque'] },
    { id: 'u9.c9', es: 'Mi personaje es diferente porque tiene un estilo único.', en: 'My character is different because she has a unique style.', items: ['q.diferente', 'q.unico'] },
    { id: 'u9.cg1', es: '___ el pelo largo y negro.', en: 'She has long black hair.', items: ['v.tiene'], gap: { answer: 'Tiene', options: ['Tiene', 'Es', 'Tengo'], hint: 'tener' } },
    { id: 'u9.cg2', es: '___ amable y trabajadora.', en: 'She is kind and hard-working.', items: ['q.trabajadora'], gap: { answer: 'Es', options: ['Es', 'Tiene', 'Soy'], hint: 'ser' } },
    { id: 'u9.cg3', es: 'Tiene los ojos ___.', en: 'She has brown eyes.', items: ['q.ojosmarrones'], gap: { answer: 'marrones', options: ['marrones', 'liso', 'elegante'] } },
    { id: 'u9.cg4', es: 'Mi personaje es especial ___ es divertida.', en: 'My character is special because she is fun.', items: ['g.porque'], gap: { answer: 'porque', options: ['porque', '¿por qué?', 'pero'] } },

    // a family — the sentences from her 4 Dec homework
    { id: 'u9.f1', es: 'Carlos es el padre de Sofía.', en: 'Carlos is Sofía’s father.', items: ['q.padre'] },
    { id: 'u9.f2', es: 'Laura es la madre de Diego.', en: 'Laura is Diego’s mother.', items: ['q.madre'] },
    { id: 'u9.f3', es: 'Elena es la abuela de Sofía.', en: 'Elena is Sofía’s grandmother.', items: ['q.abuela'] },
    { id: 'u9.f4', es: 'Diego es el hermano de Sofía.', en: 'Diego is Sofía’s brother.', items: ['q.hermanode'] },
    { id: 'u9.f5', es: 'Sofía es la hija de Carlos. Diego es el hijo.', en: 'Sofía is Carlos’s daughter. Diego is the son.', items: ['q.hija', 'q.hijo'] },
    { id: 'u9.fg1', es: 'Laura es la ___ de Diego.', en: 'Laura is Diego’s mother.', items: ['q.madre'], gap: { answer: 'madre', options: ['madre', 'padre', 'hija'] } },
    { id: 'u9.fg2', es: 'Carlos es el padre ___ Sofía.', en: 'Carlos is Sofía’s father.', items: ['q.hermanode'], gap: { answer: 'de', options: ['de', 'es', 'y'] } },
    { id: 'u9.fg3', es: 'Elena es la ___ de Sofía.', en: 'Elena is Sofía’s grandmother.', items: ['q.abuela'], gap: { answer: 'abuela', options: ['abuela', 'madre', 'hermana'] } },
    { id: 'u9.d1', es: 'Carlos tiene el pelo castaño. Tiene los ojos verdes.', en: 'Carlos has brown hair. He has green eyes.', items: ['q.pelocastano', 'q.ojosverdes'] },
    { id: 'u9.d2', es: 'Laura tiene el pelo largo y rubio.', en: 'Laura has long blond hair.', items: ['q.pelorubio', 'q.pelolargo'] },
    { id: 'u9.d3', es: 'Sofía tiene el pelo largo y castaño. Tiene los ojos cafés.', en: 'Sofía has long brown hair. She has brown eyes.', items: ['q.pelocastano', 'q.ojoscafes'] },
    { id: 'u9.d4', es: 'Diego tiene el pelo corto y negro.', en: 'Diego has short black hair.', items: ['q.pelocorto', 'q.pelonegro'] },
    { id: 'u9.d5', es: 'Laura y Sofía tienen el pelo largo.', en: 'Laura and Sofía have long hair.', items: ['q.pelolargo', 'v.tienen'] },
    { id: 'u9.d6', es: 'Carlos es la persona más divertida de la familia.', en: 'Carlos is the funniest person in the family.', items: ['q.masdivertida', 'q.familia'] },
    { id: 'u9.d7', es: 'Elena es amable y tranquila.', en: 'Elena is kind and calm.', items: ['q.tranquila', 'q.amable'] },
    { id: 'u9.dg1', es: 'Diego tiene el pelo ___ y negro.', en: 'Diego has short black hair.', items: ['q.pelocorto'], gap: { answer: 'corto', options: ['corto', 'verdes', 'tranquila'] } },
    { id: 'u9.dg2', es: 'Laura y Sofía ___ el pelo largo.', en: 'Laura and Sofía have long hair.', items: ['v.tienen'], gap: { answer: 'tienen', options: ['tienen', 'tiene', 'son'], hint: 'tener' } },
    { id: 'u9.dg3', es: 'Carlos tiene los ojos ___.', en: 'Carlos has green eyes.', items: ['q.ojosverdes'], gap: { answer: 'verdes', options: ['verdes', 'corto', 'castaño'] } },

    { id: 'u9.g1', es: '¿___ eres? Soy Adele.', en: 'Who are you? I am Adele.', items: ['q.quieneres'], gap: { answer: 'Quién', options: ['Quién', 'Qué', 'Cómo'] } },
    { id: 'u9.g2', es: '¿___ es? Es mi mochila.', en: 'What is it? It is my backpack.', items: ['q.quees'], gap: { answer: 'Qué', options: ['Qué', 'Quién', 'Dónde'] } },
    { id: 'u9.g3', es: '¿___ es ella? Es Lucía.', en: 'Who is she? It is Lucía.', items: ['q.quienes'], gap: { answer: 'Quién', options: ['Quién', 'Qué', 'Cuándo'] } },
    { id: 'u9.g4', es: '¿Quién ___ tú?', en: 'Who are you?', items: ['q.quieneres'], gap: { answer: 'eres', options: ['eres', 'es', 'soy'], hint: 'ser' } },
  ],
  oddOneOut: [
    { id: 'u9.o1', options: ['¿Quién eres?', '¿Quién es?', '¿Qué es?', 'la mochila'], answer: 'la mochila', why: 'The others are the questions from your textbook’s Lección 1.' },
  ],
  questions: [
    { id: 'u9.q1', es: '¿Quién eres?', en: 'Who are you?', starts: ['soy', 'me llamo'], example: 'Soy Adele. Soy de Georgia.', items: ['q.quieneres'] },
    { id: 'u9.q2', es: '¿Qué lenguas hablas?', en: 'What languages do you speak?', starts: ['hablo'], example: 'Hablo georgiano, inglés y un poco de español.', items: ['v.hablo'] },
    { id: 'u9.q4', es: '¿Cómo eres?', en: 'What are you like?', starts: ['soy'], example: 'Soy inteligente y amable. También soy divertida.', items: ['q.inteligente'] },
    { id: 'u9.q5', es: '¿Cómo es tu personaje?', en: 'What is your character like?', starts: ['es', 'tiene', 'mi personaje'], example: 'Tiene el pelo largo y negro. Es inteligente y amable.', items: ['q.personaje'] },
    { id: 'u9.q6', es: '¿Por qué es especial tu personaje?', en: 'Why is your character special?', starts: ['es especial', 'mi personaje', 'porque'], example: 'Mi personaje es especial porque es inteligente y divertida.', items: ['q.especial'] },
    { id: 'u9.q7', es: '¿Cómo es tu familia?', en: 'What is your family like?', starts: ['mi', 'tengo', 'es', 'son'], example: 'Mi madre tiene el pelo largo y castaño. Es amable y tranquila.', items: ['q.familia'] },
    { id: 'u9.q3', es: '¿Tienes hermanos?', en: 'Do you have brothers or sisters?', starts: ['sí', 'si', 'no', 'tengo'], example: 'Sí, tengo un hermano.', items: ['w.hermano'] },
  ],
  nodes: [
    { id: 'u9.n1', title: '¿Quién? ¿Qué?', teaches: ['q.quieneres', 'q.quienes', 'q.quees', 'q.identidad'], sentences: ['u9.s1', 'u9.s2', 'u9.s3', 'u9.s4', 'u9.s5', 'u9.g1', 'u9.g2', 'u9.g3', 'u9.g4'], oddOneOut: ['u9.o1'], questions: ['u9.q1'] },
    { id: 'u9.n2', title: 'Todo sobre mí', teaches: ['w.soyde', 'v.hablo', 'w.hermano', 'g.megusta'], sentences: ['u9.i1', 'u9.i2', 'u9.i3', 'u9.i4', 'u9.i5'], questions: ['u9.q1', 'u9.q2', 'u9.q3'] },
    { id: 'u9.n3', title: '¿Cómo eres?', teaches: ['q.inteligente', 'q.amable', 'q.simpatica', 'q.divertida'], sentences: ['u9.p1', 'u9.p2', 'u9.p3', 'u9.pg1', 'u9.pg2'], questions: ['u9.q4'] },
    { id: 'u9.n4', title: '¡Así soy yo!', teaches: ['q.positiva', 'q.negativa', 'q.asisoy'], sentences: ['u9.p4', 'u9.p5', 'u9.pg3', 'u9.p1', 'u9.p2'], questions: ['u9.q4'] },
    { id: 'u9.n5', title: 'Mi personaje', teaches: ['q.personaje', 'q.pelolargo', 'q.pelonegro', 'q.peloliso', 'q.ojosmarrones'], sentences: ['u9.c1', 'u9.c2', 'u9.c3', 'u9.cg1', 'u9.cg3'], questions: ['u9.q5'] },
    { id: 'u9.n5b', title: 'Su ropa y su estilo', teaches: ['q.ropaelegante', 'q.chaquetanegra', 'q.estilo'], sentences: ['u9.c4', 'u9.c5', 'u9.c2', 'u9.c3', 'u9.cg1'], questions: ['u9.q5'] },
    { id: 'u9.n6', title: '¿Por qué es especial?', teaches: ['q.trabajadora', 'q.segura', 'q.independiente', 'q.especial', 'q.diferente', 'q.unico'], sentences: ['u9.c6', 'u9.c7', 'u9.c8', 'u9.c9', 'u9.cg2', 'u9.cg4'], questions: ['u9.q5', 'u9.q6'] },
    { id: 'u9.n7', title: 'Mi familia', teaches: ['q.familia', 'q.padre', 'q.madre', 'q.abuela'], sentences: ['u9.f1', 'u9.f2', 'u9.f3', 'u9.fg1', 'u9.fg3'], questions: ['u9.q3'] },
    { id: 'u9.n7b', title: 'El hermano de Sofía', teaches: ['q.hija', 'q.hijo', 'q.hermanode'], sentences: ['u9.f4', 'u9.f5', 'u9.fg2', 'u9.f1', 'u9.f2'], questions: ['u9.q3'] },
    { id: 'u9.n8', title: '¿Cómo son?', teaches: ['q.pelocorto', 'q.pelocastano', 'q.pelorubio', 'q.ojosverdes', 'q.ojoscafes'], sentences: ['u9.d1', 'u9.d2', 'u9.d3', 'u9.d4', 'u9.d5', 'u9.dg1', 'u9.dg2', 'u9.dg3'], questions: ['u9.q7'] },
    { id: 'u9.n8b', title: 'Mi familia es especial', teaches: ['q.tranquila', 'q.masdivertida'], sentences: ['u9.d6', 'u9.d7', 'u9.d1', 'u9.d4', 'u9.f4'], questions: ['u9.q7'] },
    { id: 'u9.story', title: 'Historia: Petra y Jean', kind: 'story', story: 'st.petra', teaches: [] },
    {
      id: 'u9.check', title: 'Unit Check: Mi iceberg', kind: 'check', write: 'w.iceberg', teaches: [],
      about: 'Your Identity Iceberg — the same steps as your teacher’s homework.',
      questions: ['u9.q1', 'u9.q2', 'u9.q3'],
      oddOneOut: ['u9.o1'],
    },
  ],
};
