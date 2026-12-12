type AchievedCredential = Readonly<{
  id: string;
  alias: string;
  title: string;
  badge: string;
  certificate: string;
  certificateVector?: string;
  date: string;
  cardDate: string;
  issued: string;
  description: string;
} & (
  | { issuer: "htb"; credential: string; htbUrl: string | null; credlyUrl: string }
  | { issuer: "offsec"; verificationUrl: string }
)>;

const oscpAssessment = "A timed, hands-on penetration testing assessment across standalone Windows and Linux systems and an Active Directory environment, followed by a professional report documenting findings and evidence.";
export const offsecCredlyWalletUrl = "https://www.credly.com/users/alejandro-gomez-kholodilov/badges/other";

export const crto = {
  id: "crto",
  title: "Certified Red Team Operator",
  issuer: "Zero-Point Security",
  badge: "/certifications/crto-badge.png",
  training: "Red Team Ops",
  url: "https://www.zeropointsecurity.co.uk/course/red-team-ops",
  description: "Currently preparing for the CRTO through Red Team Ops, focusing on adversary emulation and red team methodology in lab environments.",
} as const;

export const achievedCredentials: readonly AchievedCredential[] = [
  {
    id: "cpts",
    issuer: "htb",
    alias: "HTB CPTS",
    title: "Certified Penetration Testing Specialist",
    badge: "/certifications/htb-cpts-badge.png",
    certificate: "/certifications/htb-cpts-certificate.jpg",
    certificateVector: "/certifications/htb-cpts-certificate.svg",
    date: "2026-09-04",
    cardDate: "04 SEP 2026",
    issued: "Sept. 4, 2026",
    credential: "356ED9AD71",
    description: "A hands-on assessment of end-to-end penetration testing: reconnaissance, exploitation, Active Directory, lateral movement, privilege escalation, pivoting, and professional reporting.",
    htbUrl: "https://profile.hackthebox.com/profile/019e367d-68ab-7287-bd06-ec8449a07adb/certificate/HTBCERT-356ED9AD71?utm_medium=copy_url",
    credlyUrl: "https://www.credly.com/badges/1bacf91c-938a-4d0c-84ad-382d27bd2365/public_url",
  },
  {
    id: "cwes",
    issuer: "htb",
    alias: "HTB CWES",
    title: "Certified Web Exploitation Specialist",
    badge: "/certifications/htb-cwes-badge.png",
    certificate: "/certifications/htb-cwes-certificate.jpg",
    certificateVector: "/certifications/htb-cwes-certificate.svg",
    date: "2026-10-12",
    cardDate: "12 OCT 2026",
    issued: "Oct. 12, 2026",
    credential: "2163ABCE16",
    description: "A hands-on assessment of web application penetration testing: identifying and exploiting vulnerabilities, chaining weaknesses into meaningful impact, and documenting findings in a professional report.",
    htbUrl: "https://profile.hackthebox.com/profile/019e367d-68ab-7287-bd06-ec8449a07adb/certificate/HTBCERT-2163ABCE16?utm_medium=copy_url",
    credlyUrl: "https://www.credly.com/badges/ccd1f9d0-70e0-403d-9b88-d55894d53cfe/public_url",
  },
  {
    id: "oscp",
    issuer: "offsec",
    alias: "OSCP",
    title: "OffSec Certified Professional",
    badge: "/certifications/offsec-oscp-badge.png",
    certificate: "/certifications/offsec-oscp-certificate.jpg",
    date: "2026-12-11",
    cardDate: "11 DEC 2026",
    issued: "Dec. 11, 2026",
    description: oscpAssessment,
    verificationUrl: "https://credentials.offsec.com/b2e2dd0e-c959-4a4b-a31c-b9025c6c69a9#acc.C59J6GKO",
  },
  {
    id: "oscp-plus",
    issuer: "offsec",
    alias: "OSCP+",
    title: "OffSec Certified Professional Plus",
    badge: "/certifications/offsec-oscp-plus-badge.png",
    certificate: "/certifications/offsec-oscp-plus-certificate.jpg",
    date: "2026-12-11",
    cardDate: "11 DEC 2026",
    issued: "Dec. 11, 2026",
    description: oscpAssessment + " The Plus designation was awarded alongside the OSCP for the same exam.",
    verificationUrl: "https://credentials.offsec.com/180f0762-c3ad-444d-b65d-dcfcc0845937#acc.2iXxQKkL",
  },
];
