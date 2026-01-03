# **App Name**: NetWatch AI

## Core Features:

- Real-time Network Overview: Provides a dashboard with a live view of network health, device status, traffic analysis, and security alerts, displayed on a dark AMOLED theme.
- Automated AI Network Reports: Generate reports that provide insights on potential risks.
- Network Report Analysis: LLM reads through the automatically generated network report, looking for sections which suggest the use of one of the other NetWatch AI tools.
- Device Discovery and Management: Scans and identifies all devices on the network, providing detailed information such as IP address, MAC address, firmware version, and vulnerability status.
- Traffic Analysis: Captures and analyzes network traffic in real-time using Suricata IDS data, with a live feed and a heatmap to visualize traffic patterns and detect anomalies.
- Certificate Strength Generator: Analyzes and scores the strength of network security certificates, providing detailed metrics on TLS handshake, certificate validity, cipher strength, and key strength.
- Settings & Configuration: Allows users to customize scan frequency, notification preferences, Suricata integration, Docker configuration, and user profile settings.

## Style Guidelines:

- Primary background: Deep AMOLED black (#0A0E27) to minimize eye strain.
- Secondary background: Elevated cards with frost effect in color (#1a1f3a) provide depth.
- Accent colors: Cyan neon (#00D9FF) and Mint neon (#00FF87) for highlights; Neon orange (#FF6B35) for alerts.
- Body and headline font: 'Inter' (sans-serif) for a clean, modern look.
- Use minimalistic, consistent icons throughout the interface.
- Implement a responsive, mobile-first design with clear information hierarchy.
- Use subtle animations and transitions for feedback and enhanced UX.