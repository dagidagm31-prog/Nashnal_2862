# Design Guidelines: Dire-Coop Expert Chatbot

## Design Approach

**Selected Approach:** Design System - Material Design inspired
**Justification:** This is a utility-focused, information-dense application serving cooperative members seeking accurate financial and organizational information. The design prioritizes clarity, professionalism, and multilingual text readability over visual flair.

**Core Principles:**
- Professional credibility for financial cooperative context
- Excellent multilingual typography support (Amharic, Afaan Oromo, English)
- Clear information hierarchy in chat format
- Mobile-first responsive design (primary user access point)

---

## Typography System

**Font Families:**
- Primary: 'Noto Sans' (Google Fonts) - Excellent Ethiopian script support
- Code/Technical: 'Roboto Mono' (for article references, numbers)

**Hierarchy:**
- H1 (Brand/Header): text-2xl md:text-3xl, font-semibold
- H2 (Section Titles): text-xl md:text-2xl, font-medium
- Body (Chat Messages): text-base md:text-lg, font-normal
- Small (Timestamps, Meta): text-sm, font-normal
- Caption (Article Numbers): text-xs, font-medium

**Line Height:** leading-relaxed for all body text to accommodate Ethiopian scripts

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 3, 4, 6, and 8
- Micro spacing: p-2, gap-2 (8px)
- Component spacing: p-4, gap-4 (16px)
- Section spacing: p-6, gap-6 (24px)
- Major spacing: p-8, gap-8 (32px)

**Container Strategy:**
- Chat container: max-w-4xl mx-auto
- Message bubbles: max-w-2xl
- Mobile: px-4 py-3
- Desktop: px-6 py-4

**Responsive Breakpoints:**
- Mobile-first base styles
- md: 768px (tablet)
- lg: 1024px (desktop)

---

## Core Layout Structure

### Header (Fixed Top)
- Height: h-16 md:h-20
- Logo (provided image): h-10 md:h-12, positioned left with p-3 md:p-4
- Organization name: text-sm md:text-base, truncate on mobile
- Language selector: Dropdown on right (Flag icons + language codes)
- Container: flex justify-between items-center, border-b-2

### Chat Area (Main)
- Full height minus header/input: min-h-screen - header - input
- Padding: p-4 md:p-6
- Messages container: flex flex-col gap-4
- Auto-scroll to bottom on new messages
- Empty state: centered illustration with welcome text in all three languages

### Message Input Area (Fixed Bottom)
- Height: auto, min-h-16
- Form: flex items-end gap-3 p-4
- Textarea: flex-1, min-h-12 max-h-32, resize-none, rounded-xl
- Send button: h-12 w-12 md:h-14 md:w-14, rounded-full
- Border-top: border-t-2

---

## Component Library

### Message Bubbles

**User Messages (Right-aligned):**
- Background: subtle fill
- Padding: px-4 py-3
- Border-radius: rounded-2xl rounded-tr-sm (speech bubble effect)
- Max-width: max-w-2xl
- Margin: ml-auto mr-0 (right align)
- Typography: text-base leading-relaxed

**Bot Messages (Left-aligned):**
- Background: distinct fill
- Padding: px-4 py-3
- Border-radius: rounded-2xl rounded-tl-sm
- Max-width: max-w-2xl
- Margin: mr-auto ml-0 (left align)
- Include bot avatar (logo) to left: h-8 w-8 rounded-full
- Typography: text-base leading-relaxed

**Special Elements in Bot Messages:**
- Article citations: inline-block px-2 py-1 rounded-md font-medium text-sm
- Bulleted lists: ml-4 space-y-2 list-disc
- Numbered lists: ml-4 space-y-2 list-decimal
- Tables: w-full border-collapse, responsive overflow-x-auto wrapper

### Language Selector
- Dropdown trigger: px-3 py-2 rounded-lg, flex items-center gap-2
- Flag icon: h-5 w-5
- Language code: text-sm font-medium (AM / OR / EN)
- Dropdown menu: absolute top-full right-0 mt-2, rounded-lg shadow-lg
- Menu items: px-4 py-3, flex items-center gap-3, hover state

### Loading States
- Typing indicator (three dots): flex gap-1.5 items-center px-4 py-3
- Dots: h-2 w-2 rounded-full, animated pulse with stagger
- Skeleton for initial load: h-4 w-3/4 rounded animate-pulse

### Welcome Screen (Empty State)
- Centered vertically: flex items-center justify-center min-h-full
- Logo: h-20 md:h-24 mb-6
- Title: text-xl md:text-2xl font-semibold mb-2
- Subtitle: text-base max-w-md text-center mb-8
- Suggested questions: grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl
- Question cards: p-4 rounded-xl border-2 hover-state cursor-pointer

### Error States
- Alert banner: px-4 py-3 rounded-lg flex items-start gap-3
- Icon: h-5 w-5 flex-shrink-0
- Text: text-sm leading-relaxed

---

## Interaction Patterns

### Suggested Questions (Quick Actions)
- Display below welcome message or empty chat
- Grid: grid-cols-1 md:grid-cols-2 gap-3
- Cards: p-4 rounded-xl border-2, transition transform hover:scale-102
- Text: text-sm md:text-base font-medium

### Message Timestamps
- Position: below message bubble, text-xs
- Format: "2:45 PM" or relative "Just now"
- Alignment: matches message alignment (right for user, left for bot)
- Margin: mt-1

### Scroll Behavior
- Auto-scroll to bottom on new message
- "Scroll to bottom" button appears when scrolled up: fixed bottom-24 right-6, rounded-full h-10 w-10 shadow-lg
- Smooth scroll animation: scroll-smooth

---

## Mobile Optimizations

**Touch Targets:** Minimum 44px height for all interactive elements

**Input Area:**
- Textarea expands on focus: transition-all duration-200
- Send button always visible: flex-shrink-0
- Keyboard pushes input up naturally

**Messages:**
- Full-width consideration: max-w-[85%] for bubbles
- Adequate thumb zones: pb-safe-area-inset

**Language Selector:**
- Larger touch target: min-h-11
- Modal overlay on mobile vs dropdown on desktop

---

## Accessibility Implementation

### Keyboard Navigation
- Tab order: Language selector → Message input → Send button
- Enter to send message
- Shift+Enter for new line in textarea
- Escape to close language dropdown

### Screen Reader Support
- Semantic HTML: `<main>`, `<header>`, `<form>`
- ARIA labels: `aria-label="Chat message from AI"` on bot messages
- Live region for new messages: `aria-live="polite"` on chat container
- Alt text on logo: "Dire Dawa Cement Cooperative Logo"

### Visual Accessibility
- Message contrast ratios meet WCAG AA standards
- Focus indicators: ring-2 ring-offset-2 on all interactive elements
- Text size minimum: 16px base (no iOS zoom on input focus)

---

## Images

**Logo Placement:**
- Header: Left side, h-10 md:h-12 with p-3 md:p-4 spacing
- Bot avatar: h-8 w-8 rounded-full next to each bot message
- Welcome screen: Large centered h-20 md:h-24
- Favicon: Use cropped version of provided logo

**No hero image required** - This is a chat interface, not a landing page.

---

## Responsive Behavior

**Mobile (base → md):**
- Single column layout
- Condensed header with hamburger if needed
- Full-width messages with max-w-[85%]
- Larger touch targets (min-h-11)

**Tablet (md → lg):**
- Wider chat container (max-w-3xl)
- Two-column suggested questions
- More generous spacing (p-6)

**Desktop (lg+):**
- Maximum chat container (max-w-4xl)
- Multi-column suggested questions
- Optimal reading width for messages