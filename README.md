# Infrastructure Clicker (InfraClicker)

An incremental clicker game where players accumulate currency by clicking and purchasing automated upgrades. As players earn currency, they unlock more powerful "generators" and other upgrades that increase cashflow over time. However, the game becomes more complex for the player to manage over time. The app manages the shop inventory, player currency states, and various generators / upgrades that are active.

### Item Management
* Type of items managed: Purchaseable Generators/Upgrades
* Expected Item Fields: `id`, `name`, `category`, `description`, `baseCost`, `baseOutput`, `costMultiplier`

### Project Deployment

- GitHub Repository: https://github.com/Burlingamer/citc2375-semester-project/
- Live Site: https://citc2375-iburlingame-project.onrender.com/
- Project Topic: A progression-based clicker game with resource management.

### Planned Data Model
* Expected fields for every Infrastructure item:
- `id`: Unique identifier for each item
- `name`: Internal name for item
- `category`: Infrastructure item category, ex. generator or consumable
- `description`: Brief description of the item
- `level`: The item's level in the game, determining its other stats
- `baseCost`: The starting cost of the item for the player to acquire it
- `unitYield`: The yield of the item at any given time
- `cycleTime`: The interval at which the item applies its unitYield
- `costMultiplier`: The cost multiplier for each subsequent upgrade of the item
- `all-time yield`: The total unit yield of the item during the lifetime of the game
* Some fields may change or others could be added.

## Project Progress
### Week 3
- Created a simple, universal stylesheet for the entire website.
- Overall increased visual appeal of the website
- Made Infrastructure items have dynamic sizing and inline behavior
- Tweaked project description

### Week 4
- Created universal color references in CSS stylesheet
- Polished flexbox implementation across .index page
- Small polishing details to CSS to ensure proper scaling

### Week 5
- Created `add.html` with an Add Item form matching planned data model fields
- Added user friendly labels and built-in validation attributes to form inputs
- Added "Add Item" link to site nav bar on all pages
- Added an Infrastructure specifications table to `about.html` using HTML table

### Week 6
- Created `app.js` with basic project level constants, a sample calculation, and sample if/else
- Linked `app.js` to `index.html`

## Week 7
- Mild polish
- Exam 1 Walkthrough Video

## Week 8
- Fall break

## Week 9
- Created `data.js`
- Added an array containing 6 generator objects
- Added helper functions to retrieve items by ID and type.
- Added array summary function
- Implemented JSON stringify experiment to test round-trip value retention
- Logged results to console
- Linked `data.js` in `index.html`

## Week 10
- Added additional placeholder collection items to `index.html`
- Modified `styles.css` to use CSS Grid instead of Flexbox
- Added universal sizing variables in `styles.css`
I chose grid instead of flexbox for my `.game-interface` container because the clicker game item cards are going to benefit from a real two dimensional layout that automatically and cleanly align. I used `grid-template-columns repeat auto-fit, minmax(280px, 1fr)` to allow the cards to responsively wrap on different screens without the possibility of flex-item having issues due to specific quirks.

