const fs = require('fs');
const path = require('path');

const servicesPath = path.resolve(__dirname, '../data/services.js');
const projectsPath = path.resolve(__dirname, '../data/projects.js');

const services = require(servicesPath);
const projects = require(projectsPath);

// Define standard mappings for services
const serviceHeroMap = {
  "web-development": "/images/service_web_dev.png",
  "mobile-app-development": "/images/service_mobile_dev.png",
  "ui-ux-design": "/images/service_ui_ux.png",
  "cloud-solutions": "/images/service_cloud.png",
  "digital-marketing": "/images/service_marketing.png",
  "ai-solutions": "/images/service_ai.png"
};

// Dynamic helper to map screenshot/portfolio names semantically
function mapImageSemantically(title, desc, parentId) {
  const text = ((title || '') + ' ' + (desc || '') + ' ' + (parentId || '')).toLowerCase();
  
  if (text.includes('admissions') || text.includes('admission')) return '/images/education_admissions.png';
  if (text.includes('payslip') || text.includes('biometric') || text.includes('shift') || text.includes('self-service') || text.includes('workforce')) return '/images/payroll_payslip.png';
  if (text.includes('payrun') || text.includes('payroll')) return '/images/payroll_hub.png';
  if (text.includes('genealogy')) return '/images/mlm_genealogy.png';
  if (text.includes('wallet') || text.includes('matrix')) return '/images/mlm_matrix.png';
  if (text.includes('warehouse') || text.includes('procurement') || text.includes('bidding') || text.includes('line') || text.includes('assembly') || text.includes('factory')) return '/images/inventory_warehouse.png';
  
  if (text.includes('inventory') || text.includes('ledger') || text.includes('invoice') || text.includes('accounting') || text.includes('pricing') || text.includes('tariff') || text.includes('billing') || text.includes('checkouts') || text.includes('checkout') || text.includes('financial') || text.includes('pos')) {
    if (parentId.includes('hotel') || parentId.includes('booking')) return '/images/hotel_booking.png';
    if (parentId.includes('food')) return '/images/food_delivery_app.png';
    return '/images/inventory_engine.png';
  }
  
  if (text.includes('clinic') || text.includes('appointment') || text.includes('outpatient') || text.includes('telemedicine')) return '/images/hospital_clinic.png';
  if (text.includes('hospital') || text.includes('patient') || text.includes('ehr') || text.includes('clinical') || text.includes('medical')) return '/images/hospital_system.png';
  if (text.includes('booking') || text.includes('dining') || text.includes('pos')) return '/images/hotel_booking.png';
  if (text.includes('hotel') || text.includes('reservation') || text.includes('housekeeping') || text.includes('resort')) return '/images/hotel_system.png';
  if (text.includes('crm') || text.includes('sales') || text.includes('leads') || text.includes('customer') || text.includes('pipeline') || text.includes('marketing') || text.includes('ad ')) return '/images/crm_dashboard.png';
  if (text.includes('chatbot') || text.includes('support') || text.includes('agent') || text.includes('resume') || text.includes('screening') || text.includes('candidate') || text.includes('document') || text.includes('ocr')) return '/images/ai_support.png';
  if (text.includes('analytics') || text.includes('predictive') || text.includes('fraud') || text.includes('security') || text.includes('risk') || text.includes('telemetry') || text.includes('chart') || text.includes('dashboard')) return '/images/defi_telemetry.png';
  
  // Default fallbacks based on parentId context
  if (parentId.includes('ai')) return '/images/ai_support.png';
  if (parentId.includes('hospital')) return '/images/hospital_system.png';
  if (parentId.includes('hotel') || parentId.includes('booking')) return '/images/hotel_system.png';
  if (parentId.includes('inventory')) return '/images/inventory_engine.png';
  if (parentId.includes('payroll') || parentId.includes('hrms')) return '/images/payroll_hub.png';
  if (parentId.includes('mlm')) return '/images/mlm_genealogy.png';
  if (parentId.includes('lms') || parentId.includes('school') || parentId.includes('institute') || parentId.includes('education')) return '/images/lms_dashboard.png';
  
  return '/images/crm_dashboard.png';
}

// 1. Process Services
services.forEach(service => {
  if (serviceHeroMap[service.id]) {
    service.heroImage = serviceHeroMap[service.id];
  }
  
  if (service.portfolio && Array.isArray(service.portfolio)) {
    service.portfolio.forEach(item => {
      item.image = mapImageSemantically(item.name, item.desc, service.id);
    });
  }
});

// 2. Process Projects
const projectMainImageMap = {
  "institute-management": "/images/lms_dashboard.png",
  "hospital-management": "/images/hospital_system.png",
  "hotel-management": "/images/hotel_system.png",
  "inventory-accounting": "/images/inventory_engine.png",
  "payroll-management": "/images/payroll_hub.png",
  "mlm-solutions": "/images/mlm_genealogy.png",
  "erp-suite": "/images/crm_dashboard.png",
  "crm-software": "/images/crm_dashboard.png",
  "hrms-software": "/images/payroll_hub.png",
  "school-erp": "/images/lms_dashboard.png",
  "manufacturing-erp": "/images/inventory_warehouse.png",
  "ai-chatbot": "/images/ai_support.png",
  "ai-support-agent": "/images/ai_support.png",
  "ai-resume-screening": "/images/ai_support.png",
  "ai-document-intelligence": "/images/ai_support.png",
  "ai-healthcare-assistant": "/images/hospital_clinic.png",
  "ai-sales-assistant": "/images/crm_dashboard.png",
  "ai-recruitment-platform": "/images/ai_support.png",
  "ai-predictive-analytics": "/images/defi_telemetry.png",
  "ai-inventory-forecasting": "/images/inventory_engine.png",
  "ai-fraud-detection": "/images/defi_telemetry.png"
};

projects.forEach(project => {
  if (projectMainImageMap[project.id]) {
    project.image = projectMainImageMap[project.id];
  } else {
    project.image = mapImageSemantically(project.name, project.shortDescription, project.id);
  }
  
  if (project.screenshots && Array.isArray(project.screenshots)) {
    project.screenshots.forEach(screenshot => {
      screenshot.image = mapImageSemantically(screenshot.title, screenshot.desc, project.id);
    });
  }
});

// Write files back
fs.writeFileSync(
  servicesPath,
  'const services = ' + JSON.stringify(services, null, 2) + ';\n\nmodule.exports = services;\n',
  'utf8'
);

fs.writeFileSync(
  projectsPath,
  'const projects = ' + JSON.stringify(projects, null, 2) + ';\n\nmodule.exports = projects;\n',
  'utf8'
);

console.log('Successfully migrated services.js and projects.js image paths!');
