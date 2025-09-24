# Portfolio Website API Contracts

## Current Frontend Implementation Status
✅ **Frontend Complete with Mock Data**
- All sections implemented: Hero, About, Experience, Skills, Education, Contact, Footer
- Responsive design working on desktop and mobile
- Navigation and interactions functional
- Contact form UI implemented (currently mock submission)

## Mock Data Location
- **File**: `/app/frontend/src/data/mockData.js`
- **Contains**: Profile info, experience, skills, education, certificates, languages

## Backend Integration Requirements

### 1. Contact Form Submission
**Current State**: Mock implementation in Contact.jsx - form shows success toast but doesn't save data

**API Contract**:
```
POST /api/contact
Body: {
  name: string,
  email: string, 
  subject: string,
  message: string
}
Response: {
  success: boolean,
  message: string,
  id?: string
}
```

**Frontend Integration**:
- Replace mock submission in `handleSubmit` function
- Add proper error handling
- Keep existing toast notifications

### 2. Portfolio Data Management (Optional Enhancement)
**Current State**: Static data in mockData.js

**Potential API Contracts** (if dynamic content needed):
```
GET /api/profile - Get profile information
GET /api/experience - Get work experience
GET /api/skills - Get technical skills
GET /api/education - Get education & certifications
```

## Implementation Priority
1. **Priority 1**: Contact form backend (essential for client communication)
2. **Priority 2**: Portfolio data APIs (if client wants to manage content dynamically)

## Database Schema Needed

### Contact Messages
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, validated),
  subject: String (required),
  message: String (required),
  createdAt: Date (auto),
  status: String (enum: 'new', 'read', 'replied')
}
```

### Portfolio Data (if implementing dynamic content)
```javascript
{
  _id: ObjectId,
  section: String (enum: 'profile', 'experience', 'skills', 'education'),
  data: Mixed (flexible schema for different section types),
  updatedAt: Date (auto)
}
```

## Frontend Files to Modify
- **Contact.jsx**: Replace mock submission with real API call
- **mockData.js**: Remove or replace with API calls if implementing dynamic content
- **Other components**: Update to use API data if implementing dynamic content

## Testing Requirements
- Contact form submission and validation
- Email notifications (if implemented)
- Error handling for API failures
- Form reset after successful submission