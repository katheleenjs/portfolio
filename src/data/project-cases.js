export const projectCases = {
  fakefraud: {
    sections: [
      {
        number: '01',
        title: 'case.ff.s1.title',
        blocks: [
          { type: 'text', key: 'case.ff.s1.p1' },
          { type: 'callout', title: 'case.ff.s1.calloutTitle', key: 'case.ff.s1.callout' },
        ],
      },
      {
        number: '02',
        title: 'case.ff.s2.title',
        blocks: [
          { type: 'text', key: 'case.ff.s2.p1' },
          {
            type: 'stats',
            items: [
              { value: '12', label: 'case.ff.stat.participants' },
              { value: '25–65', label: 'case.ff.stat.age' },
              { value: '8 / 12', label: 'case.ff.stat.sharing' },
              { value: 'Online', label: 'case.ff.stat.format' },
            ],
          },
          { type: 'quote', key: 'case.ff.quote', caption: 'case.ff.quoteCaption' },
          { type: 'callout', title: 'case.ff.s2.noteTitle', key: 'case.ff.s2.note' },
        ],
      },
      {
        number: '03',
        title: 'case.ff.s3.title',
        blocks: [
          { type: 'text', key: 'case.ff.s3.p1' },
          {
            type: 'cards',
            items: [
              { title: 'case.ff.insight.1.title', key: 'case.ff.insight.1.body' },
              { title: 'case.ff.insight.2.title', key: 'case.ff.insight.2.body' },
              { title: 'case.ff.insight.3.title', key: 'case.ff.insight.3.body' },
            ],
          },
        ],
      },
      {
        number: '04',
        title: 'case.ff.s4.title',
        blocks: [
          { type: 'text', key: 'case.ff.s4.p1' },
          {
            type: 'list',
            items: [
              'case.ff.contribution.1',
              'case.ff.contribution.2',
              'case.ff.contribution.3',
              'case.ff.contribution.4',
            ],
          },
        ],
      },
      {
        number: '05',
        title: 'case.ff.s5.title',
        blocks: [
          { type: 'text', key: 'case.ff.s5.p1' },
          {
            type: 'cards',
            items: [
              { title: 'case.ff.flow.1.title', key: 'case.ff.flow.1.body' },
              { title: 'case.ff.flow.2.title', key: 'case.ff.flow.2.body' },
              { title: 'case.ff.flow.3.title', key: 'case.ff.flow.3.body' },
            ],
          },
          {
            type: 'gallery',
            items: [
              { src: './casos/assets/images/fake-fraud-home.webp', alt: 'case.ff.image.home', caption: 'case.ff.image.home' },
              { src: './casos/assets/images/fake-fraud-share.webp', alt: 'case.ff.image.share', caption: 'case.ff.image.share' },
              { src: './casos/assets/images/fake-fraud-details.webp', alt: 'case.ff.image.details', caption: 'case.ff.image.details' },
              { src: './casos/assets/images/fake-fraud-community.webp', alt: 'case.ff.image.community', caption: 'case.ff.image.community' },
              { src: './casos/assets/images/fake-fraud-report.webp', alt: 'case.ff.image.report', caption: 'case.ff.image.report' },
              { src: './casos/assets/images/fake-fraud-alert.webp', alt: 'case.ff.image.alert', caption: 'case.ff.image.alert' },
            ],
          },
        ],
      },
      {
        number: '06',
        title: 'case.ff.s6.title',
        blocks: [
          { type: 'text', key: 'case.ff.s6.p1' },
          { type: 'list', items: ['case.ff.tool.1', 'case.ff.tool.2', 'case.ff.tool.3', 'case.ff.tool.4'] },
        ],
      },
      {
        number: '07',
        title: 'case.ff.s7.title',
        blocks: [
          { type: 'text', key: 'case.ff.s7.p1' },
          { type: 'callout', title: 'case.ff.s7.limitTitle', key: 'case.ff.s7.limit' },
          { type: 'callout', title: 'case.ff.s7.nextTitle', key: 'case.ff.s7.next' },
        ],
      },
    ],
    closing: {
      limitation: 'case.ff.closing.limit',
      next: 'case.ff.closing.next',
    },
    hasCasePage: true,
  },
  ecoviva: {
    sections: [
      {
        number: '01',
        title: 'case.eco.s1.title',
        blocks: [
          { type: 'text', key: 'case.eco.s1.p1' },
          { type: 'callout', title: 'case.eco.s1.calloutTitle', key: 'case.eco.s1.callout' },
        ],
      },
      {
        number: '02',
        title: 'case.eco.s2.title',
        blocks: [
          { type: 'text', key: 'case.eco.s2.p1' },
          { type: 'callout', title: 'case.eco.s2.noteTitle', key: 'case.eco.s2.note' },
        ],
      },
      {
        number: '03',
        title: 'case.eco.s3.title',
        blocks: [
          { type: 'text', key: 'case.eco.s3.p1' },
          { type: 'list', items: ['case.eco.contribution.1', 'case.eco.contribution.2', 'case.eco.contribution.3'] },
        ],
      },
      {
        number: '04',
        title: 'case.eco.s4.title',
        blocks: [
          { type: 'text', key: 'case.eco.s4.p1' },
          {
            type: 'cards',
            items: [
              { title: 'case.eco.platform.1.title', key: 'case.eco.platform.1.body' },
              { title: 'case.eco.platform.2.title', key: 'case.eco.platform.2.body' },
              { title: 'case.eco.platform.3.title', key: 'case.eco.platform.3.body' },
            ],
          },
        ],
      },
      {
        number: '05',
        title: 'case.eco.s5.title',
        blocks: [
          { type: 'text', key: 'case.eco.s5.p1' },
          {
            type: 'gallery',
            items: [
              { src: './casos/assets/images/ecoviva-primeira-versao.webp', alt: 'case.eco.image.first', caption: 'case.eco.image.first' },
              { src: './casos/assets/images/ecoviva-cursos.webp', alt: 'case.eco.image.courses', caption: 'case.eco.image.courses' },
              { src: './casos/assets/images/ecoviva-home-final-poster.webp', alt: 'case.eco.image.home', caption: 'case.eco.image.home' },
            ],
          },
        ],
      },
      {
        number: '06',
        title: 'case.eco.s6.title',
        blocks: [
          { type: 'text', key: 'case.eco.s6.p1' },
          { type: 'callout', title: 'case.eco.s6.noteTitle', key: 'case.eco.s6.note' },
        ],
      },
      {
        number: '07',
        title: 'case.eco.s7.title',
        blocks: [
          { type: 'text', key: 'case.eco.s7.p1' },
          { type: 'callout', title: 'case.eco.s7.noteTitle', key: 'case.eco.s7.note' },
        ],
      },
    ],
    closing: {
      limitation: 'case.eco.closing.limit',
      next: 'case.eco.closing.next',
    },
    hasCasePage: true,
  },
  sonois: {
    sections: [
      {
        number: '01',
        title: 'case.sn.s1.title',
        blocks: [
          { type: 'text', key: 'case.sn.s1.p1' },
          { type: 'callout', title: 'case.sn.s1.noteTitle', key: 'case.sn.s1.note' },
        ],
      },
      {
        number: '02',
        title: 'case.sn.s2.title',
        blocks: [{ type: 'text', key: 'case.sn.s2.p1' }],
      },
      {
        number: '03',
        title: 'case.sn.s3.title',
        blocks: [
          { type: 'text', key: 'case.sn.s3.p1' },
          {
            type: 'stats',
            items: [
              { value: '12–17', label: 'case.sn.stat.age' },
              { value: '3×', label: 'case.sn.stat.sessions' },
              { value: '≈ 1h30', label: 'case.sn.stat.duration' },
            ],
          },
        ],
      },
      {
        number: '04',
        title: 'case.sn.s4.title',
        blocks: [
          { type: 'text', key: 'case.sn.s4.p1' },
          { type: 'callout', title: 'case.sn.s4.noteTitle', key: 'case.sn.s4.note' },
        ],
      },
      {
        number: '05',
        title: 'case.sn.s5.title',
        blocks: [
          { type: 'text', key: 'case.sn.s5.p1' },
          {
            type: 'gallery',
            items: [
              { src: './casos/assets/images/sn.webp', alt: 'proj.sonois.alt', caption: 'case.sn.image.poster' },
            ],
          },
        ],
      },
      {
        number: '06',
        title: 'case.sn.s6.title',
        blocks: [
          { type: 'text', key: 'case.sn.s6.p1' },
          { type: 'list', items: ['case.sn.operation.1', 'case.sn.operation.2', 'case.sn.operation.3', 'case.sn.operation.4'] },
        ],
      },
      {
        number: '07',
        title: 'case.sn.s7.title',
        blocks: [
          { type: 'text', key: 'case.sn.s7.p1' },
          { type: 'callout', title: 'case.sn.s7.nextTitle', key: 'case.sn.s7.next' },
        ],
      },
    ],
    closing: {
      limitation: 'case.sn.closing.limit',
      next: 'case.sn.closing.next',
    },
    hasCasePage: true,
  },
  realeza: {
    summary: { toolsLabel: 'proj.realeza.toolsLabel' },
    sections: [
      { number: '01', title: 'case.realeza.s1.title', blocks: [{ type: 'text', key: 'case.realeza.s1.p1' }] },
      { number: '02', title: 'case.realeza.s2.title', blocks: [{ type: 'text', key: 'case.realeza.s2.p1' }] },
      { number: '03', title: 'case.realeza.s3.title', blocks: [{ type: 'text', key: 'case.realeza.s3.p1' }] },
      {
        number: '04',
        title: 'case.realeza.s4.title',
        blocks: [
          { type: 'text', key: 'case.realeza.s4.p1' },
          { type: 'callout', title: 'case.realeza.s4.noteTitle', key: 'case.realeza.s4.note' },
        ],
      },
      { number: '05', title: 'case.realeza.s5.title', blocks: [{ type: 'text', key: 'case.realeza.s5.p1' }] },
      { number: '06', title: 'case.realeza.s6.title', blocks: [{ type: 'text', key: 'case.realeza.s6.p1' }] },
      {
        number: '07',
        title: 'case.realeza.s7.title',
        blocks: [
          { type: 'text', key: 'case.realeza.s7.p1' },
          { type: 'callout', title: 'case.realeza.s7.nextTitle', key: 'case.realeza.s7.next' },
        ],
      },
    ],
    closing: {
      limitation: 'proj.realeza.note',
      next: 'case.realeza.closing.next',
    },
    hasCasePage: false,
  },
};
