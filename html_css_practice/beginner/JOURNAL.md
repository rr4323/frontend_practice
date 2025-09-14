# Responsive web design

## Meta Viewport
The meta viewport tag is used in the `<head>` section of your HTML to control the layout on mobile browsers. It ensures your website scales correctly on different devices.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
- `width=device-width`: Sets the width of the page to follow the screen-width of the device.
- `initial-scale=1.0`: Sets the initial zoom level when the page is first loaded.

## CSS Media Query
Media queries allow you to apply CSS styles based on device characteristics such as screen width, height, orientation, and resolution. This helps create layouts that adapt to different screen sizes.

```css
@media (max-width: 600px) {
  body {
    background-color: lightblue;
  }
}
```
- The above example changes the background color when the screen width is 600px or less.
- You can target other features like orientation (`landscape` or `portrait`), resolution, etc.

## Breakpoints
Breakpoints are specific screen widths where your layout needs to change to provide the best user experience. They are defined using media queries.

**Common breakpoints:**
- **320px – 480px:** Mobile devices
- **481px – 768px:** Tablets
- **769px – 1024px:** Small laptops
- **1025px and above:** Desktops

**Example:**
```css
@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }
}
```
- At 768px or less, the container changes its layout to a column.

---
*Use meta viewport, media queries, and well-chosen breakpoints together to make your website responsive and user-friendly on all devices.*

## Learnings from styles.css

- **Global Styles**:  
  - Use of system font stack for better performance and consistency across platforms.
  - `min-height: 100vh` ensures the body takes at least the full viewport height.
  - Flexbox on `body` for vertical layout and easy alignment of header, main, and footer.

- **Header**:  
  - Flexbox used for horizontal alignment of logo and heading.
  - `gap` property for spacing between elements.
  - Responsive padding using percentages for better scaling.
  - Subtle box-shadow and border for visual separation.

- **Main Content**:  
  - Centered with `margin: 20px auto` and `max-width` for readability.
  - `flex-grow: 1` allows main content to expand and fill available space.
  - Sections styled with background, padding, border-radius, and box-shadow for card-like appearance.

- **Footer**:  
  - Full-width, centered text, contrasting background for separation.

- **Responsive Design**:  
  - **Tablet breakpoint (`max-width: 768px`)**:  
    - Header switches to column layout and centers text for better stacking on smaller screens.
    - Heading font size reduced for space efficiency.
  - **Mobile breakpoint (`max-width: 480px`)**:  
    - Further reduction in heading font size.
    - Section padding reduced for smaller screens.

- **General Responsive Techniques**:  
  - Use of relative units (%, rem) for padding and font sizes.
  - Media queries to adapt layout and typography at different breakpoints.
  - Flexbox for flexible, responsive layouts.

---
*These techniques help create a visually appealing, accessible, and responsive web page that adapts smoothly to different devices.*