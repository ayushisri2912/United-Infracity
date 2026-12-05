export const FLOOR_CATEGORIES = [
  {
    id: 'first-floor',
    label: 'First Floor',
    subtitle: '1st Floor (Podium Level)'
  },
  {
    id: 'typical-floor',
    label: 'Typical Floor (2nd–15th)',
    subtitle: 'Levels 2nd to 15th'
  }
];

export const floorPlansData = [
  // ───────────────────────────────────────────────────────────────────────────
  // FIRST FLOOR (Master Plan + 6 Individual Unit Plans)
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'ff-master',
    floorCategory: 'first-floor',
    floorLabel: 'First Floor',
    planLabel: 'First Floor Master Plan',
    title: 'First Floor Master Plan',
    isMaster: true,
    levels: '1st Floor (Podium Level)',
    unitSeries: 'Flat No. 101 – 112',
    configuration: '2 BHK, 3 BHK & 3 BHK + S',
    carpetArea: null,
    balconyArea: null,
    description:
      'Architectural podium-level master layout showcasing Flats 101–112 arranged around the central swimming pool deck, landscaped greens, and dual lift lobbies.',
    image: '/images/floor-plan/township-floor1.webp'
  },
  {
    id: 'ff-2bhk-106-107',
    floorCategory: 'first-floor',
    floorLabel: 'First Floor',
    planLabel: '2 BHK (106 & 107)',
    title: '2 BHK Residence',
    isMaster: false,
    levels: '1st Floor',
    unitSeries: 'Flat No. 106 & 107',
    configuration: '2 BHK',
    carpetArea: '83.34 sq. mtr.',
    balconyArea: '19.37 sq. mtr.',
    description:
      'Thoughtfully planned 2 BHK podium residence featuring a spacious drawing and dining area, master bedroom, second bedroom, kitchen, and dual 2000 mm wide balconies.',
    image: '/images/floor-plan/township-ff-2bhk.webp'
  },
  {
    id: 'ff-3bhk-type1-101-112',
    floorCategory: 'first-floor',
    floorLabel: 'First Floor',
    planLabel: '3 BHK Type 1 (101 & 112)',
    title: '3 BHK — Type 1',
    isMaster: false,
    levels: '1st Floor',
    unitSeries: 'Flat No. 101 & 112',
    configuration: '3 BHK',
    carpetArea: '92.59 sq. mtr.',
    balconyArea: '29.02 sq. mtr.',
    description:
      'Corner 3 BHK podium residence with an expansive drawing and dining zone, three bedrooms, three toilets, kitchen, and wide wrap-around balconies.',
    image: '/images/floor-plan/township-ff-3bhk-1.webp'
  },
  {
    id: 'ff-3bhk-type2-102-111',
    floorCategory: 'first-floor',
    floorLabel: 'First Floor',
    planLabel: '3 BHK Type 2 (102 & 111)',
    title: '3 BHK — Type 2',
    isMaster: false,
    levels: '1st Floor',
    unitSeries: 'Flat No. 102 & 111',
    configuration: '3 BHK',
    carpetArea: '89.64 sq. mtr.',
    balconyArea: '9.33 sq. mtr.',
    description:
      'Well-balanced 3 BHK podium configuration featuring a bright drawing and dining room, three comfortable bedrooms, kitchen, and private balcony spaces.',
    image: '/images/floor-plan/township-ff-3bhk-2.webp'
  },
  {
    id: 'ff-3bhk-type3-103-110',
    floorCategory: 'first-floor',
    floorLabel: 'First Floor',
    planLabel: '3 BHK Type 3 (103 & 110)',
    title: '3 BHK — Type 3',
    isMaster: false,
    levels: '1st Floor',
    unitSeries: 'Flat No. 103 & 110',
    configuration: '3 BHK',
    carpetArea: '89.64 sq. mtr.',
    balconyArea: '10.30 sq. mtr.',
    description:
      'Contemporary 3 BHK podium layout with a central passage connecting the drawing-dining hall and kitchen to three serene bedroom suites.',
    image: '/images/floor-plan/township-ff-3bhk-3.webp'
  },
  {
    id: 'ff-study-inside-104-109',
    floorCategory: 'first-floor',
    floorLabel: 'First Floor',
    planLabel: '3 BHK + S Inside (104 & 109)',
    title: '3 BHK + Study (Connected from Inside)',
    isMaster: false,
    levels: '1st Floor',
    unitSeries: 'Flat No. 104 & 109',
    configuration: '3 BHK + S (Connected from Inside)',
    carpetArea: '108.98 sq. mtr.',
    balconyArea: '10.00 sq. mtr.',
    description:
      'Spacious 3 BHK residence at the podium level featuring an internally connected study/servant room, open kitchen, extended drawing-dining area, and balcony deck.',
    image: '/images/floor-plan/township-ff-study-in.webp'
  },
  {
    id: 'ff-study-outside-105-108',
    floorCategory: 'first-floor',
    floorLabel: 'First Floor',
    planLabel: '3 BHK + S Outside (105 & 108)',
    title: '3 BHK + Study (Connected from Outside)',
    isMaster: false,
    levels: '1st Floor',
    unitSeries: 'Flat No. 105 & 108',
    configuration: '3 BHK + S (Connected from Outside)',
    carpetArea: '105.7 sq. mtr.',
    balconyArea: '26.72 sq. mtr.',
    description:
      'Podium-level 3 BHK residence with an independent study/servant room accessed from outside, generous bedrooms, and wide sit-out balconies.',
    image: '/images/floor-plan/township-ff-study-out.webp'
  },

  // ───────────────────────────────────────────────────────────────────────────
  // TYPICAL FLOOR 2nd–15th (Master Plan + 6 Individual Unit Plans)
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'typ-master',
    floorCategory: 'typical-floor',
    floorLabel: 'Typical Floor (2nd–15th)',
    planLabel: 'Typical Floor Master Plan',
    title: 'Typical Floor Master Plan (2nd–15th)',
    isMaster: true,
    levels: '2nd to 15th Floors',
    unitSeries: 'Units 201–1512',
    configuration: '3 BHK & 3 BHK + S',
    carpetArea: null,
    balconyArea: null,
    description:
      'Symmetrical twin-wing cluster floor plate spanning levels 2 through 15, planned for cross-ventilation, privacy, and abundant natural daylight.',
    image: '/images/floor-plan/township-typical1.webp'
  },
  {
    id: 'typ-3bhk-type1',
    floorCategory: 'typical-floor',
    floorLabel: 'Typical Floor (2nd–15th)',
    planLabel: '3 BHK Type 1 (201–1501 & 212–1512)',
    title: '3 BHK — Type 1',
    isMaster: false,
    levels: '2nd to 15th Floors',
    unitSeries: '201–1501 & 212–1512',
    configuration: '3 BHK',
    carpetArea: '92.59 sq. mtr.',
    balconyArea: '49.07 sq. mtr.',
    description:
      'Signature corner 3 BHK residence across floors 2 to 15 with an expansive drawing-dining hall, three bedrooms, and wide wrap-around balconies.',
    image: '/images/floor-plan/township-3bhk-type1.webp'
  },
  {
    id: 'typ-3bhk-type2',
    floorCategory: 'typical-floor',
    floorLabel: 'Typical Floor (2nd–15th)',
    planLabel: '3 BHK Type 2 (202–1502 & 211–1511)',
    title: '3 BHK — Type 2',
    isMaster: false,
    levels: '2nd to 15th Floors',
    unitSeries: '202–1502 & 211–1511',
    configuration: '3 BHK',
    carpetArea: '89.64 sq. mtr.',
    balconyArea: '46.87 sq. mtr.',
    description:
      'Well-proportioned 3 BHK typical-floor residence offering expansive 2000 mm wide balconies wrapping around the living room and bedrooms.',
    image: '/images/floor-plan/township-typ-3bhk-2.webp'
  },
  {
    id: 'typ-3bhk-type3',
    floorCategory: 'typical-floor',
    floorLabel: 'Typical Floor (2nd–15th)',
    planLabel: '3 BHK Type 3 (203–1503 & 210–1510)',
    title: '3 BHK — Type 3',
    isMaster: false,
    levels: '2nd to 15th Floors',
    unitSeries: '203–1503 & 210–1510',
    configuration: '3 BHK',
    carpetArea: '89.64 sq. mtr.',
    balconyArea: '25.04 sq. mtr.',
    description:
      'Refined 3 BHK residence planned with a spacious drawing and dining zone, three quiet bedrooms, three toilets, and dual balconies.',
    image: '/images/floor-plan/township-typ-3bhk-3.webp'
  },
  {
    id: 'typ-3bhk-type4',
    floorCategory: 'typical-floor',
    floorLabel: 'Typical Floor (2nd–15th)',
    planLabel: '3 BHK Type 4 (206–1506 & 207–1507)',
    title: '3 BHK — Type 4',
    isMaster: false,
    levels: '2nd to 15th Floors',
    unitSeries: '206–1506 & 207–1507',
    configuration: '3 BHK',
    carpetArea: '95.45 sq. mtr.',
    balconyArea: '27.30 sq. mtr.',
    description:
      'Centrally positioned 3 BHK residence featuring generous room dimensions, three balconies, and bright cross-ventilated living spaces.',
    image: '/images/floor-plan/township-typ-3bhk-4.webp'
  },
  {
    id: 'typ-study-inside',
    floorCategory: 'typical-floor',
    floorLabel: 'Typical Floor (2nd–15th)',
    planLabel: '3 BHK + S Inside (204–1504 & 209–1509)',
    title: '3 BHK + Study (Connected from Inside)',
    isMaster: false,
    levels: '2nd to 15th Floors',
    unitSeries: '204–1504 & 209–1509',
    configuration: '3 BHK + Study (Connected from Inside)',
    carpetArea: '116.21 sq. mtr.',
    balconyArea: '49.50 sq. mtr.',
    description:
      'Flagship 3 BHK + Study residence featuring an internally connected study/servant room, extended drawing-dining hall, open kitchen, and expansive balconies.',
    image: '/images/floor-plan/township-3bhk-study.webp'
  },
  {
    id: 'typ-study-outside',
    floorCategory: 'typical-floor',
    floorLabel: 'Typical Floor (2nd–15th)',
    planLabel: '3 BHK + S Outside (205–1505 & 208–1508)',
    title: '3 BHK + Study (Connected from Outside)',
    isMaster: false,
    levels: '2nd to 15th Floors',
    unitSeries: '205–1505 & 208–1508',
    configuration: '3 BHK + Study (Connected from Outside)',
    carpetArea: '105.7 sq. mtr.',
    balconyArea: '26.72 sq. mtr.',
    description:
      'Versatile 3 BHK + Study configuration with a separate corridor-accessible study/servant suite, private master bedroom, and wide balconies.',
    image: '/images/floor-plan/township-typ-study-out.webp'
  }
];
