export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  date: string;
  category: string;
  readTime: number;
  imageUrl: string;
  tags: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'benefits-organic-farming-india',
    title: 'Benefits of Organic Farming in India: A Complete Guide',
    excerpt: 'Discover why organic farming is gaining momentum in India and how it benefits both farmers and consumers. Learn about health, environmental, and economic advantages.',
    content: `
## Why Organic Farming Matters in India

India has been practicing organic farming for thousands of years before the Green Revolution introduced chemical fertilizers and pesticides. Today, there's a renewed interest in returning to these traditional methods.

### Health Benefits

Organic food products are grown without synthetic pesticides, herbicides, or chemical fertilizers. This means:

- **No pesticide residues** in your food
- **Higher nutritional value** with more vitamins and minerals
- **Better taste** - many people find organic produce has superior flavor
- **Reduced risk** of antibiotic resistance

### Environmental Benefits

Organic farming practices help:

1. **Improve soil health** - Natural farming increases organic matter in soil
2. **Protect water sources** - No chemical runoff contaminating rivers and groundwater
3. **Support biodiversity** - Organic farms attract beneficial insects and birds
4. **Reduce carbon footprint** - Organic methods emit less greenhouse gases

### Economic Benefits for Farmers

Many Indian farmers are switching to organic because:

- **Lower input costs** - No need to buy expensive chemical fertilizers
- **Premium prices** - Organic products fetch 20-50% higher prices
- **Government support** - Various schemes promote organic farming
- **Sustainable income** - Organic farms remain productive for generations

### Popular Organic Products from India

India produces a wide range of organic products:

- **Spices**: Turmeric from Tamil Nadu, Black Pepper from Kerala
- **Grains**: Basmati rice from Punjab, Wheat from Madhya Pradesh
- **Fruits**: Mangoes from Uttar Pradesh, Pomegranates from Maharashtra
- **Dairy**: Gir cow milk from Gujarat, Buffalo milk from Punjab

### Getting Started with Organic

If you're a farmer considering the switch:

1. Start with a small portion of your land
2. Learn traditional farming techniques
3. Get organic certification if possible
4. Connect with organic farming communities
5. Find direct markets for your produce

The shift to organic farming is not just a trend but a return to our roots. As more Indians become health-conscious, the demand for organic produce continues to grow.
    `,
    author: 'Dr. Ramesh Kumar',
    authorRole: 'Agricultural Scientist',
    date: 'March 20, 2026',
    category: 'Farming Tips',
    readTime: 8,
    imageUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800',
    tags: ['organic farming', 'health', 'sustainability', 'india']
  },
  {
    id: '2',
    slug: 'start-natural-farming-home',
    title: 'How to Start Natural Farming at Home in India',
    excerpt: 'You don\'t need acres of land to grow organic food. Learn how to start your own kitchen garden with simple techniques that work in Indian climate.',
    content: `
## Growing Your Own Food at Home

Imagine stepping into your balcony or terrace and picking fresh vegetables for your dinner. Sounds wonderful? It is absolutely achievable!

### Why Start a Home Garden?

- **Freshness**: Eat vegetables at peak nutrition
- **Savings**: Reduce grocery bills
- **Chemical-free**: Know exactly what you're eating
- **Therapeutic**: Gardening reduces stress
- **Teaching**: Great activity for children

### Getting Started with Zero Budget Natural Farming

#### Step 1: Choose Your Space

You can grow food in:
- **Terrace**: Gets 4-6 hours of sunlight - ideal for most vegetables
- **Balcony**: Works well for leafy greens and herbs
- **Window sill**: Perfect for microgreens and small herbs
- **Backyard**: Full flexibility for any crops

#### Step 2: Make Your Growing Medium

Mix these ingredients (1:1:1 ratio):
1. **Soil** - From a garden or buy potting mix
2. **Cocopeat** - Available at any nursery
3. **Vermicompost** - Or any well-rotted manure

#### Step 3: Essential Tools

- Large containers with drainage holes
- Watering can or pipe with sprinkler
- Garden trowel
- Organic pesticide spray bottle

### Best Vegetables for Indian Home Gardens

#### Quick Growing (30-45 days)
- Spinach (Palak)
- Coriander (Dhania)
- Mint (Pudina)
- Fenugreek (Methi)

#### Medium Growing (60-90 days)
- Tomatoes
- Chilies
- Cucumber
- Lettuce

#### Long Growing (90+ days)
- Brinjal (Began)
- Okra (Bhindi)
- Beans
- Cabbage

### Natural Pest Control Solutions

#### Jeevamrit Recipe
Mix in 10 liters of water:
- 1 kg fresh cow dung
- 100 grams jaggery
- 100 grams besan (gram flour)
- Handful of soil from your garden

Keep it covered for 48 hours. Spray weekly.

#### Neem Spray
- 50 ml neem oil
- 10 ml liquid soap
- 1 liter water
- Mix well and spray on plants

### Watering Tips

- Water early morning or evening
- Check soil moisture before watering
- Most vegetables need water every 2-3 days
- Don't overwater - it's the #1 mistake

### Urban Success Stories

Many city dwellers across India are now growing their own food:

- **Mumbai**: Rooftop gardens in Dharavi
- **Delhi**: Community gardens in Saket
- **Bangalore**: Apartment balcony farms
- **Chennai**: Terrace vegetable gardens

### Start Today!

Pick just 3 vegetables to begin with. As you gain confidence, expand your garden. The joy of eating food you grew yourself is unmatched!
    `,
    author: 'Priya Sharma',
    authorRole: 'Urban Gardening Expert',
    date: 'March 18, 2026',
    category: 'Kitchen Garden',
    readTime: 10,
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',
    tags: ['kitchen garden', 'urban farming', 'beginners', 'vegetables']
  },
  {
    id: '3',
    slug: 'desi-cow-ghee-benefits',
    title: 'Desi Cow Ghee vs Regular Ghee: What You Need to Know',
    excerpt: 'Understand the difference between pure desi cow ghee and commercial ghee. Learn how to identify authentic ghee and why it\'s worth the extra cost.',
    content: `
## The Ghee Debate: Desi Cow vs Commercial

Ghee is an essential part of Indian cooking and Ayurveda. But not all ghee is created equal. Here's everything you need to know.

### What is Ghee?

Ghee is clarified butter - butter with the milk solids and water removed. This process:
- Increases smoke point (250°C vs 177°C for butter)
- Extends shelf life (1-2 years without refrigeration)
- Concentrates the fat-soluble vitamins

### Types of Ghee Available in India

#### 1. Desi Cow Ghee
- Made from Indian cow breeds (Gir, Sahiwal, Red Sindhi)
- Yellow to golden color
- Distinct aroma and taste
- Price: ₹800-2000 per kg

#### 2. Buffalo Ghee
- Made from buffalo milk
- White to pale yellow color
- Common in North India
- Price: ₹500-800 per kg

#### 3. Commercial/Plant Ghee
- Made from refined vegetable oils
- Cannot be called "ghee" legally
- Often labeled as "vanaspati" or "dalda"
- Price: ₹200-400 per kg

### How to Identify Pure Desi Cow Ghee

#### Visual Tests
- Pure ghee solidifies in winter, stays liquid in summer
- Golden yellow color (not white)
- No separation or water at bottom

#### Taste Tests
- Real ghee has a distinct nutty aroma
- Leaves a coating on palate
- No artificial aftertaste

#### Home Tests
- **Matchstick test**: Ghee should burn without smoking
- **Refrigerator test**: Pure ghee becomes grainy when chilled
- **Flatbread test**: Real ghee spreads easily on warm roti

### Health Benefits of Desi Cow Ghee

1. **Rich in Butyrate**: Supports gut health and digestion
2. **Vitamin K2**: Important for bone and heart health
3. **Conjugated Linoleic Acid (CLA)**: May help with weight management
4. **Easy to Digest**: The clarify process makes it gentle on stomach
5. **Brain Food**: Traditional texts recommend ghee for mental clarity

### Why Desi Cow Ghee is Expensive

The high price is justified because:

- **Feed Cost**: Cows eat natural grass and fodder
- **Less Yield**: 1 liter of ghee requires 25-30 liters of milk
- **Labor Intensive**: Traditional bilona method takes 2-3 days
- **No Chemicals**: Natural farming practices

### Traditional Bilona Method

Real desi ghee is made using the ancient bilona technique:

1. Milk is boiled and cooled
2. Curd is added to make yogurt
3. Yogurt is churned with a wooden bilona
4. Butter is separated and heated until golden
5. Pure ghee is filtered and stored

### Where to Buy Authentic Ghee

- Direct from villages
- Organic certification farms
- Trusted dairy brands with cow breeds specified
- Farmers markets in your city

### How Much Ghee Should You Eat?

According to Ayurveda:
- **Adults**: 2-3 teaspoons per day
- **Children**: 1-2 teaspoons per day
- **Elderly**: Can consume more as digestion weakens

Remember, everything in moderation! Ghee is healthy but calorie-dense.
    `,
    author: 'Vaidya Rajesh Sharma',
    authorRole: 'Ayurvedic Practitioner',
    date: 'March 15, 2026',
    category: 'Dairy Products',
    readTime: 7,
    imageUrl: 'https://images.unsplash.com/photo-1630006738547-1d3b810350b1?w=800',
    tags: ['ghee', 'dairy', 'health', 'desi cow', 'ayurveda']
  },
  {
    id: '4',
    slug: 'seasonal-vegetables-guide',
    title: 'Best Seasonal Vegetables to Grow in India (Month by Month)',
    excerpt: 'Follow our comprehensive guide to know which vegetables to plant each month in different parts of India for maximum yield.',
    content: `
## Your Complete Seasonal Vegetable Planting Guide

Growing vegetables at the right time is crucial for a successful harvest. Here's a month-by-month guide for Indian conditions.

### Understanding Indian Climates

India has diverse climates:
- **North India**: Cold winters, hot summers (Punjab, UP, Delhi)
- **South India**: Tropical climate (Kerala, Tamil Nadu, Karnataka)
- **West India**: Moderate climate (Maharashtra, Gujarat)
- **East India**: Humid climate (West Bengal, Odisha)

Adjust planting times based on your local climate.

### January - Winter Peak

**Best vegetables to plant:**
- Peas (Matar)
- Carrots (Gajar)
- Radish (Mooli)
- Spinach (Palak)
- Garlic (Lahsun)
- Onion (Pyaz)

**Tips:**
- Perfect time for root vegetables
- Morning sun is sufficient
- Protect from frost in northern states

### February - Transition Month

**Best vegetables to plant:**
- Tomatoes
- Chilies
- Brinjal
- Capsicum
- Cabbage
- Cauliflower

**Tips:**
- Start seeds indoors in cold regions
- Prepare beds for spring planting
- Good time to add compost to soil

### March - Summer Begins

**Best vegetables to plant:**
- Okra (Bhindi)
- Bottle Gourd (Lauki)
- Ridge Gourd (Tori)
- Bitter Gourd (Karela)
- Snake Gourd (Parwal)
- Cowpea (Lobia)

**Tips:**
- Water deeply but less frequently
- Mulch to retain moisture
- Provide afternoon shade in hot regions

### April - Hot Summer

**Best vegetables to plant:**
- Sponge Gourd (Ghia Tori)
- Ash Gourd (Petha)
- Pumpkin (Kaddu)
- Cucumber
- Melon varieties
- Sweet Potato

**Tips:**
- Water twice daily if needed
- Use drip irrigation to save water
- Harvest early morning for freshness

### May - Peak Summer

**Best vegetables to plant:**
- Continue with summer gourds
- Spinach (heat-tolerant varieties)
- Amaranth (Chaulai)
- Purslane (Kulfa)
- Drumstick (Moringa)

**Tips:**
- Focus on heat-tolerant varieties
- Use shade nets if temperatures exceed 40°C
- Collect rainwater for monsoon prep

### June - Monsoon Arrives

**Best vegetables to plant:**
- Leafy greens (after monsoon establishes)
- Cucumber
- Tomato (transplant)
- Brinjal (transplant)
- Beans
- Bhindi

**Tips:**
- Excellent time for transplanting
- Ensure good drainage
- Watch for fungal diseases in humid weather

### July - Heavy Monsoon

**Best vegetables to plant:**
- Spinach
- Coriander
- Methi (Fenugreek)
- Green peas
- Cabbage (early varieties)
- Broccoli

**Tips:**
- Sowing directly in ground works well
- Protect seedlings from heavy rain
- Good time to add organic mulch

### August - Monsoon Continues

**Best vegetables to plant:**
- Carrots
- Radish
- Turnip
- Lettuce
- Spring Onion
- Mint

**Tips:**
- Prepare for autumn planting
- Keep soil loose for root development
- Regular weeding is essential

### September - Monsoon Recedes

**Best vegetables to plant:**
- Tomatoes
- Cauliflower
- Cabbage
- Broccoli
- Knol Khol
- Celery

**Tips:**
- Start nursery for winter crops
- Reduce watering as humidity drops
- Clear space for new plantings

### October - Autumn

**Best vegetables to plant:**
- Peas
- Broad Beans
- Spinach
- Fenugreek
- Onion (from seedlings)
- Garlic

**Tips:**
- Main planting season for winter crops
- Cool nights help crop development
- Begin protecting from early frost

### November - Winter Approaches

**Best vegetables to plant:**
- Root vegetables
- Peas
- Leafy greens
- Garlic
- Onion sets
- Cover crops

**Tips:**
- Mulch to protect from cold
- Continue harvesting summer crops
- Plan for next year's garden

### December - Winter Peak

**Best vegetables to plant:**
- Protected growing only
- Green peas
- Early spinach
- Microgreens indoors

**Tips:**
- Focus on harvesting
- Store root vegetables properly
- Plan next year's seed purchases

### Pro Tips for Success

1. **Succession planting**: Plant every 2-3 weeks for continuous harvest
2. **Companion planting**: Grow compatible plants together
3. **Crop rotation**: Don't plant same family in same spot consecutively
4. **Seed saving**: Save seeds from your best plants

Happy gardening!
    `,
    author: 'Mohan Singh',
    authorRole: 'Master Gardener',
    date: 'March 12, 2026',
    category: 'Farming Tips',
    readTime: 9,
    imageUrl: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800',
    tags: ['seasonal', 'vegetables', 'planting guide', 'india']
  },
  {
    id: '5',
    slug: 'zero-budget-natural-farming',
    title: 'Zero Budget Natural Farming: A Practical Guide for Indian Farmers',
    excerpt: 'Learn about Zero Budget Natural Farming (ZBNF), the chemical-free farming method promoted by Subhash Palekar that is transforming Indian agriculture.',
    content: `
## What is Zero Budget Natural Farming?

Zero Budget Natural Farming (ZBNF) is a farming method developed by Padma Shri awardee Subhash Palekar. It aims to eliminate agricultural debt and stop the use of chemical fertilizers and pesticides.

### The Four Wheels of ZBNF

#### 1. Bijamrit (Seed Treatment)
Natural seed treatment using:
- Cow dung and urine
- Lime and soil
- Removes seed-borne pathogens

Application:
1. Mix 5 kg fresh cow dung with 5 liters cow urine
2. Add 50 grams lime to 10 liters water
3. Soak seeds for 15-20 minutes
4. Dry in shade before planting

#### 2. Ghanjeevamrit (Soil Amendment)
Enriches soil with beneficial microorganisms

Preparation:
- 100 kg fresh cow dung
- 10 kg jaggery/brown sugar
- 10 kg pulse flour
- 1 kg soil from healthy farm
- Mix and store in a pit for 7 days

Application:
- Apply 500 kg per acre before sowing
- Mix in top 7-10 cm of soil

#### 3. Jeevamrit (Microbial Inoculant)
Liquid culture of beneficial microorganisms

Making Jeevamrit:
1. 200 liters water (un-chlorinated)
2. 10 kg fresh cow dung (ideally from local cow)
3. 1 liter cow urine
4. 1 kg jaggery
5. 1 kg pulse flour

Method:
- Mix all ingredients in a drum
- Stir clockwise twice daily
- Cover with jute bag
- Ferment for 48 hours
- Use within 7 days

Application:
- Spray on soil (200 liters per acre)
- Use as drip irrigation (1-2 liters per plant)
- Apply weekly or bi-weekly

#### 4. Mulching (Mulchan)

Three types of Mulching:

**a) Straw Mulch**
- Use dried crop residues
- Cover soil after sowing
- Retains moisture, suppresses weeds

**b) Live Mulch**
- Grow cover crops between main crops
- Fixes nitrogen in soil
- Prevents soil erosion

**c) Soil Mulch**
- Shallow cultivation (2-3 inches)
- Preserves soil microbes
- Never disturb deeper soil layers

### Why ZBNF Works

#### Cost Reduction
- No chemical fertilizers needed
- No expensive pesticides
- Self-produced inputs
- **Savings: ₹10,000-15,000 per acre annually**

#### Soil Health Improvement
- Increases organic carbon
- Promotes earthworm activity
- Restores natural soil microbiome
- Improves water retention

#### Crop Resilience
- Plants become naturally pest-resistant
- Better drought tolerance
- Improved nutrient uptake
- Reduced crop failure risk

### ZBNF vs Organic Farming

| Aspect | ZBNF | Organic |
|--------|------|---------|
| Inputs | 100% free | May need to purchase |
| Certification | Not needed | Often required |
| Complexity | Simple | Complex |
| Cost | Zero | Low to medium |
| Adoption | Very easy | Moderate |

### Success Stories from India

#### Karnataka
Thousands of farmers in Karnataka have adopted ZBNF with remarkable results:
- Reduced costs by 60%
- Improved yields in 2-3 years
- Debt-free farming

#### Andhra Pradesh
Andhra Pradesh government is promoting ZBNF as state policy:
- Target: 6 million farmers
- Expected: 50% reduction in chemical use

#### Maharashtra
Successive droughts led many Maharashtra farmers to ZBNF:
- Better survival during water scarcity
- Sustainable income

### Common Mistakes to Avoid

1. **Impatient Expectations**: Results take 2-3 seasons
2. **Wrong Cow**: Use local/indigenous cow dung (not Jersey/HF)
3. **Inconsistent Application**: Regular application is key
4. **Ignoring Local Conditions**: Adapt practices to your climate

### Getting Started

#### Month 1
- Attend a ZBNF workshop or watch Subhash Palekar's videos
- Source local cow dung and urine
- Start preparing Jeevamrit
- Convert one small plot to ZBNF

#### Month 2-3
- Apply Ghanjeevamrit to converted plot
- Sow with Bijamrit treated seeds
- Start regular Jeevamrit sprays
- Maintain mulching

#### Month 4+
- Compare ZBNF plot with conventional plot
- Document observations
- Expand ZBNF area gradually
- Share experience with other farmers

### Resources

- **YouTube**: Subhash Palekar's official channel
- **Books**: "ZBNF in Telugu" and "Zero Budget Natural Farming"
- **WhatsApp Groups**: Many farmer groups share ZBNF tips
- **Government**: Check with your state's agriculture department

ZBNF is not just farming - it's a movement towards sustainable, chemical-free agriculture that benefits farmers, consumers, and the environment.
    `,
    author: 'Dr. Subhash Palekar',
    authorRole: 'ZBNF Developer',
    date: 'March 10, 2026',
    category: 'Farming Methods',
    readTime: 12,
    imageUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800',
    tags: ['ZBNF', 'natural farming', 'subhash palekar', 'chemical-free']
  },
  {
    id: '6',
    slug: 'soil-health-management',
    title: 'Importance of Soil Health: Building Fertile Ground for Organic Farming',
    excerpt: 'Understanding soil biology and implementing practices to improve soil health is fundamental for successful organic farming.',
    content: `
## Why Soil Health Matters

Healthy soil is the foundation of successful farming. In organic farming, we work with nature to build and maintain soil fertility rather than relying on chemical inputs.

### What is Soil Health?

Soil health means the soil's ability to:
- **Support plant growth** without additional inputs
- **Maintain biodiversity** of organisms
- **Filter and store water** efficiently
- **Resist erosion** and degradation
- **Cycle nutrients** naturally

### The Soil Food Web

A single teaspoon of healthy soil contains:
- **Millions of bacteria**
- **Thousands of fungi**
- **Hundreds of protozoa**
- **Dozens of nematodes**
- **Various arthropods**

These organisms form a complex food web that:
1. Decompose organic matter
2. Make nutrients available to plants
3. Create soil structure
4. Suppress plant diseases

### Signs of Healthy Soil

#### Physical Indicators
- Dark color (indicates organic matter)
- Crumbly, loose texture
- Good water infiltration
- Earthworms present
- Roots penetrate deeply

#### Biological Indicators
- Earthworms in soil
- Mushroom growth after rain
- Healthy, green plant growth
- No foul odor
- White fungal threads

#### Chemical Indicators
- pH between 6.0-7.0
- Organic matter > 3%
- Adequate nitrogen, phosphorus, potassium
- Good cation exchange capacity

### Building Soil Health

#### 1. Add Organic Matter

Sources of organic matter:
- **Compost**: Best all-around soil amendment
- **Vermicompost**: Rich in nutrients and microbes
- **Farmyard Manure**: Traditional input
- **Crop Residues**: Leave or incorporate
- **Green Manure**: Grow and plow under

Recommended rates:
- Compost: 2-3 tons per acre annually
- Vermicompost: 500-750 kg per acre
- FYM: 5-10 tons per acre

#### 2. Minimize Soil Disturbance

**Traditional Plowing Problems:**
- Destroys soil structure
- Kills beneficial organisms
- Increases erosion
- Releases carbon dioxide

**Conservation Approaches:**
- Minimum tillage
- No-till farming
- Raised bed gardening
- Permanent beds

#### 3. Cover Cropping

Cover crops are plants grown to:
- Protect soil from erosion
- Add organic matter
- Fix nitrogen (legumes)
- Break pest cycles
- Improve soil structure

**Popular Cover Crops:**
- Dhaincha (Sesbania)
- Sun hemp
- Cowpea
- Mustard
- Oats
- Rye

#### 4. Crop Rotation

Design crop rotations to:
- Balance nutrient removal/addition
- Break pest and disease cycles
- Improve soil structure
- Maximize year-round ground cover

**Example Rotation (1 year):**
1. Legume (beans/peas) - fixes nitrogen
2. Leafy vegetable - uses nitrogen
3. Root vegetable - breaks up soil
4. Fruiting vegetable - balanced needs

#### 5. Mulching

Benefits of Mulching:
- Retains soil moisture
- Suppresses weeds
- Moderates soil temperature
- Adds organic matter as it decomposes
- Prevents erosion

**Types of Mulch:**
- Organic: Straw, leaves, wood chips
- Living: Cover crops
- Synthetic: Plastic (avoid for organic)

### Testing Your Soil

#### When to Test
- Before starting a new garden
- Every 2-3 years for established farms
- When plants show deficiency symptoms

#### What to Test
- pH levels
- Organic matter percentage
- Major nutrients (N, P, K)
- Micronutrients
- Soil texture

#### DIY Soil Tests
1. **Jar Test**: Know your soil texture
2. **pH Strips**: Check acidity/alkalinity
3. **Earthworm Count**: Indicator of biological health

### Common Soil Problems and Solutions

#### Problem: Poor Drainage
**Solutions:**
- Add compost to improve structure
- Create raised beds
- Install drainage if severe
- Plant in berms/ridges

#### Problem: Low Organic Matter
**Solutions:**
- Apply 2-3 inches compost annually
- Grow cover crops
- Reduce tillage
- Mulch heavily

#### Problem: Acidic Soil (pH < 6)
**Solutions:**
- Add agricultural lime
- Apply wood ash
- Use dolomite for magnesium
- Grow acid-tolerant crops temporarily

#### Problem: Alkaline Soil (pH > 7.5)
**Solutions:**
- Add organic matter (acidifies over time)
- Apply sulfur (in severe cases)
- Use acidifying fertilizers
- Grow alkaline-tolerant crops

### Seasonal Soil Care Calendar

#### Spring
- Test soil if not done recently
- Add compost if needed
- Plant cover crops
- Avoid working wet soil

#### Summer
- Mulch to conserve moisture
- Water deeply and infrequently
- Plant quick cover crops
- Monitor for compaction

#### Autumn
- Apply lime if needed (takes months to work)
- Plant winter cover crops
- Add bulk organic matter
- Sheet mulch new beds

#### Winter
- Plan crop rotation
- Review soil test results
- Order amendments
- Plan improvements

### The Long-Term View

Building soil health is a gradual process:
- **Year 1**: See improvements in structure
- **Year 2**: Notice better water retention
- **Year 3**: Observe increased earthworms
- **Year 5**: Experience significant yield improvements
- **Year 10**: Soil is fundamentally transformed

Remember: We are farming the soil, not just growing crops!
    `,
    author: 'Dr. Vandana Shiva',
    authorRole: 'Soil Scientist',
    date: 'March 8, 2026',
    category: 'Soil Science',
    readTime: 11,
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',
    tags: ['soil health', 'organic matter', 'compost', 'earthworms']
  },
  {
    id: '7',
    slug: 'organic-pest-control',
    title: 'Organic Pest Control: Natural Solutions for Common Crop Problems',
    excerpt: 'Say goodbye to chemical pesticides. These proven organic methods will protect your crops while keeping your farm truly organic.',
    content: `
## Protecting Your Crops Naturally

Organic farming doesn't mean accepting crop losses to pests. There are many effective natural solutions that work with nature, not against it.

### Understanding Pest Management

#### The pest triangle:
- **Host**: Susceptible plants
- **Pest**: Harmful insects/ pathogens
- **Environment**: Conditions favorable to pests

Organic pest control works by:
1. Making the host less susceptible
2. Adding natural pest predators
3. Changing the environment

### Prevention is Better Than Cure

#### Cultural Practices

1. **Crop Rotation**
   - Prevents pest buildup
   - Breaks disease cycles
   - Example: Don't plant tomatoes where potatoes grew last year

2. **Sanitation**
   - Remove infected plant parts immediately
   - Clean tools between plants
   - Remove crop residues after harvest

3. **Healthy Soil**
   - Strong plants resist pests better
   - Balanced nutrition (avoid excess nitrogen)
   - Proper watering reduces stress

4. **Timing**
   - Plant at optimal times
   - Avoid peak pest seasons when possible
   - Early planting/ late planting strategies

### Natural Pest Control Methods

#### 1. Neem-Based Solutions

**Neem Oil Spray**
- 5 ml neem oil
- 2 ml liquid soap
- 1 liter water
- Mix well and spray
- Effective against: Aphids, mealybugs, spider mites

**Neem Cake**
- Apply to soil
- Natural pest repellent
- Also adds nitrogen

**Neem Leaf**
- Place leaves around plants
- Deters soil pests
- Traditional method

#### 2. Garlic and Chili Spray

**Recipe:**
- 100 grams garlic cloves
- 100 grams green chilies
- Blend with water
- Strain and dilute 1:10
- Add few drops of liquid soap

**Effective Against:**
- Most chewing insects
- Fungal diseases
- Spider mites

#### 3. Cow Urine Solutions

Cow urine is a powerful natural disinfectant:
- Collect fresh cow urine
- Ferment for 7-10 days
- Dilute 1:10 with water
- Spray on affected plants

**Benefits:**
- Kills soft-bodied insects
- Fungicidal properties
- Foliar nutrition

#### 4. Biological Control

Introduce natural predators:

**Ladybirds (Ladybugs)**
- Eat aphids, mealybugs, mites
- Release 1-2 per plant
- Available from organic suppliers

**Praying Mantis**
- General predator
- Eat most insects
- Leave them undisturbed

**Parasitic Wasps**
- Control caterpillars
- Natural population in gardens
- Avoid broad-spectrum sprays

**Beneficial Nematodes**
- Control soil pests
- Apply to soil
- Naturally occurring in healthy soil

#### 5. Traps and Barriers

**Yellow Sticky Traps**
- Attract flying insects
- Hang 1-2 per plant
- Monitor pest populations

**Pheromone Traps**
- Attract specific pests
- Monitor moth populations
- Used for timing sprays

**Physical Barriers**
- Row covers
- Netting
- Copper tape (slugs)
- Diatomaceous earth (barrier)

### Common Pests and Solutions

#### Aphids
**Identification:** Small, soft-bodied insects in clusters

**Organic Solutions:**
1. Strong water spray to dislodge
2. Neem oil spray
3. Insecticidal soap
4. Release ladybugs
5. Plant companion herbs (dill, fennel)

#### Whiteflies
**Identification:** Tiny white flying insects under leaves

**Organic Solutions:**
1. Yellow sticky traps
2. Neem oil spray
3. Reflective mulch
4. Garlic-chili spray
5. Predatory bugs

#### Caterpillars
**Identification:** Chewing damage, visible worms

**Organic Solutions:**
1. Hand-pick (if few)
2. Bacillus thuringiensis (Bt)
3. Neem oil (early stages)
4. Spinosad (if severe)
5. Bird attracting plants

#### Mealybugs
**Identification:** White, cottony masses on stems

**Organic Solutions:**
1. Rub with alcohol-dipped cotton
2. Neem oil spray
3. Beneficial insects
4. Prune heavily infested parts
5. Diatomaceous earth

#### Fruit Fly
**Identification:** Maggots in fruits

**Organic Solutions:**
1. Fruit fly traps (pheromone)
2. Cover fruits with bags
3. Destroy infected fruits
4. Methyl eugenol traps
5. Early morning harvest

#### Spider Mites
**Identification:** Fine webbing, yellowing leaves

**Organic Solutions:**
1. Increase humidity
2. Strong water spray
3. Neem oil spray
4. Predatory mites
5. Sulfur dust (organic approved)

### Homemade Pesticide Recipes

#### Multi-Purpose Insecticide

**Ingredients:**
- 1 liter water
- 100 ml neem oil
- 50 ml turmeric powder
- 50 ml chili powder
- 10 ml liquid soap

**Method:**
1. Mix all ingredients
2. Let stand overnight
3. Strain and spray
4. Apply early morning or evening

#### Fungal Control Spray

**Ingredients:**
- 1 liter water
- 2 tablespoons baking soda
- 1 tablespoon vegetable oil
- Few drops of dish soap

**Application:**
- Spray on affected plants
- Repeat weekly
- Good for powdery mildew

### When to Spray

- Early morning (5-8 AM) or late evening (5-7 PM)
- Never in hot sun
- Not before rain
- When bees are not active
- Target the undersides of leaves

### Integrated Pest Management (IPM)

IPM combines multiple methods:

1. **Monitor**: Regular field scouting
2. **Identify**: Know your pest
3. **Thresholds**: Accept some damage
4. **Control**: Start with least toxic
5. **Evaluate**: Check effectiveness

### Record Keeping

Track pest occurrences:
- Date observed
- Crop affected
- Damage level
- Treatment applied
- Results

This helps you learn what works on your farm.

### Signs Your Pest Control is Working

- Reduced pest populations
- More beneficial insects
- Plant recovery
- Continued organic certification
- Healthy soil ecosystem

Organic pest control requires patience and observation. Nature has solutions for every pest - our job is to create conditions for those solutions to work!
    `,
    author: 'Anil Verma',
    authorRole: 'IPM Specialist',
    date: 'March 5, 2026',
    category: 'Pest Management',
    readTime: 10,
    imageUrl: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800',
    tags: ['pest control', 'neem', 'organic pesticides', 'natural solutions']
  }
];

export const BLOG_CATEGORIES = [
  { id: 'all', name: 'All Articles' },
  { id: 'farming-tips', name: 'Farming Tips' },
  { id: 'kitchen-garden', name: 'Kitchen Garden' },
  { id: 'dairy-products', name: 'Dairy Products' },
  { id: 'farming-methods', name: 'Farming Methods' },
  { id: 'soil-science', name: 'Soil Science' },
  { id: 'pest-management', name: 'Pest Management' }
];
