# Academic Robotics Project Website

Professional, modern, 3D-enabled academic website for a university robotics project built with Next.js, featuring interactive 3D visualizations, data analytics, and comprehensive project documentation.

## 🚀 Features

- **3D Interactive Landing Page** - Animated robot visualization with React Three Fiber
- **Comprehensive Documentation** - 10 dedicated pages covering all aspects of the project
- **Data Visualization** - Interactive charts using Recharts for survey and performance data
- **Professional Team Profiles** - Showcase supervisor and team members with social links
- **Responsive Design** - Fully responsive across desktop, tablet, and mobile
- **Dark Mode Support** - Automatic dark mode based on system preferences
- **Academic Citations** - IEEE and APA formatted references
- **Modern UI** - Tailwind CSS with glassmorphism and smooth animations

## 📋 Pages

1. **Landing** - 3D animated robot with project introduction
2. **Overview** - Project abstract, motivation, objectives, and system architecture
3. **Literature Review** - Categorized research papers with expandable sections
4. **Methodology** - Hardware architecture, software pipeline, and AI integration
5. **Survey & Data** - Interactive charts showing survey results and insights
6. **Results** - Performance metrics, experimental analysis, and evaluation
7. **Progress** - Timeline-based weekly updates
8. **Team** - Supervisor and group members with social profile links
9. **Future Work** - Roadmap, research extensions, and publication goals
10. **References** - IEEE/APA formatted academic citations

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **Charts**: Recharts
- **Icons**: React Icons
- **Animations**: Framer Motion

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🎨 Customization Guide

### Update Team Information

Edit `data/teamMembers.ts`:

```typescript
export const supervisor = {
  name: "Your Supervisor Name",
  designation: "Professor",
  // ... update other fields
};

export const teamMembers = [
  {
    name: "Your Name",
    role: "Your Role",
    // ... update other fields
  },
];
```

### Add Weekly Progress

Edit `data/weeklyProgress.ts` and add new entries:

```typescript
export const weeklyProgress = [
  {
    week: 5,
    dateRange: "Your Date Range",
    tasksCompleted: ["Task 1", "Task 2"],
    challenges: ["Challenge 1"],
    learnings: ["Learning 1"],
    nextSteps: ["Next step 1"],
  },
];
```

### Update Survey Data

Edit `data/surveyData.ts` to add your actual survey results.

### Replace Placeholder Images

1. Add your robot images to `public/images/`
2. Update image references in data files
3. Recommended image sizes:
   - Robot photos: 800x600px
   - Diagram/charts: 1200x800px

### Replace 3D Robot Model

To use a custom 3D model instead of the geometric robot:

1. Export your robot as GLB/GLTF format
2. Place in `public/models/`
3. Update `components/3d/RobotModel.tsx`:

```typescript
import { useGLTF } from "@react-three/drei";

export default function RobotModel() {
  const { scene } = useGLTF("/models/your-robot.glb");
  return <primitive object={scene} />;
}
```

### Modify Color Scheme

Edit `app/globals.css` and update CSS variables:

```css
:root {
  --color-primary: #your-color;
  --color-accent: #your-accent;
  /* ... */
}
```

## 🌐 Deployment

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
6. Click "Deploy site"

The `netlify.toml` configuration is already included for automatic Next.js detection.

### Deploy to Vercel (Alternative)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📚 Project Structure

```
robox/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   ├── home/              # Overview page
│   ├── literature/        # Literature review
│   ├── methodology/       # Methodology
│   ├── survey/            # Survey & data
│   ├── results/           # Results
│   ├── progress/          # Weekly progress
│   ├── people/            # Team page
│   ├── future/            # Future work
│   └── references/        # References
├── components/
│   ├── layout/            # Header, Footer
│   ├── 3d/                # 3D components
│   ├── charts/            # Chart components
│   ├── ui/                # Reusable UI components
│   └── common/            # Common components
├── data/                  # Data files
└── public/                # Static assets
```

## 🎯 Content Management

All content is data-driven. Update these files to modify content:

- `data/teamMembers.ts` - Team information
- `data/weeklyProgress.ts` - Progress updates
- `data/surveyData.ts` - Survey results
- `data/literature.ts` - Literature review entries
- `data/references.ts` - Academic references

## 🐛 Troubleshooting

### 3D Scene Not Loading

- Check browser WebGL support
- Clear browser cache
- Ensure dependencies installed correctly

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Image Not Displaying

- Ensure images are in `public/images/`
- Use correct file extensions
- Check image paths are absolute from `/`

## 📄 License

This project is for academic use. Modify as needed for your research project.

## 🤝 Contributing

This is an academic project. Feel free to fork and customize for your own robotics research.

## 📧 Contact

For questions about this template, please contact your project supervisor or team members.

---

**Built with ❤️ for academic robotics research**
