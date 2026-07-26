const fs = require('fs');
const path = require('path');

const servicesPath = path.join(__dirname, '../data/services.js');
const projectsPath = path.join(__dirname, '../data/projects.js');

// 1. Update services.js
if (fs.existsSync(servicesPath)) {
  let content = fs.readFileSync(servicesPath, 'utf8');

  // Replace digital marketing hero image specifically first
  content = content.replace(
    /"id": "digital-marketing",\s+"name": "Digital Marketing",\s+"heroTitle": "Digital Marketing Services",\s+"description": "[^"]+",\s+"heroImage": "\/images\/crm_dashboard.png"/,
    (match) => match.replace('/images/crm_dashboard.png', '/hh/ChatGPT Image Jun 6, 2026, 02_54_50 PM.png')
  );

  // Replace other hero images
  content = content.replace(/\/images\/service_web_dev\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_39_55 PM.png');
  content = content.replace(/\/images\/service_mobile_dev\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_45_15 PM.png');
  content = content.replace(/\/images\/service_ui_ux\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_58_41 PM.png');
  content = content.replace(/\/images\/fleet_router\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 03_01_03 PM.png');
  content = content.replace(/\/images\/ai_support\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_52_16 PM.png');

  // Replace portfolio and screenshot images
  content = content.replace(/\/images\/crm_dashboard\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_47_53 PM.png');
  content = content.replace(/\/images\/hospital_system\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/hospital_clinic\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/education_admissions\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_47_53 PM.png');
  content = content.replace(/\/images\/lms_dashboard\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/inventory_engine\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/inventory_warehouse\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/payroll_hub\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_47_53 PM.png');
  content = content.replace(/\/images\/payroll_payslip\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/mlm_matrix\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/mlm_genealogy\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_47_53 PM.png');
  content = content.replace(/\/images\/hotel_booking\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 03_02_33 PM.png');
  content = content.replace(/\/images\/hotel_system\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 03_02_33 PM.png');
  content = content.replace(/\/images\/defi_telemetry\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 03_01_03 PM.png');
  content = content.replace(/\/images\/about_hero\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 04_41_11 PM.png');

  fs.writeFileSync(servicesPath, content, 'utf8');
  console.log('Successfully updated services.js images!');
}

// 2. Update projects.js
if (fs.existsSync(projectsPath)) {
  let content = fs.readFileSync(projectsPath, 'utf8');

  content = content.replace(/\/images\/service_web_dev\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_39_55 PM.png');
  content = content.replace(/\/images\/service_mobile_dev\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_45_15 PM.png');
  content = content.replace(/\/images\/service_ui_ux\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_58_41 PM.png');
  content = content.replace(/\/images\/fleet_router\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 03_01_03 PM.png');
  content = content.replace(/\/images\/ai_support\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_52_16 PM.png');

  content = content.replace(/\/images\/crm_dashboard\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_47_53 PM.png');
  content = content.replace(/\/images\/hospital_system\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/hospital_clinic\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/education_admissions\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_47_53 PM.png');
  content = content.replace(/\/images\/lms_dashboard\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/inventory_engine\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/inventory_warehouse\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/payroll_hub\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_47_53 PM.png');
  content = content.replace(/\/images\/payroll_payslip\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/mlm_matrix\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_50_13 PM.png');
  content = content.replace(/\/images\/mlm_genealogy\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 02_47_53 PM.png');
  content = content.replace(/\/images\/hotel_booking\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 03_02_33 PM.png');
  content = content.replace(/\/images\/hotel_system\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 03_02_33 PM.png');
  content = content.replace(/\/images\/defi_telemetry\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 03_01_03 PM.png');
  content = content.replace(/\/images\/about_hero\.png/g, '/hh/ChatGPT Image Jun 6, 2026, 04_41_11 PM.png');

  fs.writeFileSync(projectsPath, content, 'utf8');
  console.log('Successfully updated projects.js images!');
}
