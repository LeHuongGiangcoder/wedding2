# Product Requirements Document (PRD)

**Project Title:** LowG & Duongfynn Wedding Invitation Website
**Concept:** Lofi / Retro, Brutalism, Urban nostalgia, Indie Zine style (Vietnamese Hiphop)

## 1. Overview
A digital wedding invitation website for LowG & Duongfynn. It must reflect a highly Vietnamese hip-hop, rebellious, and raw aesthetic, while clearly communicating all essential wedding details.

## 2. Target Audience
Friends, family, and homies of the couple. The language and tone are strictly Vietnamese, adapting to a cool, swagger, yet welcoming vibe.

## 3. Core Visual Concept
- **Theme:** Lofi / Retro, Brutalism, Urban Nostalgia, Indie Zine snippet style.
- **Colors:** Dominant Black & White, with selective neon/rebel accents (`#fe0000`, `#07fd01`, `#ff00ff`, `#0300fd`, `#ffff04`).
- **Typography:**
  - Big Heading: `Bernoru`
  - Subheadings/Dates: `Courier New` (`COURIERO.TTF`)
  - Body Text: `Inter`
- **Interactive Elements:**
  - Pixel scrolling / transitions
  - Digital scrapbook with draggable elements (polaroid-like assets)
  - Glitch text effects

## 4. Website Structure and Content Outline

### 4.1. Hero Section (Thiệp Báo Hỷ)
- **Tiêu đề (Heading):** `LOWG x DUONGFYNN`
- **Sub-heading:** `LOADING... HÔN LỄ ÁP MÁI` (or glitching date reveal)
- **Content/Action:** High-impact brutalist typography, album cover style background collage. CTA to scroll down.

### 4.2. Chuyện của chúng mình (Our Story)
- **Tiêu đề (Heading):** `TẬP 1: BỌN MÌNH`
- **Main Content:** *"Từ những con beat lofi đến những đêm cháy máy trên stage. Bọn mình tìm thấy nhau giữa cái nhịp điệu xô bồ của Hà Nội. Không khoa trương, chỉ cần đi cùng nhau là đủ bật mode on."*
- **Visuals:** Draggable photo cutouts resembling a messy scrapbook.

### 4.3. Ngày cưới (Event Details)
- **Tiêu đề (Heading):** `TỌA ĐỘ BÁY`
- **Main Content:** 
  - **Ngày gõ nhịp (Date):** [To be confirmed / Insert dummy date first]
  - **Giờ lên nhạc (Time):** Đón khách: 17:00 | Lên nhạc: 18:30
  - **Điểm tập kết (Location):** [Insert Venue]
- **Interactive:** A brutalist-styled map link or location glitch effect.

### 4.4. Trang phục (Dress Code)
- **Tiêu đề (Heading):** `LÊN ĐỒ`
- **Main Content:** *"Dress code: Black, White & Rebel. Mặc gì cũng được, miễn là bạn thấy cháy. Slide vào tiệc với outfit swagger nhất của homie."*
- **Visuals:** Scratched color swatches of the allowed palettes.

### 4.5. Lời nhắn & RSVP (RSVP)
- **Tiêu đề (Heading):** `CHỐT ĐƠN`
- **Main Content:** A retro form or command-line style interface for guests to confirm attendance.
  - Tên người anh em (Name)
  - Đi một mình hay có cạ? (Plus one)
  - Lời chúc cho homie (Message)
  - Submit Button: `GỬI TÍN HIỆU` (Send Signal)

## 5. Technical Requirements
- Next.js / React framework.
- Styling via Tailwind CSS mixed with custom Vanilla CSS for brutalist effects.
- GSAP for complex animations (ScrollTrigger, Draggable, glitches).
- Fully responsive (Mobile-first, single column evolving into an asymmetric scrapbook on desktop).
