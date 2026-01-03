export type Device = {
  id: string;
  ipAddress: string;
  deviceName: string;
  macAddress: string;
  firmwareVersion: string;
  deviceType: 'IoT' | 'Server' | 'Workstation' | 'Mobile' | 'Network' | 'Printer' | 'Camera' | 'Router';
  status: 'Active' | 'Offline' | 'Suspicious';
  vulnerabilityCount: number;
  dockerContainerLink?: string;
  lastSeen: string;
  traffic: {
    bytesSent: number;
    packets: number;
    topProtocol: string;
  };
  vulnerabilities: {
    id: string;
    name: string;
    severity: 'Critical' | 'High' | 'Medium' | 'Low';
    description: string;
  }[];
};

export type TrafficLog = {
  id: string;
  timestamp: string;
  sourceIp: string;
  destIp: string;
  sourcePort: number;
  destPort: number;
  protocol: 'TCP' | 'UDP' | 'ICMP' | 'HTTPS';
  bytes: number;
  direction: 'inbound' | 'outbound';
  alert?: {
    severity: 'Critical' | 'High' | 'Medium';
    rule: string;
  };
};

export type Alert = {
  id: string;
  timestamp: string;
  severity: 'Critical' | 'Warning' | 'Info';
  message: string;
  acknowledged: boolean;
};

export type CertificateScores = {
  tlsHandshake: number;
  certificateValidity: number;
  cipherStrength: number;
  keyStrength: number;
  overall: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
};
