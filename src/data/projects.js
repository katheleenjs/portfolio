// Projetos apresentados no portfólio. O conteúdo textual fica nos arquivos de idioma.
import fakefraud from '../assets/images/fakefraud.webp';
import ecoviva from '../assets/images/ecoviva.webp';
import sn from '../assets/images/sn.webp';

export const projects = [
  {
    id: 'fakefraud', n: '01', layout: 'a', name: 'Fake Fraud', group: 'design',
    tools: 'Figma · Angular · Ionic · Capacitor', toolsKey: null,
    image: { src: fakefraud, w: 1555, h: 745 }, href: './projeto-fake-fraud.html',
    materialHref: 'https://www.figma.com/board/mKpRSZ2xU5ftCl232eixBq/Fake-Fraud?node-id=0-1&t=ebQM2HGOQTgUalH5-0',
  },
  {
    id: 'ecoviva', n: '02', layout: 'b', name: 'EcoViva', group: 'design',
    tools: 'Figma', toolsKey: null,
    image: { src: ecoviva, w: 1555, h: 745 }, href: './projeto-ecoviva.html',
    materialHref: 'https://linktr.ee/contatoecoviva',
  },
  {
    id: 'sonois', n: '03', layout: 'c', name: 'SN', group: 'initiatives',
    tools: null, toolsKey: 'proj.sonois.tools',
    image: { src: sn, w: 902, h: 358 }, href: './projeto-so-nois.html',
  },
  {
    id: 'realeza', n: '04', layout: 'd', name: 'Realeza Indiana', group: 'design',
    tools: null, toolsKey: 'proj.realeza.tools', toolsLabelKey: 'proj.realeza.toolsLabel',
    image: null, placeholder: 'proj.realeza.visual', placeholderNote: 'proj.realeza.visual.note', draft: true, href: './realeza-indiana.html',
  },
];

export const otherProjects = [
  {
    id: 'doacao', n: '01', layout: 'other', name: 'Doação de alimentos', group: 'initiatives',
    nameKey: 'proj.doacao.title',
    tools: 'Figma', toolsKey: null,
    image: null, placeholder: 'ph.piece', draft: true, href: './doacao-de-alimentos.html',
  },
];
