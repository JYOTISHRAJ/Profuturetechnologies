require('dotenv').config();
const express = require('express');
const path = require('path');
const compression = require('compression');
const helmet = require('helmet');
const app = express();
const projects = require('./data/projects');
const services = require('./data/services');
const programmatic = require('./data/programmatic');
const industries = require('./data/industries');
const blogs = require('./data/blogs');

// Body parsing middleware for JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

// Enable Asset Compression
app.use(compression());

// Enable Security Headers (excluding CSP to avoid blocking fonts/SVGs, or custom set)
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);

// Custom caching strategy for static resources (optimizing FCP & LCP)
app.use((req, res, next) => {
  if (req.url.match(/\.(css|js|png|jpg|jpeg|gif|ico|woff|woff2|svg)$/)) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  }
  next();
});

// Middleware to inject path and dynamic request details into res.locals for EJS head tags
app.use((req, res, next) => {
  res.locals.currentUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
  res.locals.path = req.path;
  next();
});

// Set up static files directory
app.use(express.static(path.join(__dirname, 'public')));

// Set up template engine EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Robots.txt Route (Dynamic)
app.get('/robots.txt', (req, res) => {
  res.header('Content-Type', 'text/plain');
  res.send(`User-agent: *
Allow: /
Disallow: /search

Sitemap: https://profuturetechnologies.in/sitemap.xml
`);
});

// Sitemap.xml Route (Dynamic)
app.get('/sitemap.xml', (req, res) => {
  res.header('Content-Type', 'application/xml');

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';

  const addUrl = (loc, priority, changefreq = 'weekly') => {
    xml += '  <url>\n';
    xml += `    <loc>https://profuturetechnologies.in${loc}</loc>\n`;
    xml += `    <changefreq>${changefreq}</changefreq>\n`;
    xml += `    <priority>${priority}</priority>\n`;
    xml += '  </url>\n';
  };

  // Add static routes
  addUrl('/', '1.0', 'daily');
  addUrl('/about', '0.8');
  addUrl('/contact', '0.8');
  addUrl('/services', '0.9');
  addUrl('/portfolio', '0.9');
  addUrl('/blog', '0.8', 'daily');
  addUrl('/leadership', '0.7');
  addUrl('/internship', '0.7');
  addUrl('/process', '0.7');
  addUrl('/trust-signals', '0.7');

  // Add service details dynamic routes
  services.forEach(service => {
    addUrl(`/services/${service.id}`, '0.8');
  });

  // Add project details dynamic routes
  projects.forEach(project => {
    addUrl(`/portfolio/${project.id}`, '0.8');
    addUrl(`/case-studies/${project.id}`, '0.8');
  });

  // Add Blog Cluster Articles
  blogs.forEach(blog => {
    addUrl(`/blog/${blog.slug}`, '0.8', 'weekly');
  });

  // Add Backlink-Magnet Calculators
  const calculators = ['software-cost-calculator', 'erp-cost-calculator', 'ai-cost-calculator'];
  calculators.forEach(calcId => {
    addUrl(`/tools/${calcId}`, '0.7');
  });

  // Add 10 Industry Landing Pages
  Object.keys(industries).forEach(indKey => {
    addUrl(`/software-development-${indKey}`, '0.8');
  });

  // Add 70 Programmatic Local Landing Pages (7 services * 10 cities)
  Object.keys(programmatic.servicesData).forEach(serviceKey => {
    Object.keys(programmatic.citiesData).forEach(cityKey => {
      addUrl(`/${serviceKey}-development-company-${cityKey}`, '0.8');
    });
  });

  xml += '</urlset>';
  res.send(xml);
});

// Main Route
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Profuture Technologies | Transforming Ideas Into Scalable Digital Solutions',
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'home',
    services: services
  });
});

// About Us Route
app.get('/about', (req, res) => {
  res.render('about', {
    title: 'About Profuture Technologies | Who We Are & Our Journey',
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'about'
  });
});

// Contact Us Route
app.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact Us | Profuture Technologies | Let\'s Build Something Amazing Together',
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'contact'
  });
});

// Portfolio Route
app.get('/portfolio', (req, res) => {
  res.render('portfolio', {
    title: 'Portfolio | Profuture Technologies | Explore Our Digital Masterpieces',
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'portfolio',
    projects: projects
  });
});

// Solution Detail Route
app.get('/portfolio/:projectId', (req, res) => {
  const project = projects.find(p => p.id === req.params.projectId);
  if (!project) {
    return res.status(404).send('Project Not Found');
  }
  res.render('solution_detail', {
    title: `${project.name} | Profuture Technologies Solutions`,
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'portfolio',
    project: project,
    allProjects: projects
  });
});

// Services Listing Route
app.get('/services', (req, res) => {
  res.render('services', {
    title: 'Enterprise Services | Profuture Technologies',
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'services',
    services: services
  });
});

// Service Detail Route
app.get('/services/:serviceId', (req, res) => {
  const service = services.find(s => s.id === req.params.serviceId);
  if (!service) {
    return res.status(404).send('Service Not Found');
  }
  res.render('service_detail', {
    title: `${service.heroTitle} | Profuture Technologies`,
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'services',
    service: service,
    allProjects: projects
  });
});

// ==============================================
// ENTERPRISE SEO SCALE ROUTING INFRASTRUCTURE
// ==============================================

// 1. Blog Cluster Routes
app.get('/blog', (req, res) => {
  res.render('blog_list', {
    title: 'Enterprise Engineering Blog | Profuture Technologies',
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'blog',
    blogs: blogs
  });
});

app.get('/blog/:slug', (req, res) => {
  const blog = blogs.find(b => b.slug === req.params.slug);
  if (!blog) {
    return res.status(404).send('Article Not Found');
  }
  res.render('blog_detail', {
    title: blog.metaTitle,
    description: blog.metaDescription,
    keywords: blog.metaKeywords,
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'blog',
    blog: blog,
    allBlogs: blogs
  });
});

// 2. EEAT Domination Routes
app.get('/leadership', (req, res) => {
  res.render('eeat_page', {
    title: 'Executive Leadership & Technical Architects | Profuture Technologies',
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'about',
    type: 'leadership'
  });
});

// Redirect legacy /technologies URL to new /internship page
app.get('/technologies', (req, res) => {
  res.redirect(301, '/internship');
});

app.get('/internship', (req, res) => {
  res.render('internship', {
    title: 'Internship Program | Profuture Technologies',
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'internship'
  });
});

app.get('/process', (req, res) => {
  res.render('eeat_page', {
    title: 'Proven 7-Step Software Engineering Process | Profuture Technologies',
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'about',
    type: 'process'
  });
});

app.get('/trust-signals', (req, res) => {
  res.render('eeat_page', {
    title: 'Compliance, Certifications & SLA Security Trust | Profuture Technologies',
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'about',
    type: 'trust-signals'
  });
});

// 3. Case Study Alias Route
app.get('/case-studies/:projectId', (req, res) => {
  const project = projects.find(p => p.id === req.params.projectId);
  if (!project) {
    return res.status(404).send('Project Not Found');
  }
  res.render('solution_detail', {
    title: `${project.name} Case Study | Profuture Technologies`,
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'portfolio',
    project: project,
    allProjects: projects
  });
});

// 4. Interactive Backlink-Magnet Calculators
app.get('/tools/:toolId', (req, res) => {
  const toolId = req.params.toolId;
  let calcTitle = "";
  if (toolId === 'software-cost-calculator') {
    calcTitle = "Custom Software Development Cost Estimator";
  } else if (toolId === 'erp-cost-calculator') {
    calcTitle = "Enterprise ERP Cost & ROI Estimator";
  } else if (toolId === 'ai-cost-calculator') {
    calcTitle = "Generative AI & Agent Development Cost Estimator";
  } else {
    return res.status(404).send('Tool Not Found');
  }

  res.render('calculator', {
    title: `${calcTitle} | Interactive SEO Tools | Profuture Technologies`,
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'portfolio',
    calculatorId: toolId,
    calcTitle: calcTitle
  });
});

// 5. Industry Landing Pages Route
app.get('/software-development-:industry', (req, res) => {
  const indKey = req.params.industry;
  const industry = industries[indKey];
  if (!industry) {
    return res.status(404).send('Industry Verticals Not Found');
  }

  res.render('industry_seo', {
    title: industry.metaTitle,
    description: industry.metaDescription,
    keywords: industry.metaKeywords,
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'services',
    industry: industry
  });
});

// 6. Programmatic local landing pages
app.get('/:serviceId-development-company-:cityId', (req, res) => {
  const serviceKey = req.params.serviceId;
  const cityKey = req.params.cityId;
  const pageData = programmatic.generateProgrammaticPage(serviceKey, cityKey);

  if (!pageData) {
    return res.status(404).send('Local Service Hub Not Found');
  }

  res.render('programmatic_seo', {
    title: pageData.metaTitle,
    description: pageData.metaDescription,
    keywords: pageData.metaKeywords,
    companyName: 'PROFUTURE TECHNOLOGIES',
    activePage: 'services',
    page: pageData
  });
});

const nodemailer = require('nodemailer');

// Configure Nodemailer SMTP Transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true', // true for 465, false for 587
  auth: {
    user: process.env.SMTP_USER || 'pandeyhritik897w@gmail.com',
    pass: process.env.SMTP_PASS ? process.env.SMTP_PASS.trim() : ''
  }
});

// Verify SMTP connection
transporter.verify((error, success) => {
  if (error) {
    console.error('SMTP connection failed:', error.message);
  } else {
    console.log('SMTP server is ready to deliver messages');
  }
});

// POST endpoint for contact forms
app.post('/send-message', async (req, res) => {
  const { name, email, phone, company, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Name, email, and message are required.' });
  }

  // Set up email options
  const mailOptions = {
    from: `"${name}" <${process.env.SMTP_USER || 'pandeyhritik897w@gmail.com'}>`,
    to: 'pandeyhritik897w@gmail.com',
    replyTo: email,
    subject: `New Message from ${name} via Profuture Technologies`,
    text: `
You have received a new contact message from Profuture Technologies:

Name: ${name}
Email: ${email}
Phone: ${phone || 'N/A'}
Company: ${company || 'N/A'}

Message:
${message}
    `,
    html: `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #334155; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);">
        <div style="background: linear-gradient(135deg, #0f2d59, #ffb700); padding: 24px; text-align: center; color: white;">
          <h2 style="margin: 0; font-size: 22px; font-weight: 800; letter-spacing: 0.5px;">New Lead / Contact Inquiry</h2>
          <p style="margin: 6px 0 0 0; opacity: 0.9; font-size: 13px; font-weight: 500;">Submitted via website contact form</p>
        </div>
        <div style="padding: 28px; background-color: #ffffff;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr>
              <td style="padding: 10px 0; font-weight: 700; width: 130px; border-bottom: 1px solid #f1f5f9; color: #64748b; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Name</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 600; font-size: 14px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: 700; border-bottom: 1px solid #f1f5f9; color: #64748b; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px;"><a href="mailto:${email}" style="color: #0f2d59; text-decoration: none; font-weight: 600;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: 700; border-bottom: 1px solid #f1f5f9; color: #64748b; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Phone</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #334155; font-size: 14px;">${phone || 'N/A'}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: 700; border-bottom: 1px solid #f1f5f9; color: #64748b; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Company</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #334155; font-size: 14px;">${company || 'N/A'}</td>
            </tr>
          </table>
          <div>
            <h4 style="margin: 0 0 10px 0; color: #475569; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Message Details</h4>
            <div style="background-color: #f8fafc; padding: 18px; border-radius: 10px; border-left: 4px solid #ffb700; color: #1e293b; font-size: 14px; line-height: 1.6; white-space: pre-wrap; font-style: italic;">${message}</div>
          </div>
        </div>
        <div style="background-color: #f8fafc; padding: 16px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #f1f5f9; font-weight: 500;">
          Profuture Technologies &bull; Automated Portal Notification
        </div>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Mail delivery error:', error);
    res.status(500).json({ success: false, error: 'Failed to send message. Please try again later.' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
