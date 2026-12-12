// Habilidades por área, só o que está documentado no currículo/briefing. Sem níveis ou porcentagens.
export const skills = {
  ux: { id: 'ux', titleKey: 'skills.ux', items: [
    { key: 'skills.i.research' }, { key: 'skills.i.exploratory' }, { key: 'skills.i.personas' },
    { key: 'skills.i.ia' }, { key: 'skills.i.flows' }, { key: 'skills.i.proto' } ] },
  ui: { id: 'ui', titleKey: 'skills.ui', items: [
    { key: 'skills.i.ui' }, { key: 'skills.i.ds' }, { key: 'skills.i.hier' }, { name: 'Figma' }, { name: 'FigJam' } ] },
  dev: { id: 'codigo', titleKey: 'skills.dev', items: [
    { name: 'HTML' }, { name: 'CSS' }, { name: 'JavaScript' }, { name: 'Git' }, { name: 'GitHub' } ] },
};
export const education = [
  { id: 'uni', whatKey: 'edu.uni.what', where: 'Uniasselvi', whenKey: 'edu.uni.when' },
  { id: 'unip', whatKey: 'edu.unip.what', where: 'UNIP', whenKey: 'edu.unip.when' },
  { id: 'tf', whatKey: 'edu.tf.what', whereKey: 'edu.tf.where', whenKey: 'edu.tf.when' },
  { id: 'ef', whatKey: 'edu.ef.what', where: 'EF Corporate Learning', whenKey: 'edu.ef.when' },
];
