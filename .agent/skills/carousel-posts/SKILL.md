---
name: Carousel Post Generator
description: Generate professional social media carousel posts (Instagram, LinkedIn, Facebook) with custom designs, branding, and content
---

# Carousel Post Generator Skill

This skill enables creating professional, visually stunning carousel posts for social media platforms.

## Supported Platforms & Dimensions

| Platform   | Dimensions (px) | Aspect Ratio |
|-----------|-----------------|--------------|
| Instagram | 1080 x 1080     | 1:1          |
| Instagram | 1080 x 1350     | 4:5          |
| LinkedIn  | 1080 x 1080     | 1:1          |
| LinkedIn  | 1280 x 720      | 16:9 (PDF)   |
| Facebook  | 1080 x 1080     | 1:1          |

## Workflow

### Step 1: Gather Requirements

Ask the user for:
1. **Platform** — Instagram, LinkedIn, or Facebook
2. **Topic/Theme** — What the carousel is about
3. **Number of slides** — Typically 5-10 for Instagram, 3-8 for LinkedIn
4. **Brand colors** — Primary, secondary, accent (or use defaults)
5. **Font preference** — Modern, classic, playful, etc.
6. **Content** — User provides text or asks for AI-generated content
7. **Style** — Minimalist, bold, gradient, glassmorphism, corporate, etc.

### Step 2: Content Structure

Structure carousel content following these patterns:

#### Educational/Tips Carousel
```
Slide 1: Hook/Title — Grab attention with a bold statement
Slide 2-N: Content slides — One tip/point per slide
Last Slide: CTA — Call to action (follow, save, share, visit link)
```

#### Story/Narrative Carousel
```
Slide 1: Opening hook
Slide 2-N: Story progression
Last Slide: Conclusion + CTA
```

#### Product/Service Carousel
```
Slide 1: Product name + hero visual
Slide 2-N: Features/benefits
Last Slide: Pricing/CTA
```

### Step 3: Design System

Use these default design tokens (override with user's brand):

```css
/* Default Color Palettes */

/* Modern Dark */
--bg-primary: #0F0F0F;
--bg-secondary: #1A1A2E;
--text-primary: #FFFFFF;
--text-secondary: #B0B0C0;
--accent: #6C63FF;
--accent-secondary: #FF6B6B;

/* Clean Light */
--bg-primary: #FFFFFF;
--bg-secondary: #F5F7FA;
--text-primary: #1A1A2E;
--text-secondary: #6B7280;
--accent: #3B82F6;
--accent-secondary: #10B981;

/* Warm Gradient */
--gradient-1: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--gradient-2: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
--gradient-3: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
```

### Step 4: Generate Slides

For each slide, use the `generate_image` tool with detailed prompts:

#### Prompt Template
```
[STYLE] social media carousel slide for [PLATFORM].
Dimensions: [WxH].
Background: [COLOR/GRADIENT].
Layout: [DESCRIPTION].
Text content: "[EXACT TEXT]"
Typography: [FONT STYLE], [SIZE HIERARCHY].
Visual elements: [ICONS/SHAPES/IMAGES].
Brand colors: [COLORS].
Slide [N] of [TOTAL].
Style: modern, professional, high-quality, clean design.
```

#### Design Principles for Each Slide
- **Slide 1 (Cover)**: Large bold title, eye-catching visual, brand element
- **Content Slides**: Clear hierarchy, one main point, supporting visual
- **Final Slide (CTA)**: Action-oriented, contact info, brand logo

### Step 5: Output & Delivery

1. Generate all slides as individual images
2. Present them in a carousel format in the walkthrough artifact
3. All images are saved to the artifacts directory

## Design Best Practices

1. **Consistency** — Same fonts, colors, and layout grid across all slides
2. **Hierarchy** — Clear title → subtitle → body text progression
3. **Whitespace** — Don't overcrowd; let content breathe
4. **Contrast** — Ensure text is always readable over backgrounds
5. **Branding** — Include subtle brand elements on every slide
6. **Slide Numbers** — Add page indicators (dots or numbers)
7. **Swipe Cue** — On first slide, hint that there's more content ("Swipe →")
8. **Font Sizes** — Title: 48-72px, Subtitle: 28-36px, Body: 20-24px

## Content Writing Guidelines

- **Hook**: Start with a question, statistic, or bold statement
- **Keep it concise**: Max 30-40 words per slide
- **Use numbers**: "5 Tips", "3 Mistakes", "7 Steps"
- **Action verbs**: Start points with verbs when possible
- **CTA**: Be specific — "Save this post", "Follow for more", "Link in bio"

## Example Prompt for Image Generation

```
Modern minimalist Instagram carousel slide, 1080x1080px.
Dark navy background (#1A1A2E) with subtle geometric pattern.
Large white heading "5 Productivity Hacks" in bold sans-serif font.
Subtitle "That Actually Work" in accent purple (#6C63FF).
Small "Swipe →" indicator bottom right in light gray.
Slide 1 of 6. Clean, professional, high contrast design.
```

## File Organization

Generated carousel files are organized as:
```
artifacts/
  carousel_slide_1.webp
  carousel_slide_2.webp
  carousel_slide_3.webp
  ...
  walkthrough.md  (contains embedded carousel preview)
```
