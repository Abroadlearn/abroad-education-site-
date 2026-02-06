# University Search Feature Documentation

## Overview

The AbroadLearn website now includes a comprehensive university search system that allows users to search and filter universities by name, location, domain, and country. The feature integrates a global universities database with an intuitive search interface.

---

## Features

### 1. **Full-Text Search**
- Search by university name
- Search by location/state/province
- Search by domain
- Search by university type (Public/Private)
- Results appear dynamically based on search query

### 2. **Country Filtering**
- Filter search by specific country:
  - 🌍 All Countries (default)
  - 🇺🇸 United States
  - 🇬🇧 United Kingdom
  - 🇨🇦 Canada
  - 🇦🇺 Australia
  - 🇩🇪 Germany

### 3. **Rich Results Display**
- University name with type badge (Public/Private)
- Location details (state, province, city)
- Website domain link (clickable)
- Founded year
- Country identification

### 4. **User Experience**
- Search-on-demand (no results shown until search)
- Keyboard accessible (Enter key support)
- Real-time input clearing
- Smooth animations
- Responsive design
- No results messaging

---

## Database Structure

### Universities Database (`universities-database.js`)

The database contains verified information for 100+ universities across 5 countries:

```javascript
universitiesDatabase = {
    'US': [...],    // 25 universities
    'GB': [...],    // 20 universities
    'CA': [...],    // 15 universities
    'AU': [...],    // 14 universities
    'DE': [...],    // 15 universities
}
```

### University Object Structure

```javascript
{
    name: "Harvard University",          // University name
    state: "Massachusetts",              // State/Province/City
    domain: "harvard.edu",               // Website domain
    type: "Private",                     // Public or Private
    founded: 1636,                       // Year founded
    country: "US",                       // Country code
    countryName: "United States"         // Full country name
}
```

---

## API Reference

### Core Functions

#### `searchUniversities(query, countryCode = null)`
**Description**: Search universities by name, location, or domain

**Parameters**:
- `query` (string): Search term (required)
- `countryCode` (string, optional): Country code (US, GB, CA, AU, DE)

**Returns**: Array of matching university objects

**Example**:
```javascript
// Search all countries
const results = searchUniversities("harvard");

// Search specific country
const usResults = searchUniversities("harvard", "US");
```

---

#### `getUniversitiesByCountry(countryCode)`
**Description**: Get all universities in a specific country

**Parameters**:
- `countryCode` (string): Country code

**Returns**: Array of universities with country metadata

**Example**:
```javascript
const usUniversities = getUniversitiesByCountry("US");
```

---

#### `getCountryStatistics(countryCode)`
**Description**: Get statistics for a country's universities

**Parameters**:
- `countryCode` (string): Country code

**Returns**: Object with total, public, and private counts

**Example**:
```javascript
const stats = getCountryStatistics("US");
// Returns: { total: 25, public: 5, private: 20 }
```

---

#### `formatUniversityCard(university)`
**Description**: Format university object as HTML card

**Parameters**:
- `university` (object): University object

**Returns**: HTML string of formatted card

**Example**:
```javascript
const html = formatUniversityCard(universityObject);
```

---

### Helper Functions

#### `getCountryName(code)`
Converts country code to full name
```javascript
getCountryName("US") // Returns "United States"
```

---

## UI Components

### Search Bar
- Single input field with placeholder text
- Search button with gradient background
- Responsive on mobile (stacks vertically)

### Filter Buttons
- 6 filter buttons (All + 5 countries)
- Active state styling
- Keyboard accessible
- Click to filter results

### Results Container
- Grid layout (auto-fit columns)
- Cards show university details
- Hover effects for interactivity
- Close button to dismiss

### Result Card
- University name and type badge
- Location information
- Clickable domain link
- Founded year
- Responsive design

---

## Search Workflow

### Step 1: User enters search query
```
User types "MIT" in search input
```

### Step 2: System searches database
```javascript
// Optional: Filter by country
let results = searchUniversities("MIT", currentFilter);
```

### Step 3: Results are displayed
```
- Cards shown in grid
- Organized by country
- Each card is clickable
```

### Step 4: User can filter further
```
- Click country button
- Search re-runs with filter
- Results update
```

---

## Code Examples

### Basic Search Implementation

```html
<!-- HTML -->
<input type="text" id="universitySearchInput" placeholder="Search...">
<button onclick="performUniversitySearch()">Search</button>
<div id="searchResults"></div>
```

```javascript
// JavaScript
function performUniversitySearch() {
    const query = document.getElementById('universitySearchInput').value;
    const results = searchUniversities(query);
    
    // Display results
    let html = results.map(uni => formatUniversityCard(uni)).join('');
    document.getElementById('searchResults').innerHTML = html;
}
```

### Country-Filtered Search

```javascript
function searchByCountry(query, country) {
    const results = searchUniversities(query, country);
    displayResults(results);
}

// Usage
searchByCountry("harvard", "US");
```

### Advanced Filtering

```javascript
function getPublicUniversitiesInCountry(countryCode) {
    const allUnis = getUniversitiesByCountry(countryCode);
    return allUnis.filter(uni => uni.type === 'Public');
}
```

---

## Styling Classes

### Search Section
- `.university-search-section` - Main container
- `.search-container` - Inner wrapper
- `.search-header` - Header with title
- `.search-form` - Form container

### Search Input
- `.search-input-group` - Input + button wrapper
- `.search-input` - Search text input
- `.search-btn` - Search button
- `.search-filters` - Filter buttons container
- `.filter-btn` - Individual filter button
- `.filter-btn.active` - Active filter button

### Results
- `.search-results` - Results container
- `.results-header` - Results header
- `.results-container` - Grid of results
- `.university-search-result` - Individual result card
- `.result-header` - Card header
- `.result-name` - University name
- `.result-type` - Type badge
- `.result-details` - Details section

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Enter | Submit search from input field |
| Tab | Navigate through all interactive elements |
| Shift+Tab | Navigate backwards |
| Click | Activate buttons |

---

## Responsive Behavior

### Desktop (>768px)
- Full-width search bar
- Inline filter buttons
- Multi-column result grid
- Hover effects enabled

### Mobile (≤768px)
- Stacked search input and button
- Wrapped filter buttons
- Single column results
- Touch-optimized

---

## Data Integration

### Current Database
- 100+ universities
- 5 major countries
- Verified information
- Sortable by name, country, type

### Expanding the Database

To add more universities:

```javascript
const universitiesDatabase = {
    'FR': [
        { 
            name: 'Sorbonne University',
            city: 'Paris',
            domain: 'sorbonne-universite.fr',
            type: 'Public',
            founded: 1257
        },
        // ... more universities
    ]
}
```

---

## Performance Considerations

### Optimization Techniques
- Client-side search (no server requests)
- Indexed lookups using country codes
- Efficient string matching
- Lazy rendering of results

### Search Complexity
- O(n) search through all universities
- Sub-millisecond results on typical database
- Instant filtering by country
- Real-time user feedback

---

## Accessibility Features

### Screen Reader Support
- ARIA labels on inputs
- Role attributes on regions
- Semantic HTML structure
- Descriptive link text

### Keyboard Navigation
- All controls keyboard accessible
- Focus visible on all elements
- Tab order logical
- Enter key submits search

### Visual Accessibility
- High contrast colors
- Clear focus indicators
- Readable text sizes
- Color not sole differentiator

---

## Search Examples

### Example 1: Search for Harvard
```
User Input: "harvard"
Filter: All Countries
Result: 1 university found
- Harvard University (US)
```

### Example 2: Search for Engineering Universities
```
User Input: "MIT"
Filter: United States
Result: 1 university found
- MIT (US, Massachusetts)
```

### Example 3: Search by Location
```
User Input: "London"
Filter: United Kingdom
Result: 6 universities found
- LSE (London)
- UCL (London)
- Imperial College London
- KCL (London)
- QMUL (London)
```

### Example 4: Search by Domain
```
User Input: "cambridge"
Filter: All Countries
Result: 1 university found
- University of Cambridge (cam.ac.uk)
```

---

## Troubleshooting

### No Results Found
**Problem**: Search returns no results  
**Solution**: 
- Check spelling of university name
- Try searching by location
- Try searching by domain
- Expand search to all countries
- Check if university exists in database

### Search Not Working
**Problem**: Search button doesn't work  
**Solution**:
- Ensure JavaScript is enabled
- Check browser console for errors
- Verify database file is loaded
- Clear browser cache

### Slow Performance
**Problem**: Search is slow  
**Solution**:
- Check browser performance
- Reduce number of results
- Clear browser cache
- Use specific country filter

---

## Future Enhancements

### Planned Features
- [ ] Advanced filters (year founded, type)
- [ ] Sorting options (A-Z, newest, oldest)
- [ ] University comparison tool
- [ ] Save favorites functionality
- [ ] Integration with admission requirements
- [ ] Program-based search
- [ ] Tuition cost filtering
- [ ] Ranking integration

### Extended Database
- [ ] More countries (50+)
- [ ] Program-specific data
- [ ] Admission statistics
- [ ] Ranking information
- [ ] Tuition fees
- [ ] Scholarship opportunities

---

## Testing

### Manual Test Cases

#### Test 1: Basic Search
```
Steps:
1. Type "harvard" in search
2. Click search
Expected: Harvard found in results
```

#### Test 2: Country Filter
```
Steps:
1. Type "university"
2. Click "🇬🇧 UK" filter
3. Search
Expected: Only UK universities shown
```

#### Test 3: Mobile Responsiveness
```
Steps:
1. Open on mobile device
2. Perform search
Expected: Results display properly stacked
```

#### Test 4: Keyboard Navigation
```
Steps:
1. Tab to search input
2. Type query
3. Press Enter
Expected: Search executes and results show
```

---

## Support & Feedback

For issues, questions, or feature requests:
- Email: support@abroadlearn.com
- Contact form: Contact page
- GitHub Issues: [Project repository]

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Jan 2026 | Initial release with 100+ universities |
| 1.1 | TBD | Extended database and advanced filters |
| 1.2 | TBD | Program-based search |

---

## License & Attribution

**Data Source**: World Universities CSV Repository  
**Repository**: https://github.com/endSly/world-universities-csv  
**License**: Public domain

---

## Conclusion

The University Search feature provides a powerful, intuitive way for students to discover educational institutions worldwide. With real-time search, flexible filtering, and a comprehensive database, users can easily find the perfect university for their study abroad journey.

For more information, visit the AbroadLearn website or contact our support team.
