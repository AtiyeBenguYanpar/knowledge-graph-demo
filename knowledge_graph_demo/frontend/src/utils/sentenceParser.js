/**
 * FarklÄ± cÃ¼mle kalÄ±plarÄ±nÄ± tanÄ±yan parser
 */

const patterns = [
  {
    name: 'is_a',
    regex: /^(\w+)\s+is\s+a\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'is_a',
      object: match[2]
    }),
    example: 'Tom is a doctor'
  },
  {
    name: 'is_property',
    regex: /^(\w+)\s+is\s+(\w+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'is',
      object: match[2]
    }),
    example: 'Sky is blue'
  },
  {
    name: 'has',
    regex: /^(\w+)\s+has\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'has',
      object: match[2]
    }),
    example: 'John has car'
  },
  {
    name: 'located_in',
    regex: /^(\w+)\s+in\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'located_in',
      object: match[2]
    }),
    example: 'John in Istanbul'
  },
  {
    name: 'works_at',
    regex: /^(\w+)\s+works\s+at\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'works_at',
      object: match[2]
    }),
    example: 'Mary works at Google'
  },
  {
    name: 'lives_in',
    regex: /^(\w+)\s+lives\s+in\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'lives_in',
      object: match[2]
    }),
    example: 'Tom lives in Paris'
  },
  {
    name: 'belongs_to',
    regex: /^(\w+)\s+belongs\s+to\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'belongs_to',
      object: match[2]
    }),
    example: 'Book belongs to Alice'
  },
  {
    name: 'knows',
    regex: /^(\w+)\s+knows\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'knows',
      object: match[2]
    }),
    example: 'Bob knows Python'
  },
  {
    name: 'created',
    regex: /^(\w+)\s+created\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'created',
      object: match[2]
    }),
    example: 'Steve created Apple'
  },
  {
    name: 'owns',
    regex: /^(\w+)\s+owns\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'owns',
      object: match[2]
    }),
    example: 'Jeff owns Amazon'
  },
  {
    name: 'married_to',
    regex: /^(\w+)\s+married\s+to\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'married_to',
      object: match[2]
    }),
    example: 'John married to Jane'
  },
  {
    name: 'born_in',
    regex: /^(\w+)\s+born\s+in\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'born_in',
      object: match[2]
    }),
    example: 'Einstein born in Germany'
  },
  {
    name: 'part_of',
    regex: /^(\w+)\s+part\s+of\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'part_of',
      object: match[2]
    }),
    example: 'Wheel part of car'
  },
  {
    name: 'causes',
    regex: /^(\w+)\s+causes\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'causes',
      object: match[2]
    }),
    example: 'Smoking causes cancer'
  },
  {
    name: 'teaches',
    regex: /^(\w+)\s+teaches\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'teaches',
      object: match[2]
    }),
    example: 'Professor teaches Math'
  },
  {
    name: 'studies',
    regex: /^(\w+)\s+studies\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'studies',
      object: match[2]
    }),
    example: 'Alice studies Biology'
  },
  {
    name: 'contains',
    regex: /^(\w+)\s+contains\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'contains',
      object: match[2]
    }),
    example: 'Box contains toys'
  },
  {
    name: 'uses',
    regex: /^(\w+)\s+uses\s+(.+)$/i,
    extract: (match) => ({
      subject: match[1],
      predicate: 'uses',
      object: match[2]
    }),
    example: 'Developer uses JavaScript'
  }
];

const defaultPattern = {
  name: 'action',
  regex: /^(\w+)\s+(\w+)\s+(.+)$/i,
  extract: (match) => ({
    subject: match[1],
    predicate: match[2],
    object: match[3]
  }),
  example: 'John loves Mary'
};

export function parseSentence(sentence) {
  const trimmed = sentence.trim();
  
  for (const pattern of patterns) {
    const match = trimmed.match(pattern.regex);
    if (match) {
      return {
        ...pattern.extract(match),
        patternType: pattern.name
      };
    }
  }
  
  const match = trimmed.match(defaultPattern.regex);
  if (match) {
    return {
      ...defaultPattern.extract(match),
      patternType: defaultPattern.name
    };
  }
  
  return null;
}

export function getPatternExamples() {
  return [
    ...patterns.map(p => ({ type: p.name, example: p.example })),
    { type: defaultPattern.name, example: defaultPattern.example }
  ];
}

const relationColors = {
  is_a: { stroke: '#9c27b0', label: '#6a1b9a', bg: '#f3e5f5' },
  is: { stroke: '#9c27b0', label: '#6a1b9a', bg: '#f3e5f5' },
  has: { stroke: '#ff9800', label: '#e65100', bg: '#fff3e0' },
  owns: { stroke: '#ff9800', label: '#e65100', bg: '#fff3e0' },
  located_in: { stroke: '#2196f3', label: '#0d47a1', bg: '#e3f2fd' },
  lives_in: { stroke: '#2196f3', label: '#0d47a1', bg: '#e3f2fd' },
  born_in: { stroke: '#2196f3', label: '#0d47a1', bg: '#e3f2fd' },
  works_at: { stroke: '#4caf50', label: '#1b5e20', bg: '#e8f5e9' },
  belongs_to: { stroke: '#795548', label: '#3e2723', bg: '#efebe9' },
  knows: { stroke: '#00bcd4', label: '#006064', bg: '#e0f7fa' },
  created: { stroke: '#f44336', label: '#b71c1c', bg: '#ffebee' },
  married_to: { stroke: '#e91e63', label: '#880e4f', bg: '#fce4ec' },
  part_of: { stroke: '#607d8b', label: '#263238', bg: '#eceff1' },
  causes: { stroke: '#ff5722', label: '#bf360c', bg: '#fbe9e7' },
  teaches: { stroke: '#3f51b5', label: '#1a237e', bg: '#e8eaf6' },
  studies: { stroke: '#3f51b5', label: '#1a237e', bg: '#e8eaf6' },
  contains: { stroke: '#009688', label: '#004d40', bg: '#e0f2f1' },
  uses: { stroke: '#cddc39', label: '#827717', bg: '#f9fbe7' },
  action: { stroke: '#4caf50', label: '#2e7d32', bg: '#e8f5e9' }
};

export function triplesToGraph(triples) {
  const nodes = [];
  const edges = [];
  const nodeMap = new Map();
  
  let nodeId = 0;
  
  const entities = new Set();
  triples.forEach(triple => {
    entities.add(triple.subject);
    entities.add(triple.object);
  });
  
  const entityArray = Array.from(entities);
  const centerX = 300;
  const centerY = 250;
  const radius = Math.max(150, entityArray.length * 30);
  
  entityArray.forEach((entity, index) => {
    const angle = (2 * Math.PI * index) / entityArray.length - Math.PI / 2;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    
    const id = `node-${nodeId++}`;
    nodeMap.set(entity, id);
    
    let count = 0;
    triples.forEach(t => {
      if (t.subject === entity) count++;
      if (t.object === entity) count++;
    });
    
    nodes.push({
      id,
      data: { label: `${entity} (${count})` },
      position: { x, y },
      style: {
        background: count > 1 ? '#c8e6c9' : '#e3f2fd',
        border: count > 1 ? '3px solid #2e7d32' : '2px solid #1976d2',
        borderRadius: '8px',
        padding: '10px',
        fontSize: '14px',
        fontWeight: 'bold',
        minWidth: '80px',
        textAlign: 'center'
      }
    });
  });
  
  triples.forEach((triple, index) => {
    const colors = relationColors[triple.patternType] || relationColors.action;
    
    edges.push({
      id: `edge-${index}`,
      source: nodeMap.get(triple.subject),
      target: nodeMap.get(triple.object),
      label: triple.predicate,
      animated: true,
      style: { stroke: colors.stroke, strokeWidth: 2 },
      labelStyle: { 
        fill: colors.label, 
        fontWeight: 'bold',
        fontSize: '11px'
      },
      labelBgStyle: { 
        fill: colors.bg,
        fillOpacity: 0.9
      }
    });
  });
  
  return { nodes, edges };
}