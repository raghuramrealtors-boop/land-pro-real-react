# Complete Image Path Inventory

## Summary
- **Total unique static image paths:** 29
- **Dynamic pattern variations:** Team (4), Property (6-13 depending on context)
- **Categories:** 9

---

## 1. LOGO (1 file)
Static images used in navigation and branding:
- `/assets/img/logo/nav-log.png`

**Used in:**
- Layout.jsx (main navigation logo)

---

## 2. BLOG (6 files)
Static blog post feature images:
- `/assets/img/blog/blog1.jpg`
- `/assets/img/blog/blog2.jpg`
- `/assets/img/blog/blog3.jpg`
- `/assets/img/blog/blog4.jpg`
- `/assets/img/blog/blog5.jpg`
- `/assets/img/blog/blog6.jpg`

**Used in:**
- Blog.jsx (blog listing cards)
- BlogDetails.jsx (blog detail page header)

---

## 3. AGENT (1 file)
Static agent/user profile image (used as placeholder):
- `/assets/img/agent/agent1.jpg`

**Used in:**
- BlogDetails.jsx (author profile, related posts)
- Blog.jsx (related posts section)
- Chat.jsx (message avatars)
- Profile.jsx (agent profile header)
- Reviews.jsx (reviewer avatars)
- ListingDetails.jsx (agent contact card)

---

## 4. ABOUT (1 file)
Static image for about page section:
- `/assets/img/about/about.jpg`

**Used in:**
- About.jsx (main about section image)

---

## 5. TEAM (Dynamic Pattern)
**Pattern:** `/assets/img/team/team${member}.jpg`  
**Variations needed:** 4 images (team1.jpg through team4.jpg)

Files needed:
- `/assets/img/team/team1.jpg`
- `/assets/img/team/team2.jpg`
- `/assets/img/team/team3.jpg`
- `/assets/img/team/team4.jpg`

**Loop Range:** `[1, 2, 3, 4]`

**Used in:**
- About.jsx (team member profiles)
- Index4.jsx (testimonials/team member avatars)

---

## 6. PROPERTY (Dynamic Pattern - Multiple Contexts)

### Main Property Listing Pattern
**Pattern:** `/assets/img/property/property${item}.jpg`

**Variations by Component:**
- **Index2.jsx:** 6 variations [1-6] - Featured properties section
- **ListingList.jsx:** 6 variations [1-6] - Both list and grid view modes
- **ListingRightSidebar.jsx:** 6 variations [1-6] - Featured sidebar widget
- **MyProperties.jsx:** 5 variations [1-5] - Admin property management table
- **ListingRightSidebar.jsx (featured widget):** 2 variations [1-2] - Featured properties sidebar

**Maximum variations needed:** 6 images (property1.jpg through property6.jpg)

Files needed:
- `/assets/img/property/property1.jpg` (also static reference in Home.jsx, ListingList.jsx)
- `/assets/img/property/property2.jpg` (also static reference in ListingDetails.jsx)
- `/assets/img/property/property3.jpg` (also static reference in ListingDetails.jsx)
- `/assets/img/property/property4.jpg`
- `/assets/img/property/property5.jpg`
- `/assets/img/property/property6.jpg`

**Loop Ranges:**
- `[1, 2, 3, 4, 5, 6]` - Most components
- `[1, 2, 3, 4, 5]` - MyProperties.jsx
- `[1, 2]` - ListingRightSidebar featured widget

**Used in:**
- Index2.jsx (featured properties)
- ListingList.jsx (main listing page - list and grid views)
- ListingDetails.jsx (static references for carousel)
- Listing.jsx (search results grid)
- MyFavorites.jsx (admin favorites widget)
- MyProperties.jsx (admin property management)
- ListingRightSidebar.jsx (sidebar featured properties & widget)
- Home.jsx (static reference)

---

## 7. HERO (4 files)
Static hero/banner images for different page variations:
- `/assets/img/hero/hero2.jpg`
- `/assets/img/hero/hero3.jpg`
- `/assets/img/hero/hero4.jpg`
- `/assets/img/hero/hero5.jpg`

**Used in:**
- Index2.jsx (hero banner)
- Index3.jsx (hero banner)
- Index4.jsx (hero banner)
- Index5.jsx (hero banner)

**Note:** No hero1.jpg found in current codebase

---

## 8. SERVICES (4 files)
Static service-related images:
- `/assets/img/services/service1.jpg`
- `/assets/img/services/service-detail.jpg`
- `/assets/img/services/gallery1.jpg`
- `/assets/img/services/gallery2.jpg`

**Used in:**
- ServicesDetails.jsx (service hero, detail image, gallery images)

---

## 9. PROJECT (6 files)
Static project showcase images:
- `/assets/img/project/project1.jpg`
- `/assets/img/project/project2.jpg`
- `/assets/img/project/project3.jpg`
- `/assets/img/project/project4.jpg`
- `/assets/img/project/project5.jpg`
- `/assets/img/project/project6.jpg`

**Used in:**
- Project.jsx (project listing cards)
- ProjectDetails.jsx (project detail page header)

---

## Component Usage Map

| Component | Categories Used |
|-----------|-----------------|
| Layout.jsx | Logo |
| About.jsx | About, Team (dynamic) |
| Blog.jsx | Blog, Agent |
| BlogDetails.jsx | Blog, Agent |
| Chat.jsx | Agent |
| Project.jsx | Project |
| ProjectDetails.jsx | Project |
| ServicesDetails.jsx | Services |
| Home.jsx | Property (static) |
| Index2.jsx | Hero, Property (dynamic - 6 items) |
| Index3.jsx | Hero |
| Index4.jsx | Hero, Team (dynamic - 4 items) |
| Index5.jsx | Hero |
| Listing.jsx | Property (dynamic) |
| ListingDetails.jsx | Property (static - 3 items), Agent |
| ListingList.jsx | Property (dynamic - 6 items), Agent |
| ListingRightSidebar.jsx | Property (dynamic - 6 & 2 items) |
| MyFavorites.jsx | Property (dynamic) |
| MyProperties.jsx | Property (dynamic - 5 items) |
| Profile.jsx | Agent |
| Reviews.jsx | Agent |

---

## Critical Implementation Notes

1. **Team Images:** Exactly 4 images required (team1-4.jpg)
2. **Property Images:** Minimum 6 required for full display (property1-6.jpg)
3. **Blog Images:** All 6 must be present (blog1-6.jpg)
4. **Project Images:** All 6 must be present (project1-6.jpg)
5. **Hero Images:** 4 images total (hero2-5; no hero1)
6. **Agent Image:** Currently using agent1.jpg only (placeholder for user avatars)

All dynamic patterns use JavaScript template literals: `${variable}.jpg`
