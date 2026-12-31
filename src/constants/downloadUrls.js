/**
 * Centralized Application Download Configuration
 * Clean URLs mapped to releases
 */

export const DOWNLOAD_CONFIG = {
  pharmacyPos: {
    id: 'pharmacy-pos',
    name: 'MedKit POS',
    fullName: 'MedKit POS — Pharmacy POS & Inventory',
    version: 'v1.2.2',
    fileName: 'MedKit.POS.Setup.exe',
    customUrl: '/system/download/pharmacy-pos',
    directUrl:
      'https://github.com/vertexiasoftwares/Vertexia-pharmacy-pos/releases/download/v1.2.2/MedKit.POS.Setup.exe',
    fileSize: '~65 MB',
    os: 'Windows 10 / 11 (64-bit)',
    badge: 'WINDOWS 10/11 · v1.2.2',
  },
  garageCrm: {
    id: 'garage-crm',
    name: 'Garage CRM',
    fullName: 'Garage CRM Suite & Workshop POS',
    version: 'v2.0.2',
    fileName: 'Vertexia-Garage-CRM-Suite-2.0.2-Setup.exe',
    customUrl: '/system/download/garage-crm',
    directUrl:
      'https://github.com/vertexiasoftwares/Garage-CRM/releases/download/v2.0.2new/Vertexia-Garage-CRM-Suite-2.0.2-Setup.exe',
    fileSize: '~68 MB',
    os: 'Windows 10 / 11 (64-bit)',
    badge: 'WINDOWS 10/11 · v2.0.2',
  },
};

export const triggerDownload = (productKey) => {
  const product = DOWNLOAD_CONFIG[productKey];
  if (!product) return;

  const link = document.createElement('a');
  link.href = product.directUrl;
  link.setAttribute('download', product.fileName);
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
