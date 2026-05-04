import { Subject, Stream, ClassLevel } from '../types';

export const SYLLABUS: Record<ClassLevel, Record<Stream, Subject[]>> = {
  '9': {
    'General': [
      {
        id: '9-sci',
        name: 'Science',
        icon: 'Beaker',
        chapters: [
          { id: '9-sci-1', title: 'Matter in Our Surroundings', description: 'Physical nature of matter and states of matter.' },
          { id: '9-sci-2', title: 'Is Matter Around Us Pure?', description: 'Mixtures, solutions, and separation techniques.' },
          { id: '9-sci-3', title: 'Atoms and Molecules', description: 'Laws of chemical combination and atomic mass.' },
          { id: '9-sci-4', title: 'Structure of the Atom', description: 'Charged particles in matter and models of atom.' },
          { id: '9-sci-5', title: 'The Fundamental Unit of Life', description: 'Cell structure and functions.' },
          { id: '9-sci-6', title: 'Tissues', description: 'Plant and animal tissues.' },
          { id: '9-sci-7', title: 'Motion', description: 'Describing motion and equations of motion.' },
          { id: '9-sci-8', title: 'Force and Laws of Motion', description: 'Balanced and unbalanced forces.' },
          { id: '9-sci-9', title: 'Gravitation', description: 'Universal law of gravitation and free fall.' },
          { id: '9-sci-10', title: 'Work and Energy', description: 'Work, energy, and power concepts.' },
          { id: '9-sci-11', title: 'Sound', description: 'Production and propagation of sound.' },
          { id: '9-sci-12', title: 'Improvement in Food Resources', description: 'Crop variety improvement and management.' }
        ]
      },
      {
        id: '9-math',
        name: 'Mathematics',
        icon: 'Calculator',
        chapters: [
          { id: '9-math-1', title: 'Number Systems', description: 'Irrational numbers and real numbers.' },
          { id: '9-math-2', title: 'Polynomials', description: 'Remainder theorem and factorization.' },
          { id: '9-math-3', title: 'Coordinate Geometry', description: 'Cartesian system.' },
          { id: '9-math-4', title: 'Linear Equations in Two Variables', description: 'Graph of a linear equation.' },
          { id: '9-math-5', title: 'Introduction to Euclid\'s Geometry', description: 'Axioms and postulates.' },
          { id: '9-math-6', title: 'Lines and Angles', description: 'Pairs of angles and parallel lines.' },
          { id: '9-math-7', title: 'Triangles', description: 'Congruence of triangles.' },
          { id: '9-math-8', title: 'Quadrilaterals', description: 'Properties of parallelograms.' },
          { id: '9-math-9', title: 'Circles', description: 'Angle subtended by a chord.' },
          { id: '9-math-10', title: 'Heron\'s Formula', description: 'Area of a triangle.' },
          { id: '9-math-11', title: 'Surface Areas and Volumes', description: 'Cylinder, cone, and sphere.' },
          { id: '9-math-12', title: 'Statistics', description: 'Graphical representation of data.' }
        ]
      },
      {
        id: '9-soc',
        name: 'Social Science',
        icon: 'History',
        chapters: [
          { id: '9-soc-1', title: 'The French Revolution', description: 'History: End of monarchy.' },
          { id: '9-soc-2', title: 'Socialism in Europe and the Russian Revolution', description: 'History: Rise of socialism.' },
          { id: '9-soc-3', title: 'Nazism and the Rise of Hitler', description: 'History: Germany under Hitler.' },
          { id: '9-soc-4', title: 'India - Size and Location', description: 'Geography: Basics of India.' },
          { id: '9-soc-5', title: 'Physical Features of India', description: 'Geography: Mountains, plains, and plateaus.' },
          { id: '9-soc-6', title: 'What is Democracy? Why Democracy?', description: 'Civics: Understanding democracy.' },
          { id: '9-soc-7', title: 'Constitutional Design', description: 'Civics: Making of the constitution.' },
          { id: '9-soc-8', title: 'The Story of Village Palampur', description: 'Economics: Basic economic concepts.' }
        ]
      },
      {
        id: '9-eng',
        name: 'English',
        icon: 'BookOpen',
        chapters: [
          { id: '9-eng-1', title: 'The Fun They Had', description: 'A story about future schools.' },
          { id: '9-eng-2', title: 'The Sound of Music', description: 'Evelyn Glennie and Bismillah Khan.' },
          { id: '9-eng-3', title: 'The Little Girl', description: 'A story about a girl and her father.' },
          { id: '9-eng-4', title: 'A Truly Beautiful Mind', description: 'About Albert Einstein.' },
          { id: '9-eng-5', title: 'The Snake and the Mirror', description: 'A humorous story.' },
          { id: '9-eng-6', title: 'My Childhood', description: 'A.P.J. Abdul Kalam\'s early life.' },
          { id: '9-eng-7', title: 'Reach for the Top', description: 'Santosh Yadav and Maria Sharapova.' },
          { id: '9-eng-8', title: 'Kathmandu', description: 'A travelogue.' },
          { id: '9-eng-9', title: 'If I Were You', description: 'A play.' }
        ]
      }
    ],
    'PCM': [], 'PCB': [], 'Commerce': [], 'Arts': []
  },
  '10': {
    'General': [
      {
        id: '10-sci',
        name: 'Science',
        icon: 'Beaker',
        chapters: [
          { id: '10-sci-1', title: 'Chemical Reactions and Equations', description: 'Types of chemical reactions.' },
          { id: '10-sci-2', title: 'Acids, Bases and Salts', description: 'Chemical properties and pH.' },
          { id: '10-sci-3', title: 'Metals and Non-metals', description: 'Properties and extraction.' },
          { id: '10-sci-4', title: 'Carbon and its Compounds', description: 'Bonding and versatile nature of carbon.' },
          { id: '10-sci-5', title: 'Life Processes', description: 'Nutrition, respiration, and excretion.' },
          { id: '10-sci-6', title: 'Control and Coordination', description: 'Nervous system and hormones.' },
          { id: '10-sci-7', title: 'How do Organisms Reproduce?', description: 'Asexual and sexual reproduction.' },
          { id: '10-sci-8', title: 'Heredity and Evolution', description: 'Mendel\'s contribution.' },
          { id: '10-sci-9', title: 'Light - Reflection and Refraction', description: 'Spherical mirrors and lenses.' },
          { id: '10-sci-10', title: 'The Human Eye and the Colourful World', description: 'Defects of vision and atmospheric refraction.' },
          { id: '10-sci-11', title: 'Electricity', description: 'Ohm\'s law and heating effect.' },
          { id: '10-sci-12', title: 'Magnetic Effects of Electric Current', description: 'Field lines and electromagnetic induction.' },
          { id: '10-sci-13', title: 'Our Environment', description: 'Ecosystem and ozone depletion.' }
        ]
      },
      {
        id: '10-math',
        name: 'Mathematics',
        icon: 'Calculator',
        chapters: [
          { id: '10-math-1', title: 'Real Numbers', description: 'Fundamental theorem of arithmetic.' },
          { id: '10-math-2', title: 'Polynomials', description: 'Relationship between zeroes and coefficients.' },
          { id: '10-math-3', title: 'Pair of Linear Equations in Two Variables', description: 'Graphical and algebraic methods.' },
          { id: '10-math-4', title: 'Quadratic Equations', description: 'Standard form and nature of roots.' },
          { id: '10-math-5', title: 'Arithmetic Progressions', description: 'n-th term and sum of n terms.' },
          { id: '10-math-6', title: 'Triangles', description: 'Similarity of triangles.' },
          { id: '10-math-7', title: 'Coordinate Geometry', description: 'Distance and section formulas.' },
          { id: '10-math-8', title: 'Introduction to Trigonometry', description: 'Trigonometric ratios and identities.' },
          { id: '10-math-9', title: 'Some Applications of Trigonometry', description: 'Heights and distances.' },
          { id: '10-math-10', title: 'Circles', description: 'Tangent to a circle.' },
          { id: '10-math-11', title: 'Area Related to Circles', description: 'Sector and segment areas.' },
          { id: '10-math-12', title: 'Surface Areas and Volumes', description: 'Combination of solids.' },
          { id: '10-math-13', title: 'Statistics', description: 'Mean, median, and mode.' },
          { id: '10-math-14', title: 'Probability', description: 'Theoretical probability.' }
        ]
      },
      {
        id: '10-soc',
        name: 'Social Science',
        icon: 'History',
        chapters: [
          { id: '10-soc-1', title: 'The Rise of Nationalism in Europe', description: 'History: Making of nations.' },
          { id: '10-soc-2', title: 'Nationalism in India', description: 'History: Freedom struggle.' },
          { id: '10-soc-3', title: 'Resources and Development', description: 'Geography: Types of resources.' },
          { id: '10-soc-4', title: 'Forest and Wildlife Resources', description: 'Geography: Conservation.' },
          { id: '10-soc-5', title: 'Power Sharing', description: 'Civics: Belgium and Sri Lanka.' },
          { id: '10-soc-6', title: 'Federalism', description: 'Civics: Vertical division of power.' },
          { id: '10-soc-7', title: 'Development', description: 'Economics: Different perspectives.' },
          { id: '10-soc-8', title: 'Sectors of the Indian Economy', description: 'Economics: Primary, secondary, tertiary.' }
        ]
      },
      {
        id: '10-eng',
        name: 'English',
        icon: 'BookOpen',
        chapters: [
          { id: '10-eng-1', title: 'A Letter to God', description: 'A story about faith.' },
          { id: '10-eng-2', title: 'Nelson Mandela: Long Walk to Freedom', description: 'Excerpts from his autobiography.' },
          { id: '10-eng-3', title: 'Two Stories about Flying', description: 'His First Flight and Black Aeroplane.' },
          { id: '10-eng-4', title: 'From the Diary of Anne Frank', description: 'Excerpts from the famous diary.' },
          { id: '10-eng-5', title: 'Glimpses of India', description: 'A Baker from Goa, Coorg, and Tea from Assam.' },
          { id: '10-eng-6', title: 'Mijbil the Otter', description: 'A story about a pet otter.' },
          { id: '10-eng-7', title: 'Madam Rides the Bus', description: 'A story about a young girl\'s first bus ride.' },
          { id: '10-eng-8', title: 'The Sermon at Benares', description: 'About Lord Buddha.' },
          { id: '10-eng-9', title: 'The Proposal', description: 'A one-act play.' }
        ]
      }
    ],
    'PCM': [], 'PCB': [], 'Commerce': [], 'Arts': []
  },
  '11': {
    'General': [],
    'PCM': [
      {
        id: '11-phy',
        name: 'Physics',
        icon: 'Zap',
        chapters: [
          { id: '11-phy-1', title: 'Units and Measurements', description: 'Introduction to physical quantities and measurement systems.' },
          { id: '11-phy-2', title: 'Motion in a Straight Line', description: 'Concepts of velocity, acceleration, and kinematic equations.' },
          { id: '11-phy-3', title: 'Motion in a Plane', description: 'Scalars, vectors, and projectile motion.' },
          { id: '11-phy-4', title: 'Laws of Motion', description: 'Newton\'s laws and their applications in daily life.' },
          { id: '11-phy-5', title: 'Work, Energy and Power', description: 'Understanding energy conservation and power calculations.' },
          { id: '11-phy-6', title: 'System of Particles and Rotational Motion', description: 'Centre of mass and torque.' },
          { id: '11-phy-7', title: 'Gravitation', description: 'Kepler\'s laws and universal law of gravitation.' },
          { id: '11-phy-8', title: 'Mechanical Properties of Solids', description: 'Elasticity and Hooke\'s law.' },
          { id: '11-phy-9', title: 'Mechanical Properties of Fluids', description: 'Pressure, viscosity, and Bernoulli\'s principle.' },
          { id: '11-phy-10', title: 'Thermal Properties of Matter', description: 'Heat, temperature, and expansion.' },
          { id: '11-phy-11', title: 'Thermodynamics', description: 'Heat, work, and the laws of thermodynamics.' },
          { id: '11-phy-12', title: 'Kinetic Theory', description: 'Behavior of gases and molecular speeds.' },
          { id: '11-phy-13', title: 'Oscillations', description: 'Simple harmonic motion and periodic motion.' },
          { id: '11-phy-14', title: 'Waves', description: 'Transverse and longitudinal waves.' }
        ]
      },
      {
        id: '11-chem',
        name: 'Chemistry',
        icon: 'Beaker',
        chapters: [
          { id: '11-chem-1', title: 'Some Basic Concepts of Chemistry', description: 'Mole concept, stoichiometry, and atomic masses.' },
          { id: '11-chem-2', title: 'Structure of Atom', description: 'Bohr model, quantum numbers, and electron configuration.' },
          { id: '11-chem-3', title: 'Classification of Elements', description: 'Periodic table and periodicity in properties.' },
          { id: '11-chem-4', title: 'Chemical Bonding', description: 'VSEPR theory, hybridization, and molecular orbitals.' },
          { id: '11-chem-5', title: 'Chemical Thermodynamics', description: 'Laws of thermodynamics and enthalpy.' },
          { id: '11-chem-6', title: 'Equilibrium', description: 'Chemical and ionic equilibrium.' },
          { id: '11-chem-7', title: 'Redox Reactions', description: 'Oxidation and reduction concepts.' },
          { id: '11-chem-8', title: 'Organic Chemistry: Basics', description: 'Nomenclature and basic principles.' },
          { id: '11-chem-9', title: 'Hydrocarbons', description: 'Alkanes, alkenes, and alkynes.' }
        ]
      },
      {
        id: '11-math',
        name: 'Mathematics',
        icon: 'Calculator',
        chapters: [
          { id: '11-math-1', title: 'Sets', description: 'Set theory and operations.' },
          { id: '11-math-2', title: 'Relations and Functions', description: 'Domain, range, and types of functions.' },
          { id: '11-math-3', title: 'Trigonometric Functions', description: 'Identities, equations, and graphs.' },
          { id: '11-math-4', title: 'Complex Numbers and Quadratic Equations', description: 'Imaginary numbers and roots.' },
          { id: '11-math-5', title: 'Linear Inequalities', description: 'Solving and graphing inequalities.' },
          { id: '11-math-6', title: 'Permutations and Combinations', description: 'Counting principles.' },
          { id: '11-math-7', title: 'Binomial Theorem', description: 'Expansion of algebraic expressions.' },
          { id: '11-math-8', title: 'Sequences and Series', description: 'AP and GP.' },
          { id: '11-math-9', title: 'Straight Lines', description: 'Slope and equations of lines.' },
          { id: '11-math-10', title: 'Conic Sections', description: 'Circles, ellipses, parabolas, and hyperbolas.' },
          { id: '11-math-11', title: 'Introduction to 3D Geometry', description: 'Coordinates in space.' },
          { id: '11-math-12', title: 'Limits and Derivatives', description: 'Basics of calculus.' },
          { id: '11-math-13', title: 'Statistics', description: 'Measures of dispersion.' },
          { id: '11-math-14', title: 'Probability', description: 'Random experiments and events.' }
        ]
      },
      {
        id: '11-eng',
        name: 'English',
        icon: 'BookOpen',
        chapters: [
          { id: '11-eng-1', title: 'The Portrait of a Lady', description: 'A touching story about a grandmother and grandson.' },
          { id: '11-eng-2', title: 'A Photograph (Poem)', description: 'Poem reflecting on memory and loss.' },
          { id: '11-eng-3', title: 'The Adventure', description: 'A historical science fiction story.' },
          { id: '11-eng-4', title: 'Silk Road', description: 'A travelogue about the journey to Mount Kailash.' },
          { id: '11-eng-5', title: 'The Laburnum Top (Poem)', description: 'A poem about nature and life.' },
          { id: '11-eng-6', title: 'The Voice of the Rain (Poem)', description: 'A conversation between the poet and the rain.' },
          { id: '11-eng-7', title: 'Childhood (Poem)', description: 'A poem about the loss of innocence.' },
          { id: '11-eng-8', title: 'Father to Son (Poem)', description: 'A poem about generational gap.' },
          { id: '11-eng-9', title: 'The Summer of the Beautiful White Horse', description: 'A story from Snapshots.' },
          { id: '11-eng-10', title: 'The Address', description: 'A poignant story about post-war memory.' },
          { id: '11-eng-11', title: 'Mother\'s Day', description: 'A play about family dynamics.' },
          { id: '11-eng-12', title: 'Birth', description: 'A story about a young doctor\'s struggle.' }
        ]
      }
    ],
    'PCB': [
      { id: '11-phy', name: 'Physics', icon: 'Zap', chapters: [] },
      { id: '11-chem', name: 'Chemistry', icon: 'Beaker', chapters: [] },
      {
        id: '11-bio',
        name: 'Biology',
        icon: 'Dna',
        chapters: [
          { id: '11-bio-1', title: 'The Living World', description: 'Taxonomy and classification.' },
          { id: '11-bio-2', title: 'Biological Classification', description: 'Five kingdom classification.' },
          { id: '11-bio-3', title: 'Plant Kingdom', description: 'Algae, bryophytes, pteridophytes, etc.' },
          { id: '11-bio-4', title: 'Animal Kingdom', description: 'Phylum-wise classification.' },
          { id: '11-bio-5', title: 'Morphology of Flowering Plants', description: 'Root, stem, leaf, and flower.' },
          { id: '11-bio-6', title: 'Anatomy of Flowering Plants', description: 'Tissues and tissue systems.' },
          { id: '11-bio-7', title: 'Structural Organisation in Animals', description: 'Animal tissues and organs.' },
          { id: '11-bio-8', title: 'Cell: The Unit of Life', description: 'Cell organelles and structure.' },
          { id: '11-bio-9', title: 'Biomolecules', description: 'Proteins, carbohydrates, lipids, and nucleic acids.' },
          { id: '11-bio-10', title: 'Cell Cycle and Cell Division', description: 'Mitosis and meiosis.' },
          { id: '11-bio-11', title: 'Photosynthesis in Higher Plants', description: 'Light and dark reactions.' },
          { id: '11-bio-12', title: 'Respiration in Plants', description: 'Glycolysis and Krebs cycle.' },
          { id: '11-bio-13', title: 'Plant Growth and Development', description: 'Phytohormones.' },
          { id: '11-bio-14', title: 'Breathing and Exchange of Gases', description: 'Respiratory system.' },
          { id: '11-bio-15', title: 'Body Fluids and Circulation', description: 'Blood and heart.' },
          { id: '11-bio-16', title: 'Excretory Products and their Elimination', description: 'Kidney function.' },
          { id: '11-bio-17', title: 'Locomotion and Movement', description: 'Skeletal and muscular system.' },
          { id: '11-bio-18', title: 'Neural Control and Coordination', description: 'Brain and nervous system.' },
          { id: '11-bio-19', title: 'Chemical Coordination and Integration', description: 'Endocrine glands.' }
        ]
      },
      { id: '11-eng', name: 'English', icon: 'BookOpen', chapters: [] }
    ],
    'Commerce': [
      {
        id: '11-acc',
        name: 'Accountancy',
        icon: 'BarChart3',
        chapters: [
          { id: '11-acc-1', title: 'Introduction to Accounting', description: 'Basic terms and principles.' },
          { id: '11-acc-2', title: 'Theory Base of Accounting', description: 'GAAP and accounting standards.' },
          { id: '11-acc-3', title: 'Recording of Transactions - I', description: 'Journal, Cash Book, and Ledger.' },
          { id: '11-acc-4', title: 'Recording of Transactions - II', description: 'Special purpose books.' },
          { id: '11-acc-5', title: 'Bank Reconciliation Statement', description: 'Matching bank and cash balances.' },
          { id: '11-acc-6', title: 'Trial Balance and Rectification of Errors', description: 'Finding and fixing mistakes.' },
          { id: '11-acc-7', title: 'Depreciation, Provisions and Reserves', description: 'Asset valuation.' },
          { id: '11-acc-8', title: 'Financial Statements - I', description: 'Trading and P&L account.' },
          { id: '11-acc-9', title: 'Financial Statements - II', description: 'Adjustments in preparation.' }
        ]
      },
      {
        id: '11-bst',
        name: 'Business Studies',
        icon: 'Briefcase',
        chapters: [
          { id: '11-bst-1', title: 'Business, Trade and Commerce', description: 'Evolution and fundamentals.' },
          { id: '11-bst-2', title: 'Forms of Business Organisation', description: 'Sole proprietorship, partnership, etc.' },
          { id: '11-bst-3', title: 'Public, Private and Global Enterprises', description: 'Types of business entities.' },
          { id: '11-bst-4', title: 'Business Services', description: 'Banking, insurance, and transport.' },
          { id: '11-bst-5', title: 'Emerging Modes of Business', description: 'e-Business and outsourcing.' },
          { id: '11-bst-6', title: 'Social Responsibility of Business', description: 'Ethics and responsibility.' }
        ]
      },
      {
        id: '11-eco',
        name: 'Economics',
        icon: 'TrendingUp',
        chapters: [
          { id: '11-eco-1', title: 'Introduction to Microeconomics', description: 'Central problems of an economy.' },
          { id: '11-eco-2', title: 'Theory of Consumer Behaviour', description: 'Utility and indifference curves.' },
          { id: '11-eco-3', title: 'Production and Costs', description: 'Production function and cost curves.' },
          { id: '11-eco-4', title: 'The Theory of the Firm under Perfect Competition', description: 'Price and output determination.' },
          { id: '11-eco-5', title: 'Market Equilibrium', description: 'Demand and supply intersection.' },
          { id: '11-eco-6', title: 'Statistics for Economics: Introduction', description: 'Data collection and organization.' }
        ]
      },
      { id: '11-eng', name: 'English', icon: 'BookOpen', chapters: [] }
    ],
    'Arts': [
      {
        id: '11-hist',
        name: 'History',
        icon: 'History',
        chapters: [
          { id: '11-hist-1', title: 'Writing and City Life', description: 'Mesopotamian civilization.' },
          { id: '11-hist-2', title: 'An Empire Across Three Continents', description: 'The Roman Empire.' },
          { id: '11-hist-3', title: 'Nomadic Empires', description: 'The Mongols.' },
          { id: '11-hist-4', title: 'The Three Orders', description: 'Feudalism in Europe.' },
          { id: '11-hist-5', title: 'Changing Cultural Traditions', description: 'The Renaissance.' },
          { id: '11-hist-6', title: 'Displacing Indigenous Peoples', description: 'North America and Australia.' },
          { id: '11-hist-7', title: 'Paths to Modernisation', description: 'Japan and China.' }
        ]
      },
      {
        id: '11-pol',
        name: 'Political Science',
        icon: 'Gavel',
        chapters: [
          { id: '11-pol-1', title: 'Constitution: Why and How?', description: 'Making of the Constitution.' },
          { id: '11-pol-2', title: 'Rights in the Indian Constitution', description: 'Fundamental rights.' },
          { id: '11-pol-3', title: 'Election and Representation', description: 'Electoral systems.' },
          { id: '11-pol-4', title: 'Executive', description: 'President and Prime Minister.' },
          { id: '11-pol-5', title: 'Legislature', description: 'Parliamentary functions.' },
          { id: '11-pol-6', title: 'Judiciary', description: 'Supreme Court and High Courts.' },
          { id: '11-pol-7', title: 'Federalism', description: 'Centre-state relations.' },
          { id: '11-pol-8', title: 'Local Governments', description: 'Panchayati Raj.' }
        ]
      },
      { id: '11-eng', name: 'English', icon: 'BookOpen', chapters: [] }
    ]
  },
  '12': {
    'General': [],
    'PCM': [
      {
        id: '12-phy',
        name: 'Physics',
        icon: 'Zap',
        chapters: [
          { id: '12-phy-1', title: 'Electric Charges and Fields', description: 'Coulomb\'s law and Gauss\'s law.' },
          { id: '12-phy-2', title: 'Electrostatic Potential and Capacitance', description: 'Potential energy and capacitors.' },
          { id: '12-phy-3', title: 'Current Electricity', description: 'Ohm\'s law and Kirchhoff\'s rules.' },
          { id: '12-phy-4', title: 'Moving Charges and Magnetism', description: 'Biot-Savart law and Ampere\'s law.' },
          { id: '12-phy-5', title: 'Magnetism and Matter', description: 'Earth\'s magnetism and properties.' },
          { id: '12-phy-6', title: 'Electromagnetic Induction', description: 'Faraday\'s and Lenz\'s laws.' },
          { id: '12-phy-7', title: 'Alternating Current', description: 'LCR circuits and transformers.' },
          { id: '12-phy-8', title: 'Electromagnetic Waves', description: 'Spectrum and displacement current.' },
          { id: '12-phy-9', title: 'Ray Optics and Optical Instruments', description: 'Lenses, mirrors, and microscopes.' },
          { id: '12-phy-10', title: 'Wave Optics', description: 'Interference and diffraction.' },
          { id: '12-phy-11', title: 'Dual Nature of Radiation and Matter', description: 'Photoelectric effect.' },
          { id: '12-phy-12', title: 'Atoms', description: 'Rutherford and Bohr models.' },
          { id: '12-phy-13', title: 'Nuclei', description: 'Radioactivity and nuclear energy.' },
          { id: '12-phy-14', title: 'Semiconductor Electronics', description: 'Diodes and transistors.' }
        ]
      },
      {
        id: '12-chem',
        name: 'Chemistry',
        icon: 'Beaker',
        chapters: [
          { id: '12-chem-1', title: 'Solutions', description: 'Concentration and colligative properties.' },
          { id: '12-chem-2', title: 'Electrochemistry', description: 'Nernst equation and electrolysis.' },
          { id: '12-chem-3', title: 'Chemical Kinetics', description: 'Rate of reaction and order.' },
          { id: '12-chem-4', title: 'd and f Block Elements', description: 'Transition and inner transition elements.' },
          { id: '12-chem-5', title: 'Coordination Compounds', description: 'Ligands and bonding theories.' },
          { id: '12-chem-6', title: 'Haloalkanes and Haloarenes', description: 'Nomenclature and reactions.' },
          { id: '12-chem-7', title: 'Alcohols, Phenols and Ethers', description: 'Preparation and properties.' },
          { id: '12-chem-8', title: 'Aldehydes, Ketones and Carboxylic Acids', description: 'Carbonyl compounds.' },
          { id: '12-chem-9', title: 'Amines', description: 'Nitrogen containing compounds.' },
          { id: '12-chem-10', title: 'Biomolecules', description: 'Carbohydrates, proteins, and DNA.' }
        ]
      },
      {
        id: '12-math',
        name: 'Mathematics',
        icon: 'Calculator',
        chapters: [
          { id: '12-math-1', title: 'Relations and Functions', description: 'Types of relations and functions.' },
          { id: '12-math-2', title: 'Inverse Trigonometric Functions', description: 'Principal value branches.' },
          { id: '12-math-3', title: 'Matrices', description: 'Operations and types of matrices.' },
          { id: '12-math-4', title: 'Determinants', description: 'Properties and applications.' },
          { id: '12-math-5', title: 'Continuity and Differentiability', description: 'Chain rule and mean value theorem.' },
          { id: '12-math-6', title: 'Application of Derivatives', description: 'Maxima and minima.' },
          { id: '12-math-7', title: 'Integrals', description: 'Definite and indefinite integration.' },
          { id: '12-math-8', title: 'Application of Integrals', description: 'Area under curves.' },
          { id: '12-math-9', title: 'Differential Equations', description: 'Order, degree, and solving.' },
          { id: '12-math-10', title: 'Vector Algebra', description: 'Dot and cross products.' },
          { id: '12-math-11', title: 'Three Dimensional Geometry', description: 'Lines and planes in space.' },
          { id: '12-math-12', title: 'Linear Programming', description: 'Optimization problems.' },
          { id: '12-math-13', title: 'Probability', description: 'Bayes theorem and distributions.' }
        ]
      },
      {
        id: '12-eng',
        name: 'English',
        icon: 'BookOpen',
        chapters: [
          { id: '12-eng-1', title: 'The Last Lesson', description: 'A story about language and patriotism.' },
          { id: '12-eng-2', title: 'Lost Spring', description: 'Stories of stolen childhood.' },
          { id: '12-eng-3', title: 'Deep Water', description: 'Overcoming fear of water.' },
          { id: '12-eng-4', title: 'The Rattrap', description: 'A philosophical story about human nature.' },
          { id: '12-eng-5', title: 'Indigo', description: 'Gandhi\'s struggle for indigo farmers.' },
          { id: '12-eng-6', title: 'Poets and Pancakes', description: 'Life at Gemini Studios.' },
          { id: '12-eng-7', title: 'The Interview', description: 'Excerpts and opinions on interviews.' },
          { id: '12-eng-8', title: 'Going Places', description: 'A story about adolescent dreaming.' },
          { id: '12-eng-9', title: 'My Mother at Sixty-six (Poem)', description: 'A poem about aging and fear of loss.' },
          { id: '12-eng-10', title: 'Keeping Quiet (Poem)', description: 'A poem about introspection.' },
          { id: '12-eng-11', title: 'A Thing of Beauty (Poem)', description: 'John Keats\' poem on beauty.' },
          { id: '12-eng-12', title: 'A Roadside Stand (Poem)', description: 'Robert Frost\'s poem on rural life.' },
          { id: '12-eng-13', title: 'Aunt Jennifer\'s Tigers (Poem)', description: 'A poem about female struggle.' },
          { id: '12-eng-14', title: 'The Third Level', description: 'A psychological story from Vistas.' },
          { id: '12-eng-15', title: 'The Tiger King', description: 'A satire on the pride of rulers.' },
          { id: '12-eng-16', title: 'Journey to the end of the Earth', description: 'A travelogue on Antarctica.' },
          { id: '12-eng-17', title: 'The Enemy', description: 'A story about humanity vs patriotism.' },
          { id: '12-eng-18', title: 'On the Face of It', description: 'A play about physical disability and friendship.' },
          { id: '12-eng-19', title: 'Memories of Childhood', description: 'Stories of social discrimination.' }
        ]
      }
    ],
    'PCB': [
      { id: '12-phy', name: 'Physics', icon: 'Zap', chapters: [] },
      { id: '12-chem', name: 'Chemistry', icon: 'Beaker', chapters: [] },
      {
        id: '12-bio',
        name: 'Biology',
        icon: 'Dna',
        chapters: [
          { id: '12-bio-1', title: 'Sexual Reproduction in Flowering Plants', description: 'Pollination and fertilization.' },
          { id: '12-bio-2', title: 'Human Reproduction', description: 'Male and female systems.' },
          { id: '12-bio-3', title: 'Reproductive Health', description: 'Birth control and STDs.' },
          { id: '12-bio-4', title: 'Principles of Inheritance and Variation', description: 'Mendelian genetics.' },
          { id: '12-bio-5', title: 'Molecular Basis of Inheritance', description: 'DNA replication and transcription.' },
          { id: '12-bio-6', title: 'Evolution', description: 'Origin of life and theories.' },
          { id: '12-bio-7', title: 'Human Health and Disease', description: 'Immunity and common diseases.' },
          { id: '12-bio-8', title: 'Microbes in Human Welfare', description: 'Uses of bacteria and fungi.' },
          { id: '12-bio-9', title: 'Biotechnology: Principles and Processes', description: 'Genetic engineering.' },
          { id: '12-bio-10', title: 'Biotechnology and its Applications', description: 'Medicine and agriculture.' },
          { id: '12-bio-11', title: 'Organisms and Populations', description: 'Ecology and interactions.' },
          { id: '12-bio-12', title: 'Ecosystem', description: 'Energy flow and nutrient cycles.' },
          { id: '12-bio-13', title: 'Biodiversity and Conservation', description: 'Threats and protection.' }
        ]
      },
      { id: '12-eng', name: 'English', icon: 'BookOpen', chapters: [] }
    ],
    'Commerce': [
      {
        id: '12-acc',
        name: 'Accountancy',
        icon: 'BarChart3',
        chapters: [
          { id: '12-acc-1', title: 'Accounting for Partnership: Basic Concepts', description: 'Partnership deed and accounts.' },
          { id: '12-acc-2', title: 'Reconstitution of a Partnership Firm - Admission', description: 'New partner entry.' },
          { id: '12-acc-3', title: 'Reconstitution of a Partnership Firm - Retirement/Death', description: 'Settling accounts.' },
          { id: '12-acc-4', title: 'Dissolution of Partnership Firm', description: 'Closing the business.' },
          { id: '12-acc-5', title: 'Accounting for Share Capital', description: 'Issue and forfeiture of shares.' },
          { id: '12-acc-6', title: 'Issue and Redemption of Debentures', description: 'Long term debt.' },
          { id: '12-acc-7', title: 'Financial Statements of a Company', description: 'Balance sheet and P&L.' },
          { id: '12-acc-8', title: 'Analysis of Financial Statements', description: 'Ratio analysis.' },
          { id: '12-acc-9', title: 'Cash Flow Statement', description: 'Operating, investing, and financing activities.' }
        ]
      },
      {
        id: '12-bst',
        name: 'Business Studies',
        icon: 'Briefcase',
        chapters: [
          { id: '12-bst-1', title: 'Nature and Significance of Management', description: 'Management as art and science.' },
          { id: '12-bst-2', title: 'Principles of Management', description: 'Fayol and Taylor.' },
          { id: '12-bst-3', title: 'Business Environment', description: 'Economic and social factors.' },
          { id: '12-bst-4', title: 'Planning', description: 'Process and types of plans.' },
          { id: '12-bst-5', title: 'Organising', description: 'Structure and delegation.' },
          { id: '12-bst-6', title: 'Staffing', description: 'Recruitment and selection.' },
          { id: '12-bst-7', title: 'Directing', description: 'Motivation and leadership.' },
          { id: '12-bst-8', title: 'Controlling', description: 'Standards and corrective actions.' },
          { id: '12-bst-9', title: 'Financial Management', description: 'Investment and dividend decisions.' },
          { id: '12-bst-10', title: 'Financial Markets', description: 'Stock exchange and SEBI.' },
          { id: '12-bst-11', title: 'Marketing Management', description: 'Marketing mix.' },
          { id: '12-bst-12', title: 'Consumer Protection', description: 'Rights and responsibilities.' }
        ]
      },
      {
        id: '12-eco',
        name: 'Economics',
        icon: 'TrendingUp',
        chapters: [
          { id: '12-eco-1', title: 'Introduction to Macroeconomics', description: 'Scope and basic concepts.' },
          { id: '12-eco-2', title: 'National Income Accounting', description: 'GDP and related aggregates.' },
          { id: '12-eco-3', title: 'Money and Banking', description: 'Functions and credit control.' },
          { id: '12-eco-4', title: 'Determination of Income and Employment', description: 'AD and AS.' },
          { id: '12-eco-5', title: 'Government Budget and the Economy', description: 'Deficits and objectives.' },
          { id: '12-eco-6', title: 'Open Economy Macroeconomics', description: 'Balance of payments.' },
          { id: '12-eco-7', title: 'Indian Economic Development: Introduction', description: 'On the eve of independence.' }
        ]
      },
      { id: '12-eng', name: 'English', icon: 'BookOpen', chapters: [] }
    ],
    'Arts': [
      {
        id: '12-hist',
        name: 'History',
        icon: 'History',
        chapters: [
          { id: '12-hist-1', title: 'Bricks, Beads and Bones', description: 'Harappan civilization.' },
          { id: '12-hist-2', title: 'Kings, Farmers and Towns', description: 'Early states and economies.' },
          { id: '12-hist-3', title: 'Kinship, Caste and Class', description: 'Early societies.' },
          { id: '12-hist-4', title: 'Thinkers, Beliefs and Buildings', description: 'Cultural developments.' },
          { id: '12-hist-5', title: 'Through the Eyes of Travellers', description: 'Perceptions of society.' },
          { id: '12-hist-6', title: 'Bhakti-Sufi Traditions', description: 'Religious beliefs.' },
          { id: '12-hist-7', title: 'An Imperial Capital: Vijayanagara', description: '14th to 16th century.' },
          { id: '12-hist-8', title: 'Peasants, Zamindars and the State', description: 'Agrarian society.' },
          { id: '12-hist-9', title: 'Colonialism and the Countryside', description: 'Official archives.' },
          { id: '12-hist-10', title: 'Rebels and the Raj', description: '1857 revolt.' },
          { id: '12-hist-11', title: 'Mahatma Gandhi and the Nationalist Movement', description: 'Civil disobedience.' },
          { id: '12-hist-12', title: 'Framing the Constitution', description: 'The beginning of a new era.' }
        ]
      },
      {
        id: '12-pol',
        name: 'Political Science',
        icon: 'Gavel',
        chapters: [
          { id: '12-pol-1', title: 'The End of Bipolarity', description: 'Soviet disintegration.' },
          { id: '12-pol-2', title: 'Contemporary Centres of Power', description: 'EU, ASEAN, China.' },
          { id: '12-pol-3', title: 'Contemporary South Asia', description: 'Regional conflicts and cooperation.' },
          { id: '12-pol-4', title: 'International Organisations', description: 'UN and its agencies.' },
          { id: '12-pol-5', title: 'Security in the Contemporary World', description: 'Threats and responses.' },
          { id: '12-pol-6', title: 'Environment and Natural Resources', description: 'Global environmental issues.' },
          { id: '12-pol-7', title: 'Globalisation', description: 'Consequences and resistance.' },
          { id: '12-pol-8', title: 'Challenges of Nation Building', description: 'Partition and integration.' },
          { id: '12-pol-9', title: 'Era of One-party Dominance', description: 'Congress dominance.' },
          { id: '12-pol-10', title: 'Politics of Planned Development', description: 'Five year plans.' }
        ]
      },
      { id: '12-eng', name: 'English', icon: 'BookOpen', chapters: [] }
    ]
  }
};

// Helper to fill empty chapters for shared subjects
Object.keys(SYLLABUS).forEach((cls) => {
  const c = cls as ClassLevel;
  const streams = SYLLABUS[c];
  
  // First pass: collect all available chapters for each subject name in this class
  const subjectMap: Record<string, any[]> = {};
  Object.values(streams).forEach(subjects => {
    subjects.forEach(s => {
      if (s.chapters.length > 0 && !subjectMap[s.name]) {
        subjectMap[s.name] = s.chapters;
      }
    });
  });

  // Second pass: fill empty subjects
  Object.keys(streams).forEach((str) => {
    const s = str as Stream;
    streams[s].forEach(subj => {
      if (subj.chapters.length === 0 && subjectMap[subj.name]) {
        subj.chapters = [...subjectMap[subj.name]];
      }
    });
  });
});
