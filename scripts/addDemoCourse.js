const admin = require('firebase-admin');

// Initialize Firebase Admin SDK
const serviceAccount = {
  // You'll need to add your service account key here
  // Download from Firebase Console > Project Settings > Service Accounts
};

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: 'eco-education-platform'
});

const db = admin.firestore();

// Demo Course Data
const demoCourse = {
  id: 'demo-renewable-energy-101',
  title: 'Renewable Energy 101',
  description: 'Learn about renewable energy sources and their impact on our environment. This comprehensive course covers solar, wind, hydro, and other sustainable energy technologies.',
  category: 'Energy & Environment',
  difficulty: 'beginner',
  estimatedTime: 120, // 2 hours
  imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400',
  lessons: [
    'lesson-renewable-intro',
    'lesson-solar-energy',
    'lesson-wind-energy',
    'lesson-hydro-energy',
    'lesson-renewable-quiz'
  ],
  createdBy: 'demo-educator-001',
  isPublished: true,
  createdAt: new Date(),
  updatedAt: new Date()
};

// Demo Lessons
const demoLessons = [
  {
    id: 'lesson-renewable-intro',
    courseId: 'demo-renewable-energy-101',
    title: 'Introduction to Renewable Energy',
    description: 'Understanding what renewable energy is and why it matters for our planet.',
    content: `# Introduction to Renewable Energy

## What is Renewable Energy?

Renewable energy comes from natural sources that are constantly replenished. Unlike fossil fuels, which can take millions of years to form, renewable energy sources like sunlight, wind, and water are available every day.

## Why Renewable Energy Matters

🌍 **Environmental Benefits:**
- Reduces greenhouse gas emissions
- Decreases air and water pollution
- Helps combat climate change

💰 **Economic Benefits:**
- Creates jobs in new industries
- Reduces energy costs over time
- Decreases dependence on imported fuels

⚡ **Energy Security:**
- Provides energy independence
- Reduces reliance on fossil fuel imports
- Creates a more stable energy supply

## Types of Renewable Energy

1. **Solar Energy** - Power from the sun
2. **Wind Energy** - Power from moving air
3. **Hydroelectric** - Power from moving water
4. **Geothermal** - Power from Earth's heat
5. **Biomass** - Power from organic materials

## Fun Facts

- The sun provides more energy to Earth in one hour than the world uses in a year!
- Wind power is one of the fastest-growing energy sources globally
- Iceland gets 100% of its electricity from renewable sources

Ready to learn more about each type of renewable energy? Let's continue!`,
    type: 'text',
    order: 1,
    points: 10,
    estimatedTime: 15,
    resources: [
      {
        id: 'resource-1',
        title: 'Renewable Energy Basics - Video',
        type: 'video',
        url: 'https://www.youtube.com/watch?v=1kUE0BZtTRc',
        description: 'A comprehensive overview of renewable energy sources'
      },
      {
        id: 'resource-2',
        title: 'IEA Renewable Energy Report',
        type: 'document',
        url: 'https://www.iea.org/reports/renewables-2023',
        description: 'Latest statistics and trends in renewable energy'
      }
    ]
  },
  {
    id: 'lesson-solar-energy',
    courseId: 'demo-renewable-energy-101',
    title: 'Solar Energy: Harnessing the Sun',
    description: 'Discover how solar panels work and the amazing potential of solar energy.',
    content: `# Solar Energy: Harnessing the Sun

## How Solar Energy Works

Solar energy is captured using photovoltaic (PV) cells, commonly known as solar panels. These cells convert sunlight directly into electricity through the photovoltaic effect.

### The Process:
1. **Photons Hit the Panel** - Sunlight contains particles called photons
2. **Electrons Get Excited** - Photons knock electrons loose from atoms
3. **Current Flows** - Moving electrons create an electric current
4. **Power Generation** - The current is converted to usable electricity

## Types of Solar Technology

### 🏠 **Photovoltaic (PV) Systems**
- Convert sunlight directly to electricity
- Used in homes, businesses, and large solar farms
- Can be mounted on rooftops or ground-mounted

### 🌡️ **Solar Thermal Systems**
- Use sunlight to heat water or air
- Common in water heating systems
- Used in some power plants

## Benefits of Solar Energy

✅ **Clean and Renewable**
- No emissions during operation
- Infinite supply from the sun

✅ **Cost-Effective**
- Decreasing costs of solar panels
- Low maintenance requirements
- Can reduce electricity bills

✅ **Versatile Applications**
- Residential and commercial use
- Remote area power supply
- Space applications

## Solar Energy Around the World

- **China** leads in solar panel manufacturing
- **Germany** pioneered solar adoption
- **California** has the most solar installations in the US
- **Morocco** has one of the world's largest solar farms

## Challenges and Solutions

**Challenge:** Energy storage for nighttime use
**Solution:** Battery systems and grid integration

**Challenge:** Weather dependency
**Solution:** Improved efficiency and grid balancing

**Challenge:** Initial costs
**Solution:** Government incentives and financing options

## Interactive Activity

Calculate how much energy a solar panel could generate:
- Average solar panel: 300 watts
- 5 hours of peak sunlight per day
- Daily energy: 300W × 5h = 1,500 watt-hours (1.5 kWh)
- Monthly energy: 1.5 kWh × 30 days = 45 kWh

A typical home uses about 900 kWh per month, so you'd need about 20 panels!`,
    type: 'interactive',
    order: 2,
    points: 15,
    estimatedTime: 20,
    resources: [
      {
        id: 'resource-3',
        title: 'How Solar Panels Work - Animation',
        type: 'video',
        url: 'https://www.youtube.com/watch?v=xKxrkht7CpY',
        description: 'Visual explanation of photovoltaic cells'
      },
      {
        id: 'resource-4',
        title: 'Solar Energy Calculator',
        type: 'link',
        url: 'https://www.nrel.gov/analysis/tech-lcoe-re-cost-est/',
        description: 'Calculate solar energy potential for your area'
      }
    ]
  },
  {
    id: 'lesson-wind-energy',
    courseId: 'demo-renewable-energy-101',
    title: 'Wind Energy: Power from the Air',
    description: 'Learn how wind turbines generate clean electricity and the potential of wind power.',
    content: `# Wind Energy: Power from the Air

## How Wind Energy Works

Wind energy is captured using wind turbines that convert the kinetic energy of moving air into electricity.

### Wind Turbine Components:

🗼 **Tower**
- Supports the turbine
- Height typically 250-400 feet
- Taller towers access stronger winds

⚙️ **Rotor Blades**
- Usually 3 blades for optimal efficiency
- Made of fiberglass or carbon fiber
- Can be 100-300 feet long

🔄 **Nacelle**
- Houses the generator and gearbox
- Can rotate to face the wind
- Contains control systems

### The Process:
1. **Wind Strikes Blades** - Moving air hits the curved blades
2. **Blades Rotate** - Aerodynamic design causes rotation
3. **Speed Increase** - Gearbox increases rotation speed
4. **Electricity Generation** - Generator converts rotation to electricity

## Types of Wind Energy

### 🌊 **Onshore Wind**
- Wind farms on land
- Lower installation costs
- Easier maintenance access

### 🌊 **Offshore Wind**
- Wind farms in oceans or lakes
- Stronger, more consistent winds
- Higher electricity generation

### 🏠 **Small Wind Systems**
- Residential or small business use
- Turbines under 100 kW
- Often combined with solar

## Benefits of Wind Energy

✅ **Clean and Renewable**
- No air or water pollution
- No greenhouse gas emissions

✅ **Economic Benefits**
- Creates jobs in manufacturing and maintenance
- Provides income to farmers (land leasing)
- Low operating costs

✅ **Energy Security**
- Domestic energy source
- Reduces fossil fuel dependence
- Price stability

## Wind Energy Statistics

📊 **Global Capacity:**
- Over 1,000 GW installed worldwide
- Fastest-growing renewable energy source
- Powers over 150 million homes globally

🇺🇸 **United States:**
- Texas leads in wind energy production
- Wind provides 10% of US electricity
- Over 130,000 wind energy jobs

## Challenges and Innovations

**Challenge:** Intermittency (wind doesn't always blow)
**Solutions:**
- Better weather forecasting
- Energy storage systems
- Smart grid integration

**Challenge:** Noise and visual impact
**Solutions:**
- Improved blade design
- Strategic placement
- Community engagement

**Challenge:** Wildlife impact
**Solutions:**
- Radar systems to detect birds
- Strategic site selection
- Painted blades for visibility

## Future of Wind Energy

🚀 **Innovations Coming:**
- Floating offshore turbines
- Larger, more efficient turbines
- Advanced materials
- AI-powered optimization

## Wind Speed and Power

Wind power increases dramatically with speed:
- 10 mph wind: Minimal power
- 20 mph wind: Good power generation
- 30 mph wind: Excellent power generation
- 60+ mph wind: Turbines shut down for safety

**Fun Fact:** Doubling wind speed increases power by 8 times!`,
    type: 'interactive',
    order: 3,
    points: 15,
    estimatedTime: 20,
    resources: [
      {
        id: 'resource-5',
        title: 'Inside a Wind Turbine',
        type: 'video',
        url: 'https://www.youtube.com/watch?v=R6q9JOE6ay4',
        description: 'Detailed look at wind turbine components'
      },
      {
        id: 'resource-6',
        title: 'Global Wind Atlas',
        type: 'link',
        url: 'https://globalwindatlas.info/',
        description: 'Interactive map of global wind resources'
      }
    ]
  },
  {
    id: 'lesson-hydro-energy',
    courseId: 'demo-renewable-energy-101',
    title: 'Hydroelectric Power: Energy from Water',
    description: 'Explore how flowing water generates electricity and the role of hydropower in renewable energy.',
    content: `# Hydroelectric Power: Energy from Water

## How Hydroelectric Power Works

Hydroelectric power harnesses the energy of flowing water to generate electricity. It's one of the oldest and most reliable forms of renewable energy.

### The Process:
1. **Water Collection** - Rivers or reservoirs provide water source
2. **Water Flow** - Water flows through large pipes (penstocks)
3. **Turbine Rotation** - Flowing water spins turbine blades
4. **Electricity Generation** - Turbines drive generators to produce electricity
5. **Power Transmission** - Electricity is sent through power lines

## Types of Hydroelectric Systems

### 🏔️ **Large Hydroelectric Dams**
- Major rivers with large dams
- Generate hundreds of megawatts
- Can power entire cities
- Examples: Hoover Dam, Three Gorges Dam

### 🏞️ **Small Hydroelectric**
- Smaller rivers and streams
- Generate 1-30 MW
- Less environmental impact
- Often community-owned

### 🌊 **Run-of-River Systems**
- Use natural river flow
- No large reservoirs needed
- Lower environmental impact
- Continuous power generation

### 🌊 **Pumped-Storage Systems**
- Water pumped uphill during low demand
- Released to generate power during peak demand
- Acts like a giant battery
- Helps balance the electrical grid

## Benefits of Hydroelectric Power

✅ **Reliable and Consistent**
- Water flow can be controlled
- Not dependent on weather conditions
- Can provide power 24/7

✅ **Long-lasting Infrastructure**
- Dams can last 50-100+ years
- Low maintenance costs
- Proven technology

✅ **Multiple Benefits**
- Flood control
- Water supply
- Recreation opportunities
- Navigation improvement

✅ **Clean Energy**
- No air pollution
- No greenhouse gas emissions
- Renewable water cycle

## Hydropower Around the World

🌍 **Global Statistics:**
- Provides 16% of world's electricity
- Largest source of renewable electricity
- Over 1,300 GW installed capacity

🇨🇳 **Top Producers:**
1. **China** - 370 GW capacity
2. **United States** - 80 GW capacity
3. **Brazil** - 109 GW capacity
4. **Canada** - 81 GW capacity

## Environmental Considerations

### Positive Impacts:
- Clean energy generation
- Flood control
- Water storage for droughts
- Recreational opportunities

### Challenges:
- Fish migration barriers
- Ecosystem changes
- Sediment trapping
- Community displacement

### Modern Solutions:
- Fish ladders and elevators
- Environmental flow releases
- Improved turbine designs
- Community partnerships

## Innovations in Hydropower

🚀 **New Technologies:**

**Micro-hydro Systems**
- Generate 5-100 kW
- Perfect for remote communities
- Minimal environmental impact

**In-conduit Systems**
- Use existing water infrastructure
- Install turbines in water pipes
- No new environmental impact

**Ocean Energy**
- Wave power systems
- Tidal energy systems
- Ocean thermal energy

## Hydropower Facts

💧 **Did You Know?**
- The first hydroelectric plant opened in 1882
- Some dams generate enough power for millions of homes
- Hydropower prevents 200 million tons of CO2 annually in the US
- The water cycle makes hydropower truly renewable

## Small-Scale Hydropower

Perfect for:
- Remote communities
- Farms and rural areas
- Developing countries
- Backup power systems

Benefits:
- Lower costs
- Faster installation
- Less environmental impact
- Community ownership

## Future of Hydropower

🔮 **Looking Ahead:**
- Modernizing existing dams
- Adding turbines to non-powered dams
- Improving fish-friendly designs
- Integrating with other renewables
- Smart grid integration

Hydropower will continue to play a crucial role in our clean energy future!`,
    type: 'text',
    order: 4,
    points: 15,
    estimatedTime: 20,
    resources: [
      {
        id: 'resource-7',
        title: 'How Hydroelectric Power Works',
        type: 'video',
        url: 'https://www.youtube.com/watch?v=q8HmRLCgDAI',
        description: 'Visual explanation of hydroelectric power generation'
      },
      {
        id: 'resource-8',
        title: 'World Hydropower Database',
        type: 'link',
        url: 'https://www.hydropower.org/',
        description: 'Global hydropower statistics and information'
      }
    ]
  },
  {
    id: 'lesson-renewable-quiz',
    courseId: 'demo-renewable-energy-101',
    title: 'Renewable Energy Knowledge Check',
    description: 'Test your understanding of renewable energy concepts with this comprehensive quiz.',
    content: 'Complete this quiz to test your knowledge of renewable energy sources and earn your course completion badge!',
    type: 'quiz',
    order: 5,
    points: 25,
    estimatedTime: 15,
    quiz: {
      id: 'quiz-renewable-final',
      lessonId: 'lesson-renewable-quiz',
      title: 'Renewable Energy Mastery Quiz',
      questions: [
        {
          id: 'q1',
          question: 'Which renewable energy source provides the most electricity globally?',
          type: 'multiple-choice',
          options: ['Solar', 'Wind', 'Hydroelectric', 'Geothermal'],
          correctAnswer: 2,
          explanation: 'Hydroelectric power provides about 16% of the world\'s electricity, making it the largest source of renewable electricity.',
          points: 5
        },
        {
          id: 'q2',
          question: 'What is the photovoltaic effect?',
          type: 'multiple-choice',
          options: [
            'The process of water flowing through turbines',
            'The conversion of sunlight directly into electricity',
            'The spinning of wind turbine blades',
            'The heating of water using solar energy'
          ],
          correctAnswer: 1,
          explanation: 'The photovoltaic effect is the process by which solar cells convert sunlight directly into electricity using semiconductor materials.',
          points: 5
        },
        {
          id: 'q3',
          question: 'True or False: Wind power increases linearly with wind speed.',
          type: 'true-false',
          options: ['True', 'False'],
          correctAnswer: 1,
          explanation: 'False. Wind power increases with the cube of wind speed. Doubling wind speed increases power by 8 times (2³ = 8).',
          points: 5
        },
        {
          id: 'q4',
          question: 'What are the three main components of a wind turbine?',
          type: 'multiple-choice',
          options: [
            'Tower, rotor blades, and nacelle',
            'Generator, battery, and inverter',
            'Foundation, gearbox, and transformer',
            'Hub, controller, and brake system'
          ],
          correctAnswer: 0,
          explanation: 'The three main components are the tower (supports the turbine), rotor blades (capture wind energy), and nacelle (houses the generator and controls).',
          points: 5
        },
        {
          id: 'q5',
          question: 'Which type of hydroelectric system has the lowest environmental impact?',
          type: 'multiple-choice',
          options: [
            'Large hydroelectric dams',
            'Pumped-storage systems',
            'Run-of-river systems',
            'Reservoir-based systems'
          ],
          correctAnswer: 2,
          explanation: 'Run-of-river systems use natural river flow without large reservoirs, resulting in minimal environmental disruption while still generating clean electricity.',
          points: 5
        }
      ],
      passingScore: 80,
      maxAttempts: 3,
      timeLimit: 15
    }
  }
];

// Demo Achievements
const demoAchievements = [
  {
    id: 'achievement-renewable-starter',
    title: 'Renewable Energy Explorer',
    description: 'Completed your first renewable energy lesson',
    iconUrl: '🌱',
    type: 'badge',
    criteria: 'Complete any lesson in Renewable Energy 101',
    points: 10,
    rarity: 'common'
  },
  {
    id: 'achievement-solar-expert',
    title: 'Solar Power Expert',
    description: 'Mastered the fundamentals of solar energy',
    iconUrl: '☀️',
    type: 'badge',
    criteria: 'Complete the Solar Energy lesson with 100% score',
    points: 20,
    rarity: 'rare'
  },
  {
    id: 'achievement-wind-warrior',
    title: 'Wind Energy Warrior',
    description: 'Became an expert in wind power technology',
    iconUrl: '💨',
    type: 'badge',
    criteria: 'Complete the Wind Energy lesson with 100% score',
    points: 20,
    rarity: 'rare'
  },
  {
    id: 'achievement-hydro-hero',
    title: 'Hydropower Hero',
    description: 'Mastered the power of water energy',
    iconUrl: '🌊',
    type: 'badge',
    criteria: 'Complete the Hydroelectric Power lesson with 100% score',
    points: 20,
    rarity: 'rare'
  },
  {
    id: 'achievement-renewable-master',
    title: 'Renewable Energy Master',
    description: 'Completed the entire Renewable Energy 101 course',
    iconUrl: '🏆',
    type: 'certificate',
    criteria: 'Complete all lessons in Renewable Energy 101 course',
    points: 50,
    rarity: 'epic'
  }
];

async function addDemoCourse() {
  try {
    console.log('🚀 Adding demo course to Firestore...');

    // Add the course
    await db.collection('courses').doc(demoCourse.id).set(demoCourse);
    console.log('✅ Course added successfully');

    // Add lessons
    for (const lesson of demoLessons) {
      await db.collection('lessons').doc(lesson.id).set(lesson);
    }
    console.log('✅ Lessons added successfully');

    // Add achievements
    for (const achievement of demoAchievements) {
      await db.collection('achievements').doc(achievement.id).set(achievement);
    }
    console.log('✅ Achievements added successfully');

    console.log('🎉 Demo course "Renewable Energy 101" has been added to your app!');
    console.log('📚 Course includes:');
    console.log('   - 4 comprehensive lessons');
    console.log('   - 1 final quiz with 5 questions');
    console.log('   - 5 achievements to unlock');
    console.log('   - 120 minutes of educational content');
    
  } catch (error) {
    console.error('❌ Error adding demo course:', error);
  }
}

// Note: You need to add your Firebase service account key to run this script
// For now, we'll export the data so you can add it manually through Firebase Console

console.log('Demo Course Data Ready!');
console.log('To add this data to your Firestore:');
console.log('1. Go to Firebase Console > Firestore Database');
console.log('2. Create documents manually using the data below');
console.log('3. Or set up the service account and run this script');

module.exports = {
  demoCourse,
  demoLessons,
  demoAchievements,
  addDemoCourse
};