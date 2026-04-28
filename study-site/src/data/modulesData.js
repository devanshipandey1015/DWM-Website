export const modulesData = [
  {
    id: 1,
    title: 'Module 1: Data Warehousing and OLAP',
    short: 'Warehouse concepts, schemas, cubes, OLAP, AOI',
    topics: [
      {
        id: 'dw-basics',
        title: 'Data Warehouse Basics',
        important: true,
        remember: 'Inmon definition keywords: subject-oriented, integrated, time-variant, nonvolatile.',
        explanation:
          'A data warehouse is a decision-support store built separately from operational systems. It consolidates historical data to help managers analyze trends instead of handling daily transactions.',
        points: [
          'Subject-oriented: organized around subjects like customer, product, sales',
          'Integrated: combines heterogeneous sources with consistent naming and formats',
          'Time-variant: stores years of history',
          'Nonvolatile: mostly read-only after loading',
        ],
        example: 'Sales trend analysis over the last 5 years by region and product.',
      },
      {
        id: 'oltp-vs-olap',
        title: 'OLTP vs OLAP',
        important: true,
        remember: 'OLTP = run business; OLAP = analyze business.',
        explanation:
          'OLTP systems process many short real-time transactions. OLAP systems process complex analytical queries over historical, summarized, multidimensional data.',
        points: [
          'OLTP focuses on speed, concurrency, and transaction integrity',
          'OLAP focuses on aggregation, drill-down, and reporting',
          'Operational databases usually keep current state; warehouses keep history',
        ],
        example: 'OLTP: placing an order. OLAP: quarterly revenue analysis.',
      },
      {
        id: 'etl-architecture',
        title: 'ETL and Architecture',
        important: true,
        remember: 'ETL pipeline: Extract -> Clean/Transform -> Load -> Refresh.',
        explanation:
          'Data warehouse architecture is multi-tiered with data sources, ETL/integration layer, warehouse storage, OLAP server, and front-end tools.',
        points: [
          'Extraction from operational DBs, files, external sources',
          'Transformation includes cleaning, standardization, and structure mapping',
          'Loading includes sorting, summarization, indexing, partitioning',
          'Refresh propagates updates',
        ],
        example: 'Converting mixed currency hotel pricing into a common format before loading.',
      },
      {
        id: 'schemas',
        title: 'Star, Snowflake, Fact Constellation',
        important: true,
        remember: 'Star is denormalized simple; Snowflake normalized; Constellation has multiple fact tables.',
        explanation:
          'Warehouse modeling uses fact tables with measures and dimension tables for analysis perspectives.',
        points: [
          'Star: one central fact table + direct dimension tables',
          'Snowflake: normalized dimensions into sub-dimensions',
          'Fact constellation (galaxy): multiple facts sharing dimensions',
        ],
        example: 'Sales and Shipping fact tables sharing Time and Item dimensions.',
      },
      {
        id: 'cube-olap',
        title: 'Data Cube and OLAP Operations',
        important: true,
        remember: 'Roll-up summarizes; drill-down details; slice/dice filter; pivot rotates view.',
        explanation:
          'A data cube models measures across dimensions (time, product, location). OLAP operations navigate this cube across abstraction levels.',
        points: [
          'Cuboid lattice: base cuboid to apex cuboid',
          'Slice selects one dimension value',
          'Dice selects ranges/sets on multiple dimensions',
          'Pivot rotates dimensions for alternate visualization',
        ],
        example: 'Slice by Q1, then dice for Toronto/Vancouver and Mobile/Modem.',
      },
      {
        id: 'aoi',
        title: 'Attribute-Oriented Induction (AOI)',
        important: true,
        remember: 'AOI generalizes detailed tuples into high-level summaries.',
        explanation:
          'AOI is a data generalization approach using attribute removal, concept hierarchy generalization, and threshold control to generate characteristic rules.',
        points: [
          'Steps: InitialRel -> PreGen -> PrimeGen -> Presentation',
          'Supports cross-tab, rule and visual presentation',
          'Can compare classes using support and comparison measures',
        ],
        example: 'Generalizing student data by major group, region, and GPA range.',
      },
    ],
  },
  {
    id: 2,
    title: 'Module 2: Data Mining Fundamentals',
    short: 'KDD, CRISP-DM, techniques, applications, issues',
    topics: [
      {
        id: 'what-is-dm',
        title: 'Why and What is Data Mining',
        important: true,
        remember: 'We are drowning in data but starving for knowledge.',
        explanation:
          'Data mining extracts non-trivial, implicit, useful, and previously unknown patterns from huge data sets.',
        points: [
          'Also called knowledge discovery in databases (KDD)',
          'Supports descriptive and predictive analytics',
          'Driven by explosive growth of digital data',
        ],
        example: 'Identifying hidden customer purchase patterns from transaction logs.',
      },
      {
        id: 'kdd',
        title: 'KDD Process',
        important: true,
        remember: 'Data mining is a core step inside the larger KDD pipeline.',
        explanation:
          'KDD includes cleaning, integration, selection, transformation, data mining, pattern evaluation, and knowledge presentation.',
        points: [
          'Preprocessing quality strongly impacts mining quality',
          'Pattern evaluation removes uninteresting patterns',
          'Knowledge can be stored or used for decision support',
        ],
        example: 'Web mining pipeline: clean logs -> integrate -> mine -> visualize.',
      },
      {
        id: 'crisp-dm',
        title: 'CRISP-DM Life Cycle',
        important: true,
        remember: 'Six phases: business understanding to deployment.',
        explanation:
          'CRISP-DM is a practical project framework: business understanding, data understanding, data preparation, modeling, evaluation, deployment.',
        points: [
          'Flexible and iterative',
          'Data preparation often includes ETL tasks',
          'Evaluation is human-driven against project objective',
        ],
        example: 'Fraud project: define objective -> prepare data -> build models -> deploy alerts.',
      },
      {
        id: 'techniques',
        title: 'Major Data Mining Techniques',
        important: true,
        remember: 'Classification/regression are predictive; association/clustering are descriptive.',
        explanation:
          'Core techniques include classification, clustering, association rule learning, outlier detection, and regression.',
        points: [
          'Classification: supervised class prediction',
          'Clustering: unsupervised grouping',
          'Association: co-occurrence relationships',
          'Outlier detection: unusual behavior (fraud/rare events)',
          'Regression: factor impact and numeric prediction',
        ],
        example: 'Coupon strategy optimization using classification and regression.',
      },
      {
        id: 'applications',
        title: 'Applications of Data Mining',
        important: false,
        remember: 'Applications span business, healthcare, web, science, and security.',
        explanation:
          'Data mining is used in recommender systems, targeted marketing, bioinformatics, fraud detection, web ranking, and software analytics.',
        points: [
          'Retail basket analysis',
          'Medical diagnosis support',
          'Web community/opinion/usage mining',
        ],
        example: 'Detecting abnormal credit-card transactions in real time.',
      },
      {
        id: 'issues',
        title: 'Major Issues in Data Mining',
        important: true,
        remember: 'Main themes: methodology, scalability, data complexity, and social impact.',
        explanation:
          'Challenges include efficiency, scalability, high-dimensional data, heterogeneous types, uncertainty, user interaction, and privacy.',
        points: [
          'Need distributed/parallel/stream mining',
          'Pattern interestingness and constraints matter',
          'Privacy-preserving and ethical mining is critical',
        ],
        example: 'Balancing personalization with user privacy regulations.',
      },
    ],
  },
  {
    id: 3,
    title: 'Module 3: Apriori and FP-Growth',
    short: 'Frequent itemsets, association rules, FP-tree',
    topics: [
      {
        id: 'frequent-itemsets',
        title: 'Frequent Itemsets and Apriori Property',
        important: true,
        remember: 'If an itemset is frequent, all its non-empty subsets must be frequent.',
        explanation:
          'Apriori mines frequent itemsets iteratively. It uses minimum support and the downward closure property to reduce search space.',
        points: [
          'Lk: frequent itemsets of size k',
          'Ck: candidate itemsets of size k',
          'Join step + prune step',
        ],
        example: 'If {I2, I3, I5} has subset {I3, I5} infrequent, prune it.',
      },
      {
        id: 'support-confidence',
        title: 'Support and Confidence',
        important: true,
        remember: 'Support = frequency in database; confidence = conditional strength of rule.',
        explanation:
          'Association rules are selected when both support and confidence meet thresholds.',
        points: [
          'support(X->Y) = support(X union Y)',
          'confidence(X->Y) = support(X union Y)/support(X)',
          'Strong rules satisfy min_sup and min_conf',
        ],
        example: 'I1^I5 -> I2 has confidence 2/2 = 100% in the given example.',
      },
      {
        id: 'apriori-steps',
        title: 'Apriori Algorithm Steps',
        important: true,
        remember: 'Generate candidates, count support, prune, repeat until no candidates.',
        explanation:
          'Apriori scans the database level-wise from 1-itemsets upward and stops when next candidate set is empty.',
        points: [
          'Find L1 from item counts',
          'Generate C2 from L1, then L2',
          'Generate C3 with join+prune using L2',
          'Terminate when Ck becomes empty',
        ],
        example: 'At k=4 candidate got pruned because subset {I2,I3,I5} is not frequent.',
      },
      {
        id: 'efficiency',
        title: 'Improving Apriori Efficiency',
        important: true,
        remember: 'Reduce candidates and scans using hashing, partitioning, reduction, sampling.',
        explanation:
          'The module lists known improvements: hash-based counting, transaction reduction, partitioning, sampling, and dynamic itemset counting.',
        points: [
          'Hash bucket threshold pruning',
          'Ignore transactions without frequent k-itemsets',
          'Partition database and combine potentially frequent sets',
        ],
        example: 'Transaction reduction avoids scanning useless records in later iterations.',
      },
      {
        id: 'fp-growth',
        title: 'FP-Growth and FP-Tree',
        important: true,
        remember: 'FP-Growth avoids candidate generation and uses compressed FP-tree.',
        explanation:
          'FP-Growth builds an FP-tree from sorted frequent items and mines patterns via conditional pattern bases and conditional FP-trees.',
        points: [
          'Two scans: first for support, second to build tree',
          'Header table links same items for traversal',
          'Pattern growth via suffix + conditional tree',
        ],
        example: 'For suffix I5, conditional pattern base includes prefix paths {I2 I1:1} and {I2 I1 I3:1}.',
      },
    ],
  },
]

export const quickActions = [
  { label: 'Start Learning', path: '/module/1' },
  { label: 'Flashcards', path: '/flashcards' },
  { label: 'Quiz', path: '/quiz' },
  { label: 'Revision Sheet', path: '/revision' },
]
