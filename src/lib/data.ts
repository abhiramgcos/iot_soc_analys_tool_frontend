import type { Device, Alert, TrafficLog, CertificateScores } from '@/lib/types';
import { subHours, subMinutes, formatISO } from 'date-fns';

export const mockDevices: Device[] = [
  {
    id: '1',
    ipAddress: '192.168.1.105',
    deviceName: 'canon-printer-01',
    macAddress: 'AA:BB:CC:DD:EE:FF',
    firmwareVersion: 'Canon LBP9600C v1.3.2',
    deviceType: 'Printer',
    status: 'Active',
    vulnerabilityCount: 3,
    lastSeen: formatISO(new Date()),
    traffic: {
      bytesSent: 2300000000,
      packets: 45231,
      topProtocol: 'HTTPS'
    },
    vulnerabilities: [
      { id: 'CVE-2023-4521', name: 'CVE-2023-4521', severity: 'High', description: 'Remote code execution vulnerability.' },
      { id: 'SSH-WEAK', name: 'Weak SSH Key', severity: 'Medium', description: 'SSH key is shorter than 2048 bits.' },
      { id: 'SSL-OUTDATED', name: 'Outdated OpenSSL', severity: 'Low', description: 'OpenSSL version is outdated.' },
    ]
  },
  {
    id: '2',
    ipAddress: '192.168.1.20',
    deviceName: 'dev-server-staging',
    macAddress: 'A1:B2:C3:D4:E5:F6',
    firmwareVersion: 'Ubuntu 22.04.1 LTS',
    deviceType: 'Server',
    status: 'Active',
    vulnerabilityCount: 1,
    lastSeen: formatISO(subMinutes(new Date(), 5)),
    traffic: { bytesSent: 1200000000, packets: 80123, topProtocol: 'SSH' },
    vulnerabilities: [
      { id: 'CVE-2023-9999', name: 'CVE-2023-9999', severity: 'Critical', description: 'Critical kernel vulnerability.' },
    ]
  },
  {
    id: '3',
    ipAddress: '192.168.1.55',
    deviceName: 'living-room-cam',
    macAddress: 'B2:C3:D4:E5:F6:A1',
    firmwareVersion: 'v2.1.0',
    deviceType: 'Camera',
    status: 'Suspicious',
    vulnerabilityCount: 2,
    lastSeen: formatISO(subMinutes(new Date(), 30)),
    traffic: { bytesSent: 5000000, packets: 1200, topProtocol: 'RTSP' },
    vulnerabilities: [
      { id: 'DEFAULT-CREDS', name: 'Default Credentials', severity: 'High', description: 'Device is using default credentials.' },
      { id: 'FW-OLD', name: 'Outdated Firmware', severity: 'Medium', description: 'A newer firmware version is available.' },
    ]
  },
  {
    id: '4',
    ipAddress: '192.168.1.1',
    deviceName: 'main-router',
    macAddress: 'C3:D4:E5:F6:A1:B2',
    firmwareVersion: 'OpenWRT 21.02',
    deviceType: 'Router',
    status: 'Active',
    vulnerabilityCount: 0,
    lastSeen: formatISO(new Date()),
    traffic: { bytesSent: 34000000000, packets: 980123, topProtocol: 'HTTPS' },
    vulnerabilities: []
  },
    {
    id: '5',
    ipAddress: '10.0.0.5',
    deviceName: 'janes-macbook-pro',
    macAddress: 'D4:E5:F6:A1:B2:C3',
    firmwareVersion: 'macOS 14.1',
    deviceType: 'Workstation',
    status: 'Active',
    vulnerabilityCount: 0,
    lastSeen: formatISO(subMinutes(new Date(), 15)),
    traffic: { bytesSent: 450000000, packets: 32100, topProtocol: 'HTTPS' },
    vulnerabilities: []
  },
  {
    id: '6',
    ipAddress: '10.0.0.12',
    deviceName: 'andrews-iphone',
    macAddress: 'E5:F6:A1:B2:C3:D4',
    firmwareVersion: 'iOS 17.1',
    deviceType: 'Mobile',
    status: 'Offline',
    vulnerabilityCount: 0,
    lastSeen: formatISO(subHours(new Date(), 2)),
    traffic: { bytesSent: 98000000, packets: 15000, topProtocol: 'HTTPS' },
    vulnerabilities: []
  },
  {
    id: '7',
    ipAddress: '192.168.1.88',
    deviceName: 'smart-thermostat',
    macAddress: 'F6:A1:B2:C3:D4:E5',
    firmwareVersion: 'v1.0.3',
    deviceType: 'IoT',
    status: 'Active',
    vulnerabilityCount: 1,
    lastSeen: formatISO(subMinutes(new Date(), 20)),
    traffic: { bytesSent: 120000, packets: 800, topProtocol: 'MQTT' },
    vulnerabilities: [
       { id: 'MQTT-OPEN', name: 'Unencrypted MQTT', severity: 'Low', description: 'MQTT traffic is not encrypted.' },
    ]
  }
];

export const mockAlerts: Alert[] = [
  { id: '1', timestamp: formatISO(subMinutes(new Date(), 2)), severity: 'Critical', message: 'CVE-2023-9999 detected on dev-server-staging', acknowledged: false },
  { id: '2', timestamp: formatISO(subMinutes(new Date(), 5)), severity: 'Warning', message: 'Suspicious outbound traffic from living-room-cam', acknowledged: false },
  { id: '3', timestamp: formatISO(subMinutes(new Date(), 10)), severity: 'Warning', message: 'Default credentials in use on living-room-cam', acknowledged: true },
  { id: '4', timestamp: formatISO(subMinutes(new Date(), 30)), severity: 'Info', message: 'New device "smart-thermostat" detected', acknowledged: true },
];

export const mockTraffic: TrafficLog[] = Array.from({ length: 100 }, (_, i) => ({
  id: `${i}`,
  timestamp: formatISO(subMinutes(new Date(), i)),
  sourceIp: `192.168.1.${Math.floor(Math.random() * 254) + 1}`,
  destIp: `10.0.0.${Math.floor(Math.random() * 254) + 1}`,
  sourcePort: Math.floor(Math.random() * 65535),
  destPort: i % 2 === 0 ? 443 : 80,
  protocol: i % 2 === 0 ? 'HTTPS' : 'TCP',
  bytes: Math.floor(Math.random() * 100000),
  direction: i % 3 === 0 ? 'inbound' : 'outbound',
  ...(i === 5 && { alert: { severity: 'High', rule: 'ET MALWARE Possible JS Coinminer' } }),
}));

export const mockCertificateScores: CertificateScores = {
  tlsHandshake: 86,
  certificateValidity: 92,
  cipherStrength: 90,
  keyStrength: 85,
  overall: 88,
  grade: 'A',
};

export const mockNetworkHealth = [
  { subject: 'Strength', value: 80, fullMark: 100 },
  { subject: 'Credibility', value: 92, fullMark: 100 },
  { subject: 'Security', value: 75, fullMark: 100 },
  { subject: 'Compliance', value: 85, fullMark: 100 },
  { subject: 'Availability', value: 95, fullMark: 100 },
];

export const mockDeviceDistribution = [
    { name: 'IoT', value: 12, fill: 'var(--color-chart-1)' },
    { name: 'Server', value: 5, fill: 'var(--color-chart-2)' },
    { name: 'Workstation', value: 22, fill: 'var(--color-chart-3)' },
    { name: 'Mobile', value: 18, fill: 'var(--color-chart-4)' },
    { name: 'Network', value: 8, fill: 'var(--color-chart-5)' },
];
