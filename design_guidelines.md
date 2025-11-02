# MBTI 성격 테스트 애플리케이션 디자인 가이드라인

## Design Approach

**Reference-Based Approach**: Drawing inspiration from engaging quiz platforms like 16Personalities, Buzzfeed quizzes, and interactive assessment tools that prioritize user engagement and emotional connection. The design should feel playful yet credible, modern yet approachable.

**Core Design Principle**: Create an immersive, guided journey that feels like a conversation rather than a clinical assessment. Each step should build anticipation toward the reveal of results.

## Layout Architecture

### Start Screen
- Full-viewport welcome screen with centered content
- Large, inviting headline (e.g., "나의 MBTI는?")
- Supporting subheadline explaining the test (1-2 sentences)
- Prominent start button with gradient treatment
- Subtle decorative elements (floating shapes or abstract patterns)
- Brief stats (e.g., "10,000+ 명이 테스트 완료")

### Question Interface
- Card-based design centered in viewport (max-w-3xl)
- Large question number indicator (e.g., "질문 1/16")
- Horizontal progress bar at top showing test completion
- Question text displayed prominently with generous spacing
- Two answer options as large, full-width clickable cards
- Each option card contains the statement with clear hierarchy
- Smooth transition animations between questions
- "이전" back button for navigation

### Results Page
- Hero-style reveal with MBTI type displayed prominently (e.g., "당신은 ENFP 입니다!")
- Personality type badge/icon visualization
- Detailed description sections organized as:
  - 주요 특징 (Key Characteristics) - multi-column grid
  - 강점 (Strengths) - icon + text list
  - 약점 (Weaknesses) - icon + text list  
  - 유명인 (Famous People) - avatar grid
  - 적합한 직업 (Suitable Careers) - tag-style pills
- Share buttons (social media, copy link)
- "다시 테스트하기" prominent CTA button

## Typography System

**Korean + English Hybrid**:
- Primary: Pretendard or Noto Sans KR via Google Fonts CDN
- Fallback: system-ui, -apple-system

**Hierarchy**:
- Hero Headlines: text-5xl to text-7xl, font-bold
- Question Text: text-2xl to text-3xl, font-medium
- Answer Options: text-lg to text-xl, font-normal
- Body Content: text-base to text-lg
- Supporting Text: text-sm, slightly reduced opacity

## Spacing System

**Tailwind Units**: Use 4, 6, 8, 12, 16, 20, 24 for consistency
- Component padding: p-6 to p-8
- Section spacing: py-12 to py-20
- Card margins: m-4 to m-8
- Text margins: mb-4 to mb-6

## Component Library

### Cards
- Answer option cards with rounded corners (rounded-2xl)
- Hover state with subtle scale transform (hover:scale-105)
- Shadow elevation (shadow-lg to shadow-xl)
- Border treatment for emphasis
- Minimum height for consistency (min-h-24)

### Progress Indicators
- Linear progress bar spanning full width
- Segmented indicator showing 16 steps
- Smooth animated transitions
- Current step highlighted with distinct treatment

### Buttons
- Primary CTA: Large, rounded (rounded-full), px-8 py-4
- Secondary navigation: Smaller, outlined style
- Gradient backgrounds for primary actions
- Smooth transition on all interactive states

### Result Cards
- Information sections in card format
- Grid layouts for multiple characteristics (grid-cols-1 md:grid-cols-2)
- Icon integration with text alignment
- Generous padding for readability

### Badges & Tags
- Rounded pill shapes for personality traits
- Icon + text combinations for features
- Consistent sizing across similar elements

## Images

**Hero Image Requirement**: NO large hero image needed

**Decorative Graphics**:
- Abstract geometric shapes as floating decorations on start screen
- Minimal illustration or icon representing each MBTI dimension
- Avatar-style graphics for famous people section (circular crops)
- Optional background patterns (subtle, low-opacity)

**Image Specifications**:
- MBTI type icon/badge: 120x120px to 200x200px, centered above results
- Famous people avatars: 80x80px circular crops, grid layout
- Decorative elements: SVG preferred for crisp rendering

## Interaction Patterns

### Question Navigation
- Auto-advance on answer selection with 300ms delay
- Smooth fade transitions between questions
- Back button allows reviewing previous answers
- No skip functionality - linear progression

### Result Reveal
- Animated entrance for MBTI type (fade + scale)
- Staggered appearance of description sections
- Scroll-triggered animations as user explores results
- Smooth scroll to different sections

### Share Functionality
- Modal or dropdown for share options
- Visual feedback on successful copy
- Native share API integration where supported

## Accessibility Requirements

- Keyboard navigation for all interactive elements
- Focus indicators on all buttons and cards
- ARIA labels in Korean for screen readers
- Minimum touch target size: 44x44px for mobile
- Sufficient contrast ratios throughout
- Semantic HTML structure (header, main, section)

## Responsive Behavior

**Mobile (< 768px)**:
- Full-width cards with reduced padding
- Single column layouts throughout
- Larger touch targets (min 48px)
- Simplified decorative elements

**Desktop (>= 768px)**:
- Centered content with max-width constraints
- Multi-column grids for result sections
- Enhanced decorative elements
- Hover states on interactive elements

## Animation Guidelines

**Minimal, Purposeful Animations**:
- Page transitions: 300-400ms fade
- Card hover: subtle scale (1.02-1.05)
- Progress bar: smooth width transition
- Result reveal: entrance animation only
- No continuous/looping animations
- No parallax or scroll-jacking effects