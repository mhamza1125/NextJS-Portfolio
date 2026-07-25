# 🚀 Next.js Portfolio

A modern, responsive developer portfolio built with **Next.js 15**, **React**, **TypeScript**, and **Tailwind CSS**.

Designed for showcasing projects, skills, experience, and providing an easy way for potential clients and employers to get in touch.

---

## ✨ Features

- ⚡ Built with Next.js 15 (App Router)
- 🎨 Tailwind CSS v4
- 📱 Fully Responsive Design
- 🌙 Modern UI & Animations
- 🔍 SEO Optimized
- 🖼️ Open Graph & Twitter Metadata
- 🤖 Dynamic Sitemap & Robots.txt
- 📧 Functional Contact Form
- 🚀 Optimized for Vercel Deployment
- 💻 TypeScript Support

---

## 🛠️ Tech Stack

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons

---

# 🚀 Getting Started

## 1. Clone the Repository

```bash
git clone https://github.com/mhamza1125/NextJS-Portfolio.git

cd NextJS-Portfolio
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

If email functionality is enabled:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000

SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
CONTACT_EMAIL=
```

---

## 4. Run Development Server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

## 🏗️ Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm start
```

---

# 📂 Project Structure

```text
src/
│
├── app/
├── components/
├── assets/
├── hooks/
├── lib/
├── services/
└── styles/

content/
public/
```

---

# 🎨 Customization

Update the following to personalize your portfolio:

- Personal Information
- Hero Section
- About Section
- Skills
- Experience
- Projects
- Testimonials
- Contact Information
- Social Media Links
- Resume Download
- SEO Metadata
- Favicon
- Open Graph Images

---

# 📧 Contact Form

The contact form works without a database.

Architecture:

```text
Visitor
    │
    ▼
Next.js Contact Form
    │
    ▼
Vercel Serverless Function
    │
    ▼
SMTP / Email Provider
    │
    ▼
Your Gmail Inbox
```

Store all credentials securely using Vercel Environment Variables. Never commit them to GitHub.

---

# 🌍 Deployment

Deploy easily using **Vercel**.

1. Push your repository to GitHub.
2. Import the repository into Vercel.
3. Configure the required Environment Variables.
4. Deploy.

Every push to the `main` branch will automatically trigger a new deployment.

---

# 🔒 Environment Variables

Example:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com

SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
CONTACT_EMAIL=
```

---

# 📈 Performance

This project follows modern best practices:

- Server Components
- Image Optimization
- SEO Metadata
- Sitemap
- Robots.txt
- Responsive Design
- Accessible Components
- Fast Loading

---

# 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Muhammad Hamza**

Senior Backend & Full Stack Software Engineer

- GitHub: https://github.com/mhamza1125
- LinkedIn: https://www.linkedin.com/in/mhamza1125